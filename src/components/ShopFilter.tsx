"use client";

import { useEffect, useRef, useState } from "react";
import { SHOP_MENUS, filterLeaves, menuLeaves, type FilterNode } from "@/lib/shopFilters";

type Node = FilterNode;
const leaves = filterLeaves;

/** Ô tích 3 trạng thái: trống / một phần / đủ */
function Box({ state, ink, bg }: { state: "none" | "some" | "all"; ink: string; bg: string }) {
  return (
    <span className="grid h-4 w-4 shrink-0 place-items-center rounded-[3px] border-2" style={{ borderColor: `${ink}aa`, background: state === "all" ? ink : "transparent" }}>
      {state === "some" && <span className="h-0.5 w-2 rounded" style={{ background: ink }} />}
      {state === "all" && (
        <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden>
          <path d="M2.5 6.2 5 8.6l4.6-5" fill="none" stroke={bg} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
}

export function ShopFilter({ value, onChange }: { value: Set<string>; onChange: (v: Set<string>) => void }) {
  const [open, setOpen] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  // Chuột: rê vào là mở, bấm không đóng. Cảm ứng: bấm để mở / đóng
  const mouse = useRef(false);

  // Bấm ra ngoài / Esc → đóng menu
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as globalThis.Node) && setOpen(null);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const stateOf = (ids: string[]) => {
    const n = ids.filter((id) => value.has(id)).length;
    return n === 0 ? "none" : n === ids.length ? "all" : "some";
  };
  /** Bấm tên: chỉ chọn đúng mục này (bấm lại thì bỏ) */
  const pickOnly = (ids: string[]) => onChange(stateOf(ids) === "all" && value.size === ids.length ? new Set() : new Set(ids));
  /** Bấm ô tích: thêm / bớt mục này, giữ các mục khác */
  const toggle = (ids: string[]) => {
    const next = new Set(value);
    if (stateOf(ids) === "all") ids.forEach((id) => next.delete(id));
    else ids.forEach((id) => next.add(id));
    onChange(next);
  };

  const rows = (nodes: Node[], ink: string, bg: string, depth = 0): React.ReactNode =>
    nodes.map((n) => {
      const ids = leaves(n);
      const st = stateOf(ids);
      return (
        <li key={n.id}>
          <div className="flex items-center rounded-md hover:bg-black/15" style={{ paddingLeft: depth * 18 }}>
            <button type="button" className="p-1.5" onClick={() => toggle(ids)} aria-label={`Chọn thêm ${n.label}`} aria-pressed={st === "all"}>
              <Box state={st} ink={ink} bg={bg} />
            </button>
            <button
              type="button"
              title={n.hint}
              onClick={() => pickOnly(ids)}
              className={`min-w-0 flex-1 py-1.5 pr-2 text-left text-sm ${n.children ? "font-black" : "font-semibold"} ${st === "none" ? "opacity-85" : ""}`}
            >
              {n.label}
            </button>
          </div>
          {n.children && <ul>{rows(n.children, ink, bg, depth + 1)}</ul>}
        </li>
      );
    });

  return (
    <div ref={ref} className="relative flex flex-wrap gap-1">
      {SHOP_MENUS.map((m) => {
        const count = menuLeaves(m).filter((id) => value.has(id)).length;
        const isOpen = open === m.id;
        return (
          <div
            key={m.id}
            className="sm:relative"
            onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(m.id)}
            onPointerLeave={(e) => e.pointerType === "mouse" && setOpen((o) => (o === m.id ? null : o))}
          >
            <button
              type="button"
              onPointerDown={(e) => (mouse.current = e.pointerType === "mouse")}
              onClick={() => setOpen(isOpen && !mouse.current ? null : m.id)}
              aria-expanded={isOpen}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-bold transition ${isOpen ? "rounded-t-lg" : "rounded-lg"} ${
                isOpen || count ? "" : "bg-white/5 text-text/75 hover:bg-white/10 hover:text-white"
              }`}
              style={isOpen || count ? { background: m.bg, color: m.ink } : undefined}
            >
              {m.label}
              {count > 0 && (
                <span className="grid h-4 min-w-4 place-items-center rounded-full bg-black/30 px-1 text-[10px] leading-none" style={{ color: m.ink }}>
                  {count}
                </span>
              )}
              <svg viewBox="0 0 10 6" className={`h-1.5 w-2.5 transition ${isOpen ? "rotate-180" : ""}`} aria-hidden>
                <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
            {isOpen && (
              <div
                className="absolute left-0 right-0 top-full z-40 max-h-[70vh] overflow-y-auto rounded-b-lg rounded-tr-lg p-2 shadow-[0_12px_32px_rgba(0,0,0,0.6)] sm:right-auto sm:w-[300px]"
                style={{ background: m.bg, color: m.ink }}
              >
                <ul>{rows(m.nodes, m.ink, m.bg)}</ul>
                <p className="mt-2 rounded-md bg-black/15 px-2.5 py-2 text-[11px] font-semibold leading-relaxed opacity-80">
                  Bấm <b>tên</b> để chọn một bộ lọc.
                  <br />
                  Bấm <b>ô vuông</b> để chọn nhiều bộ lọc.
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Các bộ lọc đang chọn, gom theo mục cao nhất được chọn đủ: chọn cả nhóm "Cải Thiện Súng" tính là một bộ lọc
 * (chế độ VÀ không bắt trang bị phải có đủ 5 mục con).
 */
export function selectedGroups(value: Set<string>) {
  const out: { label: string; ids: string[] }[] = [];
  const walk = (nodes: Node[]) =>
    nodes.forEach((n) => {
      const ids = leaves(n);
      if (ids.every((id) => value.has(id))) out.push({ label: n.label, ids });
      else if (n.children) walk(n.children);
    });
  SHOP_MENUS.forEach((m) => {
    const ids = menuLeaves(m);
    if (ids.every((id) => value.has(id))) out.push({ label: m.label, ids });
    else walk(m.nodes);
  });
  return out;
}

/** Công tắc VÀ / HOẶC như trong game */
export function AndOrSwitch({ and, onChange }: { and: boolean; onChange: (and: boolean) => void }) {
  const opt = (v: boolean, label: string, tip: string) => (
    <button
      type="button"
      title={tip}
      aria-pressed={and === v}
      onClick={() => onChange(v)}
      className={`px-2.5 py-1 text-xs font-black transition ${and === v ? "bg-gold text-black" : "text-text/60 hover:text-white"}`}
    >
      {label}
    </button>
  );
  return (
    <span className="flex overflow-hidden rounded-md ring-1 ring-white/15" role="group" aria-label="Chế độ lọc">
      {opt(true, "VÀ", "Trang bị hiển thị phải khớp TẤT CẢ bộ lọc")}
      {opt(false, "HOẶC", "Trang bị hiển thị chỉ cần khớp MỘT bộ lọc bất kỳ")}
    </span>
  );
}
