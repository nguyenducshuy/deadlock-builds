"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { deleteBuild, saveBuild } from "@/app/admin/actions";
import { createClient } from "@/lib/supabase/client";
import type { Build, Item, ItemGroup } from "@/lib/types";
import { useIsAdmin } from "@/lib/useIsAdmin";
import { ItemBoard, withLayout } from "./ItemBoard";
import { SkillPath } from "./SkillPath";

const DEFAULT_BOXES: ItemGroup[] = [
  { id: "early", name: "Đầu trận", note: "Mua từ trái sang phải", items: [], x: 0, y: 0, w: 4, h: 5 },
  { id: "mid", name: "Giữa trận", note: "", items: [], x: 4, y: 0, w: 4, h: 5 },
  { id: "late", name: "Cuối trận", note: "", items: [], x: 8, y: 0, w: 4, h: 5 },
];

const prep = (b: Build): Build => ({ ...b, item_groups: withLayout(b.item_groups ?? []) });

/** Mục Build trên màn tướng: mỗi tab một build. Admin sửa trực tiếp tại đây. */
export function HeroBuilds({
  heroId,
  heroName,
  heroColor,
  abilities,
  published,
  items,
}: {
  heroId: number;
  heroName: string;
  /** Màu tướng: tooltip nằm ngoài màn tướng (portal) nên phải truyền tay cho icon kỹ năng */
  heroColor: string | null;
  abilities: Item[];
  published: Build[];
  items: Item[] | null;
}) {
  const isAdmin = useIsAdmin();
  const [builds, setBuilds] = useState<Build[]>(() => published.map(prep));
  const [activeId, setActiveId] = useState<string | null>(published[0]?.id ?? null);
  const [dirty, setDirty] = useState<Set<string>>(new Set());
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");

  // Admin thấy cả bản nháp (RLS cho phép admin đọc mọi build)
  useEffect(() => {
    if (!isAdmin) return;
    createClient()
      .from("builds")
      .select("*")
      .eq("hero_id", heroId)
      .order("created_at")
      .then(({ data }) => {
        if (!data) return;
        setBuilds((data as Build[]).map(prep));
        setActiveId((cur) => cur ?? data[0]?.id ?? null);
      });
  }, [isAdmin, heroId]);

  const active = builds.find((b) => b.id === activeId) ?? builds[0] ?? null;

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

  const run = (fn: () => Promise<void>) =>
    startTransition(async () => {
      setError("");
      try {
        await fn();
      } catch (e) {
        setError((e as Error).message);
      }
    });

  const save = (b: Build) =>
    run(async () => {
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
      if (!res.ok) throw new Error(res.error);
      setDirty((d) => {
        const n = new Set(d);
        n.delete(b.id);
        return n;
      });
    });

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

  const remove = (b: Build) => {
    if (!confirm(`Xoá vĩnh viễn build "${b.title}"? Không thể hoàn tác.`)) return;
    run(async () => {
      const res = await deleteBuild(b.id);
      if (!res.ok) throw new Error(res.error);
      setBuilds((list) => list.filter((x) => x.id !== b.id));
      setActiveId(null);
    });
  };

  if (!builds.length && !isAdmin) return <p className="text-sm text-muted">Chưa có build nào cho {heroName}.</p>;

  return (
    <div className="space-y-4">
      {/* Tab build */}
      <div className="flex flex-wrap items-end gap-1 border-b border-white/10">
        {builds.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => setActiveId(b.id)}
            className={`-mb-px rounded-t-md border border-b-0 px-4 py-2 text-sm font-bold ${
              b.id === active?.id ? "border-gold/70 bg-[#191d1c] text-white" : "border-transparent text-text/55 hover:text-text"
            }`}
          >
            {b.title}
            {!b.is_published && <span className="ml-1.5 text-[10px] font-normal text-text/40">(nháp)</span>}
            {dirty.has(b.id) && <span className="ml-1 text-gold">•</span>}
          </button>
        ))}
        {isAdmin && (
          <button type="button" onClick={add} disabled={pending} className="mb-1 ml-1 rounded px-3 py-1.5 text-sm font-bold text-gold hover:bg-white/5">
            + Thêm build
          </button>
        )}
      </div>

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
              <button type="button" className="btn btn-primary" disabled={pending || !dirty.has(active.id)} onClick={() => save(active)}>
                {pending ? "Đang lưu…" : dirty.has(active.id) ? "Lưu" : "Đã lưu"}
              </button>
              <button type="button" className="btn btn-danger" disabled={pending} onClick={() => remove(active)}>
                Xoá build
              </button>
              <textarea
                className="input basis-full"
                rows={2}
                placeholder="Mô tả ngắn cho build…"
                value={active.summary ?? ""}
                onChange={(e) => patch({ summary: e.target.value })}
              />
              {error && <p className="basis-full text-sm text-danger">{error}</p>}
            </div>
          ) : (
            active.summary && <p className="whitespace-pre-line text-text/80">{active.summary}</p>
          )}

          <div>
            <h3 className="mb-2 font-display text-xl text-white">Thứ tự nâng kỹ năng</h3>
            <SkillPath
              abilities={abilities}
              imbued={imbued}
              order={active.ability_order}
              onChange={isAdmin ? (ability_order) => patch({ ability_order }) : undefined}
            />
          </div>

          <div>
            <h3 className="mb-2 font-display text-xl text-white">Trang bị</h3>
            <ItemBoard
              groups={active.item_groups}
              items={items}
              abilities={abilities}
              heroColor={heroColor}
              onChange={isAdmin ? (item_groups) => patch({ item_groups }) : undefined}
            />
          </div>

          {active.notes && <p className="whitespace-pre-wrap leading-relaxed text-text/80">{active.notes}</p>}
        </div>
      )}
      {!active && isAdmin && <p className="text-sm text-muted">Chưa có build. Bấm “+ Thêm build” để tạo.</p>}
    </div>
  );
}
