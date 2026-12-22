import { createHash } from "node:crypto";
import { unstable_cache } from "next/cache";
import { after } from "next/server";

/**
 * Dịch ghi chú cập nhật bằng Gemini (gói miễn phí). Mỗi bản chỉ dịch một lần: kết quả lưu trong Data Cache của Next
 * (giữ qua các lần deploy), khoá theo tên bản + nội dung. Lỗi / hết hạn mức → trả null, trang dùng bản dịch từ điển.
 * Cần biến môi trường GEMINI_API_KEY (chỉ dùng phía server).
 */

/** Model chính trước; nghẽn / lỗi hết lượt thử thì chuyển sang model nhẹ hơn */
const MODELS = ["gemini-3.8-flash", "gemini-3.5-flash-lite", "gemini-flash-lite-latest"];
/** Số lần thử mỗi model khi nghẽn (429 / 5xx / mạng chậm) */
const TRIES = 3;
/** Mỗi lần gọi tối đa 90 giây */
const TIMEOUT_MS = 90_000;
/** Trang chờ bản dịch tối đa chừng này rồi dùng tạm bản từ điển (dịch tiếp ở nền, lần làm mới sau có bản AI) */
const WAIT_MS = 15_000;
const CHUNK = 40;
const PARALLEL = 2;

export type AiLine = {
  /** Câu gốc tiếng Anh */
  text: string;
  /** Số trước / sau đã hiện riêng trong ô "A → B" → câu dịch bỏ số */
  dropNumbers: boolean;
};

export type AiContext = {
  /** Từ điển tên chỉ số Anh → Việt (gói Việt hoá) */
  glossary: Record<string, string>;
  /** Tên kỹ năng Anh → Việt */
  abilities: Record<string, string>;
  /** Tên giữ nguyên (tướng, trang bị) */
  keep: string[];
};

const RULES = `Bạn dịch ghi chú cập nhật game Deadlock (MOBA bắn súng) sang tiếng Việt cho game thủ Việt.
Đầu vào: mảng JSON các dòng {t: câu gốc, n: true/false}. Trả về mảng JSON các chuỗi đã dịch, đúng số phần tử và thứ tự.
Quy tắc:
- Dùng đúng thuật ngữ trong TỪ ĐIỂN (giữ cách viết hoa như trong từ điển). "Spirit" là "Phép" (Sức Mạnh Phép, Sát Thương Phép, Kháng Phép), không dịch là "tinh thần".
- Tên kỹ năng: dùng tên Việt trong bảng KỸ NĂNG.
- Giữ nguyên tiếng Anh: tên trong GIỮ NGUYÊN (tướng, trang bị), và các từ Haunts, Mid-Boss, Rejuvenator, Walker, Guardian, Patron, Shrine, boon, DPS, NPC, HP, T1, T2, T3, Street Brawl.
- Nếu n = true: CHỈ bỏ cụm số cũ / mới ("from A to B", "by N") vì đã hiện riêng, GIỮ và dịch đầy đủ phần còn lại (lý do, điều kiện, phần trong ngoặc). Ví dụ: "Initial radius increased from 0.5m to 0.75m to help fix some cases where it misses" → "Bán Kính Ban Đầu tăng để khắc phục một số trường hợp đánh trượt"; "X reduced by 10%" → "X giảm".
- Không bỏ sót ý nào của câu gốc.
- Câu ngắn gọn, văn phong game thủ, không thêm giải thích, không thêm dấu chấm cuối câu.`;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Lỗi tạm thời (nghẽn, quá hạn mức theo phút, máy chủ bận, mạng) → nên thử lại */
class Retryable extends Error {
  constructor(
    message: string,
    readonly waitMs?: number,
  ) {
    super(message);
  }
}

async function callOnce(key: string, model: string, prompt: string, expect: number): Promise<string[]> {
  let res: Response;
  try {
    res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: RULES }] },
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: "application/json",
          responseSchema: { type: "ARRAY", items: { type: "STRING" } },
        },
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (err) {
    // Hết giờ / rớt mạng
    throw new Retryable(err instanceof Error ? err.message : String(err));
  }
  if (res.status === 429 || res.status >= 500) {
    // Google có thể báo nên chờ bao lâu (Retry-After, giây)
    const after = Number(res.headers.get("retry-after"));
    throw new Retryable(`HTTP ${res.status}`, Number.isFinite(after) && after > 0 ? after * 1000 : undefined);
  }
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const data = (await res.json()) as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
  const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ?? "";
  let out: unknown;
  try {
    out = JSON.parse(text);
  } catch {
    // Trả về cụt / sai JSON: thử lại thường được
    throw new Retryable("Kết quả không phải JSON");
  }
  if (!Array.isArray(out) || out.length !== expect || out.some((s) => typeof s !== "string")) throw new Retryable("Sai số dòng kết quả");
  return out as string[];
}

/** Thử từng model; mỗi model thử lại tối đa TRIES lần khi nghẽn, chờ tăng dần 3s → 6s → 12s (± ngẫu nhiên) */
async function callGemini(key: string, prompt: string, expect: number): Promise<string[]> {
  let last: unknown = null;
  for (const model of MODELS) {
    for (let attempt = 0; attempt < TRIES; attempt++) {
      try {
        return await callOnce(key, model, prompt, expect);
      } catch (err) {
        last = err;
        if (!(err instanceof Retryable)) break; // lỗi không phải do nghẽn (sai key, model không có…) → đổi model
        if (attempt < TRIES - 1) await sleep(err.waitMs ?? 3000 * 2 ** attempt + Math.random() * 1000);
      }
    }
    console.warn(`[gemini] ${model} không dùng được (${last instanceof Error ? last.message : last}), chuyển model khác`);
  }
  throw last instanceof Error ? last : new Error(String(last));
}


function promptFor(lines: AiLine[], ctx: AiContext) {
  const all = lines.map((l) => l.text.toLowerCase()).join("\n");
  // Chỉ gửi mục từ điển có xuất hiện trong các dòng này
  const gloss = Object.entries(ctx.glossary)
    .filter(([en]) => en.length > 2 && all.includes(en.toLowerCase()))
    .slice(0, 200)
    .map(([en, vi]) => `${en} = ${vi}`)
    .join("\n");
  const abil = Object.entries(ctx.abilities)
    .filter(([en]) => all.includes(en.toLowerCase()))
    .map(([en, vi]) => `${en} = ${vi}`)
    .join("\n");
  const keep = ctx.keep.filter((n) => all.includes(n.toLowerCase())).join(", ");
  return [
    `TỪ ĐIỂN:\n${gloss || "(trống)"}`,
    `KỸ NĂNG:\n${abil || "(trống)"}`,
    `GIỮ NGUYÊN: ${keep || "(trống)"}`,
    `CÁC DÒNG:\n${JSON.stringify(lines.map((l) => ({ t: l.text, n: l.dropNumbers })))}`,
  ].join("\n\n");
}

const hashOf = (v: unknown) =>
  createHash("sha1")
    .update(JSON.stringify(v))
    .digest("hex")
    .slice(0, 16);

/**
 * Bản dịch AI theo câu gốc; null nếu chưa có phần nào (thiếu key, lỗi mạng, hết hạn mức).
 * Mỗi phần (CHUNK dòng) lưu cache riêng: phần nào xong là giữ luôn, lần sau chỉ dịch tiếp phần còn thiếu
 * → bản lớn dịch dần qua vài lần làm mới thay vì mất trắng khi một lần bị ngắt giữa chừng.
 * waitMs = 0: chỉ lấy phần đã dịch sẵn trong cache, không gọi Gemini (dựng hàng trăm trang một lúc thì hết hạn mức miễn phí ngay).
 */
export async function aiTranslate(slug: string, lines: AiLine[], ctx: AiContext, waitMs = WAIT_MS): Promise<Map<string, string> | null> {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!lines.length || !key) return null;
  const chunks: AiLine[][] = [];
  for (let i = 0; i < lines.length; i += CHUNK) chunks.push(lines.slice(i, i + CHUNK));
  const out = new Map<string, string>();
  const cachedOnly = waitMs === 0;
  // Lỗi thì ném ra → không lưu cache, lần sau thử lại
  const translate = (c: AiLine[]) => (cachedOnly ? Promise.reject(new Error("chưa dịch")) : callGemini(key, promptFor(c, ctx), c.length));
  const run = (c: AiLine[]) =>
    unstable_cache(() => translate(c), ["patch-vi-ai-v4", slug, hashOf(c)], { revalidate: false })().then((res) =>
      c.forEach((l, i) => out.set(l.text, res[i])),
    );
  // Chạy tối đa PARALLEL phần cùng lúc (gói miễn phí giới hạn số lượt mỗi phút)
  let next = 0;
  const job = Promise.all(
    Array.from({ length: Math.min(PARALLEL, chunks.length) }, async () => {
      while (next < chunks.length) {
        const c = chunks[next++];
        await run(c).catch((err) => cachedOnly || console.error(`[gemini] dịch ${slug} lỗi:`, err instanceof Error ? err.message : err));
      }
    }),
  );
  if (cachedOnly) {
    await job;
    return out.size ? out : null;
  }
  // Quá WAIT_MS → trả phần đã dịch (còn lại dùng bản từ điển), việc dịch chạy tiếp ở nền và lưu cache cho lần sau
  const done = await Promise.race([job.then(() => true), sleep(waitMs).then(() => false)]);
  // Lúc build (dựng sẵn trang) không chờ dịch nền: after() sẽ giữ trang tới khi xong → quá 60 giây là build hỏng.
  // Phần còn thiếu được dịch ở lần làm mới trang (ISR) hoặc cron keepalive.
  if (!done && process.env.NEXT_PHASE !== "phase-production-build") after(() => job);
  return out.size ? new Map(out) : null;
}
