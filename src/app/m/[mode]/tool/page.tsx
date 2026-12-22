import type { Metadata } from "next";
import { DuoVsDuo } from "@/components/DuoVsDuo";
import { LoadFailed } from "@/components/LoadFailed";
import { MetaComp } from "@/components/MetaComp";
import { getMeta, metaParts } from "@/lib/meta";
import { slim } from "@/lib/slim";
import { requireData } from "@/lib/staticBuild";
import { parseStatsMode } from "@/lib/statsMode";

// Trang tĩnh: mở là có ngay, quá 12 giờ (nhịp của các bảng số liệu) thì lượt mở kế tiếp làm mới ở nền
export const dynamic = "force-static";
export const revalidate = 43200;
export const maxDuration = 60;

export const metadata: Metadata = {
  title: "Tool",
  description: "Cặp đấu cặp theo từng đường và đội hình đấu đội hình: chọn tướng hai bên để so số liệu đi đường, tỉ lệ thắng, chia đường đề xuất.",
};

export default async function ToolPage({ params }: { params: Promise<{ mode: string }> }) {
  const meta = await getMeta(parseStatsMode((await params).mode));
  await requireData(metaParts(meta));
  if (!meta) return <LoadFailed what="số liệu" />;
  const heroes = slim(meta);
  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display text-3xl text-white sm:text-4xl">Tool</h1>
        <p className="text-sm text-text/60">Chọn tướng hai bên để so: cặp đấu cặp ở từng đường, hoặc đội hình 6 tướng đấu đội hình.</p>
      </header>
      <div id="cap" className="scroll-mt-28">
        <DuoVsDuo heroes={heroes} />
      </div>
      <div id="doihinh" className="scroll-mt-28">
        <MetaComp heroes={heroes} />
      </div>
    </div>
  );
}
