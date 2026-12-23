"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { deleteBuild, saveBuild, setRecommended, setReviewed } from "@/app/admin/actions";
import { BUILD_DA_DUYET, REVIEWED_KEY, cleanReviewed } from "@/data/build-da-duyet";
import type { Build, Item, ItemGroup, UsageStat } from "@/lib/types";
import { useIsAdmin } from "@/lib/useIsAdmin";
import { Hover } from "../Hover";
import { ItemBoard, withLayout } from "./ItemBoard";
import { SkillPath } from "./SkillPath";

const DEFAULT_BOXES: ItemGroup[] = [
  { id: "early", name: "Đầu trận", note: "Mua từ trái sang phải", items: [], x: 0, y: 0, w: 4, h: 5 },
  { id: "mid", name: "Giữa trận", note: "", items: [], x: 4, y: 0, w: 4, h: 5 },
  { id: "late", name: "Cuối trận", note: "", items: [], x: 8, y: 0, w: 4, h: 5 },
];

const prep = (b: Build): Build => ({ ...b, item_groups: withLayout(b.item_groups ?? []) });

/** Lối "Khuyên dùng" đánh dấu bằng "★ " đầu tên → đưa lên đầu (giữ nguyên thứ tự các lối còn lại) */
const isRec = (b: Build) => b.title.startsWith("★");
const sortBuilds = (l: Build[]) => [...l].sort((a, b) => Number(isRec(b)) - Number(isRec(a)));

/** Giải thích thuật ngữ loại lối cho người mới */
const TERMS: Record<string, string> = {
  Gun: "Gun (súng): dồn tiền vào đồ tăng sát thương đạn, đứng tầm an toàn bắn liên tục.",
  AP: "AP (sức mạnh phép, Spirit): dồn sát thương bằng chiêu, lên đồ giảm hồi chiêu để nổ chiêu liên tục.",
  "Gun/AP": "Gun/AP (lai): vừa bắn vừa dùng chiêu, đồ chia đều súng và phép.",
  Melee: "Melee (cận chiến): áp sát đấm, đấm lao vào rồi hút máu đánh tiếp.",
  Tank: "Tank (lì đòn): nhiều máu, nhiều kháng, lao vào trước chịu đòn cho đồng đội.",
  "Tank/AP": "Tank/AP (lì đòn + phép): đồ máu, kháng, hút máu phép đi kèm sức mạnh phép, lao vào giữa địch gây sát thương bằng chiêu.",
  "Hỗ trợ": "Hỗ trợ: hồi máu, tạo khiên, khống chế để đồng đội làm việc của họ.",
  "Kích hoạt": "Kích hoạt: dựa vào nhiều món phải bấm (khống chế, dịch chuyển, khiên) để tạo pha xử lý.",
  Burst: "Burst: dồn hết sát thương trong một pha, ít đồ trâu.",
  Trâu: "Trâu: thêm máu và kháng để sống lâu khi bị lao vào.",
};
/** "★ Dậm Đất Rung Trời · AP Burst" → tên, loại lối, khuyên dùng */
function splitTitle(t: string) {
  const rec = t.startsWith("★");
  const clean = t.replace(/^★\s*/, "");
  // Có khi gõ thiếu dấu cách trước "·" ("Semi Tank· Gun/AP")
  const i = clean.lastIndexOf("· ");
  const kind = i > 0 ? clean.slice(i + 2).trim() : "";
  return { rec, name: i > 0 ? clean.slice(0, i).trim() : clean, kind };
}
function KindChip({ kind }: { kind: string }) {
  const words = kind in TERMS ? [kind] : kind.split(" ");
  const text = words.map((w) => TERMS[w]).filter(Boolean);
  const chip = <span className="rounded bg-white/10 px-1.5 py-px font-bold text-text/80">{kind}</span>;
  if (!text.length) return chip;
  return (
    <Hover content={<div className="max-w-[300px] rounded-lg border border-white/15 bg-[#171b1a] px-3 py-2 text-sm leading-snug text-text shadow-lg">{text.map((x) => <p key={x}>{x}</p>)}</div>}>
      <span className="cursor-help">{chip}</span>
    </Hover>
  );
}

/** Mục Build trên màn tướng: mỗi tab một build. Admin sửa trực tiếp tại đây. */
export function HeroBuilds({
  heroId,
  heroName,
  heroColor,
  abilities,
  unlockAt,
  published,
  items,
  usage,
}: {
  heroId: number;
  heroName: string;
  /** Màu tướng: tooltip nằm ngoài màn tướng (portal) nên phải truyền tay cho icon kỹ năng */
  heroColor: string | null;
  abilities: Item[];
  /** Các mốc Ân Huệ được một lượt mở chiêu (vd [0, 2, 4, 7]) */
  unlockAt?: number[];
  published: Build[];
  items: Item[] | null;
  /** Số liệu mua trang bị của tướng (admin: điền giờ trung bình, xếp bảng chọn đồ) */
  usage?: Record<number, UsageStat>;
}) {
  const isAdmin = useIsAdmin();
  const [builds, setBuilds] = useState<Build[]>(() => sortBuilds(published.map(prep)));
  const [activeId, setActiveId] = useState<string | null>(() => sortBuilds(published)[0]?.id ?? null);
  const [dirty, setDirty] = useState<Set<string>>(new Set());
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const router = useRouter();
  /** Bản mới nhất, để biết build có bị sửa tiếp trong lúc đang lưu không */
  const buildsRef = useRef(builds);
  buildsRef.current = builds;

  // Link "Sửa" ở trang admin: ?build=<id> mở đúng build đó (bản nháp thì hiện khi danh sách admin tải xong)
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("build");
    if (id) setActiveId(id);
  }, []);
  /** Admin: id các build đã duyệt (null = chưa tải) */
  const [reviewed, setReviewedIds] = useState<Set<string> | null>(null);

  // Admin thấy cả bản nháp (RLS cho phép admin đọc mọi build)
  useEffect(() => {
    if (!isAdmin) return;
    import("@/lib/supabase/client")
      .then(({ createClient }) => createClient().from("builds").select("*").eq("hero_id", heroId).order("created_at"))
      .then(({ data }) => {
        if (!data) return;
        const sorted = sortBuilds((data as Build[]).map(prep));
        setBuilds(sorted);
        setActiveId((cur) => cur ?? sorted[0]?.id ?? null);
        // Chưa bấm "Đã duyệt" lần nào: tướng trong danh sách khởi đầu coi như mọi build đã duyệt
        import("@/lib/supabase/client")
          .then(({ createClient }) => createClient().from("site_settings").select("value").eq("key", REVIEWED_KEY).maybeSingle())
          .then(({ data: row }) => {
            const ids = cleanReviewed(row?.value);
            setReviewedIds(new Set(ids ?? (BUILD_DA_DUYET.has(heroName) ? sorted.map((b) => b.id) : [])));
          });
      });
  }, [isAdmin, heroId, heroName]);

  const active = builds.find((b) => b.id === activeId) ?? builds[0] ?? null;
  // Hàng thẻ lối build cuộn ngang: nút mũi tên (máy tính) cuộn một nhịp ~ một thẻ
  const strip = useRef<HTMLDivElement>(null);
  const slide = (dir: number) => strip.current?.scrollBy({ left: dir * 280, behavior: "smooth" });

  // Trang bị phù phép theo từng kỹ năng (hiện cạnh tên kỹ năng ở bảng nâng kỹ năng)
  const imbued = useMemo(() => {
    const bySlot: Item[][] = [[], [], [], []];
    const map = new Map((items ?? []).map((i) => [i.id, i]));
    for (const g of active?.item_groups ?? [])
      for (const [id, slot] of Object.entries(g.imbue ?? {})) {
        const it = map.get(Number(id));
        if (it && g.items.includes(it.id) && bySlot[slot] && !bySlot[slot].includes(it)) bySlot[slot].push(it);
      }
    return bySlot;
  }, [active, items]);

  const patch = (p: Partial<Build>) => {
    if (!active) return;
    setBuilds((list) => list.map((b) => (b.id === active.id ? { ...b, ...p } : b)));
    setDirty((d) => new Set(d).add(active.id));
  };

  const clean = (id: string) =>
    setDirty((d) => {
      const n = new Set(d);
      n.delete(id);
      return n;
    });

  const run = (fn: () => Promise<void>) =>
    startTransition(async () => {
      setError("");
      try {
        await fn();
      } catch (e) {
        setError((e as Error).message);
      }
    });

  const save = (list: Build[]) =>
    run(async () => {
      for (const b of list) await saveOne(b);
    });

  const saveOne = async (b: Build) => {
    const res = await saveBuild({
      id: b.id,
      hero_id: heroId,
      title: b.title,
      summary: b.summary ?? "",
      notes: b.notes ?? "",
      item_groups: b.item_groups,
      ability_order: b.ability_order,
      is_published: b.is_published,
    });
    if (!res.ok) throw new Error(`${b.title}: ${res.error}`);
    // Sửa tiếp trong lúc đang lưu thì vẫn là chưa lưu
    if (buildsRef.current.find((x) => x.id === b.id) === b) clean(b.id);
  };

  const add = () =>
    run(async () => {
      const draft = {
        hero_id: heroId,
        title: `Build ${builds.length + 1}`,
        summary: "",
        notes: "",
        item_groups: DEFAULT_BOXES,
        ability_order: [],
        is_published: false,
      };
      const res = await saveBuild(draft);
      if (!res.ok) throw new Error(res.error);
      const now = new Date().toISOString();
      setBuilds((list) => [...list, { ...draft, id: res.id, created_at: now, updated_at: now }]);
      setActiveId(res.id);
    });

  // Chọn nhanh lối Khuyên dùng: lưu ngay chỉ phần ★ ở tên, không cần bấm Lưu từng build
  const toggleRec = (b: Build) =>
    run(async () => {
      const on = !isRec(b);
      const res = await setRecommended(heroId, b.id, on);
      if (!res.ok) throw new Error(res.error);
      const strip = (t: string) => t.replace(/^★\s*/, "");
      setBuilds((list) => sortBuilds(list.map((x) => ({ ...x, title: on && x.id === b.id ? `★ ${strip(x.title)}` : strip(x.title) }))));
    });

  // Bật / tắt "Đã duyệt": tướng có build công khai đã duyệt thì hiện dấu V ở màn chọn tướng
  const toggleReviewed = (b: Build) =>
    run(async () => {
      const res = await setReviewed(b.id, !reviewed?.has(b.id));
      if (!res.ok) throw new Error(res.error);
      setReviewedIds(new Set(res.ids));
      router.refresh();
    });

  const remove = (b: Build) => {
    if (!confirm(`Xoá vĩnh viễn build "${b.title}"? Không thể hoàn tác.`)) return;
    run(async () => {
      const res = await deleteBuild(b.id);
      if (!res.ok) throw new Error(res.error);
      setBuilds((list) => list.filter((x) => x.id !== b.id));
      clean(b.id);
      setActiveId(null);
    });
  };

  // Admin: Ctrl+S lưu mọi build đã sửa; rời trang khi còn build chưa lưu thì trình duyệt hỏi lại
  const saveRef = useRef<() => void>(() => {});
  saveRef.current = () => {
    if (dirty.size && !pending) save(builds.filter((b) => dirty.has(b.id)));
  };
  useEffect(() => {
    if (!isAdmin) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        saveRef.current();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isAdmin]);
  useEffect(() => {
    if (!dirty.size) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    // Bấm link trong trang hoặc chọn tướng khác không tải lại trang nên trình duyệt không hỏi → tự hỏi
    const ask = () => confirm(`Còn ${dirty.size} build chưa lưu. Rời đi và bỏ các thay đổi?`);
    // Ô tìm kiếm chung chuyển trang bằng mã, không qua link
    const onLeave = (e: Event) => {
      if (!ask()) e.preventDefault();
    };
    const onClick = (e: MouseEvent) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      const t = (e.target as Element | null)?.closest?.('a[href]:not([href^="#"]):not([target="_blank"]), [data-hero][aria-pressed="false"]');
      if (!t || ask()) return;
      e.preventDefault();
      e.stopPropagation();
    };
    window.addEventListener("beforeunload", warn);
    window.addEventListener("click", onClick, true);
    window.addEventListener("app:leave", onLeave);
    return () => {
      window.removeEventListener("beforeunload", warn);
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("app:leave", onLeave);
    };
  }, [dirty.size]);

  if (!builds.length && !isAdmin) return <p className="text-sm text-muted">Chưa có build nào cho {heroName}.</p>;

  return (
    <div className="space-y-4">
      {error && <p role="alert" className="rounded-lg border border-danger/40 bg-danger/10 px-3 py-2 text-sm text-danger">Lỗi: {error}</p>}
      {/* Còn thay đổi chưa lưu: nút Lưu luôn ở đáy màn hình, khỏi cuộn lên (portal: khung bên ngoài có thể đang ẩn) */}
      {isAdmin &&
        dirty.size > 0 &&
        createPortal(
          <div className="fixed bottom-4 left-1/2 z-40 flex w-max max-w-[calc(100vw-24px)] -translate-x-1/2 items-center gap-3 rounded-xl border border-gold/40 bg-[#171b1a] py-2 pl-4 pr-2 text-sm shadow-2xl">
            <span className={error ? "text-danger" : "text-text/80"}>{error ? "Lưu chưa được" : `${dirty.size} build chưa lưu`}</span>
            <button type="button" className="btn btn-primary" disabled={pending} onClick={() => saveRef.current()}>
              {pending ? "Đang lưu…" : "Lưu (Ctrl+S)"}
            </button>
          </div>,
          document.body,
        )}
      {/* Chọn lối build: thẻ to, có số thứ tự — nhiều build thì thấy ngay */}
      {(builds.length > 1 || isAdmin) && (
        <div>
          {builds.length > 1 && (
            <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-gold">
              <span className="rounded-full bg-gold px-2 py-0.5 text-[11px] tracking-normal text-on-gold">{builds.length}</span>
              <span>
                lối build · <span className="sm:hidden">vuốt ngang</span>
                <span className={builds.length > 3 ? "hidden sm:inline" : "hidden"}>cuộn ngang · </span>
                <span className="sm:hidden"> · </span>bấm để chuyển
              </span>
              <span className={`ml-auto hidden gap-1 ${builds.length > 3 ? "sm:flex" : ""}`}>
                <button type="button" onClick={() => slide(-1)} aria-label="Lối trước" className="grid h-7 w-7 place-items-center rounded-full border border-white/15 text-base text-text/80 hover:border-gold/60 hover:text-white">
                  ‹
                </button>
                <button type="button" onClick={() => slide(1)} aria-label="Lối sau" className="grid h-7 w-7 place-items-center rounded-full border border-white/15 text-base text-text/80 hover:border-gold/60 hover:text-white">
                  ›
                </button>
              </span>
            </div>
          )}
          {/* Thẻ lối xếp một hàng cuộn ngang (thấy mép thẻ kế tiếp), khỏi chiếm cả màn hình */}
          <div
            ref={strip}
            className="-mx-1 flex snap-x gap-2 overflow-x-auto overscroll-x-contain px-1 pb-1.5"
            role="tablist"
            aria-label="Lối build"
          >
            {builds.map((b, i) => {
              const on = b.id === active?.id;
              const t = splitTitle(b.title);
              const ok = reviewed?.has(b.id);
              return (
                <div key={b.id} className="relative shrink-0 snap-start">
                <button
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={(e) => {
                    setActiveId(b.id);
                    e.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
                  }}
                  className={`group flex h-full w-[76vw] max-w-[300px] items-center gap-2.5 rounded-xl border-2 px-3.5 py-2.5 text-left transition sm:w-[280px] ${
                    on
                      ? "border-gold bg-gold/15 shadow-[0_0_0_1px_rgba(0,0,0,0.4),0_6px_22px_-6px_rgba(214,170,84,0.55)]"
                      : "border-white/10 bg-white/[0.04] hover:border-gold/50 hover:bg-white/[0.07]"
                  }`}
                >
                  <span
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm font-black ${
                      on ? "bg-gold text-on-gold" : "bg-white/10 text-text/70 group-hover:text-white"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0">
                    <span className={`block truncate font-display text-lg leading-tight ${on ? "text-white" : "text-text/75 group-hover:text-white"}`}>
                      {t.name}
                      {dirty.has(b.id) && <span className="ml-1 text-gold">•</span>}
                    </span>
                    <span className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px]">
                      {t.rec && <span className="rounded bg-gold px-1.5 py-px font-bold text-on-gold">Khuyên dùng</span>}
                      {t.kind && <KindChip kind={t.kind} />}
                      {!b.is_published && <span className="text-text/45">bản nháp</span>}
                    </span>
                  </span>
                </button>
                {isAdmin && reviewed && (
                  <button
                    type="button"
                    disabled={pending}
                    onClick={() => toggleReviewed(b)}
                    aria-pressed={ok}
                    title={ok ? "Bấm để bỏ Đã duyệt" : "Đánh dấu đã xem qua và chỉnh sửa build này (tướng sẽ có dấu V)"}
                    className={`absolute bottom-2.5 right-3 flex items-center gap-1 rounded px-1.5 py-px text-[11px] font-bold transition disabled:opacity-50 ${
                      ok ? "bg-[#5fd17a]/15 text-[#5fd17a] hover:bg-[#5fd17a]/25" : "bg-white/10 text-text/60 hover:bg-white/15 hover:text-white"
                    }`}
                  >
                    <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 8.5l3.2 3.2L13 4.5" />
                    </svg>
                    {ok ? "Đã duyệt" : "Duyệt"}
                  </button>
                )}
                </div>
              );
            })}
            {isAdmin && (
              <button
                type="button"
                onClick={add}
                disabled={pending}
                className="shrink-0 rounded-xl border-2 border-dashed border-gold/40 px-4 py-2.5 text-sm font-bold text-gold hover:bg-gold/10"
              >
                + Thêm build
              </button>
            )}
          </div>
        </div>
      )}
      {builds.length === 1 && !isAdmin && <h3 className="font-display text-2xl text-white">{builds[0].title}</h3>}

      {active && (
        <div className="space-y-5">
          {isAdmin ? (
            <div className="flex flex-wrap items-center gap-2 rounded-lg border border-gold/30 bg-gold/5 p-3">
              <input
                className="input !w-auto min-w-48 flex-1"
                value={active.title}
                onChange={(e) => patch({ title: e.target.value })}
                aria-label="Tên build"
                maxLength={120}
              />
              <label className="flex items-center gap-1.5 text-sm">
                <input type="checkbox" checked={active.is_published} onChange={(e) => patch({ is_published: e.target.checked })} />
                Công khai
              </label>
              <button
                type="button"
                className={`btn ${isRec(active) ? "btn-primary" : ""}`}
                disabled={pending}
                title={isRec(active) ? "Bấm để bỏ Khuyên dùng" : "Đặt lối này làm Khuyên dùng (bỏ ★ ở lối khác)"}
                onClick={() => toggleRec(active)}
              >
                {isRec(active) ? "★ Đang Khuyên dùng" : "☆ Đặt Khuyên dùng"}
              </button>
              <button type="button" className="btn btn-primary" disabled={pending || !dirty.has(active.id)} onClick={() => save([active])}>
                {pending ? "Đang lưu…" : dirty.has(active.id) ? "Lưu (Ctrl+S)" : "Đã lưu"}
              </button>
              <button type="button" className="btn btn-danger ml-auto" disabled={pending} onClick={() => remove(active)}>
                Xoá build
              </button>
              <textarea
                className="input basis-full"
                rows={2}
                placeholder="Mô tả ngắn cho build…"
                value={active.summary ?? ""}
                onChange={(e) => patch({ summary: e.target.value })}
              />
            </div>
          ) : (
            (active.summary || active.notes) && (
              <div className="space-y-2">
                {active.summary && <p className="whitespace-pre-line text-text/80 [overflow-wrap:anywhere]">{active.summary}</p>}
                {/* Hướng dẫn nằm cuối trang (sau các khung đồ) → có lối tắt cho người mới */}
                {active.notes && (
                  <a href="#huong-dan" className="inline-flex items-center gap-1 text-sm font-semibold text-gold hover:underline">
                    Đọc hướng dẫn chơi lối này ↓
                  </a>
                )}
              </div>
            )
          )}

          <div>
            <h3 className="mb-2 font-display text-xl text-white">Thứ tự nâng kỹ năng</h3>
            <SkillPath
              abilities={abilities}
              imbued={imbued}
              unlockAt={unlockAt}
              order={active.ability_order}
              onChange={isAdmin ? (ability_order) => patch({ ability_order }) : undefined}
            />
          </div>

          <div>
            <h3 className="mb-2 font-display text-xl text-white">Trang bị</h3>
            <ItemBoard
              key={active.id}
              usage={usage}
              groups={active.item_groups}
              items={items}
              abilities={abilities}
              heroColor={heroColor}
              onChange={isAdmin ? (item_groups) => patch({ item_groups }) : undefined}
            />
          </div>

          {isAdmin && (
            <div>
              <h3 className="mb-2 font-display text-xl text-white">Hướng dẫn</h3>
              <textarea
                className="input field-sizing-content min-h-40 leading-relaxed"
                value={active.notes ?? ""}
                onChange={(e) => patch({ notes: e.target.value })}
                placeholder={"Mỗi đoạn cách nhau một dòng trống. “Tiêu đề: nội dung” sẽ in đậm phần tiêu đề. Vd: Đi lane: …"}
                aria-label="Hướng dẫn chơi lối này"
              />
            </div>
          )}
          {!isAdmin && active.notes && (
            <div id="huong-dan" className="scroll-mt-28 sm:scroll-mt-32">
              <h3 className="mb-2 font-display text-xl text-white">Hướng dẫn</h3>
              <div className="space-y-3 rounded-lg border border-white/10 bg-white/[0.03] p-4 leading-relaxed text-text/80 [overflow-wrap:anywhere]">
                {active.notes.split(/\n{2,}/).map((para, i) => {
                  // "Tiêu đề: nội dung" → in đậm tiêu đề cho dễ dò
                  const m = para.match(/^([^:\n]{2,30}):\s([\s\S]*)$/);
                  return (
                    <p key={i} className="whitespace-pre-wrap">
                      {m ? (
                        <>
                          <strong className="text-gold">{m[1]}:</strong> {m[2]}
                        </>
                      ) : (
                        para
                      )}
                    </p>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
      {!active && isAdmin && <p className="text-sm text-muted">Chưa có build. Bấm “+ Thêm build” để tạo.</p>}
    </div>
  );
}
