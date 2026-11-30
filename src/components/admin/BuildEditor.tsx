"use client";

import { img } from "@/lib/img";
import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import { saveBuild } from "@/app/admin/actions";
import { AbilityOrder } from "@/components/AbilityOrder";
import { Hover } from "@/components/Hover";
import { AbilityTooltipCard } from "@/components/tooltips";
import { ItemIcon, SLOT_STYLE } from "@/components/ItemIcon";
import {
  ABILITY_COUNT,
  MAX_STEPS_PER_ABILITY,
  STEP_LABELS,
  type Build,
  type Hero,
  type Item,
  type ItemGroup,
  type Slot,
} from "@/lib/types";

type Props = {
  heroes: Hero[];
  shopItems: Item[];
  abilitiesByHero: Record<number, Item[]>;
  initial?: Build;
  defaultHeroId?: number;
};

const uid = () => Math.random().toString(36).slice(2, 10);
/** Bỏ dấu tiếng Việt + chữ thường để tìm kiếm */
const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
const defaultGroups = (): ItemGroup[] =>
  ["Đầu game", "Giữa game", "Cuối game", "Tình huống"].map((name) => ({ id: uid(), name, note: "", items: [] }));

function move<T>(arr: T[], from: number, to: number): T[] {
  if (to < 0 || to >= arr.length) return arr;
  const next = [...arr];
  const [x] = next.splice(from, 1);
  next.splice(to, 0, x);
  return next;
}

export function BuildEditor({ heroes, shopItems, abilitiesByHero, initial, defaultHeroId }: Props) {
  const router = useRouter();
  const [heroId, setHeroId] = useState<number | null>(initial?.hero_id ?? defaultHeroId ?? null);
  const [title, setTitle] = useState(initial?.title ?? "");
  const [summary, setSummary] = useState(initial?.summary ?? "");
  const [notes, setNotes] = useState(initial?.notes ?? "");
  const [groups, setGroups] = useState<ItemGroup[]>(
    initial?.item_groups?.length ? initial.item_groups : defaultGroups(),
  );
  const [activeGroup, setActiveGroup] = useState(0);
  const [order, setOrder] = useState<number[]>(initial?.ability_order ?? []);
  const [published, setPublished] = useState(initial?.is_published ?? false);
  const [heroFilter, setHeroFilter] = useState("");
  const [query, setQuery] = useState("");
  const [slot, setSlot] = useState<Slot | "all">("all");
  const [tier, setTier] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const itemMap = useMemo(() => new Map(shopItems.map((i) => [i.id, i])), [shopItems]);
  const hero = heroes.find((h) => h.id === heroId) ?? null;
  const abilities = heroId ? (abilitiesByHero[heroId] ?? []) : [];
  const tiers = useMemo(
    () => Array.from(new Set(shopItems.map((i) => i.tier).filter((t): t is number => t != null))).sort(),
    [shopItems],
  );

  // Tìm được bằng tên Việt (có/không dấu) lẫn tên tiếng Anh
  const filteredItems = useMemo(() => {
    const q = fold(query.trim());
    return shopItems.filter(
      (i) =>
        (slot === "all" || i.slot === slot) &&
        (!tier || i.tier === tier) &&
        (!q || fold(i.name).includes(q) || fold(i.nameAlt).includes(q)),
    );
  }, [shopItems, query, slot, tier]);

  const safeActive = Math.min(activeGroup, Math.max(groups.length - 1, 0));

  // ----- Item groups -----
  const updateGroup = (gi: number, patch: Partial<ItemGroup>) =>
    setGroups((gs) => gs.map((g, i) => (i === gi ? { ...g, ...patch } : g)));

  const addItem = (id: number) => {
    if (!groups.length) {
      setGroups([{ id: uid(), name: "Nhóm 1", note: "", items: [id] }]);
      setActiveGroup(0);
      return;
    }
    const g = groups[safeActive];
    if (g.items.includes(id)) return;
    updateGroup(safeActive, { items: [...g.items, id] });
  };

  // ----- Ability order -----
  const counts = useMemo(() => {
    const c = new Array(ABILITY_COUNT).fill(0);
    order.forEach((s) => c[s]++);
    return c;
  }, [order]);

  const addStep = (s: number) => {
    if (counts[s] >= MAX_STEPS_PER_ABILITY) return;
    setOrder((o) => [...o, s]);
  };

  // ----- Save -----
  const onSave = () => {
    setError(null);
    if (!heroId) return setError("Hãy chọn tướng.");
    if (!title.trim()) return setError("Hãy đặt tên build.");
    startTransition(async () => {
      const res = await saveBuild({
        id: initial?.id,
        hero_id: heroId,
        title,
        summary,
        notes,
        item_groups: groups,
        ability_order: order,
        is_published: published,
      });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      router.push("/admin");
      router.refresh();
    });
  };

  const visibleHeroes = heroes.filter((h) => h.name.toLowerCase().includes(heroFilter.trim().toLowerCase()));

  return (
    <div className="space-y-6 pb-24">
      <h1 className="font-display text-2xl font-bold uppercase">{initial ? "Sửa build" : "Tạo build mới"}</h1>

      {/* Tướng */}
      <section className="rounded-lg border border-line bg-panel p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-semibold">
            1. Tướng {hero && <span className="text-gold">· {hero.name}</span>}
          </h2>
          <input
            className="input max-w-56"
            placeholder="Tìm tướng…"
            value={heroFilter}
            onChange={(e) => setHeroFilter(e.target.value)}
          />
        </div>
        {heroes.length === 0 ? (
          <p className="text-sm text-danger">Không tải được danh sách tướng từ deadlock-api.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {visibleHeroes.map((h) => (
              <button
                key={h.id}
                type="button"
                title={h.name}
                onClick={() => setHeroId(h.id)}
                className={`h-12 w-12 overflow-hidden rounded-md border-2 bg-panel-2 transition ${
                  h.id === heroId ? "border-gold" : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                {h.icon ? <img src={img(h.icon, 128)} alt={h.name} className="h-full w-full object-cover" /> : h.name.slice(0, 2)}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Thông tin */}
      <section className="grid gap-4 rounded-lg border border-line bg-panel p-4">
        <h2 className="font-semibold">2. Thông tin</h2>
        <label className="space-y-1 text-sm">
          <span className="text-muted">Tên build *</span>
          <input className="input" maxLength={120} value={title} onChange={(e) => setTitle(e.target.value)} />
        </label>
        <label className="space-y-1 text-sm">
          <span className="text-muted">Mô tả ngắn</span>
          <input className="input" maxLength={500} value={summary} onChange={(e) => setSummary(e.target.value)} />
        </label>
        <label className="space-y-1 text-sm">
          <span className="text-muted">Hướng dẫn chi tiết</span>
          <textarea className="input min-h-32" value={notes} onChange={(e) => setNotes(e.target.value)} />
        </label>
      </section>

      {/* Build đồ */}
      <section className="grid gap-4 lg:grid-cols-[1fr_380px]">
        <div className="space-y-3 rounded-lg border border-line bg-panel p-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">3. Lối lên đồ (trang bị)</h2>
            <button
              type="button"
              className="btn"
              onClick={() => {
                setGroups((gs) => [...gs, { id: uid(), name: `Nhóm ${gs.length + 1}`, note: "", items: [] }]);
                setActiveGroup(groups.length);
              }}
            >
              + Thêm nhóm
            </button>
          </div>
          <p className="text-xs text-muted">
            Bấm vào một nhóm để chọn, rồi bấm item ở cột bên phải để thêm. Bấm item trong nhóm để xoá.
          </p>

          {groups.map((g, gi) => {
            const total = g.items.reduce((s, id) => s + (itemMap.get(id)?.cost ?? 0), 0);
            const active = gi === safeActive;
            return (
              <div
                key={g.id}
                onClick={() => setActiveGroup(gi)}
                className={`rounded-lg border p-3 transition ${active ? "border-gold bg-panel-2" : "border-line"}`}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    className="input max-w-60 font-semibold"
                    value={g.name}
                    onChange={(e) => updateGroup(gi, { name: e.target.value })}
                  />
                  <span className="text-xs text-muted">{total.toLocaleString("vi-VN")} Linh Hồn</span>
                  <div className="ml-auto flex gap-1">
                    <button type="button" className="btn px-2" onClick={() => setGroups((gs) => move(gs, gi, gi - 1))}>
                      ↑
                    </button>
                    <button type="button" className="btn px-2" onClick={() => setGroups((gs) => move(gs, gi, gi + 1))}>
                      ↓
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger px-2"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (g.items.length && !confirm(`Xoá nhóm "${g.name}"?`)) return;
                        setGroups((gs) => gs.filter((_, i) => i !== gi));
                      }}
                    >
                      ✕
                    </button>
                  </div>
                </div>
                <div className="mt-3 flex min-h-14 flex-wrap gap-2">
                  {g.items.length === 0 && (
                    <span className="self-center text-xs text-muted">{active ? "← Chọn item bên phải" : "Trống"}</span>
                  )}
                  {g.items.map((id, idx) => (
                    <div key={id} className="group relative">
                      <button
                        type="button"
                        title="Bấm để xoá"
                        onClick={(e) => {
                          e.stopPropagation();
                          updateGroup(gi, { items: g.items.filter((x) => x !== id) });
                        }}
                      >
                        <ItemIcon item={itemMap.get(id)} size={52} />
                      </button>
                      <div className="absolute -bottom-2 left-1/2 hidden -translate-x-1/2 gap-0.5 group-hover:flex">
                        <button
                          type="button"
                          className="rounded bg-ink px-1 text-[10px]"
                          onClick={(e) => {
                            e.stopPropagation();
                            updateGroup(gi, { items: move(g.items, idx, idx - 1) });
                          }}
                        >
                          ◀
                        </button>
                        <button
                          type="button"
                          className="rounded bg-ink px-1 text-[10px]"
                          onClick={(e) => {
                            e.stopPropagation();
                            updateGroup(gi, { items: move(g.items, idx, idx + 1) });
                          }}
                        >
                          ▶
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <textarea
                  className="input mt-3 min-h-10 text-xs"
                  placeholder="Ghi chú cho nhóm (tuỳ chọn)"
                  value={g.note ?? ""}
                  onChange={(e) => updateGroup(gi, { note: e.target.value })}
                />
              </div>
            );
          })}
        </div>

        {/* Item picker */}
        <div className="h-fit space-y-3 rounded-lg border border-line bg-panel p-4 lg:sticky lg:top-20">
          <input className="input" placeholder="Tìm trang bị (Việt / English)…" value={query} onChange={(e) => setQuery(e.target.value)} />
          <div className="flex flex-wrap gap-1 text-xs">
            {(["all", "weapon", "vitality", "spirit"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSlot(s)}
                className={`rounded px-2 py-1 ${
                  slot === s ? "bg-gold text-[#17130b]" : `bg-panel-2 ${s === "all" ? "" : SLOT_STYLE[s].text}`
                }`}
              >
                {s === "all" ? "Tất cả" : SLOT_STYLE[s].label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-1 text-xs">
            {[0, ...tiers].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTier(t)}
                className={`rounded px-2 py-1 ${tier === t ? "bg-gold text-[#17130b]" : "bg-panel-2"}`}
              >
                {t ? `Cấp ${t}` : "Mọi cấp"}
              </button>
            ))}
          </div>
          <div className="text-xs text-muted">
            Thêm vào: <span className="text-gold">{groups[safeActive]?.name ?? "nhóm mới"}</span>
          </div>
          <div className="grid max-h-[60vh] grid-cols-5 gap-2 overflow-y-auto pr-1">
            {filteredItems.map((item) => {
              const inGroup = groups[safeActive]?.items.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => addItem(item.id)}
                  className={`flex flex-col items-center gap-0.5 ${inGroup ? "opacity-30" : "hover:brightness-125"}`}
                >
                  <ItemIcon item={item} size={52} />
                  <span className="line-clamp-2 text-center text-[10px] leading-tight text-muted">{item.name}</span>
                </button>
              );
            })}
            {filteredItems.length === 0 && <p className="col-span-5 text-sm text-muted">Không có item phù hợp.</p>}
          </div>
        </div>
      </section>

      {/* Skill */}
      <section className="space-y-4 rounded-lg border border-line bg-panel p-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">4. Thứ tự nâng kỹ năng</h2>
          <div className="flex gap-2">
            <button type="button" className="btn" disabled={!order.length} onClick={() => setOrder((o) => o.slice(0, -1))}>
              Hoàn tác
            </button>
            <button type="button" className="btn btn-danger" disabled={!order.length} onClick={() => setOrder([])}>
              Xoá hết
            </button>
          </div>
        </div>
        {!heroId ? (
          <p className="text-sm text-muted">Chọn tướng trước.</p>
        ) : (
          <>
            <p className="text-xs text-muted">
              Bấm skill theo thứ tự bạn nâng trong trận. Mỗi skill tối đa {MAX_STEPS_PER_ABILITY} lần (
              {STEP_LABELS.join(" → ")}).
            </p>
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: ABILITY_COUNT }, (_, s) => {
                const a = abilities[s];
                const full = counts[s] >= MAX_STEPS_PER_ABILITY;
                return (
                  <button
                    key={s}
                    type="button"
                    disabled={full}
                    onClick={() => addStep(s)}
                    className="btn h-auto py-2"
                  >
                    {a?.image && (
                      <Hover content={<AbilityTooltipCard ability={a} />} tapToOpen={false}>
                        <img src={img(a.image, 96)} alt="" className="h-7 w-7 object-contain" />
                      </Hover>
                    )}
                    <span className="text-left">
                      <span className="block">
                        {s + 1}. {a?.name ?? `Kỹ năng ${s + 1}`}
                      </span>
                      <span className="block text-[11px] text-muted">
                        {counts[s]}/{MAX_STEPS_PER_ABILITY}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
            <AbilityOrder abilities={abilities} order={order} />
          </>
        )}
      </section>

      {/* Thanh lưu */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ink/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-4 py-3">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
              className="h-4 w-4 accent-[var(--color-gold)]"
            />
            Công khai
          </label>
          {error && <span className="text-sm text-danger">{error}</span>}
          <div className="ml-auto flex gap-2">
            <button type="button" className="btn" onClick={() => router.push("/admin")}>
              Huỷ
            </button>
            <button type="button" className="btn btn-primary" disabled={pending} onClick={onSave}>
              {pending ? "Đang lưu…" : "Lưu build"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
