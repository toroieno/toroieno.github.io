// Tổng quan học tập ở đầu tab Tiến độ: trình độ, lượng từ, lịch ôn, chủ đề còn yếu và bài kiểm tra trình độ.
// File này chỉ khai báo, app.js gọi initDashboard() khi khởi động và renderDashboard() mỗi lần mở tab.
const PASS_SHARE = .8;   // biết từ 80% số từ của một cấp thì coi là đạt cấp đó về từ vựng
const TEST_SIZE = 12;    // số câu cho mỗi cấp
const TEST_NEXT = .5;    // ước tính biết dưới mức này thì không hỏi cấp cao hơn
const TEST_FRESH = 60;   // kết quả kiểm tra cũ hơn số ngày này thì không dùng để xếp trình độ
const HSK = [1, 2, 3];
const ofLevel = n => WORDS.filter(w => w.level === n);
const isKnown = w => card(w)?.level >= KNOWN;
const amp = s => s.replace(/&/g, '&amp;');
let dashLevel = 0; // cấp đang xem ở phần chủ đề, 0 là tự chọn
const SPANS = { 30: tr('30 ngày'), 90: tr('90 ngày'), 0: tr('Tất cả'), goal: tr('Mục tiêu') };
let dashSpan = null; // khoảng thời gian của biểu đồ, 0 là tất cả, 'goal' là đến hạn mục tiêu, null là tự chọn

// ---------- Tính toán ----------
// Số từ của từng cấp: tổng, đã thuộc, đang học
const counts = words => {
  const known = words.filter(isKnown).length, seen = words.filter(card).length;
  return { total: words.length, known, learning: seen - known, seen };
};
// Trình độ từ tỉ lệ biết của từng cấp. reached: cấp cao nhất đã đạt, phải đạt cả các cấp dưới
function judge(share) {
  let reached = 0;
  while (HSK.includes(reached + 1) && share(reached + 1) >= PASS_SHARE) reached++;
  const next = HSK.includes(reached + 1) ? reached + 1 : 0, p = next ? share(next) : 1;
  return { reached, next, p, score: reached + p };
}
const byCards = () => judge(n => { const c = counts(ofLevel(n)); return c.known / c.total; });
const freshTest = () => store.test && today() - store.test.day <= TEST_FRESH ? store.test : null;
const byTest = t => judge(n => t.share[n] ?? 0);
// Trình độ hiển thị: lấy kết quả cao hơn giữa từ đã thuộc trong app và bài kiểm tra gần đây
function ability() {
  const a = byCards(), t = freshTest(), b = t && byTest(t);
  return b && b.score > a.score ? { ...b, from: 'test' } : { ...a, from: 'cards' };
}
function levelName({ reached, next, p }) {
  if (!next) return tr`Đạt HSK ${reached}`;
  if (p >= .5) return tr`Sắp đạt HSK ${next}`;
  if (p >= .1) return tr`Đang học HSK ${next}`;
  return reached ? tr`Đạt HSK ${reached}` : tr('Mới bắt đầu HSK 1');
}

// Các nhận xét ngắn, việc cần làm nhất đứng trước
function advice(a) {
  const out = [], now = today(), due = WORDS.filter(isDue).length, hard = WORDS.filter(isHard);
  if (due >= 30) out.push(tr`Có ${due} từ đang chờ ôn. Hãy ôn bớt trước khi học thêm từ mới.`);
  if (hard.length) {
    const topics = {};
    for (const w of hard) topics[w.topic] = (topics[w.topic] || 0) + 1;
    const [name, n] = Object.entries(topics).sort((x, y) => y[1] - x[1])[0];
    out.push(tr`Có ${hard.length} từ hay sai${n > 1 ? tr`, nhiều nhất ở chủ đề ${amp(tr(name))} (${n} từ)` : ''}.`);
  }
  const days = [...Array(14)].filter((_, i) => store.log[now - i]).length;
  if (days) out.push(days >= 10 ? tr`Bạn học đều: ${days} trong 14 ngày gần đây.` : tr`Bạn học ${days} trong 14 ngày gần đây. Học ít nhưng đều sẽ nhớ lâu hơn.`);
  const level = a.next || 3, left = counts(ofLevel(level));
  if (!goal() && left.total > left.seen) out.push(tr`Với ${store.limit} từ mới mỗi ngày, bạn sẽ gặp hết từ HSK ${level} sau khoảng ${Math.ceil((left.total - left.seen) / store.limit)} ngày.`);
  return out;
}

// ---------- Hiển thị ----------
function renderDashboard() {
  const a = ability(), all = counts(WORDS), t = store.test, due = WORDS.filter(isDue).length, hard = WORDS.filter(isHard).length;
  const tips = advice(a), empty = !all.seen && !t, need = a.next && Math.ceil(ofLevel(a.next).length * PASS_SHARE) - counts(ofLevel(a.next)).known;
  const tile = (n, label, state) => `<button class="tile-stat" data-list="${state}"><b>${n}</b><span>${label}</span></button>`;
  const testLine = t ? tr`Kiểm tra gần nhất, ${dateText(t.day, { day: 'numeric', month: 'numeric' })}: ${HSK.filter(n => n in t.share).map(n => tr`HSK ${n} khoảng ${Math.round(t.share[n] * 100)}%`).join(', ')}.` : '';
  $('dash').innerHTML = `
    <div class="rating">
      <p>${tr('Trình độ từ vựng')}</p>
      <h2>${empty ? tr('Chưa đủ dữ liệu') : levelName(a)}</h2>
      <p>${empty ? tr('Học vài lượt, hoặc làm bài kiểm tra ngắn để biết mình đang ở đâu.')
    : a.from === 'test' ? tr('Theo bài kiểm tra gần đây của bạn.')
    : a.next ? tr`Cần thuộc thêm ${need} từ để đạt HSK ${a.next}.` : tr('Bạn đã thuộc phần lớn từ của cả ba cấp.')}</p>
      <button class="btn" data-test>${t ? tr('Kiểm tra lại') : tr('Kiểm tra trình độ (3 phút)')}</button>
      ${testLine ? `<p class="small">${testLine}</p>` : ''}
    </div>
    <div class="tiles">${tile(all.known, tr('Đã thuộc'), 'known')}${tile(all.learning, tr('Đang học'), 'learning')}${tile(due, tr('Cần ôn hôm nay'), 'due')}${tile(hard, tr('Hay sai'), 'hard')}</div>
    <div id="goalDash">${goalRow()}<div class="ways"><button data-rank><span class="way-ico"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20v-7h5v7M9 20V6h6v14M15 20v-10h5v10M3 20h18"/></svg></span><span class="way-text"><b>${tr('Bảng xếp hạng')}</b><span class="muted">${tr('So với người học khác trong tuần')}</span></span></button></div></div>
    <div class="panel"><h3>${tr('Lượng từ theo cấp')}</h3>
    <div class="by-level">${HSK.map(n => {
    const c = counts(ofLevel(n)), pct = x => `${x / c.total * 100}%`;
    return `<div><p><b>HSK ${n}</b><span>${tr`${c.known} đã thuộc, ${c.learning} đang học / ${c.total}`}</span></p>
      <div class="meter"><i class="k" style="width:${pct(c.known)}"></i><i class="l" style="width:${pct(c.learning)}"></i><em style="left:${PASS_SHARE * 100}%"></em></div></div>`;
  }).join('')}</div>
    <p class="dash-keys muted"><span><i class="k"></i>${tr('Đã thuộc')}</span><span><i class="l"></i>${tr('Đang học')}</span><span><i class="m"></i>${tr('Mốc đạt cấp (80%)')}</span></p></div>
    ${usablePanel()}

    ${all.seen ? `<div class="panel tall"><h3>${tr('Số từ đã thuộc theo thời gian')}</h3><div id="growth"></div></div>
    ${tips.length ? `<div class="panel"><h3>${tr('Nhận xét')}</h3><ul class="advice">${tips.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''}
    <div class="panel"><h3>${tr('Số từ cần ôn 7 ngày tới')}</h3>${forecast()}</div>` : ''}

    <div class="panel full"><h3>${tr('Theo chủ đề')}</h3>
    <div class="seg" role="group" aria-label="${tr('Chọn cấp')}">${HSK.map(n => `<button data-level="${n}">HSK ${n}</button>`).join('')}</div>
    <p class="muted">${tr('Chủ đề còn yếu đứng trước. Bấm vào để học chủ đề đó.')}</p>
    <ul class="topics" id="dashTopics"></ul>
    <details><summary>${tr('Cách tính')}</summary>
      <p class="muted">${tr`Một từ là "đã thuộc" khi bạn nhớ đúng ${KNOWN} lần liên tiếp, mỗi lần cách nhau lâu hơn. Biết từ 80% số từ của một cấp và các cấp dưới thì app coi là đạt cấp đó. Mốc 80% do app tự đặt.`}</p>
      <p class="muted">${tr('Đánh giá này chỉ tính vốn từ. Kỳ thi HSK còn có nghe, đọc, viết và ngữ pháp, nên đây không phải kết quả thi.')}</p>
      <p class="muted">${tr`Kết quả kiểm tra chỉ lưu trên máy này, và được dùng để xếp trình độ trong ${TEST_FRESH} ngày.`}</p>
      <p class="muted">${tr('Biểu đồ theo thời gian ghi số từ đã thuộc vào cuối mỗi ngày bạn học. Nếu đã đăng nhập, số liệu này được đồng bộ cùng tiến độ.')}</p>
      <p class="muted">${tr`Đường mục tiêu đi ngang trong ${RIPE} ngày đầu, vì một từ mới cần ít nhất ${RIPE} ngày mới tính là đã thuộc. Số từ mới mỗi ngày được tính lại theo số từ và số ngày còn lại.`}</p></details></div>`;
  renderDashTopics(dashLevel || a.next || 3);
  if (all.seen) renderGrowth();
}
function forecast() {
  const now = today(), days = [...Array(7)].map((_, i) => WORDS.filter(w => card(w) && (i ? card(w).due === now + i : card(w).due <= now)).length), max = Math.max(...days, 1);
  const name = i => i ? dateText(now + i, { weekday: 'short' }).replace(/Thứ |Th /, 'T') : tr('Nay');
  return `<ul class="columns">${days.map((n, i) => `<li><span>${n}</span><i style="height:${n / max * 84}px"></i><small>${name(i)}</small></li>`).join('')}</ul>`;
}
// Số từ đã thuộc của từng ngày: [{day, n, guess}].
// Trước ngày đầu tiên có ghi (guess) thì ước tính từ lần ôn gần nhất của các từ đang thuộc:
// từ ở cấp nhớ 4 thuộc đúng hôm đó, từ ở cấp 5 thì đã thuộc trước đó ít nhất DAYS[4] ngày.
function growth() {
  const now = today(), saved = Object.keys(store.hist).map(Number).filter(d => d <= now).sort((a, b) => a - b), first = saved[0] ?? now;
  const past = WORDS.filter(w => isKnown(w) && card(w).t > 1e12).map(w => today(new Date(card(w).t)) - (card(w).level > KNOWN ? DAYS[KNOWN] : 0)).filter(d => d < first).sort((a, b) => a - b);
  const out = [];
  let n = 0, i = 0;
  for (let d = Math.min(first, past[0] ?? first); d <= now; d++) {
    if (d < first) { while (past[i] <= d) i++; n = i; }
    else n = d === now ? counts(WORDS).known : store.hist[d] ?? n;
    out.push({ day: d, n, guess: d < first });
  }
  return out;
}
const shortDate = d => dateText(d, { day: 'numeric', month: 'numeric' });
function renderGrowth() {
  const now = today(), all = growth(), g = goal(), span = dashSpan === null || dashSpan === 'goal' && !g ? g ? 'goal' : 30 : dashSpan;
  const start = span === 'goal' ? g.start : span ? now - span + 1 : all[0].day, until = span === 'goal' ? Math.max(g.end, now) : now;
  const from = Math.min(Math.max(start, all[0].day), now - 6); // luôn hiện ít nhất 7 ngày
  // Các điểm gãy của đường mục tiêu trong khoảng đang xem
  const g0 = g && Math.max(g.start, from), g1 = g && Math.min(g.end, until);
  const aim = g && g1 > g0 ? [...new Set([g0, Math.min(Math.max(g.start + RIPE, g0), g1), g1])].map(d => ({ day: d, n: goalAt(g, d) })) : [];
  const data = all.filter(p => p.day >= from), last = data.at(-1), gain = last.n - data[0].n, guessed = data.some(p => p.guess);
  const W = Math.max(260, $('growth').clientWidth), H = 190, left = 38, right = 14, top = 26, bottom = 26;
  // Trục dọc bắt đầu từ 0, hai khoảng chia tròn số
  const step = [1, 2, 5, 10, 20, 25, 50, 100, 150, 200, 250, 300, 400, 500, 600].find(s => data.concat(aim).every(p => p.n <= s * 2)) || 600, max = step * 2;
  const x = d => left + (d - from) / (until - from) * (W - left - right), y = n => H - bottom - n / max * (H - top - bottom);
  const path = list => list.map((p, i) => `${i ? 'L' : 'M'}${x(p.day).toFixed(1)} ${y(p.n).toFixed(1)}`).join('');
  const real = data.filter(p => !p.guess), guess = data.filter(p => p.guess).concat(real[0]);
  const line = data.length > 1 ? tr`Từ ${shortDate(data[0].day)} đến nay: ${gain > 0 ? tr`thêm ${gain} từ` : gain < 0 ? tr`giảm ${-gain} từ, vì có từ bị quên` : tr('chưa thay đổi')}.` : tr('Bắt đầu ghi từ hôm nay. Mỗi ngày học, biểu đồ có thêm một điểm.');
  const mid = Math.round((from + now) / 2), nx = x(now), ahead = until > now;
  const text = span === 'goal' ? tr`Hiện có ${last.n} từ. Theo đường mục tiêu, hôm nay là ${Math.round(goalAt(g, now))} từ.` : line;
  $('growth').innerHTML = `<div class="seg${g ? ' four' : ''}" role="group" aria-label="${tr('Khoảng thời gian')}">${[30, 90, 0, ...(g ? ['goal'] : [])].map(s => `<button data-span="${s}" aria-pressed="${s === span}">${SPANS[s]}</button>`).join('')}</div>
    <p id="growthInfo" class="muted">${text}</p>
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${tr`Biểu đồ số từ đã thuộc. ${line}${aim.length ? ` ${tr`Mục tiêu ${g.to} từ vào ${goalDate(g.end)}.`}` : ''} Hiện có ${last.n} từ. Số liệu ở bảng bên dưới.`}">
      ${[0, step, max].map(n => `<path class="rule" d="M${left} ${y(n)}H${W - right}"/><text x="${left - 8}" y="${y(n) + 4}" text-anchor="end">${n}</text>`).join('')}
      ${ahead ? `${nx - left > 60 ? `<text x="${left}" y="${H - 6}">${shortDate(from)}</text>` : ''}${W - right - nx > 60 ? `<text x="${nx}" y="${H - 6}" text-anchor="middle">${tr('Nay')}</text>` : ''}<text x="${W - right}" y="${H - 6}" text-anchor="end">${shortDate(until)}</text>`
    : `<text x="${left}" y="${H - 6}">${shortDate(from)}</text><text x="${x(mid)}" y="${H - 6}" text-anchor="middle">${shortDate(mid)}</text><text x="${W - right}" y="${H - 6}" text-anchor="end">${tr('Nay')}</text>`}
      ${data.length > 1 ? `<path class="area" d="${path(data)}V${y(0)}H${x(data[0].day).toFixed(1)}Z"/>` : ''}
      ${guessed ? `<path class="line guess" d="${path(guess)}"/>` : ''}${real.length > 1 ? `<path class="line" d="${path(real)}"/>` : ''}
      ${aim.length ? `<path class="aim" d="${path(aim)}"/>` : ''}${ahead && W - right - nx > 90 ? `<circle class="flag" cx="${x(g.end)}" cy="${y(g.to)}" r="5"/><text class="now" x="${W - right}" y="${y(g.to) - 11}" text-anchor="end">${g.to}</text>` : ''}
      <circle class="dot" cx="${nx}" cy="${y(last.n)}" r="5"/><text class="now" x="${ahead ? nx : W - right}" y="${y(last.n) - 11}" text-anchor="${ahead ? 'middle' : 'end'}">${last.n}</text>
      <g id="growthMark" hidden><path class="cross" d="M0 ${top - 8}V${H - bottom}"/><circle class="dot" r="5"/></g>
    </svg>
    ${aim.length ? `<p class="dash-keys muted"><span><i class="ln"></i>${tr('Đã thuộc')}</span><span><i class="ln aim"></i>${tr('Đường mục tiêu')}</span></p>` : ''}
    ${guessed ? `<p class="muted small-note">${tr('Đoạn nét đứt là ước tính từ lần ôn gần nhất của các từ, có thể thấp hơn thực tế.')}</p>` : ''}
    <details><summary>${tr('Xem dạng bảng')}</summary><table><thead><tr><th>${tr('Ngày')}</th><th>${tr('Số từ đã thuộc')}</th></tr></thead><tbody>${data.filter((p, i) => !i || p.n !== data[i - 1].n || p === last).reverse().map(p => `<tr><td>${dateText(p.day)}</td><td>${p.n}${p.guess ? ` ${tr('(ước tính)')}` : ''}</td></tr>`).join('')}</tbody></table></details>`;
  // Rê chuột hoặc chạm để xem từng ngày
  const svg = $('growth').querySelector('svg'), mark = $('growthMark');
  svg.onpointermove = svg.onpointerdown = e => {
    const box = svg.getBoundingClientRect(), day = Math.round(from + ((e.clientX - box.left) * W / box.width - left) / (W - left - right) * (until - from));
    const future = day > now, d = Math.min(day, until), want = g && d >= g.start && d <= g.end ? Math.round(goalAt(g, d)) : null;
    const p = future ? { day: d, n: want ?? last.n } : data[Math.min(data.length - 1, Math.max(0, day - data[0].day))];
    mark.removeAttribute('hidden');
    mark.setAttribute('transform', `translate(${x(p.day)} 0)`);
    mark.querySelector('circle').setAttribute('cy', y(p.n));
    $('growthInfo').textContent = tr`${dateText(p.day)}: ${future ? `${tr('mục tiêu')} ` : ''}${p.n} từ${p.guess ? ` ${tr('(ước tính)')}` : ''}${!future && want !== null ? tr`, mục tiêu ${want} từ` : ''}`;
  };
  svg.onpointerleave = e => { if (e.pointerType === 'mouse') { mark.setAttribute('hidden', ''); $('growthInfo').textContent = text; } };
}
function renderDashTopics(level) {
  $('dash').querySelectorAll('[data-level]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.level === level));
  const score = c => (c.known + c.learning / 2) / c.total;
  $('dashTopics').innerHTML = Object.keys(LEVELS[level]).map(name => ({ name, ...counts(WORDS.filter(w => w.level === level && w.topic === name)) })).sort((x, y) => score(x) - score(y))
    .map(c => `<li><button data-topic="${level}:${amp(c.name)}"><span>${amp(tr(c.name))}</span><span class="muted">${c.known}/${c.total}</span>
      <span class="meter"><i class="k" style="width:${c.known / c.total * 100}%"></i><i class="l" style="width:${c.learning / c.total * 100}%"></i></span></button></li>`).join('');
}

// ---------- Bài kiểm tra trình độ ----------
// Lấy ngẫu nhiên 12 từ mỗi cấp, chọn nghĩa. Trừ điểm đoán mò: mỗi câu sai trừ 1/3 câu, "Không biết" không bị trừ.
const guessFree = r => Math.max(0, (r.right - r.wrong / 3) / TEST_SIZE);
function startTest() {
  stopGame();
  show('game');
  G = { id: 'test', wrong: new Set(), timers: [] };
  const share = {};
  let level = 1, words, i, r;
  const begin = () => { words = shuffle(ofLevel(level)).slice(0, TEST_SIZE); i = 0; r = { right: 0, wrong: 0 }; ask(); };
  const ask = () => {
    const w = words[i];
    let over = false;
    info(tr`HSK ${level}, câu ${i + 1}/${TEST_SIZE}`, i / TEST_SIZE);
    $('board').innerHTML = `<div class="ask"><p class="test-word zh" lang="zh-CN">${w.hanzi}</p><p id="say" role="status">${tr('Từ này nghĩa là gì?')}</p></div>
      <div class="test-options">${shuffle([w, ...decoys(w, 3, [])]).map(o => `<button class="btn" data-w="${o.hanzi}">${o.meaning}</button>`).join('')}<button class="btn skip" data-w="">${tr('Không biết')}</button></div>`;
    G.onTap = b => {
      if (over || b.dataset.w === undefined) return;
      over = true;
      const ok = b.dataset.w === w.hanzi;
      if (ok) r.right++; else if (b.dataset.w) r.wrong++;
      record(w, ok);
      b.classList.add(ok ? 'yes' : 'no');
      if (!ok) $('board').querySelector(`[data-w="${w.hanzi}"]`).classList.add('yes');
      $('say').textContent = `${w.pinyin}: ${w.meaning}`;
      later(() => { if (++i < TEST_SIZE) return ask(); share[level] = guessFree(r); nextStep(); }, ok ? 500 : 1400);
    };
  };
  const nextStep = () => { if (share[level] >= TEST_NEXT && LEVELS[level + 1]) { level++; begin(); } else finishTest(share); };
  begin();
}
function finishTest(share) {
  store.test = { day: today(), share };
  save(false);
  syncIfNeeded(); // các câu trả lời đã tính vào lịch học
  const a = byTest(store.test), wrong = [...G.wrong], study = a.next || 3;
  G.onTap = null;
  info('', 1);
  $('board').innerHTML = `<div class="over"><p class="muted">${tr('Trình độ từ vựng')}</p><h2>${levelName(a)}</h2>
    <ul class="test-result">${HSK.map(n => n in share ? `<li><b>HSK ${n}</b><span class="meter"><i class="k" style="width:${share[n] * 100}%"></i></span><span>${tr`khoảng ${Math.round(share[n] * ofLevel(n).length / 10) * 10}/${ofLevel(n).length} từ`}</span></li>` : `<li><b>HSK ${n}</b><span class="muted">${tr('chưa kiểm tra, vì cấp dưới chưa vững')}</span></li>`).join('')}</ul>
    <p class="muted">${tr`Đây là ước tính từ ${TEST_SIZE} câu mỗi cấp, có thể lệch 20 đến 25%. Chỉ tính vốn từ, không phải kết quả thi HSK.`}</p>
    <div class="actions"><button class="btn primary" data-topic="*${study}">${tr`Học từ HSK ${study}`}</button><button class="btn" data-dash>${tr('Xem tổng quan')}</button></div>
    ${wrong.length ? `<h3>${tr('Từ chưa biết')}</h3><ul class="review">${wrong.map(w => `<li><span class="zh" lang="zh-CN" data-hanzi="${w.hanzi}">${w.hanzi}</span><div>${w.pinyin} ${levelTag(w)}<div class="muted">${w.meaning}</div></div>${starButton(w)}</li>`).join('')}</ul>` : ''}</div>`;
  scrollTo(0, 0);
}

function initDashboard() {
  if (Object.keys(store.cards).length && store.hist[today()] === undefined) save(false); // ghi số từ của hôm nay
  let width = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== width) { width = innerWidth; if ($('growth') && view === 'stats-view') renderGrowth(); } });
  document.addEventListener('click', e => {
    const b = e.target.closest('#dash button, #board button');
    if (!b) return;
    const d = b.dataset;
    if ('test' in d) startTest();
    else if ('dash' in d) show('stats-view');
    else if ('rank' in d) show('rank');
    else if (d.span) { dashSpan = d.span === 'goal' ? 'goal' : +d.span; renderGrowth(); $('growth').querySelector(`[data-span="${d.span}"]`).focus(); }
    else if (d.level) renderDashTopics(dashLevel = +d.level);
    else if (d.topic) { store.topic = d.topic; save(false); show('home'); }
    else if (d.list === 'hard') show('hard');
    else if (d.list) { $('listTopic').value = '*any'; $('listState').value = d.list; $('search').value = ''; show('list'); }
  });
}
