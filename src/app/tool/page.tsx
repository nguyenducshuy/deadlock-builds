import type { Metadata } from "next";
import { DuoVsDuo } from "@/components/DuoVsDuo";
import { MetaComp } from "@/components/MetaComp";
import { StatsModeSync } from "@/components/StatsMode";
import { getMeta } from "@/lib/meta";
import { slim } from "@/lib/slim";
import { getStatsMode } from "@/lib/statsModeServer";

// Số liệu theo chế độ trận người xem chọn (cookie) → dựng mỗi lần mở; số liệu deadlock-api vẫn cache

export const metadata: Metadata = {
  title: "Tool",
  description: "Cặp đấu cặp theo từng đường và đội hình đấu đội hình: chọn tướng hai bên để so số liệu đi đường, tỉ lệ thắng, chia đường đề xuất.",
};

export default async function ToolPage() {
  const mode = await getStatsMode();
  const heroes = await getMeta(mode).then((h) => h && slim(h));
  if (!heroes) {
    return <p className="rounded-xl border border-line bg-panel p-4 text-sm text-muted">Không tải được số liệu từ deadlock-api. Hãy thử lại sau ít phút.</p>;
  }
  return (
    <div className="space-y-8">
      <StatsModeSync mode={mode} />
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
