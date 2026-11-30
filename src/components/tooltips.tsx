import type { AbilityRef, AbilityTooltip, Item, ItemUsage, Slot, Stat, StatTone } from "@/lib/types";

/**
 * Thẻ tooltip mô phỏng giao diện trong game.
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

function ClockIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" strokeLinecap="round" />
    </svg>
  );
}

function BoltIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" fill="currentColor" />
    </svg>
  );
}

function RechargeIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
      <path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v4h-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function StarIcon({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9L12 2.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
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

// ---------------- Thông số ----------------

const TONE_BOX: Record<StatTone, string> = {
  spirit: "bg-gradient-to-b from-[#4b3478] to-[#33245a] ring-1 ring-inset ring-[#8b6ad1]/50",
  weapon: "bg-gradient-to-b from-[#6b4320] to-[#4a2d15] ring-1 ring-inset ring-[#e3913b]/40",
  vitality: "bg-gradient-to-b from-[#36532a] to-[#243a1c] ring-1 ring-inset ring-[#78b84a]/40",
  default: "bg-gradient-to-b from-[#3a3f44] to-[#2b2f33] ring-1 ring-inset ring-white/10",
};

const TONE_TEXT: Record<StatTone, string> = {
  spirit: "text-[#d9c2ff]",
  weapon: "text-[#ffc58a]",
  vitality: "text-[#bfe9a0]",
  default: "text-white",
};

function StatBox({ s }: { s: Stat }) {
  return (
    <div className={`relative flex min-h-[76px] flex-col items-center justify-center rounded-md px-2 py-2 text-center ${TONE_BOX[s.tone]}`}>
      {s.scale && (
        <span
          className={`absolute right-1.5 top-1 flex items-center gap-0.5 text-[10px] font-bold ${
            s.scale.kind === "spirit" ? "text-[#c9a6ff]" : "text-[#ffb36b]"
          }`}
          title={s.scale.kind === "spirit" ? "Nhân theo Sức Mạnh Phép" : "Nhân theo Sát Thương Vũ Khí"}
        >
          <span className="opacity-80">×{s.scale.factor}</span>
          <StarIcon />
        </span>
      )}
      <div className={`flex items-center gap-1.5 text-[26px] font-bold leading-none ${TONE_TEXT[s.tone]}`}>
        <PropIcon src={s.icon} className="h-4 w-4" />
        {s.value}
      </div>
      <div className="mt-1 text-[13.5px] font-semibold leading-tight text-white/85">{s.label}</div>
    </div>
  );
}

function StatLine({ s, muted = false }: { s: Stat; muted?: boolean }) {
  return (
    <div className="flex items-center gap-1.5 text-[14.5px] leading-tight">
      <PropIcon src={s.icon} className="h-3.5 w-3.5 opacity-75" />
      <span className={`font-bold ${muted ? "text-white/80" : TONE_TEXT[s.tone]}`}>{s.value}</span>
      <span className={muted ? "text-white/55" : "text-white/80"}>{s.label}</span>
    </div>
  );
}

function Stats({ important, basic }: { important: Stat[]; basic: Stat[] }) {
  if (!important.length && !basic.length) return null;
  const cols = important.length >= 3 ? "grid-cols-3" : important.length === 2 ? "grid-cols-2" : "grid-cols-1";
  return (
    <div className="space-y-1">
      {important.length > 0 && (
        <div className={`grid gap-1 ${cols}`}>
          {important.map((s) => (
            <StatBox key={s.key} s={s} />
          ))}
        </div>
      )}
      {basic.length > 0 && (
        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 rounded-md bg-black/30 px-3 py-2">
          {basic.map((s) => (
            <StatLine key={s.key} s={s} />
          ))}
        </div>
      )}
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <div className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white/50">{children}</div>;
}

function MoreStats({ title, list, signed = false }: { title: string; list: Stat[]; signed?: boolean }) {
  if (!list.length) return null;
  return (
    <div>
      <SectionTitle>{title}</SectionTitle>
      <div className="grid grid-cols-2 gap-x-3 gap-y-1">
        {list.map((s) => (
          <StatLine key={s.key} s={s} muted={!signed} />
        ))}
      </div>
    </div>
  );
}

// ---------------- Trang bị ----------------

const SLOT_THEME: Record<Slot, { head: string; body: string; edge: string; label: string }> = {
  weapon: {
    head: "from-[#c8711f] via-[#9a5219] to-[#6b3913]",
    body: "from-[#2b1f16] to-[#1c140e]",
    edge: "border-[#e3913b]/50",
    label: "Weapon",
  },
  spirit: {
    head: "from-[#8a63d2] via-[#6a49a8] to-[#45307a]",
    body: "from-[#251c37] to-[#181226]",
    edge: "border-[#b47fe6]/50",
    label: "Spirit",
  },
  vitality: {
    head: "from-[#6cad3e] via-[#4d8a2c] to-[#30591f]",
    body: "from-[#1d2a18] to-[#131c10]",
    edge: "border-[#78b84a]/50",
    label: "Vitality",
  },
};

export function ItemTooltipCard({ item }: { item: Item }) {
  const t = item.tooltip;
  const theme = SLOT_THEME[item.slot ?? "weapon"];
  const innate = t?.blocks.filter((b) => b.kind === "innate") ?? [];
  const sections = t?.blocks.filter((b) => b.kind !== "innate") ?? [];

  return (
    <div
      className={`w-[440px] max-w-[calc(100vw-16px)] overflow-hidden rounded-xl border bg-gradient-to-b shadow-[0_20px_60px_-10px_rgba(0,0,0,0.8)] ${theme.edge} ${theme.body}`}
    >
      {/* Đầu thẻ */}
      <div className={`relative bg-gradient-to-br px-4 pb-3 pt-3 ${theme.head}`}>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_100%_0%,rgba(255,255,255,0.18),transparent_60%)]" />
        <div className="relative flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <div className="font-display text-[30px] leading-none text-white drop-shadow">{item.name}</div>
            {item.nameAlt && <div className="mt-1 truncate text-xs text-white/70">{item.nameAlt}</div>}
            <div className="mt-2 flex items-center gap-3">
              {item.cost != null && (
                <span className="flex items-center gap-1 text-[17px] font-bold text-[#8ff5d2]">
                  <SoulIcon />
                  {item.cost.toLocaleString("vi-VN")}
                </span>
              )}
              {item.tier != null && (
                <span className="rounded bg-black/25 px-1.5 py-0.5 text-[11px] font-semibold text-white/80">
                  Cấp {item.tier}
                </span>
              )}
              {t?.activation && (
                <span className="rounded bg-black/25 px-1.5 py-0.5 text-[11px] font-semibold text-white/80">
                  {t.activation}
                </span>
              )}
            </div>
          </div>
          {item.image && (
            <img src={item.image} alt="" className="h-14 w-14 shrink-0 object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]" />
          )}
        </div>
      </div>

      <div className="space-y-3 p-3">
        {/* Chỉ số nội tại */}
        {innate.map((b, i) => (
          <div key={i} className="space-y-1.5">
            {b.important.length > 0 && <Stats important={b.important} basic={[]} />}
            {b.basic.length > 0 && (
              <div className="space-y-1 px-1">
                {b.basic.map((s) => (
                  <StatLine key={s.key} s={s} />
                ))}
              </div>
            )}
            {b.html && <Html html={b.html} className="px-1 text-[15px]" />}
          </div>
        ))}

        {/* Kích hoạt / Nội tại */}
        {sections.map((b, i) => (
          <div key={i} className="overflow-hidden rounded-lg bg-black/25 ring-1 ring-inset ring-white/10">
            <div className="flex items-center justify-between bg-black/45 px-3 py-1.5">
              <span className="text-[16px] font-bold text-white">{b.kind === "active" ? "Kích Hoạt" : "Nội Tại"}</span>
              {b.cooldown && (
                <span className="flex items-center gap-1 rounded bg-black/60 px-2 py-0.5 text-[13px] font-bold text-white">
                  <ClockIcon />
                  {b.cooldown}
                </span>
              )}
            </div>
            <div className="space-y-2 p-2.5">
              <Html html={b.html} className="text-[15px] leading-relaxed" />
              <Stats important={b.important} basic={b.basic} />
            </div>
          </div>
        ))}

        {!t && <p className="text-sm text-white/70">{item.description}</p>}

        {t && (
          <>
            {t.disables.length > 0 && <Disables list={t.disables} />}
            {item.usage && <Usage usage={item.usage} />}
            <MoreStats title="Thông số khác" list={t.extras} />
            <MoreStats title="Khi nâng cấp trang bị" list={t.enhanced} signed />
            <MoreStats title="Biến thể Corrupted" list={t.corrupted} signed />
            {t.components.length > 0 && <Related title="Cần có" items={t.components} />}
            {t.upgradesTo.length > 0 && <Related title="Nâng cấp thành" items={t.upgradesTo} />}
            {t.tags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {t.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-white/75">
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

/** "MOVEMENT ABILITIES DISABLED" trong game */
function Disables({ list }: { list: AbilityRef[] }) {
  return (
    <div>
      <SectionTitle>Vô hiệu kỹ năng di chuyển ({list.length}):</SectionTitle>
      <div className="flex flex-wrap gap-1 rounded-lg bg-black/30 p-2">
        {list.map((a) => (
          <span
            key={`${a.hero}-${a.name}`}
            title={`${a.name} (${a.hero})`}
            className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-b from-[#2f7a66] to-[#1d4d41] ring-1 ring-white/10"
          >
            {a.image && <img src={a.image} alt={a.name} className="h-5 w-5 object-contain" />}
          </span>
        ))}
      </div>
    </div>
  );
}

/** "Được mua giữa trận trong X% số trận" */
function Usage({ usage }: { usage: ItemUsage }) {
  return (
    <p className="text-[14px] font-semibold italic text-[#7ff0c8]">
      Được mua trong {usage.pick} số trận{usage.scope ? ` ${usage.scope}` : ""} · thắng {usage.win}
    </p>
  );
}

function Related({ title, items }: { title: string; items: { name: string; image: string | null }[] }) {
  return (
    <div className="overflow-hidden rounded-lg ring-1 ring-inset ring-white/10">
      <div className="bg-black/45 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white/60">{title}:</div>
      <div className="flex flex-wrap gap-x-3 gap-y-1 bg-black/20 px-3 py-2">
        {items.map((r) => (
          <span key={r.name} className="flex items-center gap-1.5 text-[13px] font-bold text-white">
            <PropIcon src={r.image} className="h-5 w-5" />
            {r.name}
          </span>
        ))}
      </div>
    </div>
  );
}

// ---------------- Kỹ năng ----------------

function Badge({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <span title={title} className="flex items-center gap-1 rounded-md bg-black/50 px-2 py-1 text-[13px] font-bold text-white ring-1 ring-inset ring-white/10">
      {children}
    </span>
  );
}

export function AbilityTooltipCard({ ability }: { ability: Item }) {
  const t: AbilityTooltip | undefined = ability.abilityTooltip;
  return (
    <div className="w-[580px] max-w-[calc(100vw-16px)] space-y-1.5">
      <div className="overflow-hidden rounded-xl border border-[#3c7466]/60 bg-gradient-to-b from-[#1d2f2b] via-[#16231f] to-[#111a17] shadow-[0_20px_60px_-10px_rgba(0,0,0,0.85)]">
        <div className="pointer-events-none h-1 bg-gradient-to-r from-transparent via-[#7ff0c8]/50 to-transparent" />
        <div className="space-y-3 p-4">
          {/* Tiêu đề + hồi chiêu */}
          <div className="flex items-start gap-3">
            {ability.image && (
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-black/40 ring-1 ring-[#7ff0c8]/40">
                <img src={ability.image} alt="" className="h-8 w-8 object-contain" />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div className="font-display text-[30px] leading-none text-white">{ability.name}</div>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-white/55">
                {t?.kind && <span className="font-semibold uppercase tracking-wide text-[#7ff0c8]">{t.kind}</span>}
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
                        {t.chargeCooldown}
                      </Badge>
                    )}
                  </div>
                )}
                {t.cooldown && (
                  <Badge title="Hồi chiêu">
                    <ClockIcon />
                    {t.cooldown}
                  </Badge>
                )}
              </div>
            )}
          </div>

          {t && (t.chips.length > 0 || t.bossScale) && (
            <div className="flex flex-wrap gap-1.5">
              {t.chips.map((s) => (
                <Badge key={s.key} title={s.label}>
                  <PropIcon src={s.icon} className="h-3.5 w-3.5" />
                  {s.value}
                  <span className="font-semibold text-white/55">{s.label}</span>
                </Badge>
              ))}
              {t.bossScale && <Badge title="Sát thương lên boss / công trình">Boss {t.bossScale}</Badge>}
            </div>
          )}

          {t ? (
            t.sections.map((s, i) => (
              <div key={i} className="space-y-2">
                <Html html={s.html} className="text-[15.5px] leading-relaxed" />
                <Stats important={s.important} basic={s.basic} />
              </div>
            ))
          ) : (
            <p className="text-sm text-white/70">{ability.description}</p>
          )}

          {t && <MoreStats title="Thông số khác" list={t.extras} />}
        </div>
      </div>

      {/* 3 bậc nâng cấp */}
      {t && t.tiers.length > 0 && (
        <div className="grid grid-cols-3 gap-1.5">
          {t.tiers.map((tier, i) => (
            <div
              key={i}
              className="flex flex-col overflow-hidden rounded-lg border border-white/10 bg-gradient-to-b from-[#232a2b] to-[#171c1d] shadow-lg"
            >
              <div className="flex items-center justify-center gap-1 bg-black/30 py-1 text-[14px] font-bold text-[#7ff0c8]">
                <SoulIcon className="h-3.5 w-3.5" />
                {tier.cost}
              </div>
              <div className="flex flex-1 items-center justify-center px-2 py-2.5">
                {tier.html ? (
                  <Html html={tier.html} className="text-center text-[14px] font-semibold leading-snug" />
                ) : (
                  // Không có mô tả chữ: liệt kê thông số thay đổi từ API
                  <div className="space-y-0.5 text-center text-[14px] font-semibold leading-snug">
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
