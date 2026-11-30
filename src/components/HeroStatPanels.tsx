import { img } from "@/lib/img";
import type { HeroDetail, StatCell } from "@/lib/types";

/** Các bảng chỉ số như màn chọn tướng trong game (Vũ Khí / Phòng Thủ / Phép / Ân Huệ) */

export type PanelId = "weapon" | "vitality" | "spirit" | "boons";

/** "6,9m" → số to, đơn vị nhỏ nhạt */
function Val({ v }: { v: string }) {
  const m = /^([+-]?[\d.,]+)(.*)$/.exec(v);
  if (!m) return <>{v}</>;
  return (
    <>
      {m[1]}
      {m[2] && <span className="text-[0.78em] font-semibold opacity-70">{m[2]}</span>}
    </>
  );
}

function Cell({ c }: { c: StatCell }) {
  return (
    <div className="relative flex items-baseline gap-2 bg-black/25 px-3 py-2 text-[14px]">
      <span className="font-bold text-white">
        <Val v={c.value} />
      </span>
      <span className="text-white/85">{c.label}</span>
      {c.scale && (
        <span className="absolute right-1.5 top-0.5 text-[10px] font-bold text-[#d2b8ff]" title="Nhân theo Sức Mạnh Phép">
          ★ {c.scale}
        </span>
      )}
    </div>
  );
}

function Grid({ list }: { list: StatCell[] }) {
  return (
    <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
      {list.map((c) => (
        <Cell key={c.label} c={c} />
      ))}
    </div>
  );
}

const SHELL = "w-full overflow-hidden rounded-lg p-4 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.85)] ring-1 ring-white/10 backdrop-blur-sm";

export function WeaponPanel({ d }: { d: HeroDetail }) {
  const w = d.weapon;
  if (!w) return null;
  return (
    <div className={`${SHELL} bg-[#4b3a26]/95`}>
      <div className="mb-3 flex gap-3">
        <div className="min-w-0 flex-1">
          <div className="text-[13px] font-bold uppercase tracking-wide text-white/70">Chỉ Số Vũ Khí</div>
          <div className="font-display text-[22px] leading-tight text-white">{w.name}</div>
          <div className="mt-1 flex flex-wrap gap-1">
            {w.attributes.map((a) => (
              <span key={a} className="rounded bg-black/45 px-2 py-0.5 text-[12px] font-bold text-white">
                {a}
              </span>
            ))}
          </div>
        </div>
        <div className="relative w-40 shrink-0 text-right">
          {w.image && <img src={img(w.image, 384)} alt="" className="ml-auto h-16 w-auto object-contain drop-shadow-lg" />}
          {w.dps && (
            <div className="absolute right-0 top-0 text-[15px] font-bold text-white drop-shadow">
              {w.dps} <span className="text-[11px] opacity-75">DPS</span>
            </div>
          )}
          {w.falloff && (
            <div className="mt-1 inline-block rounded bg-black/40 px-2 py-0.5 text-[11px] text-white/75">
              TẦM SUY GIẢM
              <div className="text-[14px] font-bold text-white">
                <Val v={w.falloff[0]} /> → <Val v={w.falloff[1]} />
              </div>
            </div>
          )}
        </div>
      </div>
      <Grid list={w.stats} />
      {w.melee.length > 0 && (
        <div className="mt-3">
          <Grid list={w.melee} />
        </div>
      )}
    </div>
  );
}

export function VitalityPanel({ d }: { d: HeroDetail }) {
  return (
    <div className={`${SHELL} bg-[#3c4630]/95`}>
      <div className="mb-3 text-[13px] font-bold uppercase tracking-wide text-white/80">Chỉ Số Phòng Thủ</div>
      <Grid list={d.vitality.stats} />
      <div className="mt-3">
        <Grid list={d.vitality.movement} />
      </div>
    </div>
  );
}

export function SpiritPanel({ d }: { d: HeroDetail }) {
  return (
    <div className={`${SHELL} bg-[#47384f]/95`}>
      <div className="mb-3 text-[13px] font-bold uppercase tracking-wide text-white/80">Chỉ Số Phép</div>
      <Grid list={d.spirit.stats} />
      <div className="mt-4 grid gap-3 sm:grid-cols-[180px_1fr]">
        <div>
          <div className="text-[12px] font-bold uppercase leading-tight text-white/75">Ảnh Hưởng Của Sức Mạnh Phép</div>
          <div className="mt-2 bg-black/25 px-3 py-2 text-[14px] font-bold text-white">
            0 <span className="font-normal text-white/85">Sức Mạnh Phép</span>
          </div>
          <p className="mt-2 text-[12px] text-white/70">Sức Mạnh Phép tăng hiệu quả của Kỹ Năng và Trang Bị.</p>
        </div>
        <div className="space-y-1">
          {d.spirit.scaling.length === 0 && <p className="text-[13px] text-white/60">Không có chỉ số nhân theo Phép.</p>}
          {d.spirit.scaling.map((s, i) => (
            <div key={i} className="flex items-center gap-2 text-[14px]">
              {s.icon && (
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/15">
                  <img src={img(s.icon, 64)} alt="" className="h-4 w-4 object-contain" />
                </span>
              )}
              <span className="flex-1 text-white/85">{s.label}</span>
              <span className="font-bold text-white">
                <Val v={s.value} />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BoonPanel({ d }: { d: HeroDetail }) {
  const b = d.boons;
  const unlock = b.unlockAt.length > 1 ? `${b.unlockAt.slice(0, -1).join(", ")} và ${b.unlockAt.at(-1)}` : b.unlockAt.join("");
  return (
    <div className={`${SHELL} bg-[#141414]/95 text-center`}>
      <div className="font-display text-[22px] uppercase text-white">Phần Thưởng Ân Huệ</div>
      <div className="text-[13px] text-white/70">Ở mỗi mốc, {d.hero.name} nhận được:</div>
      <div className="mt-3 rounded bg-white/5 p-3 text-left">
        <div className="text-[14px] font-bold text-white">
          Mở Khóa Kỹ Năng <span className="font-normal italic text-white/60">hoặc</span> Điểm Kỹ Năng
        </div>
        {unlock && <div className="text-[12px] italic text-white/65">Kỹ năng mở khóa ở Ân Huệ {unlock}</div>}
      </div>
      <div className="mt-4 text-[16px] font-bold text-white">Tăng Chỉ Số</div>
      <div className="text-[12px] text-white/60">Phần thưởng tối đa ở Ân Huệ {b.max}</div>
      <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3">
        {b.perBoon.map((c) => (
          <div key={c.label}>
            <div className="text-[17px] font-bold text-white">{c.value}</div>
            <div className="text-[12px] text-white/70">{c.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function StatPanel({ id, d }: { id: PanelId; d: HeroDetail }) {
  if (id === "weapon") return <WeaponPanel d={d} />;
  if (id === "vitality") return <VitalityPanel d={d} />;
  if (id === "spirit") return <SpiritPanel d={d} />;
  return <BoonPanel d={d} />;
}
