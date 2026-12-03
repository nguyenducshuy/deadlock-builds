"use client";

import { useEffect, useRef, useState } from "react";

/** Một mục lọc; mục lá có id trùng mã công dụng (traits) suy ra ở lib/tooltip.ts */
type Node = { id: string; label: string; hint?: string; children?: Node[] };
type Menu = { id: string; label: string; bg: string; ink: string; nodes: Node[] };

/** Bộ lọc giống shop trong game: mỗi danh mục một menu thả xuống, có mục cha / con */
export const SHOP_MENUS: Menu[] = [
  {
    id: "physical",
    label: "Vật Lý",
    bg: "#c2622b",
    ink: "#fff",
    nodes: [
      {
        id: "g-gun",
        label: "Cải Thiện Súng",
        children: [
          { id: "weapon_damage", label: "Sát Thương Vũ Khí" },
          { id: "weapon_ammo", label: "Đạn" },
          { id: "weapon_fire_rate", label: "Tốc Độ Bắn" },
          { id: "weapon_bullet_speed", label: "Tốc Độ Đạn" },
          { id: "weapon_range", label: "Tầm" },
        ],
      },
      { id: "melee", label: "Cận Chiến", hint: "Tăng sát thương cận chiến" },
      { id: "physical_additional", label: "Sát Thương Vật Lý Cộng Thêm" },
    ],
  },
  {
    id: "spirit",
    label: "Phép",
    bg: "#8a55c9",
    ink: "#fff",
    nodes: [
      {
        id: "g-ability",
        label: "Cải Thiện Kỹ Năng",
        children: [
          { id: "spirit_power", label: "Sức Mạnh Phép" },
          { id: "spirit_cooldown", label: "Hồi Chiêu & Lượt Dùng" },
          { id: "spirit_duration", label: "Thời Gian" },
          { id: "spirit_range", label: "Tầm" },
        ],
      },
      {
        id: "g-spirit-dmg",
        label: "Sát Thương Cộng Thêm",
        children: [
          { id: "spirit_damage", label: "Sát Thương Phép" },
          { id: "spirit_pct", label: "Sát Thương Theo % Máu" },
        ],
      },
    ],
  },
  {
    id: "defense",
    label: "Phòng Thủ",
    bg: "#2c9149",
    ink: "#fff",
    nodes: [
      {
        id: "g-health",
        label: "Máu",
        children: [
          { id: "hp", label: "Máu" },
          { id: "regen", label: "Hồi Phục" },
          { id: "out_of_combat_regen", label: "Hồi Máu Ngoài Giao Tranh" },
          { id: "barrier", label: "Lá Chắn" },
          { id: "healing", label: "Hồi Máu" },
          { id: "lifesteal", label: "Hút Máu" },
        ],
      },
      {
        id: "g-resist",
        label: "Kháng",
        children: [
          { id: "bullet_def", label: "Kháng Đạn", hint: "Kháng đạn, phản / làm lệch / né đạn, làm chậm tốc bắn của địch" },
          { id: "spirit_def", label: "Kháng Phép", hint: "Kháng phép, phản / đỡ phép, câm lặng, giảm sát thương & sức mạnh phép của địch" },
          { id: "melee_def", label: "Kháng Cận Chiến", hint: "Kháng cận chiến, đỡ đòn, giảm đánh thường của địch" },
          { id: "debuff_resist", label: "Kháng Hiệu Ứng Bất Lợi" },
          { id: "slow_resist", label: "Kháng Làm Chậm" },
        ],
      },
      { id: "anti_cc", label: "Chống Khống Chế" },
      { id: "invulnerability", label: "Miễn Nhiễm Sát Thương" },
    ],
  },
  {
    id: "mobility",
    label: "Cơ Động",
    bg: "#2b88c9",
    ink: "#fff",
    nodes: [
      {
        id: "g-move",
        label: "Di Chuyển",
        children: [
          { id: "move_speed", label: "Tốc Độ Di Chuyển" },
          { id: "sprint", label: "Chạy Nước Rút" },
          { id: "stamina", label: "Thể Lực" },
          { id: "jump_and_dash", label: "Nhảy / Lướt / Trượt" },
        ],
      },
      { id: "teleport", label: "Dịch Chuyển" },
      { id: "stealth", label: "Tàng Hình" },
    ],
  },
  {
    id: "disrupt",
    label: "Phá Rối",
    bg: "#d9a21c",
    ink: "#1d1606",
    nodes: [
      { id: "anti_heal", label: "Giảm Hồi Máu", hint: "Giảm hồi máu của địch" },
      { id: "bullet_vuln", label: "Xuyên Giáp", hint: "Giảm kháng đạn của địch (điểm yếu vật lý)" },
      { id: "spirit_vuln", label: "Xuyên Phép", hint: "Giảm kháng phép của địch (điểm yếu phép)" },
      {
        id: "g-reduce",
        label: "Giảm Trừ",
        children: [
          {
            id: "g-gun-reduce",
            label: "Giảm Sức Súng",
            children: [
              { id: "bullet_damage_reduction", label: "Giảm Sát Thương Đạn" },
              { id: "fire_rate_reduction", label: "Giảm Tốc Độ Bắn" },
            ],
          },
          { id: "spirit_damage_reduction", label: "Giảm Sát Thương Phép" },
          { id: "slow", label: "Làm Chậm" },
        ],
      },
      {
        id: "g-status",
        label: "Hiệu Ứng Trạng Thái",
        children: [
          { id: "status_stun", label: "Choáng" },
          { id: "status_disarm", label: "Tước Vũ Khí" },
          { id: "status_silence", label: "Câm Lặng" },
          { id: "status_curse", label: "Nguyền Rủa" },
          { id: "status_immobilize", label: "Bất Động" },
        ],
      },
    ],
  },
  {
    id: "other",
    label: "Khác",
    bg: "#9c6b4a",
    ink: "#fff",
    nodes: [
      { id: "active", label: "Trang Bị Kích Hoạt" },
      { id: "imbue", label: "Trang Bị Phù Phép" },
    ],
  },
];

const leaves = (n: Node): string[] => (n.children ? n.children.flatMap(leaves) : [n.id]);
const menuLeaves = (m: Menu) => m.nodes.flatMap(leaves);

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

/** Tên các mục đang chọn (hiện cạnh số kết quả) */
export function selectedLabels(value: Set<string>) {
  const out: string[] = [];
  const walk = (nodes: Node[]) =>
    nodes.forEach((n) => {
      const ids = leaves(n);
      if (ids.every((id) => value.has(id))) out.push(n.label);
      else if (n.children) walk(n.children);
    });
  SHOP_MENUS.forEach((m) => (menuLeaves(m).every((id) => value.has(id)) ? out.push(m.label) : walk(m.nodes)));
  return out;
}
