const LEVELS = [
  { label: "Dễ", color: "bg-[#3fa34d]" },
  { label: "Bình thường", color: "bg-[#2f7fd6]" },
  { label: "Thử thách", color: "bg-[#ef8a1c]" },
  { label: "Khó", color: "bg-[#d63a3a]" },
];

/** 4 vạch độ khó như bảng phân loại tướng trong game, màu theo mức */
export function Difficulty({
  value,
  className = "",
  size = "md",
}: {
  value: number | null;
  className?: string;
  /** sm: vạch nhỏ trên ô chọn tướng */
  size?: "sm" | "md";
}) {
  const lv = value == null ? null : LEVELS[value - 1];
  if (!lv) return null;
  const bar = size === "sm" ? "h-[3px] w-1.5" : "h-1.5 w-3";
  return (
    <span
      className={`inline-flex items-center ${size === "sm" ? "gap-0.5" : "gap-1"} ${className}`}
      title={`Độ khó: ${lv.label}`}
      aria-label={`Độ khó: ${lv.label}`}
    >
      {LEVELS.map((_, i) => (
        <span key={i} className={`${bar} rounded-full ${i < value! ? lv.color : "bg-white/25"}`} />
      ))}
    </span>
  );
}
