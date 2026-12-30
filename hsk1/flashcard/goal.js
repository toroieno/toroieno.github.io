// Mục tiêu "đạt HSK n vào ngày D": app chia số từ mới cho từng ngày và vẽ đường mục tiêu lên biểu đồ.
// store.goal: {level, low, end, start, from, to, per, t}. low: cấp thấp nhất còn phải học khi đặt mục tiêu,
// from và to: số từ đã thuộc lúc đặt và khi đạt, per: số từ mới mỗi ngày lúc đặt. Bỏ mục tiêu thì chỉ còn {t}.
// File này chỉ khai báo, app.js gọi initGoal().
const RIPE = 7;                     // số ngày ít nhất để một từ mới thành đã thuộc: ôn sau 1, 2 rồi 4 ngày, xem DAYS và KNOWN
const REVIEWS = [1, 3, 7, 14, 29];  // các ngày ôn lại tính từ lúc học, nếu lần nào cũng nhớ
const HEAVY = 20;                   // nhiều từ mới mỗi ngày hơn mức này thì nhắc là nặng
const MORE = 5;                     // số từ của nút "Học thêm"
const goal = () => store.goal?.level ? store.goal : null;
const goalDate = d => dateText(d, { day: 'numeric', month: 'numeric', ...(new Date(d * 864e5).getUTCFullYear() !== new Date().getFullYear() && { year: 'numeric' }) });

// Từng cấp trong mục tiêu: need là số từ để đạt cấp, tính theo PASS_SHARE như phần trình độ
const goalLevels = g => HSK.filter(n => n >= g.low && n <= g.level).map(n => {
  const words = ofLevel(n);
  return { words, need: Math.ceil(words.length * PASS_SHARE), known: words.filter(isKnown).length, seen: words.filter(card).length, fresh: words.filter(w => card(w)?.s === today()).length };
});
// Kế hoạch tính lại mỗi ngày: hôm trước học thiếu thì các ngày sau được chia thêm
function plan(g) {
  const now = today(), levels = goalLevels(g), sum = f => levels.reduce((n, x) => n + Math.max(0, f(x)), 0);
  const unseen = sum(x => x.need - x.seen), missing = sum(x => x.need - x.known), fresh = sum(x => x.fresh);
  const todo = sum(x => x.need - (x.seen - x.fresh)), slots = g.end - RIPE - now + 1; // số ngày còn học được từ mới
  const late = missing > 0 && (now > g.end || unseen > 0 && slots < 1);
  const per = late ? g.per || 10 : Math.ceil(todo / Math.max(1, slots));
  return { unseen, missing, fresh, per, late, left: Math.min(unseen, Math.max(0, per - fresh)), done: !missing, days: g.end - now };
}
// Từ mới cho lượt học theo mục tiêu: học đủ số từ của cấp thấp rồi mới sang cấp cao
const goalFresh = (g, n) => goalLevels(g).flatMap(x => x.words.filter(w => !card(w)).slice(0, Math.max(0, x.need - x.seen))).slice(0, n);
const goalMore = () => { const g = goal(); return g ? goalLevels(g).flatMap(x => x.words.filter(w => !card(w))).slice(0, MORE) : []; };
// Từ mới của lượt học tiếp theo, theo mục tiêu hoặc theo cài đặt
const freshWords = words => store.topic === '*goal' && goal() ? goalFresh(goal(), plan(goal()).left) : words.filter(w => !card(w)).slice(0, +store.limit);
// Đường mục tiêu: các ngày đầu đi ngang vì từ mới chưa kịp thuộc, sau đó tăng đều đến hạn
function goalAt(g, d) {
  const up = Math.min(g.start + RIPE, g.end - 1);
  return d <= up ? g.from : g.from + (g.to - g.from) * Math.min(1, (d - up) / (g.end - up));
}

function setGoal(level, low, end) {
  const g = goal();
  if (!g || g.level !== level || g.end !== end || g.low !== low) {
    const p = plan({ level, low, end }), from = counts(WORDS).known;
    store.goal = { level, low, end, start: today(), from, to: from + p.missing, per: p.per, t: Date.now() };
  }
  store.topic = '*goal';
  dashSpan = 'goal';
  save();
}
function dropGoal() { store.goal = { t: Date.now() }; save(); }
// Nhận mục tiêu từ máy khác hoặc từ file, bản đặt sau thắng
function mergeGoal(x) {
  if (!x || !Number.isFinite(x.t) || x.t <= (store.goal?.t || 0)) return;
  if (!x.level) { store.goal = { t: x.t }; return; }
  const { level, low, end, start, from, to, per, t } = x;
  if (![end, start, from, to, per].every(n => Number.isInteger(n) && n >= 0) || !HSK.includes(level) || !HSK.includes(low) || low > level || end <= start || to < from || to > WORDS.length) return;
  store.goal = { level, low, end, start, from, to, per, t };
}

// ---------- Dòng mục tiêu ở trang chính và tab Tiến độ ----------
const FLAG = '<span class="way-ico"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V4h12l-3 4 3 4H6"/></svg></span>';
function goalRow() {
  const g = goal(), row = (title, text, more = '') => `<div class="ways"><button data-goal="open">${FLAG}<span class="way-text"><b>${title}</b><span class="muted">${text}</span>${more}</span></button></div>`;
  if (!g) return ability().next ? row(tr('Đặt mục tiêu'), tr('Chọn cấp và ngày đạt, app chia số từ cho mỗi ngày')) : '';
  const p = plan(g), title = tr`Đạt HSK ${g.level} vào ${goalDate(g.end)}`;
  if (p.done) return row(tr`Đã đạt mục tiêu HSK ${g.level}`, tr('Bạn đã thuộc đủ số từ cần. Bấm để đặt mục tiêu mới'));
  if (p.late) return row(title, tr`${p.days < 0 ? tr('Đã qua hạn') : tr('Không còn đủ ngày')}, còn ${p.missing} từ chưa thuộc. Bấm để đổi ngày`);
  const text = !p.unseen ? tr`Đã học hết từ mới cần thiết. Ôn đúng ngày để thuộc nốt ${p.missing} từ`
    : p.left ? tr`Hôm nay: ${p.fresh}/${p.per} từ mới. Còn ${p.days} ngày` : tr`Hôm nay đã học đủ ${p.fresh} từ mới. Còn ${p.days} ngày`;
  return row(title, text, p.unseen ? `<span class="meter"><i class="k" style="width:${Math.min(100, p.fresh / p.per * 100)}%"></i></span>` : '') +
    (store.topic === '*goal' ? '' : `<button class="btn goal-use" data-goal="use">${tr('Học theo mục tiêu')}</button>`);
}

// ---------- Bảng đặt mục tiêu ----------
let pick = null; // lựa chọn đang xem trong bảng {level, low, end}
const toInput = d => new Date(d * 864e5).toISOString().slice(0, 10);
function monthsLater(n) {
  const d = new Date(), day = d.getDate();
  d.setDate(1); d.setMonth(d.getMonth() + n);
  d.setDate(Math.min(day, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); // 31/1 cộng 1 tháng là 28/2
  return today(d);
}
function openGoal() {
  const g = goal(), next = ability().next, live = g && !plan(g).done;
  if (!live && !next) return note(tr('Bạn đã đạt cả ba cấp trong app.'));
  const low = live ? g.low : next;
  pick = { low, level: live ? g.level : next, end: live && !plan(g).late ? Math.max(g.end, today() + RIPE) : monthsLater(3) };
  $('goalLevels').innerHTML = HSK.map(n => `<button type="button" data-pick="${n}" ${n < low ? 'disabled' : ''}>HSK ${n}</button>`).join('');
  $('goalQuick').innerHTML = [1, 2, 3, 6].map(n => `<button type="button" data-months="${n}">${tr`${n} tháng`}</button>`).join('');
  $('goalEnd').min = toInput(today() + RIPE);
  $('goalEnd').max = toInput(today() + 730);
  $('goalEnd').value = toInput(pick.end);
  $('goalDrop').hidden = !g;
  renderPick();
  $('goalBox').showModal();
}
function renderPick() {
  const now = today(), ok = pick.end >= now + RIPE && pick.end <= now + 730;
  $('goalLevels').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.pick === pick.level));
  $('goalQuick').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', monthsLater(+b.dataset.months) === pick.end));
  $('goalSave').disabled = !ok;
  if (!ok) { $('goalPlan').innerHTML = `<p>${tr`Hãy chọn ngày từ ${goalDate(now + RIPE)} trở đi, trong vòng 2 năm. Một từ mới cần ít nhất ${RIPE} ngày để thuộc.`}</p>`; return; }
  const p = plan({ ...pick, per: 0 }), reviews = p.per * REVIEWS.filter(d => d < pick.end - now).length, easy = now + RIPE + Math.ceil(p.unseen / 10) - 1;
  $('goalPlan').innerHTML = `<b>${p.per ? tr`${p.per} từ mới mỗi ngày` : tr('Không cần học thêm từ mới')}</b>
    <p>${tr`Cần thuộc thêm ${p.missing} từ${p.unseen < p.missing ? tr`, trong đó ${p.missing - p.unseen} từ bạn đang học` : ''}.${reviews ? ` ${tr`Sau vài tuần, mỗi ngày có thêm khoảng ${reviews} lượt ôn.`}` : ` ${tr('Chỉ cần ôn đúng ngày.')}`}`}</p>
    ${p.per > HEAVY ? `<p><b class="no">${tr('Mức này khá nặng.')}</b> ${tr`Nếu học 10 từ mới mỗi ngày thì cần đến ${goalDate(easy)}.`}</p>` : ''}`;
}
function goalChanged() { if (view === 'stats-view') renderStats(); else if (view === 'home') renderHome(); syncIfNeeded(); }
function initGoal() {
  document.addEventListener('click', e => {
    const act = e.target.closest('[data-goal]')?.dataset.goal;
    if (act === 'open') openGoal();
    else if (act === 'use') { store.topic = '*goal'; save(false); show('home'); }
  });
  $('goalBox').onclick = e => {
    if (e.target === $('goalBox')) return $('goalBox').close(); // bấm ra ngoài bảng
    const d = e.target.closest('button')?.dataset || {};
    if (d.pick) pick.level = +d.pick;
    else if (d.months) { pick.end = monthsLater(+d.months); $('goalEnd').value = toInput(pick.end); }
    else return;
    renderPick();
  };
  $('goalEnd').oninput = e => { pick.end = e.target.value ? Date.parse(e.target.value) / 864e5 : 0; renderPick(); };
  $('goalForm').onsubmit = e => { e.preventDefault(); setGoal(pick.level, pick.low, pick.end); $('goalBox').close(); goalChanged(); };
  $('goalClose').onclick = () => $('goalBox').close();
  $('goalDrop').onclick = () => { if (!confirm(tr('Bỏ mục tiêu này? Tiến độ học vẫn được giữ.'))) return; dropGoal(); $('goalBox').close(); goalChanged(); };
}
