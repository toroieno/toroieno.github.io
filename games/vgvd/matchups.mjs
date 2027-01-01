// Lấy số liệu khắc chế rồi ghi ra matchups.js. Chạy: node matchups.mjs (sau update.mjs, mất khoảng 3 phút)
// Nguồn: 天元之弈数据站, trang /battle. Mỗi tướng một lượt gọi nên chỉ lấy lại sau 7 ngày và gọi chậm.
// Lỗi thì dừng với mã 1 và giữ nguyên matchups.js cũ.
import { readFile, writeFile } from 'node:fs/promises';

const API = 'https://pvp.mcxssg.net/api/hero/lane-matchups';
const POS = { '对抗路': 0, '中路': 1, '发育路': 2, '打野': 3, '游走': 4 };
const DAYS = 7;
const MIN_EDGE = .5; // chênh ít hơn mức này (điểm %) thì bỏ cho nhẹ file
const OUT = new URL('matchups.js', import.meta.url);
const wait = ms => new Promise(r => setTimeout(r, ms));
const parse = async file => JSON.parse((await readFile(new URL(file, import.meta.url), 'utf8')).replace(/^[^{]*/, '').replace(/;\s*$/, ''));

async function get(url) {
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
      if (res.status === 404) return null; // tướng quá ít trận ở vị trí này
      if (!res.ok) throw new Error(`${res.status} ${url}`);
      return await res.json();
    } catch (e) {
      if (i === 3) throw e;
      await wait(4000 * i);
    }
  }
}

const data = await parse('data.js');
let old = null;
try { old = await parse('matchups.js'); } catch {}
if (old && Date.parse(data.date) - Date.parse(old.date) < DAYS * 86400e3) {
  console.log(`Khắc chế lấy ngày ${old.date}, chưa đến hạn lấy lại.`);
  process.exit(0);
}

const heroes = data.seg.all, ids = new Map(heroes.map(h => [h.cn, h.id]));
const jobs = heroes.flatMap(h => h.lanes.filter(l => l in POS).map(l => ({ id: h.id, pos: POS[l] })));
const raw = [];
const queue = [...jobs];
await Promise.all([1, 2].map(async () => {
  for (let j; (j = queue.shift());) {
    const r = await get(`${API}?heroId=${j.id}&position=${j.pos}`);
    if (r && r.baselineWinRate > 0 && r.baselineWinRate < 1 && Array.isArray(r.lanes)) raw.push({ ...j, base: r.baselineWinRate, lanes: r.lanes });
    await wait(250);
  }
}));
if (new Set(raw.map(r => r.id)).size < 80) throw new Error(`Chỉ có ${raw.length} tướng có số liệu khắc chế`);

// Tỷ lệ thắng dự kiến khi chỉ biết sức mạnh riêng của hai tướng. Phần chênh so với mức này mới là khắc chế
const bases = new Map(raw.map(r => [`${r.id}/${r.pos}`, r.base]));
const expect = (a, b) => a * (1 - b) / (a * (1 - b) + b * (1 - a));
const edges = raw.map(r => {
  const vs = new Map();
  for (const lane of r.lanes) for (const o of lane.heroes || []) {
    const id = ids.get(o.heroName), b = bases.get(`${id}/${lane.position}`);
    if (b == null || !(o.totalMatches > 0) || !(o.winRate >= 0 && o.winRate <= 1)) continue;
    const s = vs.get(id) || { n: 0, sum: 0 };
    s.n += o.totalMatches;
    s.sum += (o.winRate - expect(r.base, b)) * 100 * o.totalMatches;
    vs.set(id, s);
  }
  return { ...r, vs: [...vs].map(([id, s]) => ({ id, n: s.n, edge: s.sum / s.n })) };
});

// Ít trận thì chênh lệch phần lớn là may rủi, nên kéo về 0. Mức kéo tính từ chính số liệu:
// độ phân tán đo được trừ đi phần do may rủi (2500 / số trận) là độ phân tán thật
const all = edges.flatMap(r => r.vs);
const real = all.reduce((s, x) => s + (x.edge ** 2 - 2500 / x.n) * x.n, 0) / all.reduce((s, x) => s + x.n, 0);
const pull = Math.min(5000, Math.max(100, 2500 / Math.max(real, .1)));

const out = {};
for (const r of edges) {
  const vs = r.vs.map(x => [x.id, Math.round(x.edge * x.n / (x.n + pull) * 10) / 10])
    .filter(x => Math.abs(x[1]) >= MIN_EDGE).sort((a, b) => b[1] - a[1]);
  (out[r.id] ||= {})[r.pos] = vs;
}
await writeFile(OUT, `// Do matchups.mjs tạo ra, đừng sửa tay. Tướng, vị trí, rồi các cặp [đối thủ, điểm % hơn hoặc kém mức dự kiến]\nwindow.VGVD_VS = {"date":"${data.date}","vs":{\n${Object.entries(out).map(([id, v]) => `"${id}":${JSON.stringify(v)}`).join(',\n')}\n}};\n`);
console.log(`Khắc chế ngày ${data.date}: ${Object.keys(out).length} tướng, ${raw.length}/${jobs.length} vị trí, ${all.length} cặp. Độ phân tán thật ${Math.sqrt(Math.max(real, 0)).toFixed(2)} điểm %, kéo về 0 ngang ${Math.round(pull)} trận.`);
