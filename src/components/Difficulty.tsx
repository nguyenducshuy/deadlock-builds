/** 3 vạch độ khó như màn chọn tướng */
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
  if (value == null) return null;
  const label = ["Dễ", "Trung bình", "Khó"][value - 1] ?? "";
  const bar = size === "sm" ? "h-[3px] w-2" : "h-1.5 w-3";
  return (
    <span
      className={`inline-flex items-center ${size === "sm" ? "gap-0.5" : "gap-1"} ${className}`}
      title={`Độ khó: ${label}`}
      aria-label={`Độ khó: ${label}`}
    >
      {[1, 2, 3].map((n) => (
        <span key={n} className={`${bar} rounded-full ${n <= value ? "bg-gold" : "bg-white/25"}`} />
      ))}
    </span>
  );
}
