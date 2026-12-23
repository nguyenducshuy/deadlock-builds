"use client";

import Link from "next/link";
import { useState } from "react";
import { Hover } from "@/components/Hover";
import { HoverLink } from "@/components/HoverLink";
import { ItemIcon } from "@/components/ItemIcon";
import { img } from "@/lib/img";
import type { Change, ChangeKind, Entity, GeneralTopic, Patch, PatchSummary } from "@/lib/patches";
import { KIND, ago, viDate } from "./style";

/** "A → B" và % thay đổi */
function Delta({ c, color }: { c: Change; color: string }) {
  if (!c.to) return null;
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-black/30 px-1.5 py-0.5 text-xs font-bold tabular-nums ring-1 ring-white/5">
      {c.from && (
        <>
          <span className="text-text/50">{c.from}</span>
          <span className="text-text/35">→</span>
        </>
      )}
      <span style={{ color }}>{c.to}</span>
      {c.pct != null && Math.abs(c.pct) >= 0.5 && Number.isFinite(c.pct) && (
        <span className="font-semibold text-text/45">
          {c.pct > 0 ? "+" : "−"}
          {Math.abs(c.pct) >= 10 ? Math.round(Math.abs(c.pct)) : Math.abs(c.pct).toFixed(1).replace(".0", "")}%
        </span>
      )}
    </span>
  );
}

function Row({ c, en, neutral = false }: { c: Change; en: boolean; neutral?: boolean }) {
  const k = KIND[c.kind];
  const color = neutral && c.kind !== "fix" ? "var(--color-text)" : k.color;
  const plain = neutral && c.kind !== "fix";
  const tone = plain ? "var(--color-muted)" : k.color;
  return (
    <li className="flex items-start gap-2.5 rounded-lg bg-white/[0.025] px-2 py-2 text-[13px] leading-snug text-text/85 ring-1 ring-white/[0.04]">
      {/* Icon chỉ số + dấu tăng / giảm ở góc */}
      <span
        className="relative mt-px grid h-8 w-8 shrink-0 place-items-center rounded-md ring-1"
        style={{ background: `color-mix(in oklab, ${tone} 16%, transparent)`, ["--tw-ring-color" as string]: `color-mix(in oklab, ${tone} 35%, transparent)` }}
        title={k.label}
        aria-label={k.label}
      >
        {c.icon ? (
          <img src={c.icon} alt="" className="h-5 w-5 object-contain" loading="lazy" />
        ) : (
          <span className="text-sm font-bold" style={{ color: tone }}>
            {plain ? "•" : k.sym}
          </span>
        )}
        {c.icon && !plain && (
          <span className="absolute -bottom-1 -right-1 grid h-3.5 w-3.5 place-items-center rounded-full bg-[#151817] text-[8px] leading-none" style={{ color: tone }}>
            {k.sym}
          </span>
        )}
      </span>
      <div className="min-w-0 flex-1 self-center">
        <div className="flex flex-wrap items-start justify-between gap-x-2 gap-y-1">
          <span className="min-w-0 flex-1 basis-56">
            {c.tier && <span className="mr-1.5 rounded bg-white/10 px-1 py-px text-[10px] font-bold text-text/80">{c.tier}</span>}
            {en ? c.en : c.vi}
          </span>
          <Delta c={c} color={color} />
        </div>
        {(en ? c.notesEn : c.notes).map((n, i) => (
          <p key={i} className="mt-1 border-l-2 border-white/10 pl-2 text-xs text-text/50">
            {n}
          </p>
        ))}
      </div>
    </li>
  );
}

/** Các nhóm thay đổi của một tướng / trang bị (theo kỹ năng) — dùng ở trang Cập nhật và tab Cập nhật của tướng */
export function EntityGroups({ e, en, className = "" }: { e: Entity; en: boolean; className?: string }) {
  return (
    <div className={`space-y-3 ${className}`}>
      {e.groups.map((g, i) => (
        <div key={i}>
          {g.label ? (
            <div className="mb-1.5 flex items-center gap-2">
              {g.icon && (
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-b from-[#2b4a40] to-[#13221d] ring-1 ring-white/15">
                  <img src={img(g.icon, 64)} alt="" className="h-6 w-6 object-contain" loading="lazy" />
                </span>
              )}
              <div className="min-w-0">
                {g.slot && <div className="text-[10px] font-bold uppercase tracking-wider text-gold/80">{g.slot === 4 ? "Kỹ năng 4 · Tối thượng" : `Kỹ năng ${g.slot}`}</div>}
                <div className="truncate text-sm font-bold leading-tight text-white/90">{g.label}</div>
              </div>
            </div>
          ) : (
            e.type === "hero" && e.groups.length > 1 && <div className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-text/50">Chỉ số tướng</div>
          )}
          <ul className="space-y-1">
            {g.changes.map((c, j) => (
              <Row key={j} c={c} en={en} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function EntityCard({ e, en }: { e: Entity; en: boolean }) {
  const k = KIND[e.verdict];
  return (
    <article className="mb-3 break-inside-avoid rounded-xl border border-white/[0.07] bg-black/20 p-3">
      <header className="flex items-center gap-2.5">
        {e.type === "item" ? (
          <ItemIcon item={e.item} size={40} />
        ) : (
          e.image && <img src={img(e.image, 96)} alt="" className="h-10 w-10 rounded-lg object-cover ring-2" style={{ ["--tw-ring-color" as string]: k.color }} loading="lazy" />
        )}
        <div className="min-w-0 flex-1">
          <div className="truncate font-display text-base leading-tight text-white">{e.name}</div>
          <div className="flex items-center gap-2 text-[11px]">
            {e.buffs > 0 && <span className="font-bold text-patch-buff">▲ {e.buffs}</span>}
            {e.nerfs > 0 && <span className="font-bold text-patch-nerf">▼ {e.nerfs}</span>}
            {e.sub && <span className="truncate text-text/45">{e.sub}</span>}
          </div>
        </div>
        {e.type === "hero" && (
          <HoverLink href={e.href} className="shrink-0 rounded-md px-2 py-1 text-xs font-semibold text-gold hover:bg-gold/10">
            Build →
          </HoverLink>
        )}
      </header>
      <EntityGroups e={e} en={en} className="mt-3" />
    </article>
  );
}

const SECTIONS: { id: ChangeKind; title: string }[] = [
  { id: "nerf", title: "Giảm sức mạnh" },
  { id: "adjust", title: "Điều chỉnh" },
  { id: "buff", title: "Tăng sức mạnh" },
  { id: "fix", title: "Sửa lỗi & hiển thị" },
];

/** Ô gọn: icon + tên + số dòng tăng / giảm; rê chuột (hoặc chạm) hiện bảng thay đổi như tooltip */
function Tile({ e, en }: { e: Entity; en: boolean }) {
  const k = KIND[e.verdict];
  return (
    <Hover
      className="inline-flex"
      pinnable
      // Góc trên phải ô đã có huy hiệu +/− → nút ghim đặt góc trên trái
      pinClassName="left-0 top-0"
      content={
        // pr-8 ở header: chừa chỗ cho nút ✕ khi ghim, không che nút "Build →"
        <div className="w-[min(440px,calc(100vw-24px))] rounded-xl bg-[#151817] shadow-2xl ring-1 ring-white/15 [&>article]:mb-0 [&_header]:pr-8">
          <EntityCard e={e} en={en} />
        </div>
      }
    >
      <span
        tabIndex={0}
        aria-label={`${e.name}: ${e.buffs} tăng, ${e.nerfs} giảm`}
        className="group flex w-[76px] cursor-default flex-col items-center gap-1 rounded-lg p-1 transition hover:bg-white/[0.05] sm:w-[84px]"
      >
        <span className="relative">
          <span
            className="grid h-14 w-14 place-items-center overflow-hidden rounded-lg bg-black/40 ring-2 transition group-hover:brightness-110 sm:h-16 sm:w-16"
            style={{ ["--tw-ring-color" as string]: k.color }}
          >
            {e.image && (
              <img
                src={img(e.image, 128)}
                alt=""
                loading="lazy"
                className={e.type === "item" ? "h-[72%] w-[72%] object-contain" : "h-full w-full object-cover"}
              />
            )}
          </span>
          <span className="absolute -right-1.5 -top-1.5 flex gap-0.5">
            {e.buffs > 0 && <span className="rounded bg-patch-buff-bg px-1 text-[10px] font-black leading-4 text-white">+{e.buffs}</span>}
            {e.nerfs > 0 && <span className="rounded bg-patch-nerf-bg px-1 text-[10px] font-black leading-4 text-white">−{e.nerfs}</span>}
          </span>
        </span>
        <span className="line-clamp-2 text-center text-[11px] font-semibold leading-tight text-text/85">{e.name}</span>
      </span>
    </Hover>
  );
}

function Section({ id, title, list, en }: { id: ChangeKind; title: string; list: Entity[]; en: boolean }) {
  const k = KIND[id];
  const heroes = list.filter((e) => e.type === "hero").length;
  const items = list.length - heroes;
  const [all, setAll] = useState(false);
  return (
    <section id={`muc-${id}`} className="scroll-mt-32 overflow-hidden rounded-2xl border border-white/[0.08] bg-panel/70">
      <h2
        className="flex items-center gap-2 border-b px-3 py-2.5 font-display text-base uppercase tracking-wide sm:px-4 sm:text-lg"
        style={{ color: k.color, borderColor: `color-mix(in srgb, ${k.color} 20%, transparent)`, background: `linear-gradient(90deg, color-mix(in srgb, ${k.color} 15%, transparent), transparent 70%)` }}
      >
        <span className="text-sm">{k.sym}</span>
        <span className="truncate">{title}</span>
        <span className="ml-auto hidden font-sans text-xs font-semibold normal-case tracking-normal text-text/50 sm:inline">
          {[heroes && `${heroes} tướng`, items && `${items} trang bị`].filter(Boolean).join(" · ")}
        </span>
        <button
          type="button"
          onClick={() => setAll((v) => !v)}
          className="ml-auto h-7 shrink-0 whitespace-nowrap rounded-md px-2 sm:ml-0 font-sans text-xs font-semibold normal-case tracking-normal text-text/60 ring-1 ring-inset ring-white/10 hover:text-white"
        >
          {all ? "Thu gọn" : "Xem hết"}
        </button>
      </h2>
      {all ? (
        <div className="columns-1 gap-3 p-3 md:columns-2 xl:columns-3">
          {list.map((e) => (
            <EntityCard key={e.key} e={e} en={en} />
          ))}
        </div>
      ) : (
        <div className="flex flex-wrap gap-1.5 p-3">
          {list.map((e) => (
            <Tile key={e.key} e={e} en={en} />
          ))}
        </div>
      )}
    </section>
  );
}

function General({ topics, en }: { topics: GeneralTopic[]; en: boolean }) {
  return (
    <section className="space-y-3">
      <h2 className="font-display text-2xl text-white">Thay đổi chung</h2>
      <div className="columns-1 gap-3 lg:columns-2">
        {topics.map((t) => (
          <article key={t.key} className="mb-3 break-inside-avoid rounded-xl border border-white/[0.07] bg-panel/70 p-4">
            <h3 className="mb-1 flex items-baseline justify-between font-display text-base uppercase tracking-wide text-gold">
              {t.label}
              <span className="font-sans text-xs font-normal normal-case tracking-normal text-text/40">{t.changes.length}</span>
            </h3>
            <ul className="divide-y divide-white/[0.04]">
              {t.changes.map((c, i) => (
                <Row key={i} c={c} en={en} neutral />
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Nav({ p, dir }: { p: PatchSummary | null; dir: "older" | "newer" }) {
  if (!p) return <span />;
  return (
    <Link
      href={`/patches/${p.slug}`}
      className={`group flex min-w-0 flex-col rounded-xl border border-white/[0.07] bg-panel/70 px-4 py-3 hover:border-white/15 ${dir === "newer" ? "items-end text-right" : ""}`}
    >
      <span className="text-[11px] uppercase tracking-wider text-text/45">{dir === "older" ? "← Bản trước" : "Bản sau →"}</span>
      <span className="truncate text-sm font-semibold text-white group-hover:text-gold">{p.title}</span>
    </Link>
  );
}

export function PatchView({ patch, newer, older }: { patch: Patch; newer: PatchSummary | null; older: PatchSummary | null }) {
  const [en, setEn] = useState(false);
  const groups = SECTIONS.map((s) => ({
    ...s,
    list: patch.entities
      .filter((e) => e.verdict === s.id)
      // Tướng trước, rồi trang bị; mỗi nhóm theo tên
      .sort((a, b) => (a.type === b.type ? a.name.localeCompare(b.name) : a.type === "hero" ? -1 : 1)),
  })).filter((s) => s.list.length);
  const hasChanges = groups.length > 0 || patch.generalTopics.length > 0;

  return (
    <div className="space-y-6">
      <nav className="text-sm text-text/50">
        <Link href="/patches" className="hover:text-gold">
          Cập nhật
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-text/80">{patch.title}</span>
      </nav>

      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-text/50">
            {viDate(patch.date)} · <span suppressHydrationWarning>{ago(patch.date)}</span>
            {patch.kind === "big" && <span className="ml-2 rounded bg-gold px-1.5 py-0.5 text-[10px] font-bold text-on-gold">Bản lớn</span>}
          </p>
          <h1 className="mt-1 font-display text-3xl text-white sm:text-4xl">{patch.title}</h1>
          {groups.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {groups.map((g) => (
                <a
                  key={g.id}
                  href={`#muc-${g.id}`}
                  className="rounded-lg px-3 py-1.5 text-sm font-bold ring-1 ring-inset transition hover:brightness-125"
                  style={{ color: KIND[g.id].color, background: `color-mix(in srgb, ${KIND[g.id].color} 8%, transparent)`, ["--tw-ring-color" as string]: `color-mix(in srgb, ${KIND[g.id].color} 25%, transparent)` }}
                >
                  {KIND[g.id].sym} {g.list.length} {KIND[g.id].short.toLowerCase()}
                </a>
              ))}
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          {(hasChanges || patch.article.some((b) => b.t !== "img" && b.en)) && (
            <button
              type="button"
              onClick={() => setEn((v) => !v)}
              aria-pressed={en}
              className={`rounded-lg px-3 py-1.5 text-sm font-semibold ring-1 ring-inset transition ${en ? "bg-gold text-on-gold ring-gold" : "text-text/70 ring-white/10 hover:text-white"}`}
            >
              Câu gốc tiếng Anh
            </button>
          )}
          <a href={patch.link} target="_blank" rel="noreferrer" className="rounded-lg px-3 py-1.5 text-sm font-semibold text-text/70 ring-1 ring-inset ring-white/10 hover:text-white">
            Steam ↗
          </a>
        </div>
      </header>

      {patch.article.length > 0 && (
        <article className="max-w-3xl space-y-3 text-[15px] leading-relaxed text-text/80">
          {patch.article.map((b, i) =>
            b.t === "img" ? (
              <img key={i} src={b.src} alt="" className="w-full rounded-xl" loading="lazy" />
            ) : b.t === "h" ? (
              <h2 key={i} className="pt-2 font-display text-xl text-white">
                {(en && b.en) || b.text}
              </h2>
            ) : b.t === "li" ? (
              <p key={i} className="pl-4 before:-ml-4 before:mr-2 before:text-gold before:content-['•']">
                {(en && b.en) || b.text}
              </p>
            ) : (
              <p key={i}>{(en && b.en) || b.text}</p>
            ),
          )}
        </article>
      )}

      {groups.map((g) => (
        <Section key={g.id} id={g.id} title={g.title} list={g.list} en={en} />
      ))}

      {patch.generalTopics.length > 0 && <General topics={patch.generalTopics} en={en} />}

      {hasChanges && (
        <p className="text-xs text-text/40">Tăng / giảm sức mạnh được xếp tự động theo câu chữ ghi chú; câu có cả hai chiều được tính là điều chỉnh.</p>
      )}

      <div className="grid grid-cols-2 gap-3">
        <Nav p={older} dir="older" />
        <Nav p={newer} dir="newer" />
      </div>
    </div>
  );
}
