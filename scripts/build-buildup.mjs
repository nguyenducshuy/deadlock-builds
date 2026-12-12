// Lấy bảng "Buildup Per Bullet" (tích dần mỗi viên theo tướng) của các trang bị tích dần từ deadlock.wiki
// → src/data/buildup.json. Game đổi % tích dần mỗi viên theo vũ khí của từng tướng; API chỉ có số gốc.
// Cách dùng: node scripts/build-buildup.mjs  (chạy lại sau bản cập nhật game)
import fs from "node:fs";

const ITEMS = {
  upgrade_weighted_shots: "Weighted_Shots",
  upgrade_slowing_bullets: "Slowing_Bullets",
  upgrade_inhibitor: "Inhibitor",
  upgrade_proc_silence: "Silencer",
  upgrade_toxic_bullets: "Toxic_Bullets",
  upgrade_tech_overflow: "Spiritual_Overflow",
  upgrade_glass_cannon: "Glass_Cannon",
};
const text = (h) => h.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#8201;|&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const out = { source: "deadlock.wiki", fetched: new Date().toISOString().slice(0, 10), items: {} };
for (const [cls, page] of Object.entries(ITEMS)) {
  const html = await (await fetch(`https://deadlock.wiki/${page}`, { headers: { "User-Agent": "Mozilla/5.0 (deadlock-builds buildup script)" } })).text();
  const at = html.indexOf("Buildup Per Bullet");
  if (at < 0) {
    console.warn("không thấy bảng:", page);
    continue;
  }
  const table = html.slice(at, html.indexOf("</table>", at));
  const rows = {};
  for (const tr of table.split(/<tr[^>]*>/).slice(1)) {
    const cells = tr.split(/<t[dh][^>]*>/).slice(1).map((c) => text(c.split(/<\/t[dh]>/)[0]));
    if (cells.length < 4 || !/^\d/.test(cells[1])) continue;
    const [hero, pct, bullets, shots] = cells;
    rows[hero] = { pct: parseFloat(pct), bullets: /^\d/.test(bullets) ? parseInt(bullets) : 1, shots: parseInt(shots) };
  }
  out.items[cls] = rows;
  console.log(page, Object.keys(rows).length, "tướng");
}
// Tốc độ bắn gốc (phát/giây, tính cả thời gian nạp đạn) của vũ khí chính mỗi tướng → giây để kích hoạt
const API = "https://api.deadlock-api.com/v1/assets";
const [heroes, weapons] = await Promise.all([
  fetch(`${API}/heroes?only_active=true`).then((r) => r.json()),
  fetch(`${API}/items/by-type/weapon`).then((r) => r.json()),
]);
out.heroes = {};
for (const h of heroes) {
  const w = weapons.find((x) => x.class_name === h.items?.weapon_primary)?.weapon_info;
  if (w?.shots_per_second_with_reload) out.heroes[h.name] = { sps: Math.round(w.shots_per_second_with_reload * 1000) / 1000 };
}
fs.writeFileSync(new URL("../src/data/buildup.json", import.meta.url), JSON.stringify(out, null, 1) + "\n");
