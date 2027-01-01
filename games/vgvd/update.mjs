// Lấy số liệu tướng mới nhất rồi ghi ra data.js. Chạy: node update.mjs
// Nguồn: 天元之弈数据站 (thống kê, yêu cầu ghi rõ nguồn) và pvp.qq.com (danh sách tướng chính thức).
// Nguồn lỗi hoặc dữ liệu lạ thì dừng với mã 1 và giữ nguyên data.js cũ.
import { readFile, writeFile } from 'node:fs/promises';

const API = 'https://pvp.mcxssg.net/api/';
const HEROES = 'https://pvp.qq.com/web201605/js/herolist.json';
// Các mức rank của nguồn, từ rộng đến hẹp: 全分段, 1350+, 顶端排位, 顶端巅峰, 巅峰千强
const MODES = { all: 1, peak: 3, rank: 4, peaktop: 10, top: 5 };
const MIN_PICK_TOP = 2.5; // trang nguồn cũng ẩn tướng dưới mức này ở 巅峰千强 vì mẫu quá nhỏ
const OUT = new URL('data.js', import.meta.url);

async function get(url) {
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
      if (!res.ok) throw Object.assign(new Error(`${res.status} ${url}`), { status: res.status });
      return await res.json();
    } catch (e) {
      if (i === 3 || e.status === 400) throw e;
      await new Promise(r => setTimeout(r, 3000 * i));
    }
  }
}

// Nguồn đăng số liệu của hôm qua vào khoảng 9 giờ sáng giờ Bắc Kinh
const day = back => new Date(Date.now() + 8 * 3600e3 - back * 86400e3).toISOString().slice(0, 10);

const num = (v, lo, hi) => {
  if (typeof v !== 'number' || !(v >= lo && v <= hi)) throw new Error(`Số liệu lạ: ${v}`);
  return Math.round(v * 100) / 100;
};
// Chỉ 巅峰千强 có đủ các cột phụ. Thiếu thì trả undefined để JSON bỏ hẳn cột đó
const opt = (v, k = 1) => (typeof v === 'number' && Number.isFinite(v) ? Math.round(v * k * 100) / 100 : undefined);

async function segment(mode, date) {
  const [stats, trends] = await Promise.all([
    get(`${API}herostats?date=${date}&gameMode=${mode}`),
    get(`${API}hero/trends?gameMode=${mode}`),
  ]);
  if (!Array.isArray(stats) || stats.length < 100) throw new Error(`Chỉ có ${stats?.length} tướng ở mode ${mode}`);
  const trend = new Map((trends.data || []).map(t => [t.heroId, t.trend]));
  return stats
    .filter(h => mode !== MODES.top || h.pickRate >= MIN_PICK_TOP)
    .map(h => ({
      id: num(h.heroId, 1, 99999), cn: String(h.heroName), lanes: String(h.roles).split('/'),
      win: num(h.winRate, 0, 100), pick: num(h.pickRate, 0, 100), ban: num(h.banRate, 0, 100),
      early: opt(h.earlyWinRate), mid: opt(h.midWinRate), late: opt(h.lateWinRate),
      kp: opt(h.avgJoinGamePercent, 100), dmg: opt(h.avgTotalHurtHeroCntPercent, 100),
      tank: opt(h.avgTotalBeHurtedCntPercent, 100), gold: opt(h.avgEconomyPerMinute),
      trend: (trend.get(h.heroId) || []).map(v => opt(v) ?? null),
    }))
    .sort((a, b) => a.id - b.id);
}

let old = null;
try { old = JSON.parse((await readFile(OUT, 'utf8')).replace(/^[^{]*/, '').replace(/;\s*$/, '')); } catch {}

if (!Object.keys(MODES).every(k => old?.seg?.[k])) old = null; // file cũ thiếu mức rank thì lấy lại

let date;
const seg = {};
for (const back of [1, 2]) {
  date = day(back);
  if (old && old.date >= date) { console.log(`Đã có số liệu ngày ${old.date}, không cần cập nhật.`); process.exit(0); }
  try { seg.top = await segment(MODES.top, date); break; } catch (e) {
    if (back === 2) throw e;
    console.log(`Chưa có ngày ${date}: ${e.message}`);
  }
}
for (const k of Object.keys(MODES)) seg[k] ??= await segment(MODES[k], date);

// Danh sách tướng chính thức chỉ dùng cho mục "tướng mới". Lỗi thì giữ danh sách cũ.
let fresh = old?.fresh || [];
try {
  fresh = (await get(HEROES)).filter(h => h.time)
    .map(h => ({ cn: String(h.cname), title: String(h.title), date: String(h.time).replaceAll('.', '-') }))
    .sort((a, b) => b.date.localeCompare(a.date)).slice(0, 12);
} catch (e) { console.log(`Không lấy được danh sách tướng mới: ${e.message}`); }

const rows = list => '[\n' + list.map(h => JSON.stringify(h)).join(',\n') + '\n]';
await writeFile(OUT, `// Do update.mjs tạo ra, đừng sửa tay.\nwindow.VGVD = {"date":"${date}","seg":{${Object.keys(MODES).map(k => `"${k}":${rows(seg[k])}`).join(',')}},"fresh":${rows(fresh)}};\n`);
console.log(`Đã cập nhật ngày ${date}: ${Object.keys(MODES).map(k => `${k} ${seg[k].length} tướng`).join(', ')}.`);
