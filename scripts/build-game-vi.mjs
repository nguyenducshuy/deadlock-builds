// Tạo file việt hoá món Giáng Sinh (The Broker) cho game từ bản dịch của web, và file màn sự kiện theo mùa (citadel_seasonal).
// Đồng thời ghép chữ mới hoặc đã đổi (update-game-vi.json) vào các file có sẵn của gói.
// Khung file (thứ tự, khoá, ký hiệu %, s, +) lấy theo file tiếng Anh trong thư mục game đang cài.
//
// Cách dùng:  node scripts/build-game-vi.mjs [thư mục gói việt hoá] [thư mục game/citadel]
// Kết quả nằm trong gói; chạy "CaiDat - Install.bat" của gói để chép vào game.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const packs = fs.readdirSync(root).filter((d) => d.startsWith("deadlockvn-")).sort();
const pack = path.resolve(root, process.argv[2] ?? packs.at(-1) ?? "deadlockvn");
const citadel = process.argv[3] ?? "C:/Program Files (x86)/Steam/steamapps/common/Deadlock/game/citadel";
if (!fs.existsSync(path.join(pack, "game"))) throw new Error(`Không thấy gói việt hoá: ${pack}`);

const broker = JSON.parse(fs.readFileSync(path.join(root, "src/data/broker.json"), "utf8"));
const extra = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, "broker-game-vi.json"), "utf8"));
const seasonal = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, "seasonal-game-vi.json"), "utf8"));
const update = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, "update-game-vi.json"), "utf8"));
const plain = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D");

/** Bản dịch của một khoá (chuỗi thường, chưa thêm \"); undefined nếu chưa có */
function translateItem(key, en) {
  // Tên trang bị giữ tiếng Anh như trên web; nút "Tên trang bị tiếng Anh" của game không áp dụng cho file này
  if (broker.items[key] || extra.ten_giu_tieng_anh.includes(key)) return en;
  if (key in extra.tokens) return extra.tokens[key];
  if (key in extra.doan2) return broker.items[extra.doan2[key]].desc[1];
  let m = /^(.+)_(search|desc)$/.exec(key);
  const item = m && broker.items[m[1]];
  if (item && m[2] === "search") return `${item.vi} ${plain(item.vi)} ${en}`;
  // Web bỏ {s:ability_status} vì không có trận đang chơi; đặt lại đúng chỗ của game: cuối mô tả hoặc trước đoạn chú thích mờ
  if (item) {
    const vi = item.desc[0];
    const status = "{s:ability_status}";
    if (en.endsWith(status)) return vi + status;
    const note = '<br><br><span class="diminish">';
    return en.includes(status + note) ? vi.replace(note, status + note) : vi;
  }
  m = /^(.+?)_(postvalue_label|label|prefix|postfix)$/.exec(key);
  if (!m) return undefined;
  // Ký hiệu trước / sau số: theo web nếu có, không thì giữ như game
  if (m[2].endsWith("fix")) return broker.props[m[1]]?.[m[2]] ?? en;
  return broker.props[m[1]]?.label;
}

/** Màn sự kiện: dịch tay hết; ký hiệu như "m/s" hay chỗ chỉ có số thì giữ như game */
function translateSeasonal(key, en) {
  return seasonal.tokens[key] ?? (/_(prefix|postfix)$/.test(key) || /^\{[^}]*\}s?$/.test(en) ? en : undefined);
}

const slots = (s) => (s.match(/\{[^}]*\}/g) ?? []).sort().join(" ");
const tags = (s) => [(s.match(/<span/g) ?? []).length, (s.match(/<\/span>/g) ?? []).length];

/** Dịch một file chữ của game, ghi bản tiếng Việt vào gói */
function build(name, translate) {
  const rel = `resource/localization/${name}`;
  const source = path.join(citadel, rel, `${name}_english.txt`);
  if (!fs.existsSync(source)) throw new Error(`Không thấy file tiếng Anh của game: ${source}`);
  const missing = [];
  const wrong = [];
  let count = 0;
  const text = fs.readFileSync(source, "utf8").replace(/^\ufeff/, "");
  const out = text.split(/\r?\n/).map((line) => {
    const m = /^(\s*)"((?:[^"\\]|\\.)*)"(\s+)"((?:[^"\\]|\\.)*)"(.*)$/.exec(line);
    if (!m) return line;
    const [, indent, key, gap, value, rest] = m;
    if (key === "Language") return `${indent}"Language"${gap}"vietnamese"`;
    const en = value.replace(/\\"/g, '"');
    const vi = translate(key, en);
    if (vi === undefined) {
      missing.push(`${key} = ${en}`);
      return line;
    }
    count++;
    const [open, close] = tags(vi);
    // Mọi chỗ game điền số / tên phải còn đủ, nếu không trong trận sẽ mất chữ
    if (open !== close) wrong.push(`${key}: thẻ <span> không khớp`);
    if (!/_(desc)$/.test(key) || key in extra.tokens || key in seasonal.tokens) {
      if (slots(vi) !== slots(en)) wrong.push(`${key}: thiếu hoặc thừa chỗ điền: ${slots(en)} / ${slots(vi)}`);
    } else {
      const has = new Set(slots(vi).split(" "));
      const lost = slots(en).split(" ").filter((s) => s && !has.has(s));
      if (lost.length) wrong.push(`${key}: thiếu ${[...new Set(lost)].join(" ")}`);
    }
    return `${indent}"${key}"${gap}"${vi.replace(/"/g, '\\"').replace(/\r?\n/g, "\\n")}"${rest}`;
  });

  console.log(`${name}: đã dịch ${count} dòng. Chưa có bản dịch (giữ tiếng Anh): ${missing.length}`);
  for (const x of missing) console.log("  -", x);
  console.log(`Cần xem lại: ${wrong.length}`);
  for (const x of wrong) console.log("  -", x);

  const target = path.join(pack, "game/citadel", rel, `${name}_vietnamese.txt`);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, "\ufeff" + out.join("\r\n"));
  console.log("Đã ghi", target);
}

build("citadel_christmas_items", translateItem);
build("citadel_seasonal", translateSeasonal);

const LINE = /^\s*"((?:[^"\\]|\\.)*)"\s+"((?:[^"\\]|\\.)*)"/;
// {n, plural, one{hero} other{heroes}}: chữ trong one / other được dịch nên bỏ ra khi so chỗ điền
const plural = (s) => s.replace(/\b(one|other) ?\{[^}]*\}/g, "$1");
const escape = (s) => s.replace(/"/g, '\\"');

/** Ghép bản dịch vào file có sẵn của gói: khoá đã có thì thay, chưa có thì thêm cuối khối Tokens */
function merge(name, tokens) {
  const rel = `resource/localization/${name}`;
  const english = new Map();
  for (const line of fs.readFileSync(path.join(citadel, rel, `${name}_english.txt`), "utf8").split(/\r?\n/)) {
    const m = LINE.exec(line);
    if (m) english.set(m[1], m[2]);
  }
  for (const [key, vi] of Object.entries(tokens)) {
    const en = english.get(key);
    if (en === undefined) console.log("  - game không còn khoá", key);
    else if (slots(plural(vi)) !== slots(plural(en))) console.log("  - chỗ điền lệch:", key);
    if (String(tags(vi)) !== String(tags(en ?? vi))) console.log("  - thẻ <span> lệch:", key);
  }
  const target = path.join(pack, "game/citadel", rel, `${name}_vietnamese.txt`);
  const left = new Map(Object.entries(tokens));
  const lines = fs.readFileSync(target, "utf8").split("\r\n");
  let replaced = 0;
  for (let i = 0; i < lines.length; i++) {
    const m = LINE.exec(lines[i]);
    if (!m || !left.has(m[1])) continue;
    lines[i] = `\t\t"${m[1]}"\t\t"${escape(left.get(m[1]))}"`;
    left.delete(m[1]);
    replaced++;
  }
  const end = lines.findLastIndex((l) => l === "\t}");
  if (end < 0) throw new Error(`Không thấy cuối khối Tokens: ${target}`);
  lines.splice(end, 0, ...[...left].map(([k, v]) => `\t\t"${k}"\t\t"${escape(v)}"`));
  fs.writeFileSync(target, lines.join("\r\n"));
  console.log(`${name}: thay ${replaced} dòng, thêm ${left.size} dòng`);
}

for (const name of ["citadel_main", "citadel_heroes", "citadel_mods"]) merge(name, update[name]);
