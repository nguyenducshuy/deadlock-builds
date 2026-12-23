/**
 * Dịch ghi chú cập nhật sang tiếng Việt bằng từ điển: tên chỉ số lấy từ gói Việt hoá (vi.json → labelsEn),
 * cộng thêm các cụm từ hay gặp trong ghi chú. Tên tướng / trang bị / kỹ năng được giữ nguyên (hoặc đổi sang tên Việt).
 * Không import gì để chạy thử được bằng node.
 */

/** Cụm từ hay gặp trong ghi chú (bổ sung cho từ điển mod). Viết thường; cụm dài được thay trước. */
const PHRASES: [string, string][] = [
  // Cấu trúc câu
  ["can no longer", "không còn có thể"],
  ["is no longer", "không còn"],
  ["no longer", "không còn"],
  ["can now also", "giờ còn có thể"],
  ["now also", "giờ còn"],
  ["can now", "giờ có thể"],
  ["is now", "giờ"],
  ["are now", "giờ"],
  ["will now", "giờ sẽ"],
  ["now", "giờ"],
  ["also", "còn"],
  ["instead of", "thay vì"],
  ["previously", "trước đây"],
  ["unable to", "không thể"],
  ["able to", "có thể"],
  ["based on", "dựa theo"],
  ["depending on", "tuỳ theo"],
  ["depend on", "phụ thuộc vào"],
  ["such as", "như"],
  ["e.g.", "vd."],
  ["for example", "ví dụ"],
  ["at max", "ở mức tối đa"],
  ["up to", "tối đa"],
  ["at least", "ít nhất"],
  ["after", "sau"],
  ["before", "trước"],
  ["during", "trong lúc"],
  ["while", "khi đang"],
  ["when", "khi"],
  ["until", "cho tới"],
  ["within", "trong vòng"],
  ["through", "xuyên qua"],
  ["against", "lên"],
  ["without", "không có"],
  ["with", "với"],
  ["and", "và"],
  ["or", "hoặc"],
  ["per", "mỗi"],
  ["more", "nhiều hơn"],
  ["less", "ít hơn"],
  ["faster", "nhanh hơn"],
  ["slower", "chậm hơn"],
  ["longer", "lâu hơn"],
  ["shorter", "ngắn hơn"],
  ["higher", "cao hơn"],
  ["lower", "thấp hơn"],
  ["bigger", "lớn hơn"],
  ["smaller", "nhỏ hơn"],
  ["slightly", "một chút"],
  ["significantly", "đáng kể"],
  ["properly", "đúng cách"],
  ["correctly", "đúng"],
  ["sometimes", "đôi khi"],
  ["immediately", "ngay lập tức"],
  ["always", "luôn"],
  ["never", "không bao giờ"],
  ["still", "vẫn"],
  ["again", "lại"],
  ["already", "đã"],
  // Động từ
  ["fixed", "sửa lỗi"],
  ["increased", "tăng"],
  ["increases", "tăng"],
  ["increase", "tăng"],
  ["reduced", "giảm"],
  ["reduces", "giảm"],
  ["reduce", "giảm"],
  ["decreased", "giảm"],
  ["lowered", "giảm"],
  ["removed", "bỏ"],
  ["added", "thêm"],
  ["changed", "đổi"],
  ["rescaled", "chỉnh lại"],
  ["reworked", "làm lại"],
  ["moved to", "chuyển sang"],
  ["swapped", "đổi chỗ"],
  ["deals", "gây"],
  ["deal", "gây"],
  ["does", "gây"],
  ["grants", "cho"],
  ["gives", "cho"],
  ["provides", "cho"],
  ["applies", "gây"],
  ["apply", "gây"],
  ["ignores", "bỏ qua"],
  ["blocks", "chặn"],
  ["blocked", "bị chặn"],
  ["interrupts", "ngắt"],
  ["interrupted", "bị ngắt"],
  ["canceled", "bị huỷ"],
  ["cancelled", "bị huỷ"],
  ["triggers", "kích hoạt"],
  ["trigger", "kích hoạt"],
  ["triggering", "kích hoạt"],
  ["scales with", "tăng theo"],
  ["scales", "tăng theo"],
  ["stacks", "cộng dồn"],
  ["stack", "cộng dồn"],
  ["ramps up", "tăng dần"],
  ["ramping", "tăng dần"],
  ["ramps", "tăng dần"],
  ["lasts", "kéo dài"],
  ["shows", "hiển thị"],
  ["used", "dùng"],
  ["using", "dùng"],
  ["cast", "dùng"],
  ["casting", "đang dùng"],
  ["castable", "dùng được"],
  ["channeling", "đang vận chiêu"],
  ["hitting", "đánh trúng"],
  ["hits", "trúng"],
  ["hit", "trúng"],
  ["killed", "bị hạ"],
  ["kills", "hạ gục"],
  ["kill", "hạ gục"],
  ["dies", "chết"],
  ["destroyed", "bị phá huỷ"],
  ["landing", "tiếp đất"],
  ["lands", "tiếp đất"],
  ["being", "bị"],
  ["getting", "bị"],
  ["gain", "nhận"],
  ["gains", "nhận"],
  ["gaining", "nhận"],
  // Danh từ
  // Cụm danh từ cần đảo thứ tự cho đúng tiếng Việt
  ["stamina cooldown", "Hồi Chiêu Thể Lực"],
  ["base gun damage", "Sát Thương Súng Cơ Bản"],
  ["gun damage", "Sát Thương Súng"],
  ["haunts bounty growth per minute", "mức tăng tiền thưởng Haunts mỗi phút"],
  ["medium haunts bounty respawn time", "Thời Gian Hồi Sinh Haunts trung bình"],
  ["hard haunts bounty respawn time", "Thời Gian Hồi Sinh Haunts khó"],
  ["medium haunts bounty", "tiền thưởng Haunts trung bình"],
  ["hard haunts bounty", "tiền thưởng Haunts khó"],
  ["haunts bounty", "tiền thưởng Haunts"],
  ["haunted souls secure rate", "tốc độ thu Haunted Souls"],
  ["bounty split share", "phần chia tiền thưởng"],
  ["required to", "cần để"],
  ["in order to", "để"],
  ["scales up to max", "tăng dần tới tối đa"],
  ["while casting this", "khi đang dùng chiêu này"],
  ["casting this", "dùng chiêu này"],
  ["being stunned", "bị choáng"],
  ["being slowed", "bị làm chậm"],
  ["nearby", "gần đó"],
  ["split share", "phần chia"],
  ["net worth lead", "chênh lệch tài sản"],
  ["drop time", "thời gian rơi"],
  ["crystal", "pha lê"],
  ["points required to", "số điểm cần để"],
  ["points required", "số điểm cần"],
  ["unlock", "mở khoá"],
  ["ranked", "Xếp Hạng"],
  ["movement abilities", "kỹ năng di chuyển"],
  ["flying abilities", "kỹ năng bay"],
  ["movement", "di chuyển"],
  ["disables", "vô hiệu hoá"],
  ["in combat", "trong giao tranh"],
  ["combat", "giao tranh"],
  ["remaining", "còn lại"],
  ["refunds", "hoàn lại"],
  ["recasts", "lần dùng lại"],
  ["recast", "dùng lại"],
  ["keeps", "giữ"],
  ["uses", "dùng"],
  ["briefly", "trong chốc lát"],
  ["knocked", "bị hất"],
  ["available", "có sẵn"],
  ["upgrading", "nâng cấp"],
  ["has", "có"],
  ["having", "có"],
  ["etc", "v.v."],
  ["solo", "một mình"],
  ["mid-boss", "Mid-Boss"],
  ["midboss", "Mid-Boss"],
  ["guardians", "Guardian"],
  ["walkers", "Walker"],
  ["haunts", "Haunts"],
  ["visible", "nhìn thấy"],
  ["line of sight", "tầm nhìn thẳng"],
  ["sleep", "ru ngủ"],
  ["invulnerable", "bất tử"],
  ["unstoppable", "không thể cản"],
  ["immobilized", "bị bất động"],
  ["disarmed", "bị tước vũ khí"],
  ["dash", "lướt"],
  ["jump", "nhảy"],
  ["jumps", "lần nhảy"],
  ["slide", "trượt"],
  ["sprint", "chạy nước rút"],
  ["charged", "tụ lực"],
  ["uncharged", "không tụ lực"],
  ["charge", "lượt"],
  ["charges", "lượt"],
  ["minions", "lính triệu hồi"],
  ["summons", "vật triệu hồi"],
  ["self", "bản thân"],
  ["spirit power", "Sức Mạnh Phép"],
  ["spirit resistance", "Kháng Phép"],
  ["bullet resistance", "Kháng Đạn"],
  ["base", "cơ bản"],
  ["light melee", "đánh cận chiến nhẹ"],
  ["heavy melee", "đánh cận chiến mạnh"],
  ["melee", "cận chiến"],
  ["hero lifesteal", "hút máu lên tướng"],
  ["lifesteal", "hút máu"],
  ["spirit scaling", "hệ số phép"],
  ["weapon scaling", "hệ số vũ khí"],
  ["barrier scaling", "hệ số lá chắn"],
  ["scaling", "hệ số"],
  ["per boon", "mỗi boon"],
  ["per second", "mỗi giây"],
  ["per minute", "mỗi phút"],
  ["per stack", "mỗi cộng dồn"],
  ["per hit", "mỗi đòn"],
  ["on hit", "khi trúng"],
  ["on kill", "khi hạ gục"],
  ["net worth", "tài sản"],
  ["souls", "linh hồn"],
  ["soul", "linh hồn"],
  ["bounty", "tiền thưởng"],
  ["comeback", "lật kèo"],
  ["respawn time", "thời gian hồi sinh"],
  ["respawn", "hồi sinh"],
  ["troopers", "lính"],
  ["trooper", "lính"],
  ["heroes", "tướng"],
  ["hero", "tướng"],
  ["enemies", "kẻ địch"],
  ["enemy", "kẻ địch"],
  ["allies", "đồng đội"],
  ["ally", "đồng đội"],
  ["teammates", "đồng đội"],
  ["teammate", "đồng đội"],
  ["players", "người chơi"],
  ["player", "người chơi"],
  ["team", "đội"],
  ["abilities", "kỹ năng"],
  ["ability", "kỹ năng"],
  ["items", "trang bị"],
  ["item", "trang bị"],
  ["upgrades", "nâng cấp"],
  ["upgrade", "nâng cấp"],
  ["bullets", "đạn"],
  ["bullet", "đạn"],
  ["shots", "phát bắn"],
  ["shot", "phát bắn"],
  ["headshots", "phát bắn đầu"],
  ["headshot", "phát bắn đầu"],
  ["projectiles", "đường đạn"],
  ["projectile", "đường đạn"],
  ["parried", "bị gạt đòn"],
  ["parry", "gạt đòn"],
  ["stunned", "bị choáng"],
  ["stun", "choáng"],
  ["slowed", "bị làm chậm"],
  ["slow", "làm chậm"],
  ["silenced", "bị câm lặng"],
  ["invisible", "tàng hình"],
  ["knockback", "đẩy lùi"],
  ["knockup", "hất tung"],
  ["airborne", "trên không"],
  ["airtime", "thời gian trên không"],
  ["damage", "sát thương"],
  ["health bar", "thanh máu"],
  ["health", "máu"],
  ["heal", "hồi máu"],
  ["healing", "hồi máu"],
  ["range", "tầm"],
  ["distance", "khoảng cách"],
  ["speed", "tốc độ"],
  ["radius", "bán kính"],
  ["duration", "thời gian"],
  ["cooldown", "hồi chiêu"],
  ["target", "mục tiêu"],
  ["targets", "mục tiêu"],
  ["tooltip", "tooltip"],
  ["icon", "biểu tượng"],
  ["indicator", "chỉ báo"],
  ["bug", "lỗi"],
  ["issues", "lỗi"],
  ["walls", "tường"],
  ["wall", "tường"],
  ["zipline", "dây trượt"],
  ["objectives", "công trình"],
  ["objective", "công trình"],
  ["crates", "thùng"],
  ["minutes", "phút"],
  ["minute", "phút"],
  ["seconds", "giây"],
  ["bonus", "cộng thêm"],
  ["chance", "tỉ lệ"],
  ["threshold", "ngưỡng"],
  ["timer", "bộ đếm giờ"],
  // Từ đệm bỏ đi
  ["the", ""],
  ["a", ""],
  ["an", ""],
  ["of", "của"],
  ["from", "từ"],
  ["by", "bởi"],
];

/** Mục từ điển mod bị gộp nghĩa (vd. "Teleport Range" → "Tầm Thi Triển") thì bỏ, chỉ giữ bản gốc của từ đó */
const LOOSE = new Set(["Thời Gian", "Đạn", "Kháng Phép", "Tốc Độ Di Chuyển", "Tầm Thi Triển", "Tốc Độ Bắn", "Sát Thương Khi Kết Thúc", "Lượt Dùng Kỹ Năng Cộng Thêm"]);
const CANON: Record<string, string> = {
  "Thời Gian": "duration",
  "Đạn": "ammo",
  "Kháng Phép": "spirit resist",
  "Tốc Độ Di Chuyển": "move speed",
  "Tầm Thi Triển": "cast range",
  "Tốc Độ Bắn": "fire rate",
};

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export type Translator = (text: string) => string;

/**
 * labels: từ điển tên chỉ số Anh → Việt của mod. names: tên riêng giữ nguyên (tướng, trang bị) hoặc đổi tên (kỹ năng → tên Việt).
 */
export function makeTranslator(labels: Record<string, string>, names: Map<string, string>): Translator {
  const dict = new Map<string, string>();
  for (const [en, vi] of Object.entries(labels)) {
    const key = en.toLowerCase().trim();
    if (!key || !vi) continue;
    if (LOOSE.has(vi) && CANON[vi] !== key) continue;
    // Tên chỉ số: viết hoa đầu từ như trong game
    dict.set(key, vi);
  }
  for (const [en, vi] of PHRASES) if (!dict.has(en)) dict.set(en, vi);
  const terms = [...dict.keys()].sort((a, b) => b.length - a.length);
  const termRe = new RegExp(`(?<![\\w'])(${terms.map(esc).join("|")})(?![\\w'])`, "gi");

  const nameList = [...names.keys()].filter((n) => n.length > 2).sort((a, b) => b.length - a.length);
  const nameRe = nameList.length ? new RegExp(`(?<![\\w])(${nameList.map(esc).join("|")})(?:'s)?(?![\\w])`, "g") : null;

  return (text: string) => {
    // 1. Giữ chỗ cho tên riêng để không bị dịch từng chữ
    const kept: string[] = [];
    let s = nameRe
      ? text.replace(nameRe, (m, n: string) => {
          kept.push(names.get(n) ?? n);
          return `\u0001${kept.length - 1}\u0001`;
        })
      : text;
    // 2. "X increased/reduced by N" → "X tăng/giảm N" (sau đó X được dịch tiếp ở bước 3)
    s = s.replace(/\b(increased|reduced|decreased|lowered)\s+by\s+/gi, (_, v: string) => (/increased/i.test(v) ? "tăng " : "giảm "));
    // Giữa hai con số: "from 25% to 100%" → "từ 25% đến 100%", "at 2.5s" → "lúc 2.5s"
    // Cho phép đơn vị chữ sau số: "from +18 DPS to +22"
    s = s.replace(/(\d[\d.]*\s*(?:%|s|m|x)?(?:\s+(?:DPS|HP|souls?|health|damage|meters?|seconds?|stacks?))?)\s+to\s+(?=[+\-−~]?\d)/gi, "$1 đến ");
    s = s.replace(/\bat\s+(?=[+\-−~]?\d)/gi, "lúc ");
    // "increases X by 150%" → "tăng X 150%", "Radius is 20m" → "Bán Kính là 20m"
    s = s.replace(/\bby\s+(?=[+\-−~]?\d)/gi, "").replace(/\bis\s+(?=[+\-−~]?\d)/gi, "là ");
    // 3. Thay cụm từ theo từ điển, cụm dài trước
    s = s.replace(termRe, (m) => dict.get(m.toLowerCase()) ?? m);
    // 4. Dọn khoảng trắng, trả tên riêng
    s = s
      .replace(/\s+([,.;:)])/g, "$1")
      .replace(/\(\s+/g, "(")
      .replace(/\s{2,}/g, " ")
      .replace(/(^|\s)(bị|đang) \2(?=\s|$)/g, "$1$2")
      .trim()
      .replace(/\u0001(\d+)\u0001/g, (_, i) => kept[Number(i)]);
    return s.charAt(0).toUpperCase() + s.slice(1);
  };
}

/** Từ tiếng Việt viết không dấu hay gặp */
const VI_PLAIN = new Set("cho khi sau con the chi mot hai ba nam van lai nhanh thanh trong ngay theo toi tren boon".split(" "));

/** Từ tiếng Anh 2 chữ cái còn sót: englishRatio không đếm vì ngắn quá */
export const hasShortEnglish = (s: string) => /(?<![\wÀ-ỹ'-])(by|is|to|in|on|at|if|it|as|be)(?![\wÀ-ỹ'-])/i.test(s);

/** Tỉ lệ từ tiếng Anh còn sót trong câu đã dịch */
export function englishRatio(s: string) {
  const words = s.match(/[A-Za-zÀ-ỹ]+/g) ?? [];
  if (!words.length) return 0;
  // Từ thường (không viết hoa: tên riêng giữ nguyên là đúng), toàn chữ Latin không dấu và không phải từ Việt không dấu
  const en = words.filter((w) => /^[a-z]{3,}$/.test(w) && !VI_PLAIN.has(w));
  return en.length / words.length;
}
