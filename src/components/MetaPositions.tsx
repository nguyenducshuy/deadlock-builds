"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { HERO_POSITIONS, POSITIONS, ROLE_GROUPS, type Pos } from "@/data/vi-tri-tuong";
import { img } from "@/lib/img";
import type { MetaHero } from "@/lib/meta";

const key = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const COLOR = Object.fromEntries(POSITIONS.map((p) => [p.pos, p.color])) as Record<Pos, string>;

/** Ô số vị trí: đặc = vị trí chính, viền = vị trí linh hoạt */
function Num({ pos, solid, dim }: { pos: Pos; solid?: boolean; dim?: boolean }) {
  const c = COLOR[pos];
  return (
    <span
      className={`grid h-7 w-7 place-items-center rounded-md font-display text-base leading-none tabular-nums transition-opacity ${dim ? "opacity-30" : ""}`}
      style={solid ? { background: c, color: "#14171a" } : { boxShadow: `inset 0 0 0 2px ${c}`, color: c }}
    >
      {pos}
    </span>
  );
}

function FarmPriority({ heroes }: { heroes: MetaHero[] }) {
  const [pick, setPick] = useState<Pos | null>(null);
  const byName = useMemo(() => new Map(heroes.map((h) => [key(h.name), h])), [heroes]);

  const list = useMemo(() => {
    const all = HERO_POSITIONS.map((r) => ({ ...r, hero: byName.get(key(r.name)) }));
    if (!pick) return all;
    // Lọc theo vị trí: tướng có vị trí chính đứng trước, rồi tới linh hoạt theo thứ tự ưu tiên
    const rank = (r: (typeof all)[number]) => (r.core === pick ? 0 : 1 + r.flex.indexOf(pick));
    return all.filter((r) => r.core === pick || r.flex.includes(pick)).sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
  }, [byName, pick]);

  return (
    <div className="space-y-4">
      <p className="text-sm text-text/60">
        Số vị trí là độ ưu tiên farm: <b className="text-white">1</b> cao nhất, <b className="text-white">6</b> thấp nhất. Ô đặc là vị trí chính, ô viền là vị trí có thể chơi thay. Chỉ là
        gợi ý, đổi theo trận. Bấm một vị trí để lọc tướng.
      </p>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">
        {POSITIONS.map((p) => {
          const on = pick === p.pos;
          return (
            <button
              key={p.pos}
              type="button"
              aria-pressed={on}
              onClick={() => setPick(on ? null : p.pos)}
              className={`rounded-xl p-3 text-left text-[#14171a] transition ${pick && !on ? "opacity-45 hover:opacity-80" : ""} ${on ? "ring-2 ring-white" : ""}`}
              style={{ background: p.color }}
            >
              <span className="flex items-baseline gap-2">
                <span className="font-display text-3xl leading-none">{p.pos}</span>
                <span className="min-w-0">
                  <span className="block text-sm font-black uppercase leading-tight">{p.name}</span>
                  <span className="block text-[10.5px] font-semibold uppercase tracking-wide opacity-60">{p.en}</span>
                </span>
              </span>
              <span className="mt-1.5 block text-[11.5px] leading-snug opacity-80">{p.desc}</span>
            </button>
          );
        })}
      </div>

      {pick && (
        <p className="text-sm text-text/60">
          {list.length} tướng chơi được vị trí <b style={{ color: COLOR[pick] }}>{pick}</b> ·{" "}
          <button type="button" className="underline hover:text-white" onClick={() => setPick(null)}>
            Bỏ lọc
          </button>
        </p>
      )}

      <ul className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((r) => {
          const face = r.hero ? img(r.hero.icon ?? r.hero.card, 96, 75) : null;
          const body = (
            <>
              <span className="h-11 w-11 shrink-0 overflow-hidden rounded-md bg-white/5">
                {face && <img src={face} alt="" loading="lazy" className="h-full w-full object-cover object-top" />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-bold text-white">{r.hero?.name ?? r.name}</span>
                <span className="mt-1 flex items-center gap-1.5">
                  <span className="text-[9.5px] font-bold uppercase tracking-wider text-text/45">Chính</span>
                  <Num pos={r.core} solid dim={pick != null && pick !== r.core} />
                  <span className="ml-1.5 text-[9.5px] font-bold uppercase tracking-wider text-text/45">Linh hoạt</span>
                  {r.flex.map((f) => (
                    <Num key={f} pos={f} dim={pick != null && pick !== f} />
                  ))}
                </span>
              </span>
            </>
          );
          const cls = "flex items-center gap-3 rounded-lg border-l-[3px] bg-white/[0.04] py-2 pl-2.5 pr-3 ring-1 ring-white/[0.06]";
          return (
            <li key={r.name}>
              {r.hero ? (
                <Link href={r.hero.href} className={`${cls} transition hover:bg-white/[0.08]`} style={{ borderLeftColor: COLOR[r.core] }}>
                  {body}
                </Link>
              ) : (
                <div className={cls} style={{ borderLeftColor: COLOR[r.core] }}>
                  {body}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Chế độ xem thứ hai: ảnh "Position & Roles", tướng xếp theo nhóm vai trò */
const count = (added: boolean) =>
  ROLE_GROUPS.flatMap((r) => r.rows.flatMap((w) => w.groups)).reduce((n, g) => n + (Boolean(g.added) === added ? g.heroes.length : 0), 0);

function RoleGroups({ heroes }: { heroes: MetaHero[] }) {
  const byName = useMemo(() => new Map(heroes.map((h) => [key(h.name), h])), [heroes]);

  const Face = ({ name }: { name: string }) => {
    const h = byName.get(key(name));
    const src = h ? img(h.icon ?? h.card, 96, 75) : null;
    const face = (
      <span className="block h-14 w-14 overflow-hidden rounded-lg bg-white/5 ring-1 ring-white/10 transition group-hover:ring-2 group-hover:ring-gold sm:h-16 sm:w-16">
        {src && <img src={src} alt="" loading="lazy" className="h-full w-full object-cover object-top" />}
      </span>
    );
    const label = <span className="mt-1 block w-14 text-center text-[11px] leading-tight text-text/70 group-hover:text-white sm:w-16">{h?.name ?? name}</span>;
    return h ? (
      <Link href={h.href} title={h.name} className="group block">
        {face}
        {label}
      </Link>
    ) : (
      <span className="group block">
        {face}
        {label}
      </span>
    );
  };

  return (
    <div className="space-y-3">
      <p className="text-sm text-text/60">
        Cách chia này đánh số khác bảng ưu tiên farm: <b className="text-white">3</b> là tempo carry, <b className="text-white">4</b> là playmaker, <b className="text-white">5</b> là tuyến
        đầu, <b className="text-white">6</b> là hỗ trợ. Ảnh gốc chỉ có {count(false)} tướng; {count(true)} tướng còn lại nằm trong khung <span className="text-text/80 underline decoration-dashed underline-offset-2">viền đứt</span> là tự xếp theo bảng ưu tiên farm, không có trong ảnh.
      </p>
      {ROLE_GROUPS.map((r) => (
        <section key={r.pos} className="grid gap-3 rounded-2xl bg-white/[0.03] p-4 ring-1 ring-white/[0.06] md:grid-cols-[200px_1fr]">
          <div>
            <p className="text-sm font-bold text-text/60">Vị trí {r.pos}</p>
            <p className="font-display text-3xl leading-tight text-gold">{r.name}</p>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-text/40">{r.en}</p>
          </div>
          <div className="min-w-0 space-y-3">
            <p className="rounded-lg border border-gold/50 px-3 py-2 text-[13px] leading-snug text-text/85">{r.desc}</p>
            {r.rows.map((row, i) => (
              <div key={i} className="flex flex-wrap items-end gap-x-3 gap-y-2">
                {row.label && <span className="w-24 shrink-0 self-center font-display text-lg text-gold/90">{row.label}</span>}
                {row.groups.map((g, j) => (
                  <div
                    key={j}
                    title={g.added ? "Không có trong ảnh gốc, tự xếp theo bảng ưu tiên farm" : undefined}
                    className={g.added ? "rounded-xl border border-dashed border-white/30 px-2 pb-1.5 pt-1.5" : g.label ? "rounded-xl bg-white/[0.05] px-2.5 pb-2 pt-1 ring-1 ring-white/[0.06]" : ""}
                  >
                    {g.label && <p className="mb-1 text-center text-[11px] font-bold uppercase tracking-wider text-gold/80">{g.label}</p>}
                    <div className="flex flex-wrap gap-2">
                      {g.heroes.map((n) => (
                        <Face key={n} name={n} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

const VIEWS = [
  { id: "farm", label: "Ưu tiên farm", hint: "6 vị trí · chính và linh hoạt" },
  { id: "nhom", label: "Nhóm vai trò", hint: "Carry, tempo, playmaker…" },
] as const;

export function MetaPositions({ heroes }: { heroes: MetaHero[] }) {
  const [view, setView] = useState<(typeof VIEWS)[number]["id"]>("farm");
  return (
    <div className="space-y-4">
      <div role="radiogroup" aria-label="Chế độ xem" className="inline-flex rounded-xl bg-white/[0.04] p-1 ring-1 ring-white/[0.08]">
        {VIEWS.map((v) => (
          <button
            key={v.id}
            type="button"
            role="radio"
            aria-checked={view === v.id}
            onClick={() => setView(v.id)}
            className={`rounded-lg px-3 py-1.5 text-left transition ${view === v.id ? "bg-gold text-[#14171a]" : "text-text/70 hover:text-white"}`}
          >
            <span className="block text-sm font-bold">{v.label}</span>
            <span className={`hidden text-[10.5px] sm:block ${view === v.id ? "opacity-70" : "text-text/45"}`}>{v.hint}</span>
          </button>
        ))}
      </div>
      {view === "farm" ? <FarmPriority heroes={heroes} /> : <RoleGroups heroes={heroes} />}
    </div>
  );
}
