// Trích tên tiếng Việt (item, skill, vai trò tướng) từ gói Việt hoá Deadlock VN
// thành src/data/vi.json để website dùng.
//
// Cách dùng:  npm run i18n:vi -- <thư mục gói Việt hoá>
// Mặc định:   deadlockvn-* mới nhất trong thư mục dự án.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
let packDir = process.argv[2];
if (!packDir) {
  const candidates = fs.readdirSync(root).filter((d) => d.startsWith("deadlockvn-")).sort();
  if (!candidates.length) {
    console.error("Không tìm thấy thư mục deadlockvn-*. Truyền đường dẫn gói Việt hoá làm tham số.");
    process.exit(1);
  }
  packDir = candidates.at(-1);
}
const locDir = path.resolve(root, packDir, "game/citadel/resource/localization");

/** Đọc file KeyValues của Valve: dòng dạng "key"   "value" */
function readTokens(file) {
  const text = fs.readFileSync(path.join(locDir, file), "utf8").replace(/^﻿/, "");
  const tokens = new Map();
  const re = /^\s*"((?:[^"\\]|\\.)*)"\s+"((?:[^"\\]|\\.)*)"/;
  for (const line of text.split(/\r?\n/)) {
    const m = re.exec(line);
    if (m) tokens.set(m[1], m[2].replace(/\\"/g, '"').replace(/\\n/g, "\n"));
  }
  return tokens;
}

const clean = (s) =>
  s
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();

const modNames = readTokens("citadel_gc_mod_names/citadel_gc_mod_names_vietnamese.txt");
const heroes = readTokens("citadel_heroes/citadel_heroes_vietnamese.txt");

const names = {};
const quips = {};
const roles = {};

// Tên item shop (upgrade_*)
for (const [k, v] of modNames) {
  if (!k.endsWith("_search") && v.trim()) names[k] = clean(v);
}

// Tên skill: key nào có kèm _quip hoặc _desc (class_name skill không thống nhất tiền tố)
const main = readTokens("citadel_main/citadel_main_vietnamese.txt");
for (const tokens of [main, heroes]) {
  for (const [k, v] of tokens) {
    if (/_(quip|desc|search|label|header)$/.test(k) || !v.trim()) continue;
    if (tokens.has(`${k}_quip`) || tokens.has(`${k}_desc`)) {
      names[k] ??= clean(v);
      const quip = tokens.get(`${k}_quip`);
      if (quip) quips[k] = clean(quip);
    }
  }
}

// Vai trò tướng: hero_<tên>_role
for (const [k, v] of heroes) {
  const m = /^(hero_[a-z0-9_]+)_role$/.exec(k);
  if (m) roles[m[1]] = clean(v);
}

// Mô tả đầy đủ cho tooltip (giữ HTML <span class> và chỗ trống {s:...} / {g:...} để web điền số)
const mods = readTokens("citadel_mods/citadel_mods_vietnamese.txt");
const attributes = readTokens("citadel_attributes/citadel_attributes_vietnamese.txt");
const all = [mods, heroes, main, attributes, modNames];
const lookup = (key) => {
  for (const t of all) if (t.has(key)) return t.get(key);
  return undefined;
};

const descs = {};
for (const k of Object.keys(names)) {
  const entry = {};
  for (const suffix of ["desc", "t1_desc", "t2_desc", "t3_desc"]) {
    const v = lookup(`${k}_${suffix}`);
    if (v && v.trim()) entry[suffix] = v.trim();
  }
  if (Object.keys(entry).length) descs[k] = entry;
}

// Nhãn thông số: <TênThôngSố>_label → "Hồi Chiêu"
const labels = {};
for (const t of all)
  for (const [k, v] of t) {
    const m = /^(.+)_label$/.exec(k);
    if (m && !k.endsWith("_postvalue_label") && v.trim()) labels[m[1]] ??= clean(v);
  }

// Thuộc tính chèn trong mô tả: {g:citadel_inline_attribute:'SpiritDamage'} → "sát thương phép"
const inline = {};
for (const t of all)
  for (const [k, v] of t) {
    const m = /^InlineAttribute_(.+)$/.exec(k);
    if (m && v.trim()) inline[m[1]] ??= clean(v);
  }

// Thẻ phân loại trong shop: EShopFilterStatus_Grounded → "Kéo Xuống Đất" (khoá: chữ thường, bỏ _)
const filters = {};
for (const t of all)
  for (const [k, v] of t) {
    const m = /^EShopFilter(.+)$/.exec(k);
    if (m && v.trim()) filters[m[1].replace(/_/g, "").toLowerCase()] ??= clean(v);
  }

// Tướng: thẻ (Citadel_<Tên>_HeroTag_n), lối chơi, tiểu sử — khoá theo class_name (hero_bookworm)
const heroInfo = {};
for (const [k, v] of heroes) {
  const m = /^(hero_[a-z0-9_]+)_(playstyle|lore)$/.exec(k);
  if (m && v.trim()) (heroInfo[m[1]] ??= {})[m[2]] = v.trim();
}
for (const [k, v] of heroes) {
  const m = /^Citadel_([A-Za-z0-9]+)_HeroTag_(\d)$/.exec(k);
  if (!m || !v.trim()) continue;
  // Vài tướng dùng tên nội bộ khác giữa key thẻ và class_name
  const TAG_ALIAS = { abrams: "atlas", engineer: "forge", vindicta: "hornet", geist: "ghost", digger: "krill" };
  const short = m[1].toLowerCase();
  const cls = `hero_${TAG_ALIAS[short] ?? short}`;
  const info = (heroInfo[cls] ??= {});
  (info.tags ??= [])[Number(m[2]) - 1] = clean(v);
}
for (const info of Object.values(heroInfo)) if (info.tags) info.tags = info.tags.filter(Boolean);

const out = {
  source: path.basename(path.resolve(root, packDir)),
  names,
  quips,
  roles,
  descs,
  labels,
  inline,
  filters,
  heroes: heroInfo,
};
const outFile = path.join(root, "src/data/vi.json");
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(out) + "\n");
console.log(
  `Đã ghi ${path.relative(root, outFile)} (${Math.round(fs.statSync(outFile).size / 1024)}KB): ` +
    `${Object.keys(names).length} tên, ${Object.keys(quips).length} mô tả ngắn, ${Object.keys(descs).length} mô tả đầy đủ, ` +
    `${Object.keys(labels).length} nhãn thông số, ${Object.keys(inline).length} thuộc tính, ${Object.keys(roles).length} vai trò tướng.`,
);
