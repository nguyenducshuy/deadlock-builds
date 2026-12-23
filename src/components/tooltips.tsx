import BUILDUP from "@/data/buildup.json";
import { img } from "@/lib/img";
import type { AbilityRef, AbilityTooltip, Item, ItemUsage, Slot, Stat } from "@/lib/types";

/**
 * Thẻ tooltip mô phỏng giao diện trong game (đối chiếu ảnh chụp game tiếng Việt).
 * - Trang bị: cả thẻ nhuộm màu theo nhóm (Phép tím, Vũ Khí cam, Phòng Thủ xanh), ô thông số cùng tông.
 * - Kỹ năng: nền xám đậm, ô sát thương phép tím, ô khác xám; 3 ô nâng cấp tách bên dưới.
 * Thuần hiển thị (không hook), dùng được ở cả server lẫn client.
 */

// ---------------- Biểu tượng ----------------

export function SoulIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M12 2 4 12l8 10 8-10L12 2Z" fill="currentColor" opacity=".35" />
      <path d="M12 6.5 7.6 12 12 17.5 16.4 12 12 6.5Z" fill="currentColor" />
    </svg>
  );
}

function ClockIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" strokeLinecap="round" />
    </svg>
  );
}

function BoltIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" fill="currentColor" />
    </svg>
  );
}

function RechargeIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
      <path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v4h-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function StarIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9L12 2.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
      />
    </svg>
  );
}

function PropIcon({ src, className = "h-4 w-4" }: { src: string | null; className?: string }) {
  if (!src) return null;
  return <img src={src} alt="" className={`${className} shrink-0 object-contain`} />;
}

function Html({ html, className = "" }: { html: string; className?: string }) {
  if (!html) return null;
  return <div className={`tt-desc ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

/** "-16%" → dấu + số to, đơn vị nhỏ và nhạt như trong game */
function Value({ v, unitClass = "text-[0.72em] opacity-75" }: { v: string; unitClass?: string }) {
  const m = /^([+-]?)([\d.,]+)(.*)$/.exec(v);
  if (!m) return <>{v}</>;
  return (
    <>
      {m[1]}
      {m[2]}
      {m[3] && <span className={unitClass}>{m[3]}</span>}
    </>
  );
}

// ---------------- Bảng màu ----------------

type Palette = {
  edge: string;
  head: string;
  body: string;
  box: string;
  bar: string;
  row: string;
  label: string;
};

/** Màu theo đúng tông trong game cho từng nhóm trang bị */
const ITEM_PALETTE: Record<Slot, Palette> = {
  spirit: {
    edge: "border-[#9b80d6]/60",
    head: "bg-[linear-gradient(135deg,#7c62b4,#5f4793)]",
    body: "bg-[#54447a]",
    box: "bg-[#463868] ring-[#a48ce0]/25",
    bar: "bg-[#2e2447]",
    row: "bg-[#463868]",
    label: "text-[#e9e1ff]",
  },
  weapon: {
    edge: "border-[#e0a060]/60",
    head: "bg-[linear-gradient(135deg,#c5762c,#9a561c)]",
    body: "bg-[#6f4627]",
    box: "bg-[#5d3a1f] ring-[#f0b57a]/25",
    bar: "bg-[#3d2512]",
    row: "bg-[#5d3a1f]",
    label: "text-[#ffe9d2]",
  },
  vitality: {
    edge: "border-[#9ad06c]/60",
    head: "bg-[linear-gradient(135deg,#6aa53f,#4d8530)]",
    body: "bg-[#41632c]",
    box: "bg-[#355424] ring-[#b4e08c]/25",
    bar: "bg-[#223817]",
    row: "bg-[#355424]",
    label: "text-[#e8f8d8]",
  },
};

/**
 * Ô thông số kỹ năng như trong game: ô có nhân theo Sức Mạnh Phép (★) màu tím đậm viền tím,
 * ô nhân theo Vũ Khí màu nâu cam, còn lại xám đậm.
 */
function abilityBox(s: Stat) {
  if (s.scale?.kind === "spirit") return "bg-[linear-gradient(180deg,#3a2b5e,#2c2148)] ring-[#7d64c4]/70";
  if (s.scale?.kind === "weapon") return "bg-[linear-gradient(180deg,#4a2e18,#3a2312)] ring-[#c98a4a]/60";
  return "bg-[#2a282e] ring-white/12";
}

/** Biểu tượng điểm kỹ năng (hình thoi viền) như ô nâng cấp trong game */
function AbilityPointIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden>
      <path d="M12 3 21 12 12 21 3 12Z" />
      <path d="M12 9 15 12 12 15 9 12Z" fill="currentColor" stroke="none" />
    </svg>
  );
}



// ---------------- Thông số ----------------

function StatBox({ s, box, label = "text-white/90" }: { s: Stat; box: string; label?: string }) {
  return (
    <div className={`relative flex min-h-[86px] flex-col items-center justify-center rounded px-2 py-3 text-center ring-1 ring-inset ${box}`}>
      {/* Hệ số như trong game: ngôi sao to ở góc trên phải, "× 1,5" nằm dưới bên trái ngôi sao */}
      {s.scale && (
        <span
          className={`absolute -top-1.5 right-0.5 flex items-end ${s.scale.kind === "spirit" ? "text-[#c9a8ff]" : "text-[#ffb36b]"}`}
          title={s.scale.kind === "spirit" ? "Nhân theo Sức Mạnh Phép" : "Nhân theo Sát Thương Vũ Khí"}
        >
          <span className="-mr-1 mb-[-6px] text-[14px] font-bold tabular-nums text-white/90 [text-shadow:0_1px_2px_#000]">×{s.scale.factor}</span>
          <StarIcon className="h-8 w-8 drop-shadow-[0_0_4px_rgba(160,120,255,0.55)]" />
        </span>
      )}
      <div className="flex items-center gap-2 text-[30px] font-bold leading-none text-white">
        <PropIcon src={s.icon} className="h-7 w-7" />
        {s.value && <Value v={s.value} />}
      </div>
      <div className={`mt-1.5 text-[14px] font-semibold leading-tight ${label}`}>{s.label}</div>
      {s.note && <div className="mt-0.5 text-[11px] leading-tight text-white/55">{s.note}</div>}
    </div>
  );
}

function StatLine({ s, label = "text-white/80" }: { s: Stat; label?: string }) {
  return (
    <div className="flex items-baseline gap-1.5 text-[15px] leading-tight">
      {/* Icon canh theo dòng đầu: nhãn dài xuống dòng (kể cả ở ô bên cạnh) thì icon không tụt xuống giữa */}
      <PropIcon src={s.icon} className="mt-[2.4px] h-3.5 w-3.5 self-start opacity-80" />
      <span className="font-bold text-white">
        <Value v={s.value} />
      </span>
      <span className={label}>
        {s.label}
        {s.note && <span className="block text-[11px] leading-snug text-white/50">{s.note}</span>}
      </span>
    </div>
  );
}

function BoxGrid({ list, box, label }: { list: Stat[]; box: (s: Stat) => string; label?: string }) {
  if (!list.length) return null;
  const cols = list.length >= 3 ? "grid-cols-3" : list.length === 2 ? "grid-cols-2" : "grid-cols-1";
  return (
    <div className={`grid gap-1 ${cols}`}>
      {list.map((s) => (
        <StatBox key={s.key} s={s} box={box(s)} label={label} />
      ))}
    </div>
  );
}

function RowGrid({ list, bg, label }: { list: Stat[]; bg: string; label?: string }) {
  if (!list.length) return null;
  return (
    <div className={`grid grid-cols-2 gap-x-4 gap-y-2 rounded px-3.5 py-2.5 ${bg}`}>
      {list.map((s) => (
        <StatLine key={s.key} s={s} label={label} />
      ))}
    </div>
  );
}

function SectionTitle({ children, className = "text-white/60" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mb-1.5 text-[11px] font-bold uppercase tracking-[0.12em] ${className}`}>{children}</div>;
}

// ---------------- Trang bị ----------------

/** `tree`: cây nâng cấp (UpgradeTree) thay cho hai mục "Cần có / Nâng cấp thành" */
/**
 * Trang bị tích dần (Silencer, Toxic Bullets…): game đổi % tích dần mỗi viên theo vũ khí của từng tướng, API chỉ có số gốc.
 * Có tướng đang xem (trang tướng, bảng build) → thay bằng số của đúng tướng đó (bảng wiki, src/data/buildup.json),
 * kèm số phát để kích hoạt và số giây ở tốc độ bắn gốc (trang bị tốc độ bắn về sau làm nhanh hơn).
 */
function withHeroBuildup(t: Item["tooltip"], cls: string, hero: string | null | undefined): Item["tooltip"] {
  const row = hero ? (BUILDUP.items as Record<string, Record<string, { pct: number; bullets: number; shots: number }>>)[cls]?.[hero] : undefined;
  if (!t || !row || !hero) return t;
  const sps = (BUILDUP.heroes as Record<string, { sps: number }>)[hero]?.sps;
  const secs = sps ? row.shots / sps : null;
  const fix = (st: Stat): Stat =>
    st.key !== "BuildUpPerShot"
      ? st
      : {
          ...st,
          value: `${row.pct.toLocaleString("vi-VN")}%`,
          label: row.bullets > 1 ? `Tích Dần Mỗi Viên (${row.bullets} viên/phát)` : "Tích Dần Mỗi Viên",
          note: `${hero}: ${row.shots} phát để kích hoạt${secs ? ` · ~${secs.toLocaleString("vi-VN", { maximumFractionDigits: 1 })}s ở tốc độ bắn gốc` : ""}`,
        };
  return { ...t, blocks: t.blocks.map((b) => ({ ...b, important: b.important.map(fix), basic: b.basic.map(fix) })) };
}

export function ItemTooltipCard({ item, tree, hero }: { item: Item; tree?: React.ReactNode; hero?: string | null }) {
  const t = withHeroBuildup(item.tooltip, item.className, hero);
  const p = ITEM_PALETTE[item.slot ?? "weapon"];
  const innate = t?.blocks.filter((b) => b.kind === "innate") ?? [];
  const sections = t?.blocks.filter((b) => b.kind !== "innate") ?? [];

  return (
    <div className={`w-[460px] max-w-[calc(100vw-16px)] overflow-hidden rounded-lg border-2 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.85)] ${p.edge} ${p.body}`}>
      {/* Đầu thẻ: tên + giá */}
      <div className={`relative px-5 pb-3.5 pt-4 ${p.head}`}>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_100%_0%,rgba(255,255,255,0.18),transparent_60%)]" />
        <div className="relative flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <div className="font-display text-[32px] leading-none text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.35)]">{item.name}</div>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
              {item.cost != null && (
                <span className="flex items-center gap-1 text-[20px] font-bold text-souls drop-shadow">
                  <SoulIcon className="h-4.5 w-4.5" />
                  {item.cost.toLocaleString("vi-VN")}
                </span>
              )}
              {item.nameAlt && <span className="text-[14px] font-semibold text-white/80">{item.nameAlt}</span>}
              {t?.imbue && (
                <span className="rounded-sm bg-black/35 px-2 py-0.5 text-[12px] font-black uppercase tracking-wide text-white">
                  Phù phép
                </span>
              )}
            </div>
          </div>
          {item.image && (
            <img src={img(item.image, 128)} alt="" className="h-16 w-16 shrink-0 object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)]" />
          )}
        </div>
      </div>

      <div className="space-y-3 p-3.5">
        {/* Chỉ số luôn có (innate) */}
        {innate.map((b, i) => (
          <div key={i} className="space-y-1.5">
            <BoxGrid list={b.important} box={() => p.box} label={p.label} />
            {b.basic.length > 0 && (
              <div className="space-y-1 px-1">
                {b.basic.map((s) => (
                  <StatLine key={s.key} s={s} label={p.label} />
                ))}
              </div>
            )}
            {b.html && <Html html={b.html} className="px-1 text-[15px]" />}
          </div>
        ))}

        {/* Kích Hoạt / Nội Tại */}
        {sections.map((b, i) => (
          <div key={i} className="overflow-hidden rounded">
            <div className={`flex items-center justify-between px-3.5 py-2 ${p.bar}`}>
              <span className="text-[17px] font-bold text-white">{b.kind === "active" ? "Kích Hoạt" : "Nội Tại"}</span>
              {b.cooldown && (
                <span className="flex items-center gap-1.5 rounded bg-black/60 px-2.5 py-1 text-[16px] font-bold text-white">
                  <ClockIcon />
                  <Value v={b.cooldown} />
                </span>
              )}
            </div>
            <div className="space-y-2.5 bg-black/10 p-3">
              <Html html={b.html} className="text-[15.5px] leading-relaxed" />
              <BoxGrid list={b.important} box={() => p.box} label={p.label} />
              <RowGrid list={b.basic} bg={p.row} label={p.label} />
            </div>
          </div>
        ))}

        {!t && <p className="text-[15px] text-white/80">{item.description}</p>}

        {t && (
          <>
            {t.imbue && (
              <p className="text-[14px] italic text-white/75">
                Phù phép: khi mua, chọn một kỹ năng để nhận hiệu ứng cường hoá của trang bị này.
              </p>
            )}
            {t.disables.length > 0 && <Disables list={t.disables} bar={p.bar} />}
            {item.usage && <Usage usage={item.usage} />}
            <MoreStats title="Thông số khác" list={t.extras} label={p.label} />
            {tree ? (
              // Cây nâng cấp trong khung y như ô chỉ số chính
              <div className={`rounded px-2 py-3 ring-1 ring-inset ${p.box}`}>{tree}</div>
            ) : (
              <>
                {t.components.length > 0 && <Related title="Cần có" items={t.components} bar={p.bar} />}
                {t.upgradesTo.length > 0 && <Related title="Nâng cấp thành" items={t.upgradesTo} bar={p.bar} />}
              </>
            )}
            {t.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {t.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-black/25 px-2.5 py-0.5 text-[12px] font-semibold text-white/85">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function MoreStats({ title, list, label }: { title: string; list: Stat[]; label: string }) {
  if (!list.length) return null;
  return (
    <div>
      <SectionTitle>{title}</SectionTitle>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 px-0.5">
        {list.map((s) => (
          <StatLine key={s.key} s={s} label={label} />
        ))}
      </div>
    </div>
  );
}

/** "MOVEMENT ABILITIES DISABLED" trong game */
function Disables({ list, bar }: { list: AbilityRef[]; bar: string }) {
  return (
    <div>
      <SectionTitle className="text-white/75">Vô hiệu kỹ năng di chuyển ({list.length}):</SectionTitle>
      <div className={`flex flex-wrap gap-1 rounded p-2 ${bar}`}>
        {list.map((a) => (
          <span
            key={`${a.hero}-${a.name}`}
            title={`${a.name} (${a.hero})`}
            className="grid h-8 w-8 place-items-center rounded bg-black/40 ring-1 ring-white/10"
          >
            {a.image && <img src={img(a.image, 64)} alt={a.name} className="h-6 w-6 object-contain" />}
          </span>
        ))}
      </div>
    </div>
  );
}

/** "Được mua giữa trận trong X% số trận" */
function Usage({ usage }: { usage: ItemUsage }) {
  return (
    <p className="text-[15px] font-semibold italic text-souls drop-shadow">
      Được mua trong {usage.pick} số trận{usage.scope ? ` ${usage.scope}` : ""}{usage.games && ` (${usage.games})`} · thắng {usage.win}
      {usage.winNo && <> · không mua: thắng {usage.winNo}</>}
      {(usage.buy || usage.sold) && (
        <span className="mt-0.5 block text-[14px] not-italic text-souls/85">
          {usage.buy && <>Mua trung bình ở phút {usage.buy}</>}
          {usage.buy && usage.sold && " · "}
          {usage.sold && (
            <>
              Bán ở {usage.sold} số trận{usage.sell && <> (trung bình ở phút {usage.sell})</>}, không tính lần ghép lên đồ lớn
            </>
          )}
        </span>
      )}
    </p>
  );
}

function Related({ title, items, bar }: { title: string; items: { name: string; image: string | null }[]; bar: string }) {
  return (
    <div className="overflow-hidden rounded">
      <div className={`px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.1em] text-white/80 ${bar}`}>{title}:</div>
      <div className="flex flex-wrap gap-x-4 gap-y-1.5 bg-black/20 px-3.5 py-2">
        {items.map((r) => (
          <span key={r.name} className="flex items-center gap-2 text-[15px] font-bold text-white">
            <PropIcon src={img(r.image, 64) ?? null} className="h-6 w-6" />
            {r.name}
          </span>
        ))}
      </div>
    </div>
  );
}

// ---------------- Kỹ năng ----------------

type StatGroup = { title: string | null; stats: Stat[] };

/** Gom các nhóm có tiêu đề và đúng 1 ô liền nhau thành một cụm (hiển thị lưới 2 cột) */
function packGroups(groups: StatGroup[]): StatGroup[][] {
  const out: StatGroup[][] = [];
  const single = (g: StatGroup) => Boolean(g.title) && g.stats.length === 1;
  for (const g of groups) {
    const last = out[out.length - 1];
    if (last && single(g) && single(last[0])) last.push(g);
    else out.push([g]);
  }
  return out;
}

function Badge({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <span title={title} className="flex items-center gap-1.5 rounded bg-black/45 px-2.5 py-1 text-[16px] font-bold text-white ring-1 ring-inset ring-white/10">
      {children}
    </span>
  );
}

export function AbilityTooltipCard({
  ability,
  altOf,
}: {
  ability: Item;
  /** Tên kỹ năng chính khi đây là dạng thứ hai (Silver dạng sói) */
  altOf?: string;
}) {
  const t: AbilityTooltip | undefined = ability.abilityTooltip;
  return (
    <div className="w-[600px] max-w-[calc(100vw-16px)] space-y-1.5">
      <div className="overflow-hidden rounded-lg border-2 border-[#3f3b47] bg-[linear-gradient(180deg,#232129,#1a191e)] shadow-[0_24px_60px_-12px_rgba(0,0,0,0.9)]">
        <div className="space-y-3.5 p-5">
          {/* Tiêu đề + lượt dùng / hồi chiêu */}
          <div className="flex items-start gap-3">
            <div className="min-w-0 flex-1">
              <div className="font-display text-[32px] leading-none text-white">{ability.name}</div>
              <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[13px] text-white/55">
                {t?.kind && <span className="font-bold uppercase tracking-wide text-[#7ff0c8]">{t.kind}</span>}
                {altOf && (
                  <span className="rounded bg-[#c98a4a]/20 px-1.5 py-0.5 font-bold text-[#ffc58a]">Dạng biến hình · thay cho {altOf}</span>
                )}
                {ability.nameAlt && <span>{ability.nameAlt}</span>}
              </div>
            </div>
            {t && (t.charges || t.cooldown) && (
              <div className="flex flex-col items-end gap-1">
                {t.charges && (
                  <div className="flex gap-1">
                    <Badge title="Lượt dùng">
                      <BoltIcon />
                      {t.charges}
                    </Badge>
                    {t.chargeCooldown && (
                      <Badge title="Thời gian giữa các lượt">
                        <RechargeIcon />
                        <Value v={t.chargeCooldown} />
                      </Badge>
                    )}
                  </div>
                )}
                {t.cooldown && (
                  <Badge title="Hồi chiêu">
                    <ClockIcon />
                    <Value v={t.cooldown} />
                  </Badge>
                )}
              </div>
            )}
          </div>

          {t && (t.chips.length > 0 || t.bossScale) && (
            <div className="flex flex-wrap gap-1.5">
              {t.chips.map((s) => (
                <Badge key={s.key} title={s.label}>
                  <PropIcon src={s.icon} className="h-4 w-4" />
                  <Value v={s.value} />
                  <span className="text-[14px] font-semibold text-white/60">{s.label}</span>
                </Badge>
              ))}
              {t.bossScale && <Badge title="Sát thương lên boss / công trình">Boss {t.bossScale}</Badge>}
            </div>
          )}

          {t ? (
            t.sections.map((s, i) => (
              <div key={i} className="space-y-2.5">
                <Html html={s.html} className="text-[16px] leading-relaxed" />
                {packGroups(s.groups).map((run, gi) =>
                  run.length > 1 ? (
                    // Nhiều nhóm một ô liền nhau (vd: 4 chất bài của Wraith) → lưới 2 cột như trong game
                    <div key={gi} className="grid grid-cols-2 gap-x-1 gap-y-1.5">
                      {run.map((g, ri) => (
                        <div key={ri} className="flex flex-col gap-1">
                          <div className="text-[12px] font-bold uppercase tracking-wide text-white/70">{g.title}</div>
                          <StatBox s={g.stats[0]} box={abilityBox(g.stats[0])} />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div key={gi} className="space-y-1">
                      {run[0].title && <div className="text-[14px] font-bold text-white/85">{run[0].title}</div>}
                      <BoxGrid list={run[0].stats} box={abilityBox} />
                    </div>
                  ),
                )}
                <RowGrid list={s.basic} bg="bg-[#2a282e]" />
              </div>
            ))
          ) : (
            <p className="text-[15px] text-white/70">{ability.description}</p>
          )}

          {t && <MoreStats title="Thông số khác" list={t.extras} label="text-white/70" />}

          {ability.sub && (
            <div className="flex flex-wrap items-center gap-2 rounded bg-[#2a282e] px-3 py-2 text-[14px] text-white/75">
              <span className="font-bold text-[#ffc58a]">Dạng biến hình:</span>
              <PropIcon src={img(ability.sub.image, 64) ?? null} className="h-6 w-6" />
              <b className="text-white">{ability.sub.name}</b>
              <span className="text-white/45">(dùng chung điểm nâng cấp)</span>
            </div>
          )}
        </div>
      </div>

      {/* 3 bậc nâng cấp */}
      {t && t.tiers.length > 0 && (
        <div className="grid grid-cols-3 gap-1.5">
          {t.tiers.map((tier, i) => (
            <div key={i} className="flex flex-col overflow-hidden rounded-lg border-2 border-[#5a2a22] bg-[linear-gradient(180deg,#2e1916,#3c1c17)] shadow-lg">
              <div className="flex items-center justify-center gap-1.5 py-1.5 text-[17px] font-bold text-[#ff6b4a]">
                <AbilityPointIcon className="h-4 w-4" />
                {tier.cost}
              </div>
              <div className="flex flex-1 items-center justify-center px-2.5 pb-3">
                {tier.html ? (
                  <Html html={tier.html} className="text-center text-[15px] font-semibold leading-snug" />
                ) : (
                  // Không có mô tả chữ: liệt kê thông số thay đổi từ API
                  <div className="space-y-0.5 text-center text-[15px] font-semibold leading-snug">
                    {tier.changes.map((c) => (
                      <div key={c.key}>
                        <span className="text-white">{c.value}</span> <span className="text-white/75">{c.label}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
