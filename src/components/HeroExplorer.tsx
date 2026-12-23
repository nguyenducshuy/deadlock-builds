"use client";

import Link from "next/link";
import { TooltipHero } from "./ItemTooltip";
import { img } from "@/lib/img";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { HeroPayload, Item } from "@/lib/types";
import { statsModeDesc, type StatsMode } from "@/lib/statsMode";
import { withUsage } from "@/lib/usage";
import { useStatsMode } from "./StatsMode";
import { heroPath } from "@/lib/slug";
import { HeroBuilds } from "./build/HeroBuilds";
import { Difficulty } from "./Difficulty";
import { HeroItems } from "./HeroItems";
import { HeroMatchups, loadMatchups } from "./HeroMatchups";
import { HeroAbilityMax } from "./HeroAbilityMax";
import { HeroPatches } from "./HeroPatches";
import { StatPanel, type PanelId } from "./HeroStatPanels";
import { Hover } from "./Hover";
import { TIER_COLOR, TierBadge } from "./TierBadge";
import type { HeroRates, Tier } from "@/lib/meta";
import { AbilityTooltipCard } from "./tooltips";
import { loadItems } from "@/lib/itemsClient";

export type HeroTile = {
  id: number;
  name: string;
  card: string | null;
  role: string;
  tags: string[];
  complexity: number | null;
  /** Tier theo tỉ lệ thắng (trang Meta) */
  tier: Tier | null;
  /** Tier theo tỉ lệ thắng đường (phút 15, bỏ hoà) */
  laneTier: Tier | null;
  /** Tỉ lệ thắng / chọn / cấm */
  rates: HeroRates | null;
};

const pct = (v: number) =>
  `${(v * 100).toLocaleString("vi-VN", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`;

/** Một dòng chỉ số lớn: nhãn, số to, thanh đo */
function RateRow({
  label,
  short,
  value,
  fill,
  color,
  extra,
}: {
  label: string;
  short: string;
  value: string;
  fill: number;
  color: string;
  extra?: React.ReactNode;
}) {
  return (
    <div className="min-w-0">
      <div className="flex min-h-4 items-center justify-between gap-2 sm:min-h-5">
        <span className="truncate text-[10px] font-bold uppercase tracking-[0.06em] text-white/55 sm:text-[11px] sm:tracking-[0.14em]">
          {/* Bảng xếp ngang: nhãn ngắn cho đủ chỗ; tên đầy đủ ở tooltip */}
          <span title={label}>{short}</span>
        </span>
        {extra}
      </div>
      <div
        className="font-display text-xl leading-tight tabular-nums sm:text-[30px]"
        style={{ color }}
      >
        {value}
      </div>
      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full transition-[width] duration-500"
          style={{
            width: `${Math.max(3, Math.min(100, fill * 100))}%`,
            background: color,
          }}
        />
      </div>
    </div>
  );
}

const TIER_BADGE_SM = "h-4 w-4 text-[10px] sm:h-5 sm:w-5 sm:text-[11px]";

/** Màu theo mốc: lấy màu của mốc đầu tiên mà giá trị đạt tới, không đạt mốc nào thì dùng màu cuối */
const bandColor = (v: number, bands: [number, string][], rest: string) => bands.find(([min]) => v >= min)?.[1] ?? rest;
/**
 * Pick theo phần sáu (mỗi đội 6 người, 1/6 = được chọn đều như mọi tướng):
 * ≥ 2,5/6 vàng kim · ≥ 2/6 tím · ≥ 1,5/6 xanh đậm · ≥ 1/6 xanh nhạt · ≥ 0,5/6 trắng · dưới 0,5/6 đỏ
 */
const pickColor = (v: number) =>
  bandColor(v, [[2.5 / 6, "var(--color-pick-25)"], [2 / 6, "var(--color-pick-20)"], [1.5 / 6, "var(--color-pick-15)"], [1 / 6, "var(--color-pick-10)"], [0.5 / 6, "var(--color-pick-05)"]], "var(--color-pick-low)");
/** Ban: ≥ 15% đỏ · ≥ 10% xanh đậm · ≥ 5% xanh nhạt · dưới 5% trắng */
const banColor = (v: number) => bandColor(v, [[0.15, "var(--color-ban-15)"], [0.1, "var(--color-ban-10)"], [0.05, "var(--color-ban-05)"]], "var(--color-ban-low)");

/** Bảng winrate / laning / pick / ban cạnh tên tướng; winrate và laning tô theo màu tier của mình */
function RateBoard({
  r,
  className = "",
}: {
  r: HeroRates;
  className?: string;
}) {
  const mode = useStatsMode();
  return (
    <Link
      href="/meta"
      title={`Theo ${statsModeDesc(mode)} từ bản 26-11 · bấm để xem bảng Meta`}
      className={`grid w-full grid-cols-4 gap-2 rounded-2xl bg-black/55 px-2.5 py-3 ring-1 ring-white/10 backdrop-blur-md transition hover:bg-black/70 hover:ring-white/25 sm:w-[500px] sm:gap-4 sm:px-4 lg:w-[520px] ${className}`}
    >
      <RateRow
        label="Tỉ lệ thắng cả trận"
        short="Winrate"
        value={pct(r.win)}
        // 40% → 55% phủ hết thanh
        fill={(r.win - 0.4) / 0.15}
        color={TIER_COLOR[r.tier]}
        extra={
          <span
            className="flex shrink-0 items-center gap-1 text-[10px] font-semibold text-white/60 sm:text-[11px]"
            title={`Hạng ${r.rank}/${r.total} theo tỉ lệ thắng`}
          >
            <TierBadge tier={r.tier} className={TIER_BADGE_SM} />
          </span>
        }
      />
      <RateRow
        label="Tỉ lệ thắng đường ở phút 15 (bỏ hoà)"
        short="Laning"
        value={r.laneWin == null ? "—" : pct(r.laneWin)}
        // 30% → 60% phủ hết thanh (thắng đường chênh lệch nhiều hơn thắng trận)
        fill={r.laneWin == null ? 0 : (r.laneWin - 0.3) / 0.3}
        color={r.laneTier ? TIER_COLOR[r.laneTier] : "rgba(255,255,255,0.5)"}
        extra={r.laneTier && <TierBadge tier={r.laneTier} basis="theo thắng đường" className={TIER_BADGE_SM} />}
      />
      <RateRow
        label="Tỉ lệ chọn"
        short="Pick"
        value={pct(r.pick)}
        // 0% → 50% phủ hết thanh
        fill={r.pick / 0.5}
        color={pickColor(r.pick)}
      />
      <RateRow
        label="Tỉ lệ cấm"
        short="Ban"
        value={r.ban == null ? "—" : pct(r.ban)}
        // 0% → 25% phủ hết thanh
        fill={(r.ban ?? 0) / 0.25}
        color={r.ban == null ? "rgba(255,255,255,0.5)" : banColor(r.ban)}
      />
    </Link>
  );
}

const fold = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d").toLowerCase();

const TABS: { id: PanelId; label: string; icon: React.ReactNode }[] = [
  {
    id: "weapon",
    label: "Chỉ số vũ khí",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        aria-hidden
      >
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v4M12 19v4M1 12h4M19 12h4" />
      </svg>
    ),
  },
  {
    id: "vitality",
    label: "Chỉ số phòng thủ",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        aria-hidden
      >
        <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" />
        <path d="M9 12h6M12 9v6" />
      </svg>
    ),
  },
  {
    id: "spirit",
    label: "Chỉ số phép",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        aria-hidden
      >
        <path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9L12 2.5Z" />
      </svg>
    ),
  },
  {
    id: "boons",
    label: "Phần thưởng ân huệ",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        aria-hidden
      >
        <path d="M12 3 21 12 12 21 3 12Z" />
        <path d="M12 8v8M8 12h8" />
      </svg>
    ),
  },
];

function Section({
  id,
  title,
  action,
  children,
}: {
  id?: string;
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    // min-w-0: ô lưới không bị nội dung rộng (bảng nâng kỹ năng) kéo giãn ra ngoài màn hình điện thoại
    <section
      id={id}
      className="paper min-w-0 scroll-mt-20 rounded-2xl p-4 sm:p-5"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-xl text-white sm:text-2xl">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

const INFO_TABS = [
  "hero-builds",
  "ky-nang",
  "trang-bi",
  "counter",
  "duo",
  "cap-nhat",
  "gioi-thieu",
] as const;
type InfoTab = (typeof INFO_TABS)[number];

/** Màn hình rộng (lg): bảng chỉ số mở khi rê chuột; hẹp hơn thì là khung trượt, chỉ bật/tắt khi bấm */
const isWide = () => matchMedia("(min-width: 1024px)").matches;

/** Màn chọn tướng giống game + toàn bộ thông tin tướng khi cuộn xuống */
export function HeroExplorer({
  heroes,
  initial,
  mode = "all",
}: {
  heroes: HeroTile[];
  initial: HeroPayload;
  /** Chế độ trận của số liệu (trang dựng lại màn này khi đổi chế độ) */
  mode?: StatsMode;
}) {
  const [payload, setPayload] = useState<HeroPayload>(initial);
  const [loadingId, setLoadingId] = useState<number | null>(null);
  const [panel, setPanel] = useState<PanelId | null>(null);
  const [query, setQuery] = useState("");
  // Ô tier trên ảnh tướng: theo tỉ lệ thắng trận hay theo thắng đường
  const [tierBy, setTierBy] = useState<"win" | "lane">("win");
  // Bộ nhớ đệm các tướng đã tải / đang tải (chung cho rê chuột và bấm)
  const cacheRef = useRef(
    new Map<number, Promise<HeroPayload>>([
      [initial.detail.hero.id, Promise.resolve(initial)],
    ]),
  );
  const d = payload.detail;
  const hero = d.hero;

  // Chọn tướng xong: tải ngầm Counter / Duo (lần đầu mỗi tướng mất vài giây ở server)
  // để bấm sang tab là có ngay; đợi trang rảnh rồi mới tải, không tranh với ảnh / dữ liệu đang hiện
  useEffect(() => {
    const id = hero.id;
    const go = () => {
      loadMatchups(id, mode).catch(() => {});
    };
    const t = setTimeout(go, 1200);
    return () => clearTimeout(t);
  }, [hero.id, mode]);
  const rates = heroes.find((h) => h.id === hero.id)?.rates ?? null;

  /** Tải dữ liệu tướng + tải trước ảnh nền và ảnh lớn (gọi khi rê chuột để bấm là hiện ngay) */
  const load = useCallback((id: number) => {
    let p = cacheRef.current.get(id);
    if (!p) {
      p = fetch(`/api/heroes/${id}/data/${mode}`).then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json() as Promise<HeroPayload>;
      });
      p.then((data) => {
        for (const src of [
          img(data.detail.hero.background, 1920, 60),
          img(data.detail.art, 640),
        ])
          if (src) new Image().src = src;
      }).catch(() => cacheRef.current.delete(id));
      cacheRef.current.set(id, p);
    }
    return p;
  }, [mode]);

  const select = useCallback(
    async (id: number) => {
      setPanel(null);
      // Điện thoại / tablet: ảnh và tên tướng nằm trên lưới → cuộn lên để thấy tướng vừa chọn
      if (!isWide()) window.scrollTo({ top: 0 });
      // Đổi đường dẫn để chia sẻ / tải lại vẫn đúng tướng
      const tile = heroes.find((h) => h.id === id);
      const path = tile ? heroPath(tile.name) : `/heroes/${id}`;
      window.history.replaceState(null, "", path + window.location.hash);
      setLoadingId(id);
      try {
        const data = await load(id);
        setPayload(data);
        // Tiêu đề tab giống khi mở thẳng /heroes/[id]
        document.title = `Build ${data.detail.hero.name} · Deadlock Builds`;
      } catch {
        window.location.href = path;
      } finally {
        setLoadingId(null);
      }
    },
    [load, heroes],
  );

  // Danh sách trang bị (nặng) chỉ tải khi cuộn gần tới khu tab (Build / Trang bị đều cần)
  const [items, setItems] = useState<Item[] | null>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = tabsRef.current;
    if (!el || items) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        loadItems()
          .then((data) => setItems(data))
          .catch(() => setItems([]));
      },
      { rootMargin: "800px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [items]);

  // Esc đóng bảng chỉ số
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPanel(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const q = fold(query.trim());
  const isMatch = (h: (typeof heroes)[number]) =>
    !q || fold([h.name, h.role, ...h.tags].join(" ")).includes(q);
  const firstMatch = q ? heroes.find(isMatch) : undefined;
  // Build và số liệu của tướng là cho chế độ cơ bản: bỏ món riêng của Street Brawl và món Giáng Sinh của The Broker
  // (bảng chọn món khi sửa build và tab Trang bị đều lấy từ đây)
  const heroItems = useMemo(
    () =>
      items
        ? withUsage(items.filter((i) => (i.group ?? "base") === "base"), payload.usage, `với ${hero.name}`)
        : null,
    [items, payload.usage, hero.name],
  );
  const builds = payload.builds;

  // ----- Tab thông tin tướng (mã tab = #hash trên đường dẫn, để chia sẻ / tải lại vẫn đúng tab) -----
  const hasAbout = Boolean(hero.playstyle || hero.lore);
  const tabs: { id: InfoTab; label: string }[] = [
    { id: "hero-builds", label: "Build" },
    { id: "ky-nang", label: "Kỹ năng" },
    { id: "trang-bi", label: "Trang bị" },
    { id: "counter", label: "Counter" },
    { id: "duo", label: "Duo" },
    { id: "cap-nhat", label: "Cập nhật" },
    ...(hasAbout
      ? [
          {
            id: "gioi-thieu" as const,
            label: hero.lore ? "Lối chơi & tiểu sử" : "Lối chơi",
          },
        ]
      : []),
  ];
  const [tab, setTab] = useState<InfoTab>("hero-builds");

  const openTab = useCallback((id: InfoTab, scroll = true) => {
    setTab(id);
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${id === "hero-builds" ? "" : `#${id}`}`,
    );
    // Đưa thanh tab lên đầu màn hình nếu đang ở trên nó (màn chọn tướng) hoặc đã cuộn quá xa xuống
    const el = tabsRef.current;
    if (scroll && el && Math.abs(el.getBoundingClientRect().top) > 80)
      el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  // Thanh tab cuộn ngang trên điện thoại: mờ mép phải khi còn tab phía sau; tab đang chọn luôn trong khung nhìn
  const tabBar = useRef<HTMLDivElement>(null);
  const markTabEnd = useCallback(() => {
    const el = tabBar.current;
    if (el)
      el.dataset.end = String(
        el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
      );
  }, []);
  useEffect(() => {
    const el = tabBar.current;
    const btn = el?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (el && btn)
      el.scrollTo({
        left: btn.offsetLeft - (el.clientWidth - btn.offsetWidth) / 2,
        behavior: "smooth",
      });
    markTabEnd();
  }, [tab, markTabEnd]);

  // Mở đúng tab theo #hash khi vào trang (vd. link #hero-builds từ trang admin)
  useEffect(() => {
    const id = window.location.hash.slice(1) as InfoTab;
    if (!INFO_TABS.includes(id)) return;
    setTab(id);
    // instant: cuộn mượt bị ngắt giữa chừng khi trang còn đang dựng, dừng lại ở ảnh tướng
    requestAnimationFrame(() =>
      tabsRef.current?.scrollIntoView({ behavior: "instant", block: "start" }),
    );
  }, []);

  // Đổi sang tướng không có lối chơi / tiểu sử mà đang mở tab đó → về tab Build
  useEffect(() => {
    if (tab === "gioi-thieu" && !hasAbout) setTab("hero-builds");
  }, [tab, hasAbout]);

  const statButtons = TABS.map((t) => (
    <button
      key={t.id}
      type="button"
      aria-label={t.label}
      aria-expanded={panel === t.id}
      title={t.label}
      onMouseEnter={() => isWide() && setPanel(t.id)}
      onFocus={() => setPanel(t.id)}
      onClick={(e) => {
        // Chuột: rê là mở (không bật/tắt khi bấm). Cảm ứng / bàn phím: bấm để bật/tắt.
        const type = (e.nativeEvent as PointerEvent).pointerType;
        if (type === "mouse" && isWide()) return setPanel(t.id);
        setPanel(panel === t.id ? null : t.id);
      }}
      className={`grid h-10 w-10 place-items-center rounded-l-full rounded-r-md transition sm:h-11 sm:w-12 ${
        panel === t.id
          ? "bg-white text-on-gold"
          : "bg-black/55 text-white/80 ring-1 ring-white/10 hover:bg-black/75 hover:text-white"
      }`}
    >
      {t.icon}
    </button>
  ));

  return (
    // Tooltip trang bị trong trang tướng / bảng build hiện chỉ số theo đúng tướng này (vd tích dần mỗi viên)
    <TooltipHero.Provider value={hero.name}>
    {/* --hero: màu tướng cho vòng tròn kỹ năng (màn chọn tướng, bảng nâng kỹ năng, trang bị phù phép) */}
    <div
      className="space-y-8"
      style={
        hero.color
          ? ({ "--hero": hero.color } as React.CSSProperties)
          : undefined
      }
    >
      {/* ===== Màn chọn tướng ===== */}
      <section className="relative left-1/2 -mt-5 w-screen -translate-x-1/2 overflow-hidden border-b border-white/5 bg-[#0b0d0d] sm:-mt-8">
        {hero.background && (
          <img
            src={img(hero.background, 1920, 60)}
            fetchPriority="high"
            alt=""
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[75%_center] opacity-95"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b0d0d] via-[#0b0d0d]/70 to-transparent lg:from-[#0b0d0d]/90 lg:via-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0b0d0d] to-transparent" />

        <div className="relative grid gap-4 px-3 pb-6 pt-5 sm:px-6 lg:min-h-[calc(100vh-64px)] lg:grid-cols-[minmax(0,46%)_minmax(0,1fr)] lg:gap-8 lg:px-8 lg:pt-8 xl:px-12">
          {/* --- Lưới tướng --- */}
          <div className="relative order-3 lg:order-1 lg:self-start">
            {/* PC: thẻ tỉ lệ nằm sát lưới tướng, đáy ngang đáy lưới */}
            {rates && (
              // Màn rộng: cạnh lưới tướng, đáy ngang đáy lưới (cột ảnh đủ rộng để không đè lên tên)
              <div className="absolute bottom-0 left-full z-10 ml-6 hidden min-[1880px]:block">
                <RateBoard r={rates} className="sm:!w-[440px] lg:!w-[440px] sm:!gap-3" />
              </div>
            )}
            <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
              <h1 className="sr-only">Chọn tướng</h1>
              <div role="tablist" aria-label="Xếp tier theo" className="flex gap-5 sm:gap-7">
                {(
                  [
                    ["win", "Theo winrate", "Tier theo tỉ lệ thắng cả trận"],
                    ["lane", "Theo laning","Tier theo tỉ lệ thắng đường ở phút 15 (bỏ hoà)"],
                  ] as const
                ).map(([id, label, hint]) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={tierBy === id}
                    title={hint}
                    onClick={() => setTierBy(id)}
                    className={`-mb-px border-b-2 pb-1 font-display text-lg uppercase tracking-wide transition sm:text-2xl ${
                      tierBy === id ? "border-gold text-[#e9e4d8]" : "border-transparent text-[#8fa59c]/70 hover:text-[#8fa59c]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <input
                className="input !w-full !rounded-lg !bg-black/40 sm:!w-56"
                placeholder="Tìm tướng, vai trò…"
                aria-label="Tìm tướng"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                // Enter: mở luôn tướng khớp đầu tiên
                onKeyDown={(e) => {
                  if (e.key !== "Enter" || !firstMatch) return;
                  e.currentTarget.blur();
                  gridRef.current?.querySelector<HTMLElement>(`[data-hero="${firstMatch.id}"]`)?.click();
                }}
              />
            </div>
            {q && !firstMatch && (
              <p className="mb-3 flex flex-wrap items-center gap-2 text-sm text-text/70" role="status">
                Không có tướng nào khớp “{query.trim()}”.
                <button type="button" className="font-semibold text-gold hover:underline" onClick={() => setQuery("")}>
                  Xoá tìm kiếm
                </button>
              </p>
            )}
            <div
              ref={gridRef}
              className="grid grid-cols-6 gap-1.5 sm:grid-cols-9 sm:gap-2"
            >
              {heroes.map((h) => {
                const match = isMatch(h);
                const active = h.id === hero.id;
                const tileTier = tierBy === "lane" ? h.laneTier : h.tier;
                return (
                  <button
                    key={h.id}
                    type="button"
                    data-hero={h.id}
                    onClick={() => select(h.id)}
                    onPointerEnter={() => load(h.id)}
                    onFocus={() => load(h.id)}
                    aria-pressed={active}
                    aria-label={`${h.name}${tileTier ? `, tier ${tierBy === "lane" ? "đi đường " : ""}${tileTier}` : ""}`}
                    title={h.name}
                    className={`group relative aspect-[5/8] overflow-hidden rounded-[3px] bg-[#2b2f2f] p-[3px] shadow-[0_4px_10px_rgba(0,0,0,0.6)] ring-2 transition duration-150 ${
                      active
                        ? "z-10 scale-105 ring-[#e9e4d8] shadow-[0_0_18px_rgba(233,228,216,0.35)]"
                        : "ring-black/60 hover:ring-white/50"
                    } ${match ? "" : "opacity-20"}`}
                  >
                    {h.card && (
                      <img
                        src={img(h.card, 256, 60)}
                        alt=""
                        loading="lazy"
                        className={`h-full w-full rounded-[2px] object-cover object-top transition duration-200 ${active ? "" : "brightness-[0.82] group-hover:brightness-100"}`}
                      />
                    )}
                    {loadingId === h.id && (
                      <span className="absolute inset-0 grid place-items-center bg-black/50">
                        <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      </span>
                    )}
                    {tileTier && (
                      <span className="absolute right-1 top-1">
                        <TierBadge
                          tier={tileTier}
                          basis={tierBy === "lane" ? "theo thắng đường" : "theo tỉ lệ thắng"}
                          className="h-6 w-6 text-[14px] shadow-[0_1px_4px_rgba(0,0,0,0.8)] sm:h-7 sm:w-7 sm:text-[16px]"
                        />
                      </span>
                    )}
                    <span className="absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-black/70 to-transparent pb-1 pt-2">
                      <Difficulty value={h.complexity} size="sm" />
                    </span>
                  </button>
                );
              })}
            </div>
            {/* PC màn hẹp hơn: ngay dưới lưới tướng (đặt cạnh lưới thì đè lên tên tướng) */}
            {rates && (
              <div className="mt-4 hidden lg:block min-[1880px]:!hidden">
                <RateBoard r={rates} />
              </div>
            )}
          </div>

          {/* Điện thoại: bảng tỉ lệ thành một hàng riêng dưới ảnh tướng (không đè lên ảnh) */}
          {rates && (
            <div className="order-2 sm:mx-auto sm:w-fit lg:hidden">
              <RateBoard r={rates} />
            </div>
          )}

          {/* --- Ảnh lớn + tên + kỹ năng + bảng chỉ số --- */}
          <div className="relative order-1 h-[calc(100svh-280px)] min-h-[440px] sm:h-auto sm:min-h-[560px] lg:order-2 lg:min-h-0">
            {d.art && (
              <img
                key={d.art}
                src={img(d.art, 640)}
                alt={hero.name}
                className="pointer-events-none absolute bottom-0 -left-[25%] h-[88%] w-[150%] max-w-none object-contain object-bottom sm:left-0 sm:w-auto sm:h-[82%] sm:max-w-[75%] sm:object-contain sm:object-bottom drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)] [mask-image:linear-gradient(to_bottom,black_72%,transparent_98%)] lg:left-[6%] lg:h-[90%]"
              />
            )}

            {/* Tên + thẻ + kỹ năng (góc phải dưới như game) */}
            <div className="absolute inset-x-0 bottom-0 flex flex-col items-end gap-3 pb-1 pl-3 pr-0 sm:flex-row sm:justify-end sm:gap-6 lg:flex-col lg:pb-6">
              <div className="relative flex min-w-0 flex-col items-end gap-2 sm:gap-3">
                {/* 4 nút bảng chỉ số ngay trên tên, sát phải: luôn nằm trên khối tên nên không đè lên tên / kỹ năng */}
                <div
                  className="absolute bottom-full right-0 z-20 mb-3 flex flex-col gap-2"
                  onMouseLeave={() => isWide() && setPanel(null)}
                >
                  {statButtons}
                  {panel && (
                    <div className="absolute bottom-0 right-full mr-2 hidden w-[min(540px,calc(100vw-80px))] lg:block">
                      <StatPanel id={panel} d={d} />
                    </div>
                  )}
                </div>
                {hero.nameImage ? (
                  <img
                    src={hero.nameImage}
                    alt={hero.name}
                    className="h-14 w-auto max-w-[80%] object-contain drop-shadow-[0_6px_16px_rgba(0,0,0,0.7)] sm:h-24 lg:h-28"
                  />
                ) : (
                  <h2 className="font-display text-5xl text-white drop-shadow-lg">
                    {hero.name}
                  </h2>
                )}
                <p className="max-w-[230px] text-right text-xs font-semibold text-[#cfeee2] drop-shadow sm:max-w-md sm:text-base">
                  {hero.role}
                </p>
                <div className="flex flex-wrap justify-end gap-1.5 sm:gap-2">
                  {hero.tags.map((t, i) => (
                    <span
                      key={t}
                      className={`hero-tag px-2 py-0.5 font-display text-xs uppercase text-white shadow-lg sm:px-3 sm:py-1 sm:text-lg ${
                        i % 2 ? "rotate-2" : "-rotate-1"
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2 sm:gap-3">
                  {d.abilities.map((a, i) => (
                    <span key={a.id} className="relative">
                      <Hover content={<AbilityTooltipCard ability={a} />}>
                        <span
                          tabIndex={0}
                          role="button"
                          aria-label={`Kỹ năng ${i + 1}: ${a.name}`}
                          className="ability-orb group grid h-12 w-12 cursor-help place-items-center rounded-full shadow-[0_6px_18px_-4px_rgba(0,0,0,0.8)] ring-2 ring-[#0b0d0d]/60 transition hover:scale-110 sm:h-[72px] sm:w-[72px]"
                        >
                          {a.image && (
                            <img
                              src={img(a.image, 96)}
                              alt=""
                              className="h-8 w-8 object-contain sm:h-11 sm:w-11"
                            />
                          )}
                        </span>
                      </Hover>
                      {/* Kỹ năng dạng thứ hai (Silver dạng sói): icon nhỏ góc dưới phải như trong game */}
                      {a.sub && (
                        <Hover
                          className="absolute -bottom-1 -right-1 inline-flex"
                          content={
                            <AbilityTooltipCard
                              ability={a.sub}
                              altOf={a.name}
                            />
                          }
                        >
                          <span
                            tabIndex={0}
                            role="button"
                            aria-label={`Dạng biến hình của kỹ năng ${i + 1}: ${a.sub.name}`}
                            className="ability-orb grid h-6 w-6 cursor-help place-items-center rounded-full ring-2 ring-[#0b0d0d] transition hover:scale-125 sm:h-8 sm:w-8"
                          >
                            {a.sub.image && (
                              <img
                                src={img(a.sub.image, 64)}
                                alt=""
                                className="h-4 w-4 object-contain sm:h-5 sm:w-5"
                              />
                            )}
                          </span>
                        </Hover>
                      )}
                    </span>
                  ))}
                </div>
                <a
                  href="#hero-builds"
                  onClick={(e) => {
                    e.preventDefault();
                    openTab("hero-builds");
                  }}
                  className="mt-0.5 inline-flex items-center gap-1 rounded-full bg-black/50 px-3 py-1 text-xs font-semibold sm:mt-1 sm:px-4 sm:py-1.5 sm:text-sm text-white ring-1 ring-white/15 hover:bg-black/70"
                >
                  Xem build & thông tin <span aria-hidden>↓</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Điện thoại / tablet: bảng chỉ số trượt từ dưới lên (nằm cuối danh sách tướng thì không ai thấy) */}
        {/* Portal ra body: section có transform nên `fixed` bên trong bị neo theo section chứ không theo màn hình */}
        {panel &&
          createPortal(
            <div
              className="fixed inset-0 z-50 flex items-end justify-center lg:hidden"
              role="dialog"
              aria-modal="true"
            >
              <button
                type="button"
                aria-label="Đóng"
                className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
                onClick={() => setPanel(null)}
              />
              <div className="relative max-h-[88vh] w-full overflow-y-auto overscroll-contain px-2 pb-3 pt-12">
                <button
                  type="button"
                  autoFocus
                  onClick={() => setPanel(null)}
                  className="absolute right-3 top-1.5 z-10 rounded-full bg-black/75 px-4 py-1.5 text-sm font-bold text-white ring-1 ring-white/25"
                >
                  Đóng ✕
                </button>
                <div className="mx-auto max-w-[600px]">
                  <StatPanel id={panel} d={d} />
                </div>
              </div>
            </div>,
            document.body,
          )}
      </section>

      {/* ===== Thông tin tướng, chia tab ===== */}
      <div ref={tabsRef} className="scroll-mt-14 sm:scroll-mt-16">
        <div
          role="tablist"
          aria-label={`Thông tin ${hero.name}`}
          ref={tabBar}
          onScroll={markTabEnd}
          className="sticky top-14 z-20 -mx-3 mb-4 flex gap-0 overflow-x-auto border-b border-white/10 bg-ink/85 px-1 sm:gap-1 backdrop-blur-xl [scrollbar-width:none] [mask-image:linear-gradient(to_right,black_85%,transparent)] data-[end=true]:[mask-image:none] sm:top-16 sm:[mask-image:none] sm:-mx-4 sm:px-4"
        >
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls={`panel-${t.id}`}
              onClick={() => openTab(t.id)}
              className={`shrink-0 whitespace-nowrap border-b-2 px-2.5 py-3 text-[13px] font-bold transition sm:px-4 sm:text-base ${
                tab === t.id
                  ? "border-gold text-white"
                  : "border-transparent text-white/55 hover:text-white"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Giữ mọi tab trong trang (chỉ ẩn) để không mất lựa chọn build khi đổi tab */}
        <div
          id="panel-hero-builds"
          role="tabpanel"
          aria-labelledby="tab-hero-builds"
          hidden={tab !== "hero-builds"}
        >
          <Section title={`Build ${hero.name}`}>
            <div>
              <HeroBuilds
                key={hero.id}
                heroId={hero.id}
                heroName={hero.name}
                heroColor={hero.color}
                abilities={d.abilities}
                unlockAt={d.boons.unlockAt}
                published={builds}
                items={heroItems}
                usage={payload.usage}
              />
            </div>
          </Section>
        </div>

        <div
          id="panel-ky-nang"
          role="tabpanel"
          aria-labelledby="tab-ky-nang"
          hidden={tab !== "ky-nang"}
        >
          <Section title="Kỹ năng">
            {tab === "ky-nang" && (
              <HeroAbilityMax heroId={hero.id} abilities={d.abilities} />
            )}
            <div className="grid gap-4 xl:grid-cols-2">
              {d.abilities.flatMap((a) => [
                <div key={a.id} className="[&>*]:!w-full [&>*]:!max-w-none">
                  <AbilityTooltipCard ability={a} />
                </div>,
                ...(a.sub
                  ? [
                      <div
                        key={a.sub.id}
                        className="[&>*]:!w-full [&>*]:!max-w-none"
                      >
                        <AbilityTooltipCard ability={a.sub} altOf={a.name} />
                      </div>,
                    ]
                  : []),
              ])}
            </div>
          </Section>
        </div>

        <div
          id="panel-trang-bi"
          role="tabpanel"
          aria-labelledby="tab-trang-bi"
          hidden={tab !== "trang-bi"}
        >
          <Section title={`Trang bị với ${hero.name}`}>
            <div>
              {heroItems ? (
                <HeroItems items={heroItems} heroName={hero.name} />
              ) : (
                <div
                  className="grid grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-2.5"
                  aria-busy="true"
                  aria-label="Đang tải trang bị"
                >
                  {Array.from({ length: 12 }, (_, i) => (
                    <div
                      key={i}
                      className="h-32 animate-pulse rounded-lg bg-white/5"
                    />
                  ))}
                </div>
              )}
            </div>
          </Section>
        </div>

        {/* Counter / Duo: chỉ dựng (và tải số liệu) khi mở tab */}
        {(tab === "counter" || tab === "duo") && (
          <div
            id={`panel-${tab}`}
            role="tabpanel"
            aria-labelledby={`tab-${tab}`}
          >
            <HeroMatchups
              mode={tab}
              heroId={hero.id}
              heroName={hero.name}
              heroes={heroes}
              onSelect={select}
            />
          </div>
        )}

        {/* Cập nhật: thay đổi của tướng qua từng phiên bản, chỉ tải khi mở tab */}
        {tab === "cap-nhat" && (
          <div
            id="panel-cap-nhat"
            role="tabpanel"
            aria-labelledby="tab-cap-nhat"
          >
            <HeroPatches heroId={hero.id} heroName={hero.name} />
          </div>
        )}

        {hasAbout && (
          <div
            id="panel-gioi-thieu"
            role="tabpanel"
            aria-labelledby="tab-gioi-thieu"
            hidden={tab !== "gioi-thieu"}
            className="grid gap-6 lg:grid-cols-2"
          >
            {hero.playstyle && (
              <Section title="Lối chơi">
                <p className="whitespace-pre-line leading-relaxed text-text/90">
                  {hero.playstyle}
                </p>
              </Section>
            )}
            {hero.lore && (
              <Section title="Tiểu sử">
                <details className="group">
                  <summary className="cursor-pointer list-none">
                    <p className="line-clamp-4 whitespace-pre-line leading-relaxed text-text/80 group-open:line-clamp-none">
                      {hero.lore}
                    </p>
                    <span className="mt-2 inline-block text-sm font-semibold text-gold group-open:hidden">
                      Đọc tiếp ▾
                    </span>
                  </summary>
                </details>
              </Section>
            )}
          </div>
        )}
      </div>
    </div>
    </TooltipHero.Provider>
  );
}
