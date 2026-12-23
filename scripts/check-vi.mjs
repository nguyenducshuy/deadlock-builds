// Quét bản dịch + tooltip trên web đang chạy: chữ tiếng Anh còn sót, biến chưa điền, số bất thường.
// Cách dùng: chạy `npm run dev` rồi `npm run check:vi` (đổi địa chỉ: BASE=https://buildlock.vercel.app npm run check:vi).
// Câu tiếng Anh tìm được ghi vào check-vi-todo.json để dịch thêm trong src/data/vi-extra.json.
import fs from "node:fs";
const BASE = process.env.BASE ?? "http://localhost:3000";
const EN = new Set(`the and for with when while your you enemy enemies damage bonus deal deals dealt gain gains gained heal heals healing health ally allies allied target targets after each per that this from into over nearby duration cooldown radius range reduced reduces increase increases increased seconds second spirit weapon bullet bullets ability abilities movement speed fire rate shot shots hit hits kill kills around toward towards back can also will are has have their them they its any all more less use uses used cast casting charge charges resist resistance slow slows stun stuns until before during every time max maximum stack stacks active passive grants grant become becomes takes take applies apply effect effects area self hero heroes creep creeps trooper troopers unit units shield barrier attack attacks player players only not but been being which who whose then there here other another same next last first lasts last nearby within outside inside behind front instead based scaling scales level levels killed dies die death dead return returns enemies' upgrade upgrades item items cost bought purchase reload ammo clip magazine melee heavy light lifesteal regen regeneration buildup proc procs per triggers trigger triggered stacking target's allies' while`.split(/\s+/));
const strip = (h) => String(h ?? "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const issues = [];
const normEn = (html) => String(html).replace(/<svg[\s\S]*?<\/svg>/gi, "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\d+(?:\.\d+)?/g, "#").replace(/\s+([.,:;!?)%])/g, "$1").replace(/\(\s+/g, "(").replace(/\s+/g, " ").trim();
const keys = { texts: new Map(), labels: new Set(), headers: new Set() };
const add = (where, kind, text) => issues.push({ where, kind, text: String(text).slice(0, 160) });

function checkText(where, raw, { allowNames = [], story = false } = {}) {
  const t = strip(raw);
  if (!t) return;
  let s = t;
  for (const n of allowNames) if (n) s = s.split(n).join(" ");
  const words = s.match(/[A-Za-z']{3,}/g) ?? [];
  const en = words.filter((w) => EN.has(w.toLowerCase()));
  const noViet = !/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(s);
  if (noViet && words.length >= 3) en.push("_", "_");
  if (en.length >= 2 || (en.length >= 1 && words.length <= 3 && en.length === words.length)) { add(where, "tiếng Anh", t); const kind = /› nhãn$/.test(where) ? "labels" : /tiêu đề nhóm/.test(where) ? "headers" : "texts"; if (kind === "texts") keys.texts.set(normEn(raw), where); else keys[kind].add(strip(raw)); }
  // Tiểu sử có dấu hỏi thật trong câu văn
  if (!story && /\?/.test(t) && !/\?\s*$/.test(t)) add(where, "placeholder ?", t);
  if (/\{[a-z]:|\{s:|#[a-z_]/i.test(String(raw))) add(where, "biến chưa điền", raw);
  if (/(^|\s)N(\s|%|$)/.test(t)) add(where, "placeholder N", t);
}
function checkStat(where, st) {
  if (!st) return;
  checkText(`${where} › nhãn`, st.label);
  if (!st.label?.trim()) add(where, "nhãn trống", JSON.stringify(st));
  const m = /^([+-]?)(\d+(?:,\d+)?)(%)$/.exec(st.value ?? "");
  if (m && parseFloat(m[2].replace(",", ".")) < 1 && parseFloat(m[2].replace(",", ".")) > 0) add(where, "% < 1 (kiểm tra tay)", `${st.label}: ${st.value}`);
  if (/NaN|undefined|null/.test(st.value ?? "")) add(where, "giá trị hỏng", `${st.label}: ${st.value}`);
}

(async () => {
  const items = await (await fetch(`${BASE}/api/items`)).json();
  const names = items.map((i) => i.name);
  for (const it of items) {
    const w = `Trang bị ${it.name}`;
    const t = it.tooltip;
    if (!t) { add(w, "thiếu tooltip", ""); continue; }
    if (!t.blocks.length) add(w, "không có mô tả", "");
    t.blocks.forEach((b, i) => {
      checkText(`${w} › khối ${i + 1}`, b.html, { allowNames: names });
      [...b.important, ...b.basic].forEach((s) => checkStat(`${w} › khối ${i + 1}`, s));
    });
    t.extras.forEach((s) => checkStat(`${w} › thông số khác`, s));
    if (it.description && !t.blocks.length) checkText(`${w} › mô tả`, it.description, { allowNames: names });
  }

  const home = await (await fetch(`${BASE}/`)).text();
  const ids = [...new Set([...home.replace(/\\"/g, '"').matchAll(/"id":(\d{1,3}),"name":"/g)].map((m) => +m[1]))];
  for (const id of ids) {
    const p = await (await fetch(`${BASE}/api/heroes/${id}/data/all`)).json();
    const d = p.detail;
    const H = d.hero.name;
    checkText(`Tướng ${H} › vai trò`, d.hero.role);
    checkText(`Tướng ${H} › lối chơi`, d.hero.playstyle);
    checkText(`Tướng ${H} › tiểu sử`, d.hero.lore, { story: true });
    d.hero.tags.forEach((t) => checkText(`Tướng ${H} › thẻ`, t));
    if (d.weapon) {
      checkText(`Tướng ${H} › tên vũ khí`, d.weapon.name);
      d.weapon.attributes.forEach((a) => checkText(`Tướng ${H} › thuộc tính vũ khí`, a));
      [...d.weapon.stats, ...d.weapon.melee].forEach((s) => checkText(`Tướng ${H} › chỉ số vũ khí`, s.label));
    }
    [...d.vitality.stats, ...d.vitality.movement, ...d.spirit.stats].forEach((s) => checkText(`Tướng ${H} › chỉ số`, s.label));
    d.spirit.scaling.forEach((s) => checkText(`Tướng ${H} › hệ số phép`, s.label));
    d.boons.perBoon.forEach((s) => checkText(`Tướng ${H} › ân huệ`, s.label));
    for (const a of d.abilities) {
      const w = `Kỹ năng ${H} › ${a.name}`;
      if (/^[A-Za-z' -]+$/.test(a.name) && a.name === a.nameAlt) add(w, "tên chưa dịch", a.name);
      const t = a.abilityTooltip;
      if (!t) { add(w, "thiếu tooltip", ""); continue; }
      t.chips.forEach((s) => checkStat(`${w} › chip`, s));
      t.sections.forEach((s, i) => {
        checkText(`${w} › đoạn ${i + 1}`, s.html, { allowNames: names });
        s.groups.forEach((g) => { if (g.title) checkText(`${w} › tiêu đề nhóm`, g.title); g.stats.forEach((x) => checkStat(`${w} › nhóm`, x)); });
        s.basic.forEach((x) => checkStat(`${w} › đoạn ${i + 1}`, x));
      });
      t.tiers.forEach((tier) => {
        checkText(`${w} › bậc ${tier.cost}`, tier.html.replace(/<br><span class="inline-attribute-label (TechPower|WeaponPower)">[^<]*<\/span>/g, ""), { allowNames: names });
        if (!strip(tier.html) && !tier.changes.length) add(`${w} › bậc ${tier.cost}`, "bậc trống", "");
        tier.changes.forEach((x) => checkStat(`${w} › bậc ${tier.cost}`, x));
      });
      t.extras.forEach((s) => checkStat(`${w} › thông số khác`, s));
    }
  }
  fs.writeFileSync("check-vi-todo.json", JSON.stringify({ texts: Object.fromEntries(keys.texts), labels: [...keys.labels], headers: [...keys.headers] }, null, 1));
  const byKind = {};
  for (const i of issues) (byKind[i.kind] ??= []).push(i);
  console.log(`Trang bị: ${items.length} · Tướng: ${ids.length} · Lỗi: ${issues.length}`);
  for (const [k, list] of Object.entries(byKind)) {
    console.log(`\n=== ${k} (${list.length})`);
    for (const i of list) console.log(`- ${i.where}: ${i.text}`);
  }
})();
