import { img } from "@/lib/img";
import Link from "next/link";
import type { Build, Hero } from "@/lib/types";

export function BuildCard({ build, hero }: { build: Build; hero?: Hero | null }) {
  const itemCount = build.item_groups.reduce((n, g) => n + g.items.length, 0);
  return (
    <Link
      href={`/builds/${build.id}`}
      className="group relative flex gap-3 overflow-hidden rounded-xl bg-white/[0.03] p-3 ring-1 ring-inset ring-white/5 transition hover:bg-white/[0.06] hover:ring-gold/40"
    >
      {hero?.icon && (
        <img src={img(hero.icon, 128)} alt="" className="h-14 w-14 shrink-0 rounded-lg bg-black/30 object-cover ring-1 ring-white/10" />
      )}
      <div className="min-w-0 flex-1">
        <div className="truncate font-display text-[17px] text-white transition group-hover:text-gold">{build.title}</div>
        {build.summary && <p className="line-clamp-2 text-sm text-text/65">{build.summary}</p>}
        <div className="mt-1.5 flex flex-wrap gap-x-3 text-xs text-muted">
          {hero && <span className="font-semibold text-text/80">{hero.name}</span>}
          <span>{itemCount} trang bị</span>
          <span>cập nhật {new Date(build.updated_at).toLocaleDateString("vi-VN")}</span>
        </div>
      </div>
      <span className="self-center text-xl text-white/20 transition group-hover:translate-x-0.5 group-hover:text-gold">›</span>
    </Link>
  );
}
