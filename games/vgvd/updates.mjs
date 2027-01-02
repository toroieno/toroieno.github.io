// Lấy lịch sử chỉnh tướng và trang bị rồi ghi ra updates.js. Chạy: node updates.mjs (sau update.mjs, mất khoảng 1 phút)
// Nguồn: 天元之弈数据站, chép từ thông báo chính thức của pvp.qq.com. Mỗi tướng, trang bị một lượt gọi nên 3 ngày mới lấy lại.
// Lỗi thì dừng với mã 1 và giữ nguyên updates.js cũ. Bản dịch nằm ở terms.js.
import { writeFile } from 'node:fs/promises';
import { API, each, get, parse } from './lib.mjs';

const DAYS = 3;        // lấy lại sau số ngày này
const KEEP_HERO = 90;  // giữ thay đổi của tướng trong số ngày này
const KEEP_ITEM = 120; // trang bị ít được chỉnh nên giữ lâu hơn
const OUT = new URL('updates.js', import.meta.url);

// Giờ của nguồn là UTC, ngày của phiên bản tính theo giờ Bắc Kinh
const day = t => new Date(t + 8 * 3600e3).toISOString().slice(0, 10);
const today = day(Date.now());
const since = days => day(Date.now() - days * 86400e3);
const text = v => String(v ?? '').trim();

let old = null;
try { old = await parse('updates.js'); } catch {}
if (old && Date.parse(today) - Date.parse(old.date) < DAYS * 86400e3) {
  console.log(`Thay đổi phiên bản lấy ngày ${old.date}, chưa đến hạn lấy lại.`);
  process.exit(0);
}

const data = await parse('data.js');
const gear = (await get(`${API}equipment/global?date=${data.date}&scope=major`))?.equipmentStats;
if (!Array.isArray(gear) || gear.length < 40) throw new Error(`Chỉ có ${gear?.length} trang bị`);

const heroes = [], items = [];
let answered = 0;
await each(data.seg.all, async h => {
  const r = await get(`${API}hero/adjustments?heroId=${h.id}`);
  if (!Array.isArray(r?.adjustments)) return;
  answered++;
  for (const a of r.adjustments) {
    const date = day(Date.parse(a.modifyTime));
    if (date < since(KEEP_HERO)) continue;
    // Mỗi dòng: [vị trí chiêu, tên chiêu, mục, cũ, mới]
    const rows = (a.skillList || []).flatMap(s => (s.modifyList || []).map(m =>
      [text(s.skillPosition) || text(s.skillType), text(s.skillName), text(m.title), text(m.oldContent), text(m.newContent)]));
    rows.push(...(a.other || []).map(m => ['', '', text(m.title), text(m.oldContent), text(m.newContent)]));
    heroes.push({ date, v: text(a.version), id: h.id, tag: text(a.modifyLabel), rows });
  }
});
if (answered < 80) throw new Error(`Chỉ có ${answered} tướng trả về lịch sử`);

await each(gear, async g => {
  const r = await get(`${API}equipment/adjustments?equipmentId=${Number(g.id)}`);
  for (const a of r?.adjustments || []) {
    const date = day(Date.parse(a.modifyTime));
    if (date < since(KEEP_ITEM)) continue;
    const url = /^https:\/\/pvp\.qq\.com\/[\w/.?=&-]+$/.test(a.sourceUrl) ? a.sourceUrl : '';
    items.push({ date, v: text(a.version), cn: text(g.name), lines: text(a.content).split('\n').map(text).filter(Boolean), url });
  }
});

const sort = l => l.sort((a, b) => b.date.localeCompare(a.date) || (a.id || 0) - (b.id || 0));
const rows = l => '[\n' + sort(l).map(x => JSON.stringify(x)).join(',\n') + '\n]';
await writeFile(OUT, `// Do updates.mjs tạo ra, đừng sửa tay.\nwindow.VGVD_UP = {"date":"${today}","heroes":${rows(heroes)},"items":${rows(items)}};\n`);
console.log(`Thay đổi phiên bản đến ngày ${today}: ${heroes.length} lần chỉnh tướng, ${items.length} lần chỉnh trang bị.`);
