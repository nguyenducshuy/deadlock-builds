/** Màu viền khung trang bị admin chọn được (lưu trong build theo mã: ItemGroup.color) */
export const BOX_COLORS = [
  { id: "green", label: "Xanh lá", hex: "#78b84a" },
  { id: "teal", label: "Xanh ngọc", hex: "#4fb3a0" },
  { id: "blue", label: "Xanh da trời", hex: "#7fd1ff" },
  { id: "violet", label: "Tím nhạt", hex: "#9d8cff" },
  { id: "purple", label: "Tím", hex: "#b47fe6" },
  { id: "pink", label: "Hồng", hex: "#e87fb8" },
  { id: "red", label: "Đỏ", hex: "#e0604f" },
  { id: "orange", label: "Cam", hex: "#e3913b" },
  { id: "gold", label: "Vàng", hex: "#d8b36a" },
  { id: "none", label: "Không màu", hex: "rgb(255 255 255 / 0.12)" },
] as const;

export type BoxColor = (typeof BOX_COLORS)[number]["id"];

export const boxColorHex = (id?: string) => BOX_COLORS.find((c) => c.id === id)?.hex;
export const isBoxColor = (v: unknown): v is BoxColor => BOX_COLORS.some((c) => c.id === v);
