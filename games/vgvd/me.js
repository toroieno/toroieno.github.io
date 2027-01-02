// Tab "Của tôi": hồ tướng và nhật ký trận. Chỉ lưu trong trình duyệt này, không gửi đi đâu.
// Dùng chung hàm và dữ liệu với app.js, nên phải tải sau app.js.
const ME_KEY = 'vgvd-me';
const MANY_BANS = 30;  // bị cấm từ mức này thì nhắc có tướng thay
const WEAK_WIN = 48;   // thắng dưới mức này ở rank đã chọn thì báo đang yếu
const BIG_MOVE = 5;    // độ phổ biến đổi từ mức này sau 7 ngày thì báo
const ENOUGH = 10;     // ít trận hơn thì chưa kết luận

// Lý do thua và việc nên tập. Khóa được lưu trong nhật ký nên đừng đổi, chỉ thêm
const WHY = {
  deaths: ['Chết nhiều', 'Trước khi đi tới, xem bản đồ nhỏ. Thiếu vị trí của từ 2 đối thủ thì lùi lại.'],
  lane: ['Thua đường', 'Ưu tiên ăn lính và giữ máu trong vài phút đầu, chỉ đổi chiêu khi đối thủ vừa dùng chiêu chính.'],
  farm: ['Thiếu vàng', 'Dọn hết đợt lính gần nhất trước khi đi hỗ trợ. So vàng mỗi phút của bạn với đối thủ cùng vị trí.'],
  goals: ['Mất rồng, mất trụ', 'Thắng giao tranh xong thì lấy trụ hoặc rồng ngay, đừng đuổi theo mạng.'],
  fight: ['Giao tranh sai vị trí', 'Trước giao tranh, chọn sẵn mục tiêu và chỗ đứng. Xem lại 2 lần chết gần nhất trong video trận.'],
  draft: ['Chọn tướng không hợp', 'Chỉ dùng tướng trong hồ. Xem đội còn thiếu đỡ đòn hay sát thương rồi mới chọn.'],
  team: ['Phối hợp đội kém', 'Dùng tín hiệu có sẵn để báo rồng và rút lui. Đi cùng đồng đội mạnh nhất thay vì đi lẻ.'],
  focus: ['Mất tập trung, mạng kém', 'Nghỉ sau 2 trận thua liên tiếp và kiểm tra mạng trước khi tìm trận.'],
};

const HEROES = new Map();
for (const k of KEYS) for (const h of DATA.seg[k]) if (!HEROES.has(h.id)) HEROES.set(h.id, h);
const heroName = id => HEROES.has(id) ? name(HEROES.get(id)) : `Tướng ${id}`;
const heroLabel = h => `${name(h)} (${h.cn})`;
const today = () => new Date().toLocaleDateString('sv'); // dạng 2027-01-02, theo giờ của máy
const rate = list => list.length ? list.filter(g => g.win).length / list.length * 100 : null;

function findHero(text) {
  const t = text.trim();
  if (!t) return null;
  const all = [...HEROES.values()];
  return all.find(h => heroLabel(h) === t || h.cn === t) || all.find(h => plain(name(h)) === plain(t)) || null;
}

// Dữ liệu có thể đến từ tệp sao lưu, nên kiểm tra từng trường
function cleanGame(g) {
  const count = v => Number.isInteger(v) && v >= 0 && v < 100 ? v : null;
  if (!g || !Number.isFinite(g.id) || !Number.isInteger(g.hero) || typeof g.win !== 'boolean' || !/^\d{4}-\d\d-\d\d$/.test(g.date)) return null;
  return {
    id: g.id, date: g.date, hero: g.hero, lane: Object.hasOwn(LANES, g.lane) ? g.lane : '', win: g.win,
    why: g.win || !Array.isArray(g.why) ? [] : g.why.filter(w => Object.hasOwn(WHY, w)),
    k: count(g.k), d: count(g.d), a: count(g.a), note: typeof g.note === 'string' ? g.note.slice(0, 300) : '',
  };
}
function clean(raw) {
  return {
    level: Object.hasOwn(SEGS, raw?.level) ? raw.level : 'all',
    lane: Object.hasOwn(LANES, raw?.lane) ? raw.lane : '', // vị trí đã chọn ở tab Cấm chọn
    pool: Array.isArray(raw?.pool) ? [...new Set(raw.pool.filter(Number.isInteger))] : [],
    games: Array.isArray(raw?.games) ? raw.games.map(cleanGame).filter(Boolean) : [],
  };
}
function read() {
  try { return clean(JSON.parse(localStorage.getItem(ME_KEY))); } catch { return clean(null); }
}

let me = read(), editing = null, undo = null;
const games = () => [...me.games].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);

function say(text, undoFn) {
  undo = undoFn || null;
  $('me-say').textContent = text;
  $('me-undo').hidden = !undo;
  $('me-toast').hidden = !text;
}
function save(text, undoFn) {
  let ok = true;
  try { localStorage.setItem(ME_KEY, JSON.stringify(me)); } catch { ok = false; }
  say(ok ? text : 'Trình duyệt không cho lưu. Dữ liệu sẽ mất khi đóng trang, hãy bấm "Tải bản sao lưu".', undoFn);
  renderMe();
}

// ---- Hồ tướng
function notes(h, mine) {
  const out = [];
  if (!h) return ['Không có số liệu ở mức rank này.'];
  if (h.ban >= MANY_BANS) out.push(`Hay bị cấm (${pct(h.ban)}), nên có tướng thay.`);
  if (h.win < WEAK_WIN) out.push('Đang yếu ở mức rank này.');
  if (h.move >= BIG_MOVE) out.push('Đang được ưa chuộng hơn.');
  if (h.move <= -BIG_MOVE) out.push('Đang bị bỏ dần.');
  if (mine.length >= ENOUGH && rate(mine) >= h.win + 3) out.push('Bạn chơi tốt hơn mức chung, nên ưu tiên.');
  if (mine.length >= ENOUGH && rate(mine) <= h.win - 5) out.push('Bạn thắng ít hơn mức chung, nên tập thêm ở trận thường.');
  return out;
}

function pool() {
  $('pool').innerHTML = me.pool.map(id => {
    const h = byId(me.level, id), mine = me.games.filter(g => g.hero === id), any = HEROES.get(id);
    return `<li><div class="pool-top"><button type="button" class="link" data-hero="${id}">${esc(heroName(id))}</button><button type="button" class="x" data-unpool="${id}" aria-label="Bỏ ${esc(heroName(id))} khỏi hồ">✕</button></div>
      <p class="muted">${any ? esc(lanes(any)) : ''}</p>
      <dl><div><dt>Mức chung</dt><dd>${pct(h?.win)}</dd></div><div><dt>Của bạn</dt><dd>${mine.length ? pct(rate(mine)) : '–'}</dd></div><div><dt>Số trận</dt><dd>${mine.length}</dd></div></dl>
      ${notes(h, mine).map(t => `<p class="tipline">${t}</p>`).join('')}</li>`;
  }).join('') || '<li class="muted none">Chưa có tướng nào. Nên chọn 3 đến 5 tướng, trong đó ít nhất 2 tướng cho vị trí chính.</li>';

  const covered = new Map();
  for (const id of me.pool) for (const l of HEROES.get(id)?.lanes || []) covered.set(l, (covered.get(l) || 0) + 1);
  const lines = [];
  if (me.pool.length) lines.push(`Theo vị trí: ${Object.keys(LANES).map(l => `${LANES[l]} ${covered.get(l) || 0}`).join(', ')}.`);
  if (me.pool.length > 6) lines.push('Hồ hơi rộng. Tập trung vào ít tướng hơn thường giúp lên tay nhanh hơn.');
  const open = me.pool.filter(id => { const h = byId(me.level, id); return h && h.ban < MANY_BANS; });
  if (me.pool.length && !open.length) lines.push('Mọi tướng trong hồ đều hay bị cấm hoặc thiếu số liệu. Nên thêm một tướng ít bị cấm.');
  $('pool-note').textContent = lines.join(' ');
}

function syncPoolButton(id) {
  $('h-pool').dataset.pool = id;
  $('h-pool').textContent = me.pool.includes(id) ? 'Bỏ khỏi hồ tướng' : 'Thêm vào hồ tướng';
}
function togglePool(id) {
  const before = [...me.pool], has = before.includes(id);
  me.pool = has ? before.filter(x => x !== id) : [...before, id];
  save(`${has ? 'Đã bỏ' : 'Đã thêm'} ${heroName(id)} ${has ? 'khỏi' : 'vào'} hồ tướng.`, () => { me.pool = before; });
}

// ---- Nhật ký
const field = n => $('game').elements.namedItem(n);
function syncForm() {
  $('why').hidden = field('result').value !== 'loss';
  $('game-save').textContent = editing ? 'Lưu thay đổi' : 'Lưu trận';
  $('game-cancel').hidden = !editing;
  $('game-title').textContent = editing ? 'Sửa trận' : 'Ghi trận mới';
}
function resetForm() {
  editing = null;
  for (const n of ['k', 'd', 'a', 'note']) field(n).value = '';
  document.querySelectorAll('#game [name=why], #game [name=result]').forEach(c => { c.checked = false; });
  field('date').value = today();
  syncForm(); // giữ lại tướng và vị trí, vì thường chơi tiếp cùng tướng
}
function editGame(id) {
  const g = me.games.find(x => x.id === id);
  if (!g) return;
  resetForm();
  editing = id;
  field('date').value = g.date;
  field('hero').value = HEROES.has(g.hero) ? heroLabel(HEROES.get(g.hero)) : '';
  field('lane').value = g.lane;
  field('result').value = g.win ? 'win' : 'loss';
  for (const n of ['k', 'd', 'a', 'note']) field(n).value = g[n] ?? '';
  document.querySelectorAll('#game [name=why]').forEach(c => { c.checked = g.why.includes(c.value); });
  syncForm();
  $('game-title').scrollIntoView({ block: 'start' });
  field('hero').focus();
}
function submitGame(e) {
  e.preventDefault();
  const hero = findHero(field('hero').value), result = field('result').value;
  const error = !hero ? 'Chọn tướng có trong danh sách gợi ý.' : !result ? 'Chọn thắng hoặc thua.' : !field('date').value ? 'Chọn ngày.' : '';
  $('game-error').textContent = error;
  $('game-error').hidden = !error;
  if (error) { (!hero ? field('hero') : !result ? field('result')[0] : field('date')).focus(); return; }
  const n = k => field(k).value === '' ? null : Number(field(k).value);
  const g = cleanGame({
    id: editing ?? Date.now(), date: field('date').value, hero: hero.id, lane: field('lane').value, win: result === 'win',
    why: [...document.querySelectorAll('#game [name=why]:checked')].map(c => c.value), k: n('k'), d: n('d'), a: n('a'), note: field('note').value.trim(),
  });
  const before = me.games, was = editing;
  me.games = was ? before.map(x => x.id === was ? g : x) : [...before, g];
  resetForm();
  save(was ? 'Đã lưu thay đổi.' : `Đã lưu trận ${g.win ? 'thắng' : 'thua'} với ${heroName(g.hero)}.`, () => { me.games = before; });
}

function group(title, rows) {
  return `<div><h3>${title}</h3><table><thead><tr><th class="l">Tên</th><th>Trận</th><th>Thắng</th></tr></thead><tbody>${rows.map(([label, list]) =>
    `<tr><td class="l">${esc(label)}</td><td>${list.length}</td><td>${pct(rate(list))}</td></tr>`).join('')}</tbody></table></div>`;
}
const groupBy = (list, key) => {
  const m = new Map();
  for (const g of list) m.set(key(g), [...(m.get(key(g)) || []), g]);
  return [...m].sort((a, b) => b[1].length - a[1].length);
};

function summary() {
  const all = games();
  $('me-sum').hidden = !all.length;
  if (!all.length) return;
  let streak = 1;
  while (all[streak] && all[streak].win === all[0].win) streak++;
  const last = all.slice(0, 20), lost = last.filter(g => !g.win);
  const kda = all.filter(g => g.k != null && g.d != null && g.a != null);
  const sum = k => kda.reduce((s, g) => s + g[k], 0);
  $('me-kpis').innerHTML = [
    ['Tổng số trận', all.length, `Thắng ${pct(rate(all))}`],
    [`${last.length} trận gần nhất`, pct(rate(last)), `${last.length - lost.length} thắng, ${lost.length} thua`],
    ['Chuỗi hiện tại', `${streak} ${all[0].win ? 'thắng' : 'thua'}`, ''],
    ['KDA trung bình', kda.length ? dec((sum('k') + sum('a')) / Math.max(1, sum('d'))) : '–', kda.length ? `Từ ${kda.length} trận có ghi` : 'Chưa ghi hạ gục, chết, hỗ trợ'],
  ].map(([a, b, c]) => `<div><span>${a}</span><strong>${b}</strong>${c}</div>`).join('');

  const reasons = Object.keys(WHY).map(k => [k, lost.filter(g => g.why.includes(k)).length]).filter(r => r[1]).sort((a, b) => b[1] - a[1]);
  const advice = [];
  if (!all[0].win && streak >= 2 && all[0].date === today()) advice.push(`Bạn vừa thua ${streak} trận liên tiếp hôm nay. Nên nghỉ một lúc rồi chơi tiếp.`);
  if (reasons[0]?.[1] >= 2) advice.push(`Hay thua nhất vì: ${WHY[reasons[0][0]][0].toLowerCase()}. ${WHY[reasons[0][0]][1]}`);
  if (all.length < ENOUGH) advice.push(`Mới có ${all.length} trận, chưa đủ để kết luận. Nên ghi ít nhất ${ENOUGH} trận.`);
  const off = last.filter(g => !me.pool.includes(g.hero));
  if (me.pool.length && off.length >= 5 && rate(off) < 50) advice.push(`${off.length} trong ${last.length} trận gần nhất bạn dùng tướng ngoài hồ, chỉ thắng ${pct(rate(off))}.`);
  $('me-advice').innerHTML = advice.map(t => `<li>${t}</li>`).join('');

  const max = reasons[0]?.[1] || 1;
  $('me-why').innerHTML = `<div><h3>Lý do thua, ${last.length} trận gần nhất</h3>${reasons.length ? `<ul class="why-bars">${reasons.map(([k, n]) =>
    `<li><span>${WHY[k][0]}</span><i style="width:${n / max * 100}%"></i><b>${n}</b></li>`).join('')}</ul>` : '<p class="muted">Chưa ghi lý do thua nào.</p>'}</div>`
    + group('Theo tướng', groupBy(all, g => g.hero).slice(0, 8).map(([id, l]) => [heroName(id), l]))
    + group('Theo vị trí', groupBy(all, g => g.lane).map(([l, x]) => [LANES[l] || 'Không ghi', x]));
}

let shown = 20;
function history() {
  const all = games();
  $('log').innerHTML = all.slice(0, shown).map(g => `<li class="${g.win ? 'won' : 'lost'}"><div><b>${g.win ? 'Thắng' : 'Thua'}</b> ${esc(heroName(g.hero))}${g.lane ? `, ${LANES[g.lane]}` : ''}${g.k != null && g.d != null && g.a != null ? `, ${g.k}/${g.d}/${g.a}` : ''}
    <small>${vnDate(g.date)}${g.why.length ? `. ${g.why.map(w => WHY[w][0]).join(', ')}` : ''}</small>${g.note ? `<p>${esc(g.note)}</p>` : ''}</div>
    <span><button type="button" class="link" data-edit="${g.id}">Sửa</button><button type="button" class="link" data-del="${g.id}">Xóa</button></span></li>`).join('')
    || '<li class="muted none">Chưa có trận nào. Ghi trận đầu tiên ở trên.</li>';
  $('log-more').hidden = all.length <= shown;
}

function renderMe() {
  $('me-level').value = me.level;
  $('me-level-note').textContent = SEGS[me.level].note;
  pool(); summary(); history();
  draft(); patches(); // trong draft.js và patch.js, dùng chung hồ tướng và mức rank
}

// ---- Sao lưu
function backup() {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: ME_KEY, ...me }, null, 1)], { type: 'application/json' }));
  a.download = `vgvd-${today()}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
async function restore(file) {
  let raw;
  try { raw = JSON.parse(await file.text()); } catch { raw = null; }
  if (raw?.app !== ME_KEY) return say('Tệp này không phải bản sao lưu của trang.');
  const add = clean(raw), before = { ...me }, have = new Set(me.games.map(g => g.id));
  const fresh = add.games.filter(g => !have.has(g.id));
  me = { level: me.games.length || me.pool.length ? me.level : add.level, lane: me.lane || add.lane, pool: [...new Set([...me.pool, ...add.pool])], games: [...me.games, ...fresh] };
  save(`Đã thêm ${fresh.length} trận từ tệp, bỏ qua ${add.games.length - fresh.length} trận đã có.`, () => { me = before; });
}

// ---- Tab
function showTab() {
  const tab = ['draft', 'patch', 'me'].find(t => location.hash === '#' + t) || 'stats';
  for (const t of ['stats', 'draft', 'patch', 'me']) $(t).hidden = t !== tab;
  document.querySelectorAll('.tabs a').forEach(a => {
    if (a.hash === '#' + tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  if (tab === 'stats') render(); else renderMe(); // biểu đồ cần bề ngang thật nên vẽ lại khi hiện ra
}

$('heroes').innerHTML = [...HEROES.values()].sort((a, b) => name(a).localeCompare(name(b), 'vi')).map(h => `<option value="${esc(heroLabel(h))}"></option>`).join('');
$('me-level').innerHTML = KEYS.map(k => `<option value="${k}">${SEGS[k].name} (${SEGS[k].cn})</option>`).join('');
$('why-list').innerHTML = Object.entries(WHY).map(([k, [label]]) => `<label><input type="checkbox" name="why" value="${k}">${label}</label>`).join('');

$('me-level').onchange = e => { me.level = e.target.value; save(''); };
$('pool-form').onsubmit = e => {
  e.preventDefault();
  const input = $('pool-hero'), h = findHero(input.value);
  if (!h) return say('Chọn tướng có trong danh sách gợi ý.');
  if (me.pool.includes(h.id)) return say(`${name(h)} đã có trong hồ.`);
  input.value = '';
  togglePool(h.id);
};
$('game').onsubmit = submitGame;
$('game').onchange = syncForm;
$('game-cancel').onclick = resetForm;
$('me-undo').onclick = () => { const fn = undo; if (fn) { fn(); save('Đã hoàn tác.'); } };
$('me-close').onclick = () => say('');
$('log-more').onclick = () => { shown += 20; history(); };
$('me-export').onclick = backup;
$('me-import').onchange = e => { const f = e.target.files[0]; if (f) restore(f); e.target.value = ''; };
document.addEventListener('click', e => {
  const b = e.target.closest('[data-unpool], [data-pool], [data-edit], [data-del]');
  if (!b) return;
  const d = b.dataset;
  if (d.unpool) togglePool(+d.unpool);
  if (d.pool) { togglePool(+d.pool); syncPoolButton(+d.pool); }
  if (d.edit) editGame(+d.edit);
  if (d.del) {
    const before = me.games, id = +d.del;
    me.games = before.filter(g => g.id !== id);
    if (editing === id) resetForm();
    save('Đã xóa trận.', () => { me.games = before; });
  }
});
// Mở trang ở hai tab thì tab này nhận thay đổi của tab kia, không ghi đè
addEventListener('storage', e => { if (e.key === ME_KEY || e.key === null) { me = read(); undo = null; $('me-undo').hidden = true; renderMe(); } });
addEventListener('hashchange', showTab);
resetForm();
showTab();
