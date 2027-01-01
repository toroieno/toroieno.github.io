// Tab "Cấm chọn". Tải sau app.js và trước me.js: biến me (mức rank, vị trí, hồ tướng) nằm trong me.js.
const BAN_MIN = 1;     // tướng được chọn dưới mức này thì mẫu quá nhỏ để gợi ý cấm
const PICK_MIN = 3;    // như trên, cho gợi ý chọn
const OWN_WEIGHT = 30; // tỷ lệ thắng chung được tính ngang với 30 trận của bạn
const VS = window.VGVD_VS?.vs || {}; // khắc chế, ở matchups.js. Thiếu file thì các phần khắc chế tự ẩn
const LANE_POS = { '对抗路': 0, '中路': 1, '发育路': 2, '打野': 3, '游走': 4 }; // số vị trí của nguồn, khớp với matchups.mjs
let taken = [];        // tướng đã bị cấm hoặc đã chọn trong ván này, không lưu lại
let foes = new Set();  // trong số đó, tướng đối thủ đã chọn

// Các dạng của một tướng, như 李信 và 李信(暗), bị cấm cùng nhau
const base = h => h.cn.replace(/[(（].*$/, '');
const free = h => !taken.some(id => base(HEROES.get(id)) === base(h));
// Trong các trận tướng không bị cấm, bao nhiêu phần có người chọn
const openPick = h => h.ban < 100 ? Math.min(100, h.pick / (100 - h.ban) * 100) : 0;
// Để hở tướng này thì trung bình mỗi trận lợi cho bên có nó bao nhiêu điểm %
const threat = h => (h.win - 50) * openPick(h) / 100;

function myRate(h) {
  const mine = me.games.filter(g => g.hero === h.id);
  return { n: mine.length, v: (h.win * OWN_WEIGHT + mine.filter(g => g.win).length * 100) / (OWN_WEIGHT + mine.length) };
}

// [[đối thủ, điểm % hơn hoặc kém mức dự kiến]], xếp từ dễ đánh đến khó đánh
function edgesOf(h, lane) {
  const v = VS[h.id];
  return v ? v[LANE_POS[lane]] || v[LANE_POS[h.lanes.find(l => v[LANE_POS[l]])]] || [] : [];
}
function versus(h) {
  const list = edgesOf(h, me.lane).filter(([id]) => foes.has(id));
  return { sum: list.reduce((s, x) => s + x[1], 0), text: list.map(([id, e]) => `${esc(heroName(id))} ${sign(e)}`).join(', ') };
}
// Tướng gây khó nhất cho hồ tướng, tính cả việc hay gặp hay không
function poolThreats(rows) {
  const pool = me.pool.map(id => HEROES.get(id)).filter(h => h && free(h) && (!me.lane || h.lanes.includes(me.lane)));
  return rows.filter(h => free(h) && !me.pool.includes(h.id) && h.pick >= BAN_MIN).map(h => {
    const hurt = pool.flatMap(p => edgesOf(p, me.lane).filter(([id, e]) => id === h.id && e < 0).map(x => [p, x[1]]));
    return { h, hurt, score: hurt.reduce((s, x) => s - x[1], 0) * openPick(h) };
  }).filter(x => x.hurt.some(y => y[1] <= -1.5)).sort((a, b) => b.score - a.score).slice(0, 4);
}
// Phần khắc chế trong hộp chi tiết tướng, app.js gọi
function vsHtml(h) {
  const list = edgesOf(h, '').filter(([id]) => HEROES.has(id));
  if (!list.length) return '';
  const row = l => l.map(([id, e]) => `${esc(heroName(id))} ${sign(e)}`).join(', ') || 'không có đối thủ nào rõ rệt';
  return `<h3>Khắc chế</h3><p>Dễ đánh: ${row(list.filter(x => x[1] > 0).slice(0, 5))}.</p><p>Khó đánh: ${row(list.filter(x => x[1] < 0).slice(-5).reverse())}.</p>
    <p class="muted">Số là điểm % hơn hoặc kém mức thắng dự kiến khi gặp đối thủ đó.</p>`;
}

function banList(rows) {
  const keep = new Set(me.pool.map(id => HEROES.get(id)).filter(Boolean).map(base)), seen = new Set();
  return rows.filter(h => free(h) && !keep.has(base(h)) && h.pick >= BAN_MIN && h.win > 50)
    .sort((a, b) => threat(b) - threat(a))
    .filter(h => !seen.has(base(h)) && seen.add(base(h))).slice(0, 6);
}

const draftItem = (h, value, text, tip) => `<li><div><button type="button" class="link" data-hero="${h.id}">${esc(name(h))}</button> <b>${value}</b>
  <small>${text}</small>${tip ? `<small class="warn">${tip}</small>` : ''}</div>
  <button type="button" class="btn ghost" data-take="${h.id}" aria-label="Đánh dấu ${esc(name(h))} đã bị cấm hoặc đã chọn">Bỏ ra</button></li>`;
const none = text => `<li class="muted none">${text}</li>`;

function draft() {
  const rows = DATA.seg[me.level], lane = me.lane, where = h => !lane || h.lanes.includes(lane);
  $('d-level').value = me.level;
  $('d-lane').value = lane;
  $('d-note').textContent = SEGS[me.level].note;
  $('d-new').hidden = !taken.length;
  $('d-taken').innerHTML = taken.map(id => `<li><button type="button"${foes.has(id) ? ' class="foe"' : ''} data-untake="${id}" aria-label="Bỏ đánh dấu ${esc(heroName(id))}${foes.has(id) ? ', đối thủ' : ''}">${foes.has(id) ? 'Đối thủ: ' : ''}${esc(heroName(id))} <span aria-hidden="true">✕</span></button></li>`).join('');

  $('d-bans').innerHTML = banList(rows).map(h => draftItem(h, pct(h.win),
    `Được chọn ${pct(openPick(h))} khi không bị cấm. ${esc(lanes(h))}.`,
    h.ban >= 50 ? `Bị cấm ở ${pct(h.ban)} số trận. Chờ xem có ai cấm trước không.` : '')).join('') || none('Không còn tướng nào đáng cấm theo số liệu.');

  const hard = poolThreats(rows);
  $('d-hard-box').hidden = !hard.length;
  $('d-hard').innerHTML = hard.map(({ h, hurt }) => draftItem(h, pct(h.win), `Gây khó cho ${hurt.sort((a, b) => a[1] - b[1]).map(([p, e]) => `${esc(name(p))} ${sign(e)}`).join(', ')}. Được chọn ${pct(openPick(h))} khi không bị cấm.`)).join('');

  $('d-vs').hidden = !foes.size;
  const vsText = vs => foes.size ? vs.text ? ` Gặp đối thủ: ${vs.text}.` : ' Không khắc chế rõ với đối thủ đã chọn.' : '';
  const mine = me.pool.map(id => byId(me.level, id)).filter(h => h && where(h) && free(h))
    .map(h => { const r = myRate(h), vs = versus(h); return { h, n: r.n, v: r.v + vs.sum, vs }; }).sort((a, b) => b.v - a.v);
  $('d-mine').innerHTML = mine.map(({ h, n, v, vs }) => draftItem(h, pct(v),
    `Mức chung ${pct(h.win)}, ${n ? `đã tính ${n} trận của bạn` : 'bạn chưa ghi trận nào'}.${vsText(vs)}`,
    h.ban >= MANY_BANS ? `Hay bị cấm (${pct(h.ban)}), nên có tướng thay.` : '')).join('')
    || none(me.pool.length ? 'Không còn tướng nào trong hồ hợp với lựa chọn này, hoặc mức rank này thiếu số liệu.' : 'Hồ tướng đang trống. Thêm tướng ở tab "Của tôi".');

  const own = new Set(me.pool);
  $('d-other').innerHTML = rows.filter(h => where(h) && free(h) && !own.has(h.id) && h.pick >= PICK_MIN)
    .map(h => { const vs = versus(h); return { h, vs, v: h.win + vs.sum }; }).filter(x => x.v >= 50)
    .sort((a, b) => b.v - a.v).slice(0, 6)
    .map(({ h, vs, v }) => draftItem(h, pct(v), `${foes.size ? `Mức chung ${pct(h.win)}. ` : ''}Chọn ${pct(h.pick)}, cấm ${pct(h.ban)}. ${esc(lanes(h))}.${vsText(vs)}`)).join('') || none('Không có tướng phù hợp.');
}

function take(id, foe) {
  if (!free(HEROES.get(id))) return say(`${heroName(id)} đã được đánh dấu.`);
  taken.push(id);
  if (foe) foes.add(id);
  say('');
  draft();
}

$('d-level').innerHTML = KEYS.map(k => `<option value="${k}">${SEGS[k].name} (${SEGS[k].cn})</option>`).join('');
$('d-lane').innerHTML = '<option value="">Tất cả</option>' + Object.entries(LANES).map(([k, v]) => `<option value="${k}">${v} (${k})</option>`).join('');
$('d-level').onchange = e => { me.level = e.target.value; save(''); };
$('d-lane').onchange = e => { me.lane = e.target.value; save(''); };
$('d-vs-date').textContent = window.VGVD_VS ? vnDate(window.VGVD_VS.date) : 'chưa có';
$('d-form').onsubmit = e => {
  e.preventDefault();
  const h = findHero($('d-hero').value);
  if (!h) return say('Chọn tướng có trong danh sách gợi ý.');
  $('d-hero').value = '';
  take(h.id, e.submitter?.value !== 'out'); // nhấn Enter là đối thủ chọn
  $('d-hero').focus();
};
$('d-new').onclick = () => {
  const before = taken, beforeFoes = foes;
  taken = []; foes = new Set();
  draft();
  say('Đã bắt đầu ván mới.', () => { taken = before; foes = beforeFoes; });
  $('d-hero').focus();
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-take], [data-untake]');
  if (!b) return;
  if (b.dataset.take) take(+b.dataset.take);
  else { const id = +b.dataset.untake; taken = taken.filter(x => x !== id); foes.delete(id); draft(); }
  $('d-hero').focus({ preventScroll: true }); // nút vừa bấm đã biến mất
});
