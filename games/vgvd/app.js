// Số liệu ở data.js (máy tự tạo mỗi ngày), tên tướng ở names.js
const DATA = window.VGVD, NAMES = window.VGVD_NAMES;
const $ = id => document.getElementById(id);
const LANES = { '对抗路': 'Đối kháng', '打野': 'Đi rừng', '中路': 'Đường giữa', '发育路': 'Phát triển', '游走': 'Trợ thủ' };
// Các mức rank, từ rộng đến hẹp. Khóa phải khớp với MODES trong update.mjs
const SEGS = {
  all: { name: 'Mọi bậc rank', cn: '全分段', note: 'Gộp mọi phân đoạn của nguồn, từ thấp đến cao.' },
  peak: { name: 'Đỉnh cao 1350+', cn: '1350+', note: 'Các trận đấu đỉnh cao (巅峰赛) từ 1350 điểm.' },
  rank: { name: 'Rank cao nhất', cn: '顶端排位', note: '100.000 trận xếp hạng có bậc trung bình cao nhất toàn máy chủ.' },
  peaktop: { name: 'Đỉnh cao cao nhất', cn: '顶端巅峰', note: '100.000 trận đấu đỉnh cao có điểm trung bình cao nhất toàn máy chủ.' },
  top: { name: 'Top 1000', cn: '巅峰千强', note: 'Trận của khoảng 1.000 người chơi hàng đầu mỗi vị trí, ở hai khu QQ.' },
};
const KEYS = Object.keys(SEGS);
const MIN_WIN = 5; // tướng được chọn từ mức này mới xét "thắng cao nhất"

// Tên lấy từ trang ngoài nên luôn phải qua esc() trước khi đưa vào innerHTML
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const name = h => NAMES[h.cn] || h.cn;
const lanes = h => h.lanes.map(l => LANES[l] || l).join(', ');
const dec = (v, d = 1) => v.toFixed(d).replace('.', ',');
const pct = v => v == null ? '–' : dec(v) + '%';
const sign = v => v == null ? '–' : (v >= .05 ? '+' : v <= -.05 ? '−' : '') + dec(Math.abs(v));
const vnDate = s => s.split('-').reverse().join('/');
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();

for (const seg of KEYS) for (const h of DATA.seg[seg]) {
  const t = h.trend;
  h.move = t.length > 7 && t.at(-1) != null && t.at(-8) != null ? t.at(-1) - t.at(-8) : null;
}

const state = { seg: 'top', lane: '', q: '', view: '', sort: 'win', dir: -1 };
const inLane = h => !state.lane || h.lanes.includes(state.lane);
const list = () => DATA.seg[state.seg].filter(inLane);
const byId = (seg, id) => DATA.seg[seg].find(h => h.id === id);
const empty = el => { el.innerHTML = '<p class="muted">Không có tướng phù hợp.</p>'; };

function addTip(el) {
  const t = document.createElement('div');
  t.className = 'tip'; t.hidden = true; el.append(t);
  return {
    show(text, x, y) {
      t.textContent = text; t.hidden = false;
      t.style.left = Math.max(0, Math.min(x + 12, el.clientWidth - t.offsetWidth)) + 'px';
      t.style.top = Math.max(0, y - t.offsetHeight - 10) + 'px';
    },
    hide() { t.hidden = true; },
  };
}

function kpis() {
  const rows = list();
  const best = (key, from) => from.reduce((a, h) => !a || h[key] > a[key] ? h : a, null);
  $('kpis').innerHTML = [
    [`Thắng cao nhất (được chọn từ ${MIN_WIN}%)`, 'win', best('win', rows.filter(h => h.pick >= MIN_WIN))],
    ['Được chọn nhiều nhất', 'pick', best('pick', rows)],
    ['Bị cấm nhiều nhất', 'ban', best('ban', rows)],
  ].map(([label, key, h]) => h ? `<button type="button" data-hero="${h.id}"><span>${label}</span><strong>${pct(h[key])}</strong>${esc(name(h))}</button>` : '').join('');
}

function ranks() {
  $('ranks').innerHTML = KEYS.map(k => {
    const best = DATA.seg[k].filter(h => inLane(h) && h.pick >= MIN_WIN).sort((a, b) => b.win - a.win).slice(0, 5);
    return `<div><button type="button" class="rank" data-seg="${k}" aria-pressed="${k === state.seg}">${SEGS[k].name}<small lang="zh">${SEGS[k].cn}</small></button>`
      + (best.length ? `<ol>${best.map(h => `<li><button type="button" data-hero="${h.id}">${esc(name(h))}</button><span>${pct(h.win)}</span></li>`).join('')}</ol>` : '<p class="muted">Không có tướng phù hợp.</p>') + '</div>';
  }).join('');
}

// Mốc chẵn cho trục số
function ticks(lo, hi, n) {
  const raw = (hi - lo) / n, p = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map(k => k * p).find(s => s >= raw);
  const out = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) out.push(Math.round(v * 100) / 100);
  return out;
}

function scatter() {
  const el = $('scatter'), rows = list();
  if (!rows.length) return empty(el);
  const W = el.clientWidth, H = 380, L = 40, R = 14, T = 10, B = 40;
  const wins = rows.map(h => h.win), maxP = Math.max(...rows.map(h => h.pick)) * 1.05;
  const lo = Math.min(...wins, 49) - .8, hi = Math.max(...wins, 51) + .8;
  const x = v => L + v / maxP * (W - L - R), y = v => T + (hi - v) / (hi - lo) * (H - T - B);
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="Tỷ lệ chọn và tỷ lệ thắng của từng tướng, số liệu có trong bảng bên dưới">`
    + ticks(lo, hi, 6).map(t => `<line class="${t === 50 ? 'axis' : 'grid'}" x1="${L}" x2="${W - R}" y1="${y(t)}" y2="${y(t)}"/><text x="${L - 6}" y="${y(t) + 4}" text-anchor="end">${t}%</text>`).join('')
    + ticks(0, maxP, W < 420 ? 4 : 6).map(t => `<text x="${x(t)}" y="${H - B + 18}" text-anchor="middle">${t}%</text>`).join('')
    + `<text x="${W - R}" y="${H - 4}" text-anchor="end">Tỷ lệ chọn</text>`
    + rows.map(h => `<circle class="dot" r="5" cx="${x(h.pick)}" cy="${y(h.win)}"/>`).join('') + '</svg>';
  const svg = el.firstChild, dots = [...svg.querySelectorAll('.dot')], tip = addTip(el);
  // Ghi tên các tướng nổi bật, bỏ tên nào đè lên tên đã ghi
  const sorted = (k, d) => [...rows].sort((a, b) => d * (b[k] - a[k]));
  const placed = [];
  for (const h of new Set([...sorted('pick', 1).slice(0, 5), ...sorted('win', 1).slice(0, 5), ...sorted('win', -1).slice(0, 3)])) {
    const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    t.setAttribute('class', 'n'); t.textContent = name(h); svg.append(t);
    const w = t.getComputedTextLength(), yy = y(h.win) + 4;
    const xx = x(h.pick) + 9 + w < W ? x(h.pick) + 9 : x(h.pick) - 9 - w;
    if (xx < L || placed.some(p => xx < p.x + p.w + 4 && xx + w + 4 > p.x && Math.abs(yy - p.y) < 14)) { t.remove(); continue; }
    t.setAttribute('x', xx); t.setAttribute('y', yy); placed.push({ x: xx, y: yy, w });
  }
  let on = -1;
  const pick = e => {
    const b = svg.getBoundingClientRect(), mx = e.clientX - b.left, my = e.clientY - b.top;
    const d = rows.map(h => Math.hypot(x(h.pick) - mx, y(h.win) - my)), i = d.indexOf(Math.min(...d));
    dots[on]?.classList.remove('on');
    on = d[i] < 28 ? i : -1;
    svg.style.cursor = on < 0 ? '' : 'pointer';
    if (on < 0) return tip.hide();
    const h = rows[on];
    dots[on].classList.add('on');
    tip.show(`${name(h)} (${h.cn})\n${lanes(h)}\nThắng ${pct(h.win)}\nChọn ${pct(h.pick)}\nCấm ${pct(h.ban)}`, x(h.pick), y(h.win));
  };
  svg.onpointermove = pick;
  svg.onpointerleave = () => { dots[on]?.classList.remove('on'); on = -1; tip.hide(); };
  svg.onclick = e => { pick(e); if (on >= 0) openHero(rows[on].id); };
}

// Biểu đồ thanh hai phía: 6 tướng tăng nhiều nhất và 6 tướng giảm nhiều nhất
function bars(el, all, label, detail) {
  const s = all.filter(r => Math.abs(r.v) >= .05).sort((a, b) => b.v - a.v);
  const rows = [...s.filter(r => r.v > 0).slice(0, 6), ...s.filter(r => r.v < 0).slice(-6)];
  if (!rows.length) return empty(el);
  const W = el.clientWidth, h = 30, H = rows.length * h;
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="${label}: ${esc(rows.map(r => `${name(r.h)} ${sign(r.v)}`).join(', '))}">${rows.map((r, i) => `<text class="n" x="0" y="${i * h + 19}">${esc(name(r.h))}</text>`).join('')}</svg>`;
  const svg = el.firstChild;
  const hasNeg = rows.at(-1).v < 0, hasPos = rows[0].v > 0;
  const left = Math.max(...[...svg.children].map(t => t.getComputedTextLength())) + (hasNeg ? 50 : 10), right = W - (hasPos ? 46 : 6);
  const lo = Math.min(0, rows.at(-1).v), hi = Math.max(0, rows[0].v);
  const x = v => left + (v - lo) / (hi - lo) * (right - left);
  svg.insertAdjacentHTML('beforeend', `<line class="axis" x1="${x(0)}" x2="${x(0)}" y1="0" y2="${H}"/>` + rows.map((r, i) => {
    const up = r.v > 0;
    return `<rect class="${up ? 'pos' : 'neg'}" x="${Math.min(x(0), x(r.v))}" y="${i * h + 7}" width="${Math.abs(x(r.v) - x(0))}" height="16" rx="3"/>`
      + `<text x="${x(r.v) + (up ? 6 : -6)}" y="${i * h + 19}" text-anchor="${up ? 'start' : 'end'}">${sign(r.v)}</text>`
      + `<rect class="hit" data-i="${i}" x="0" y="${i * h}" width="${W}" height="${h}"/>`;
  }).join(''));
  const tip = addTip(el);
  svg.onpointermove = e => {
    const r = rows[e.target.dataset?.i];
    if (!r) return tip.hide();
    tip.show(`${name(r.h)} (${r.h.cn})\n${detail(r)}`, e.clientX - svg.getBoundingClientRect().left, e.target.dataset.i * h + 4);
  };
  svg.onpointerleave = tip.hide;
  svg.onclick = e => { const r = rows[e.target.dataset?.i]; if (r) openHero(r.h.id); };
}

const movers = () => bars($('movers'), list().filter(h => h.move != null).map(h => ({ h, v: h.move })), 'Thay đổi sau 7 ngày',
  r => `7 ngày trước ${pct(r.h.trend.at(-8))}\nHiện tại ${pct(r.h.trend.at(-1))}`);

const gap = () => bars($('gap'), DATA.seg.top.filter(inLane).flatMap(h => {
  const o = byId('all', h.id);
  return o && h.pick >= 3 && o.pick >= 3 ? [{ h, v: h.win - o.win, o }] : [];
}), 'Chênh lệch tỷ lệ thắng', r => `${SEGS.top.name} ${pct(r.h.win)}\n${SEGS.all.name} ${pct(r.o.win)}`);

// Cột của bảng: [khóa, tên cột, cách ghi]. Bảng so sánh có mỗi mức rank một cột
const NAME_COLS = [['name', 'Tướng'], ['lane', 'Vị trí']];
function columns() {
  if (state.view) return KEYS.map(k => [k, SEGS[k].name, pct]);
  const cols = [['win', 'Thắng', pct], ['pick', 'Chọn', pct], ['ban', 'Cấm', pct], ['move', '7 ngày', sign]];
  if (state.seg === 'top') cols.push(['kp', 'Giao tranh', pct], ['dmg', 'Sát thương', pct], ['tank', 'Chịu đòn', pct], ['gold', 'Vàng/phút', v => v ?? '–']);
  return cols;
}

function table() {
  const cols = columns(), q = plain(state.q.trim());
  if (![...NAME_COLS, ...cols].some(c => c[0] === state.sort)) { state.sort = 'win'; state.dir = -1; }
  let rows;
  if (state.view) { // gộp 5 mức thành một dòng cho mỗi tướng
    const all = new Map();
    for (const k of KEYS) for (const h of DATA.seg[k].filter(inLane)) {
      if (!all.has(h.id)) all.set(h.id, { id: h.id, cn: h.cn, lanes: h.lanes });
      all.get(h.id)[k] = h[state.view];
    }
    rows = [...all.values()];
  } else rows = list();
  rows = rows.filter(h => !q || plain(name(h)).includes(q) || h.cn.includes(state.q.trim()));
  const text = { name, lane: lanes }[state.sort];
  rows.sort((a, b) => {
    if (text) return state.dir * text(a).localeCompare(text(b), 'vi');
    const A = a[state.sort], B = b[state.sort];
    return A == null ? (B == null ? 0 : 1) : B == null ? -1 : state.dir * (A - B);
  });
  $('head').innerHTML = '<tr>' + [...NAME_COLS, ...cols].map(([k, label], i) =>
    `<th${i < 2 ? ' class="l"' : ''}${k === state.sort ? ` aria-sort="${state.dir < 0 ? 'descending' : 'ascending'}"` : ''}><button type="button" data-sort="${k}">${label}</button></th>`).join('') + '</tr>';
  $('rows').innerHTML = rows.map(h => `<tr><td class="l"><button type="button" data-hero="${h.id}">${esc(name(h))}<small lang="zh">${esc(h.cn)}</small></button></td><td class="l">${esc(lanes(h))}</td>`
    + cols.map(([k, , f]) => `<td>${f(h[k])}</td>`).join('') + '</tr>').join('')
    || `<tr><td class="l" colspan="${cols.length + 2}">Không có tướng phù hợp.</td></tr>`;
}

function trendSvg(t, W) {
  const H = 130, lo = Math.min(...t), hi = Math.max(...t), pad = Math.max((hi - lo) * .15, .5);
  const x = i => 4 + i / (t.length - 1) * (W - 60), y = v => 10 + (hi + pad - v) / (hi - lo + 2 * pad) * (H - 20);
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Từ ${pct(t[0])} đến ${pct(t.at(-1))}, thấp nhất ${pct(lo)}, cao nhất ${pct(hi)}">
    <line class="grid" x1="4" x2="${W - 56}" y1="${y(t[0])}" y2="${y(t[0])}"/>
    <polyline class="trend" points="${t.map((v, i) => `${x(i)},${y(v)}`).join(' ')}"/>
    <circle class="dot" r="5" cx="${x(t.length - 1)}" cy="${y(t.at(-1))}"/>
    <text class="n" x="${x(t.length - 1) + 9}" y="${y(t.at(-1)) + 4}">${pct(t.at(-1))}</text></svg>`;
}

function openHero(id) {
  // Ưu tiên mức đang xem, không có thì lấy mức hẹp nhất có tướng này
  const seg = [state.seg, ...[...KEYS].reverse()].find(k => byId(k, id));
  if (!seg) return;
  const h = byId(seg, id), top = byId('top', id), t = h.trend.filter(v => v != null);
  $('h-name').textContent = `${name(h)} (${h.cn})`;
  $('h-lane').textContent = lanes(h);
  $('h-body').innerHTML = `<table><thead><tr><th class="l">Mức rank</th><th>Thắng</th><th>Chọn</th><th>Cấm</th></tr></thead><tbody>${KEYS.map(k => {
    const r = byId(k, id);
    return `<tr><td class="l">${SEGS[k].name}</td><td>${pct(r?.win)}</td><td>${pct(r?.pick)}</td><td>${pct(r?.ban)}</td></tr>`;
  }).join('')}</tbody></table>`
    + (top?.early != null ? `<h3>Tỷ lệ thắng theo độ dài trận, ${SEGS.top.name}</h3><p>Kết thúc sớm ${pct(top.early)}, giữa trận ${pct(top.mid)}, kéo dài ${pct(top.late)}</p>` : '')
    + vsHtml(h) // trong draft.js
    + lastPatchHtml(h.id) // trong patch.js
    + (t.length > 1 ? `<h3>Tỷ lệ chọn cộng cấm, ${t.length} ngày gần nhất, ${SEGS[seg].name}</h3>${trendSvg(t, 460)}` : '');
  syncPoolButton(h.id); // trong me.js
  if (!$('hero').open) $('hero').showModal();
}

function render() {
  $('seg').value = state.seg;
  $('seg-note').textContent = SEGS[state.seg].note;
  kpis(); ranks(); scatter(); movers(); gap(); table();
}

$('date').textContent = vnDate(DATA.date);
$('stale').hidden = Date.now() - Date.parse(DATA.date) < 4 * 86400e3;
$('fresh').innerHTML = DATA.fresh.map(h => `<li><time datetime="${esc(h.date)}">${esc(vnDate(h.date))}</time><span>${esc(name(h))} <span lang="zh">${esc(h.cn)}</span></span></li>`).join('');
$('seg').innerHTML = KEYS.map(k => `<option value="${k}">${SEGS[k].name} (${SEGS[k].cn})</option>`).join('');
$('seg').onchange = e => { state.seg = e.target.value; render(); };
$('lane').onchange = e => { state.lane = e.target.value; render(); };
$('view').onchange = e => { state.view = e.target.value; state.sort = state.view ? state.seg : 'win'; state.dir = -1; table(); };
$('q').oninput = e => { state.q = e.target.value; table(); };
document.addEventListener('click', e => {
  const hero = e.target.closest('[data-hero]'), sort = e.target.closest('[data-sort]'), seg = e.target.closest('[data-seg]');
  if (seg) { state.seg = seg.dataset.seg; render(); document.querySelector(`[data-seg=${state.seg}]`).focus(); }
  if (hero) openHero(+hero.dataset.hero);
  if (sort) {
    const k = sort.dataset.sort;
    state.dir = state.sort === k ? -state.dir : k === 'name' || k === 'lane' ? 1 : -1;
    state.sort = k; table();
    document.querySelector(`[data-sort=${k}]`).focus();
  }
  if (e.target === $('hero')) $('hero').close(); // bấm ra ngoài thì đóng
});
// Trình duyệt giữ lựa chọn cũ khi tải lại trang
state.lane = $('lane').value; state.q = $('q').value; $('view').value = '';
render();
let width = innerWidth;
addEventListener('resize', () => { if (innerWidth !== width && !$('stats').hidden) { width = innerWidth; scatter(); movers(); gap(); } });
