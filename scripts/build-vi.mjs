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

const out = { source: path.basename(path.resolve(root, packDir)), names, quips, roles };
const outFile = path.join(root, "src/data/vi.json");
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(out, null, 1) + "\n");
console.log(
  `Đã ghi ${path.relative(root, outFile)}: ${Object.keys(names).length} tên, ${Object.keys(quips).length} mô tả skill, ${Object.keys(roles).length} vai trò tướng.`,
);
