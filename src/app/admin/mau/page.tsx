import { PaletteEditor } from "@/components/admin/PaletteEditor";
import { getPaletteOverrides } from "@/lib/paletteServer";

export const metadata = { title: "Bảng màu" };

export default async function PalettePage() {
  return <PaletteEditor saved={await getPaletteOverrides()} />;
}
