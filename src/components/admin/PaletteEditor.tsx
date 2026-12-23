"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, useTransition } from "react";
import { savePalette } from "@/app/admin/actions";
import { Difficulty } from "@/components/Difficulty";
import { TierBadge } from "@/components/TierBadge";
import { PALETTE, PALETTE_DEFAULTS, PALETTE_ITEMS, cv, alpha } from "@/lib/palette";
import type { Tier } from "@/lib/meta";

const TIERS: Tier[] = ["S+", "S", "A", "B", "C", "D"];
const root = () => document.documentElement.style;

/** Thanh mẫu như thẻ tỉ lệ / bảng Meta */
function Bar({ label, fill, color, value }: { label: string; fill: number; color: string; value: string }) {
  return (
    <div>
      <div className="flex justify-between text-xs">
        <span className="text-text/70">{label}</span>
        <b style={{ color }}>{value}</b>
      </div>
      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full" style={{ width: `${fill * 100}%`, background: color }} />
      </div>
    </div>
  );
}

/** Thanh hai chiều như bảng Counter / Duo */
function CenterBar({ t, color }: { t: number; color: string }) {
  return (
    <span className="relative mt-1 block h-1.5 w-full rounded-full bg-white/10">
      <span className="absolute inset-y-[-2px] left-1/2 w-px bg-white/35" />
      <span
        className="absolute inset-y-0 rounded-full"
        style={{ background: color, width: `${Math.abs(t) * 50}%`, ...(t >= 0 ? { left: "50%" } : { right: "50%" }) }}
      />
    </span>
  );
}

function Preview() {
  return (
    <div className="grid gap-4 rounded-lg border border-line bg-panel p-4 sm:grid-cols-2 lg:grid-cols-3">
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">Tier</p>
        <div className="flex gap-2">
          {TIERS.map((t) => (
            <TierBadge key={t} tier={t} className="h-8 w-8 text-[15px]" />
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="btn btn-primary">Nút chính</span>
          <span className="btn">Nút</span>
          <span className="btn btn-danger">Xoá</span>
        </div>
      </div>
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-muted">Thẻ tỉ lệ</p>
        <Bar label="Winrate (S)" fill={0.8} color={cv("tier-s")} value="52,4%" />
        <Bar label="Pick ≥ 2,5/6" fill={0.9} color={cv("pick-25")} value="45,0%" />
        <Bar label="Pick ≥ 1/6" fill={0.36} color={cv("pick-10")} value="18,0%" />
        <Bar label="Ban ≥ 15%" fill={0.8} color={cv("ban-15")} value="20,0%" />
      </div>
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-muted">Counter / Duo</p>
        {(
          [
            ["55,2%", 0.52, "win-hi", "win-hi"],
            ["50,1%", 0.05, "win-mid", "win-mid-bar"],
            ["44,0%", -0.6, "win-lo", "win-lo-bar"],
          ] as const
        ).map(([v, t, text, bar]) => (
          <div key={v}>
            <b className="text-xs" style={{ color: cv(text) }}>
              {v}
            </b>
            <CenterBar t={t} color={cv(bar)} />
          </div>
        ))}
        <div className="flex gap-1.5 pt-1">
          {["gain-lo", "gain-hi", "loss-lo", "loss-hi"].map((k) => (
            <span key={k} className="h-3 flex-1 rounded-full" style={{ background: cv(k) }} />
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">Meta</p>
        <div className="grid grid-cols-2 gap-1.5 text-xs font-bold">
          {(
            [
              ["q-late", "Mạnh cuối game"],
              ["q-good", "Mạnh cả trận"],
              ["q-bad", "Yếu"],
              ["q-early", "Mạnh đầu game"],
            ] as const
          ).map(([k, n]) => (
            <span key={k} className="rounded-md px-2 py-1.5" style={{ color: cv(k), background: alpha(k, 14) }}>
              {n}
            </span>
          ))}
        </div>
        <div className="mt-3 flex h-2 overflow-hidden rounded-full">
          <span style={{ width: "50%", background: cv("lane-win") }} />
          <span style={{ width: "10%", background: cv("lane-draw") }} />
          <span style={{ width: "40%", background: cv("lane-loss") }} />
        </div>
      </div>
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">Cập nhật</p>
        <div className="flex flex-wrap gap-1.5 text-xs font-bold">
          {(
            [
              ["patch-buff", "▲ Tăng"],
              ["patch-nerf", "▼ Giảm"],
              ["patch-adjust", "● Điều chỉnh"],
              ["patch-fix", "✓ Sửa lỗi"],
            ] as const
          ).map(([k, n]) => (
            <span key={k} className="rounded-md px-2 py-1" style={{ color: cv(k), background: alpha(k, 12) }}>
              {n}
            </span>
          ))}
          <span className="rounded bg-patch-buff-bg px-1.5 text-white">+3</span>
          <span className="rounded bg-patch-nerf-bg px-1.5 text-white">−2</span>
        </div>
      </div>
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">Khác</p>
        <div className="flex flex-wrap items-center gap-3 text-sm font-bold">
          <span className="text-weapon-text">Súng</span>
          <span className="text-vitality-text">Trâu</span>
          <span className="text-spirit-text">Phép</span>
          <span className="text-souls">3.200</span>
          {[1, 2, 3, 4].map((d) => (
            <Difficulty key={d} value={d} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function PaletteEditor({ saved }: { saved: Record<string, string> }) {
  const router = useRouter();
  const start = useMemo(() => ({ ...PALETTE_DEFAULTS, ...saved }), [saved]);
  const [values, setValues] = useState(start);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, startTransition] = useTransition();

  // Xem trước ngay trên cả trang admin: đặt biến màu lên <html>; rời trang thì bỏ
  useEffect(() => {
    for (const i of PALETTE_ITEMS) {
      if (values[i.key] !== start[i.key]) root().setProperty(`--color-${i.key}`, values[i.key]);
      else root().removeProperty(`--color-${i.key}`);
    }
  }, [values, start]);
  useEffect(() => () => PALETTE_ITEMS.forEach((i) => root().removeProperty(`--color-${i.key}`)), []);

  const dirty = PALETTE_ITEMS.some((i) => values[i.key] !== start[i.key]);
  // Đóng / tải lại trang khi chưa lưu: trình duyệt hỏi lại
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  const custom = PALETTE_ITEMS.filter((i) => values[i.key] !== i.def).length;
  const set = (key: string, v: string) => setValues((s) => ({ ...s, [key]: v.toLowerCase() }));

  const save = () =>
    startTransition(async () => {
      const r = await savePalette(values);
      setMsg(r.ok ? { ok: true, text: `Đã lưu (${r.changed} màu khác mặc định).` } : { ok: false, text: r.error });
      if (r.ok) router.refresh();
    });

  return (
    <div>
      <div className="sticky top-14 z-20 -mx-3 mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-ink/90 px-3 py-3 backdrop-blur-xl sm:top-16">
        <div>
          <h1 className="font-display text-2xl font-bold uppercase">Bảng màu</h1>
          <p className="text-sm text-muted">
            Đổi màu là thấy ngay trên trang này; bấm Lưu để áp cho cả trang. {custom} màu đang khác mặc định.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn" disabled={!dirty || pending} onClick={() => setValues(start)}>
            Bỏ thay đổi
          </button>
          <button type="button" className="btn" disabled={pending || !custom} onClick={() => setValues({ ...PALETTE_DEFAULTS })}>
            Về toàn bộ mặc định
          </button>
          <button type="button" className="btn btn-primary" disabled={!dirty || pending} onClick={save}>
            {pending ? "Đang lưu…" : "Lưu bảng màu"}
          </button>
        </div>
        {msg && <p className={`basis-full text-sm ${msg.ok ? "text-souls" : "text-danger"}`}>{msg.text}</p>}
      </div>

      <Preview />

      <div className="mt-6 space-y-6">
        {PALETTE.map((g) => (
          <section key={g.id}>
            <h2 className="font-display text-lg font-bold">{g.title}</h2>
            {g.note && <p className="mb-2 text-sm text-muted">{g.note}</p>}
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((i) => {
                const v = values[i.key];
                const changed = v !== i.def;
                return (
                  <div key={i.key} className={`flex items-center gap-3 rounded-lg border bg-panel p-2 ${changed ? "border-gold-dim" : "border-line"}`}>
                    <label className="relative h-10 w-12 shrink-0 cursor-pointer overflow-hidden rounded-md ring-1 ring-white/15" style={{ background: v }}>
                      <input
                        type="color"
                        value={v}
                        onChange={(e) => set(i.key, e.target.value)}
                        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                        aria-label={`Chọn màu: ${i.label}`}
                      />
                    </label>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium" title={i.label}>
                        {i.label}
                      </div>
                      {i.note && <div className="truncate text-[11px] text-muted" title={i.note}>{i.note}</div>}
                      <input
                        key={v}
                        defaultValue={v}
                        onBlur={(e) => {
                          const x = e.target.value.trim().replace(/^([0-9a-f]{6})$/i, "#$1");
                          if (/^#[0-9a-f]{6}$/i.test(x)) set(i.key, x);
                          else e.target.value = v;
                        }}
                        onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
                        className="mt-0.5 w-24 rounded bg-black/30 px-1.5 font-mono text-xs text-text/80 outline-none focus:ring-1 focus:ring-gold-dim"
                        spellCheck={false}
                        aria-label={`Mã màu: ${i.label}`}
                      />
                    </div>
                    {changed && (
                      <button
                        type="button"
                        className="shrink-0 text-xs text-muted hover:text-text"
                        title={`Về mặc định ${i.def}`}
                        onClick={() => set(i.key, i.def)}
                      >
                        ↺
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
      <p className="mt-6 text-xs text-muted">
        Nền shop, thẻ trang bị, tooltip kỹ năng và khung chỉ số tướng giữ tông như trong game nên không có ở đây.
      </p>
    </div>
  );
}
