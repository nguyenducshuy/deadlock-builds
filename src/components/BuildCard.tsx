import Link from "next/link";
import type { Build, Hero } from "@/lib/types";

export function BuildCard({ build, hero }: { build: Build; hero?: Hero | null }) {
  return (
    <Link
      href={`/builds/${build.id}`}
      className="flex gap-3 rounded-lg border border-line bg-panel p-3 transition-colors hover:border-gold-dim"
    >
      {hero?.icon && <img src={hero.icon} alt="" className="h-12 w-12 shrink-0 rounded-md bg-panel-2 object-cover" />}
      <div className="min-w-0">
        <div className="truncate font-semibold">{build.title}</div>
        {build.summary && <p className="line-clamp-2 text-sm text-muted">{build.summary}</p>}
        <div className="mt-1 text-xs text-muted">
          {hero ? `${hero.name} · ` : ""}cập nhật {new Date(build.updated_at).toLocaleDateString("vi-VN")}
        </div>
      </div>
    </Link>
  );
}
