// Tập đặt câu: danh sách khung câu, bảng thay từ, và bài luyện nói câu theo tình huống. Nội dung nằm ở frames.js.
// store.says: {id câu: {level, due, t}}, lịch ôn giống thẻ từ vựng. store.used: {từ: {n: số lần dùng đúng trong câu, t}}.
// Không làm thay đổi lịch ôn của thẻ. File này chỉ khai báo, app.js gọi initCompose().
const USABLE = 2;      // dùng đúng từ số lần này trở lên thì coi là "dùng được"
const SAY_MAX = 10;    // số câu nhiều nhất trong một lượt ôn
const TYPE_FROM = 2;   // câu đã nhớ đến cấp này thì tự gõ thay vì ghép ô chữ
const local = pair => pair[+EN];
const frameOf = id => FRAMES.find(f => f.id === id);
const isUsable = w => (store.used[w.hanzi]?.n || 0) >= USABLE;
const learnedOrUsed = w => card(w) || store.used[w.hanzi]?.n;

// ---------- Nội dung ----------
const zhTokens = text => tokens({ id: 'frames', extra: FRAME_NAMES }, text);
const columns = line => line.split(/\|(?![^[]*\])/); // dấu | nằm trong [ ] là dạng động từ, không phải cột
const slotRows = new Map();
function slotsOf(f) { // {s: [{zh, text, who}]}, who: dạng động từ tiếng Anh đi với chủ ngữ này
  if (!slotRows.has(f.id)) slotRows.set(f.id, Object.fromEntries(Object.entries(f.slots).map(([k, rows]) => [k, rows.split('\n').map(line => {
    const [zh, vi, en] = columns(line);
    return { zh, text: EN ? en : vi, who: zh === '我' ? 0 : /^(你|你们|我们|他们)$/.test(zh) ? 2 : 1 };
  })])));
  return slotRows.get(f.id);
}
const asksOf = f => f.asks.split('\n').map((line, i) => {
  const [vi, en, sayVi, sayEn, answers] = line.split('|');
  return { id: `${f.id}-${i}`, frame: f, tell: EN ? en : vi, meaning: EN ? sayEn : sayVi, answers: answers.split(' / ') };
});
const ASKS = new Map(FRAMES.flatMap(asksOf).map(a => [a.id, a]));
const isQuestion = text => /(吗|呢)$|什么|谁|哪|几|多少|多 ?大|怎么/.test(text.trim()) || /(\S+) 不 \1|有 没有|了 没有$/.test(text);
const sentence = text => text[0].toUpperCase() + text.slice(1);
// Câu tạo từ khung. pick: {s: 0, a: 2} là dòng được chọn của mỗi ô
function fillFrame(f, pick) {
  const slots = slotsOf(f), row = k => slots[k][pick[k]], fill = (text, part) => text.replace(/\{(\w)\}/g, (_, k) => row(k)[part]);
  const answers = f.form.map(x => fill(x, 'zh')), who = slots.s ? row('s').who : 0;
  const text = fill(EN ? f.en : f.vi, 'text').replace(/\[([^\]]+)\]/g, (_, forms) => forms.split('|')[who]);
  return { frame: f, answers, meaning: sentence(text) + (isQuestion(answers[0]) ? '?' : '.') };
}
// Kiểm tra nội dung khi sửa frames.js: gõ frameErrors() trong Console. Danh sách rỗng là đúng hết
function frameErrors() {
  const bad = [], check = (where, text) => {
    const wrong = zhTokens(text).filter(t => !t.word || !t.word.extra && t.word.level > 1).map(t => t.hanzi);
    if (wrong.length) bad.push(`${where}: ${wrong.join(' ')}`);
  };
  const groups = new Set(FRAMES.map(f => f.id)).size === FRAMES.length ? [] : ['id trùng'];
  for (const f of FRAMES) {
    check(`${f.id} trap`, f.trap);
    for (const x of f.form) check(`${f.id} form`, x.replace(/\{\w\}/g, '我'));
    for (const [k, rows] of Object.entries(f.slots)) for (const line of rows.split('\n')) {
      const cols = columns(line);
      if (cols.length !== 3 || !FRAME_SLOTS[k]) bad.push(`${f.id} {${k}}: ${line}`);
      check(`${f.id} {${k}}`, cols[0]);
    }
    for (const line of f.asks.split('\n')) {
      const cols = line.split('|');
      if (cols.length !== 5 || cols.some(c => !c)) bad.push(`${f.id}: thiếu cột: ${line.slice(0, 30)}`);
      else for (const a of cols[4].split(' / ')) check(`${f.id} đáp án`, a);
      if (cols[4]?.split(' / ')[0].split(' ').includes(f.trap)) bad.push(`${f.id}: từ thừa có trong đáp án: ${cols[4]}`);
    }
    if (!FRAME_GROUPS[f.group]) bad.push(`${f.id}: nhóm`);
  }
  return [...groups, ...bad];
}

// ---------- Chấm câu ----------
// Các từ thay nhau được mà không đổi nghĩa. Chấm theo dạng chung nên viết từ nào cũng được
const SAME_WORDS = [['您', '你'], ['哪里', '哪儿'], ['这里', '这儿'], ['那里', '那儿'], ['汉语', '中文'], ['元', '块'], ['星期日', '星期天'], ['面条儿', '面条']];
const common = text => SAME_WORDS.reduce((s, [a, b]) => s.replaceAll(a, b), text.replace(/[^\p{Script=Han}]/gu, ''));
const letters = s => plain(s).replace(/v/g, 'u').replace(/[^a-z]/g, '');
const soundOf = text => letters(zhTokens(text).map(t => t.word.pinyin).join(''));
// Mọi cách đọc của một đáp án khi thay các từ tương đương
function soundsOf(text) {
  let out = [text];
  for (const pair of SAME_WORDS) for (const [a, b] of [pair, [pair[1], pair[0]]])
    if (byHanzi.has(b)) out = out.flatMap(t => t.split(' ').includes(a) ? [t, t.split(' ').map(x => x === a ? b : x).join(' ')] : [t]);
  return new Set(out.map(soundOf));
}
// typed: chữ Hán hoặc pinyin (có hay không có dấu đều được)
function matches(typed, answers) {
  return /\p{Script=Han}/u.test(typed) ? answers.find(a => common(a) === common(typed)) : answers.find(a => soundsOf(a).has(letters(typed)));
}
// Chỉ ra chỗ sai: thiếu từ, thừa từ hay sai thứ tự. So với đáp án giống nhất. Gõ pinyin thì không chỉ được
function diagnose(typed, answers) {
  if (!/\p{Script=Han}/u.test(typed)) return '';
  const compare = a => {
    let rest = common(typed);
    const missing = [];
    for (const word of a.split(' ').sort((x, y) => y.length - x.length)) {
      const i = rest.indexOf(common(word));
      if (i < 0) missing.push(word); else rest = rest.slice(0, i) + ' ' + rest.slice(i + common(word).length);
    }
    return { missing, extra: rest.replace(/\s+/g, ' ').trim() };
  };
  const best = answers.map(compare).sort((a, b) => a.missing.length + a.extra.length - b.missing.length - b.extra.length)[0];
  if (!best.missing.length && !best.extra) return tr('Đủ từ rồi, chỉ sai thứ tự.');
  return [best.missing.length && tr`Thiếu: ${zhSpan(best.missing.join('、'))}`, best.extra && tr`Thừa: ${zhSpan(best.extra.replace(/ /g, '、'))}`].filter(Boolean).join('. ') + '.';
}

// ---------- Danh sách khung ----------
const saysDue = () => [...ASKS.values()].filter(a => store.says[a.id]?.due <= today()).sort((a, b) => store.says[a.id].due - store.says[b.id].due);
const saidOf = f => asksOf(f).filter(a => store.says[a.id]?.level > 0).length;
const framesDone = () => FRAMES.filter(f => saidOf(f) === asksOf(f).length).length;
const nextFrame = () => FRAMES.find(f => saidOf(f) < asksOf(f).length);
function composeNote() {
  const due = saysDue().length;
  return due ? tr`${due} câu cần ôn hôm nay` : tr`Đã luyện ${framesDone()}/${FRAMES.length} khung câu`;
}
const formHtml = f => f.form[0].split(' ').map(t => t[0] === '{' ? `<i>${local(FRAME_SLOTS[t[1]])}</i>` : `<span class="zh" lang="zh-CN">${t}</span>`).join(' ');
function renderFrames() {
  const due = saysDue().length, usable = WORDS.filter(isUsable).length, next = nextFrame();
  $('framesNote').textContent = usable ? tr`Bạn đã dùng được ${usable} từ trong câu.` : tr('Mỗi khung là một mẫu câu hay dùng. Thay từ vào khung, rồi tập nói theo tình huống thật.');
  $('framesReview').hidden = !due;
  $('framesReview').textContent = tr`Ôn ${Math.min(due, SAY_MAX)} câu`;
  $('frameList').innerHTML = Object.entries(FRAME_GROUPS).map(([group, name]) => `<h3>${local(name)}</h3><ul class="stories">${FRAMES.filter(f => f.group === group).map(f => {
    const all = asksOf(f).length, said = saidOf(f);
    return `<li><button data-frame="${f.id}"><span class="emblem zh" lang="zh-CN">${f.char}</span><b>${local(f.name)}</b><span class="form">${formHtml(f)}</span>
      <span class="${said === all ? 'pass' : 'muted'}">${said === all ? `✓ ${tr('Đã luyện xong')}` : said ? tr`Đã nói đúng ${said}/${all} câu` : f === next ? tr('Bắt đầu từ đây') : tr('Chưa luyện')}</span></button></li>`;
  }).join('')}</ul>`).join('');
}

// ---------- Bảng thay từ ----------
// work: bài đang mở. {frame, pick} khi xem khung; thêm items, i, right, total, fresh, wrong khi đang luyện
let work = null;
const sayZh = (text, slow) => sayText(text.replace(/ /g, ''), clipsFor(zhTokens(text)), slow);
const markOf = text => isQuestion(text) ? '？' : '。';
const zhLine = text => `<p class="zh compose-zh" lang="zh-CN">${text.replace(/ /g, '')}${markOf(text)}</p><p>${sentence(zhTokens(text).map(t => t.pinyin).join(' '))}</p>`;
function openFrame(id) {
  const f = frameOf(id);
  stopSound();
  work = { frame: f, pick: Object.fromEntries(Object.keys(f.slots).map(k => [k, 0])) };
  if (view !== 'compose') show('compose');
  composeTop('', 0);
  const slots = slotsOf(f);
  $('composeBox').innerHTML = `<div><h2 tabindex="-1" id="composeTitle">${local(f.name)}</h2><p class="form big">${formHtml(f)}</p></div>
    <p>${local(f.use)}</p>
    <div class="tip swap" aria-live="polite" id="swapped"></div>
    <div class="swap-slots"><p class="muted">${tr('Bấm để thay từ trong câu:')}</p>
    ${Object.entries(slots).map(([k, rows]) => `<div role="group" aria-label="${local(FRAME_SLOTS[k])}"><b>${local(FRAME_SLOTS[k])}</b><div class="chips">${rows.map((r, i) => `<button data-slot="${k}" data-i="${i}"><span class="zh" lang="zh-CN">${r.zh.replace(/ /g, '')}</span></button>`).join('')}</div></div>`).join('')}</div>
    <p class="mix"><b>${tr('Hay nhầm:')}</b> ${local(f.miss)}</p>
    <button class="btn primary" data-practice>${tr`Luyện ${asksOf(f).length + 3} câu`}</button>
    <button class="btn" data-talk>${MIC}${tr('Nói theo và nghe lại')}</button>`;
  drawSwap();
  scrollTo(0, 0);
  $('composeTitle').focus({ preventScroll: true });
}
// Câu đang ghép và các câu tình huống của khung, để nói theo
function frameTalk(f, pick) {
  const item = x => { const list = zhTokens(x.answers[0]); return { ...talkItem(list, x.meaning), text: textOf(list) + markOf(x.answers[0]) }; };
  return [fillFrame(f, pick), ...asksOf(f)].map(item);
}
function drawSwap() {
  const { answers, meaning } = fillFrame(work.frame, work.pick);
  $('swapped').innerHTML = `<div>${zhLine(answers[0])}<p class="muted">${meaning}</p></div><button class="icon" data-hear aria-label="${tr('Nghe câu')}">${SPEAKER}</button>`;
  $('composeBox').querySelectorAll('[data-slot]').forEach(b => b.setAttribute('aria-pressed', work.pick[b.dataset.slot] === +b.dataset.i));
}

// ---------- Luyện ----------
function composeTop(text, part) {
  $('composeCount').textContent = text;
  $('composeBar').value = part;
  $('composeBar').style.visibility = text ? '' : 'hidden';
}
// Vài câu thay từ, ưu tiên các từ đã học, không lặp lại câu
function mixes(f, n) {
  const slots = slotsOf(f), out = new Map();
  const learned = r => zhTokens(r.zh).filter(t => t.word && !t.word.extra && learnedOrUsed(t.word)).length;
  for (let tries = 0; out.size < n && tries < 60; tries++) {
    const pick = Object.fromEntries(Object.entries(slots).map(([k, rows]) => [k, rows.indexOf(shuffle(rows).slice(0, 3).sort((a, b) => learned(b) - learned(a))[0])]));
    const made = fillFrame(f, pick);
    out.set(made.answers[0], made);
  }
  return [...out.values()];
}
function startCompose(frame, items) {
  work = { frame, items, i: 0, right: 0, total: items.length, fresh: [], wrong: [] };
  if (view !== 'compose') show('compose');
  renderAsk();
}
const practise = f => startCompose(f, [...mixes(f, 3), ...asksOf(f)]);
const reviewSays = () => startCompose(null, saysDue().slice(0, SAY_MAX));

function renderAsk() {
  stopSound();
  const { items, i, total } = work, item = items[i], again = i >= total;
  composeTop(again ? tr`Làm lại ${i - total + 1}/${items.length - total}` : `${i + 1}/${total}`, i / items.length);
  const typing = item.tell && !again && (store.says[item.id]?.level || 0) >= TYPE_FROM;
  work.ask = { item, again, typing, placed: [], order: shuffle([...item.answers[0].split(' '), item.frame.trap]), over: false };
  $('composeBox').innerHTML = `<div class="ask-text">${item.tell ? `<p>${item.tell}</p>` : `<p class="muted">${tr('Đặt câu có nghĩa là:')}</p>`}<p class="meaning" id="askMeaning" tabindex="-1">${item.meaning}</p></div>
    <div id="composeWork"></div><div id="composeAfter" role="status"></div>`;
  drawWork();
  scrollTo(0, 0);
  if (!typing) $('askMeaning').focus({ preventScroll: true });
}
function drawWork() {
  const { typing, placed, order, item } = work.ask;
  if (typing) {
    $('composeWork').innerHTML = `<form id="composeForm"><label>${tr('Gõ câu tiếng Trung')}<input id="composeInput" lang="zh-CN" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="80"></label>
      <p class="muted">${tr('Gõ chữ Hán, hoặc pinyin không cần dấu.')}</p><button class="btn primary">${tr('Kiểm tra')}</button></form>
      <button class="link" data-tiles>${tr('Khó quá? Ghép từ có sẵn')}</button>`;
    return $('composeInput').focus({ preventScroll: true });
  }
  const reading = t => pyAttr(zhTokens(t)[0].word.pinyin);
  $('composeWork').innerHTML = `<div class="line zh" lang="zh-CN">${placed.map(k => `<button class="chip" data-out="${k}"${reading(order[k])}>${order[k]}</button>`).join('')}<span>${markOf(item.answers[0])}</span></div>
    <div class="bank zh" lang="zh-CN">${order.map((t, k) => `<button class="chip" data-in="${k}"${reading(t)} ${placed.includes(k) ? 'disabled' : ''}>${t}</button>`).join('')}</div>
    <p class="muted bank-note">${tr('Có 1 từ thừa.')}</p>
    <button class="btn primary" data-check ${placed.length ? '' : 'disabled'}>${tr('Kiểm tra')}</button>`;
}
function checkSentence(typed) {
  const a = work.ask;
  if (a.over || !typed.trim()) return;
  const hit = matches(typed, a.item.answers);
  a.over = true;
  a.typed = typed;
  a.hit = hit || a.item.answers[0];
  settle(!!hit);
  const others = a.item.answers.filter(x => x !== a.hit).slice(0, 2), used = a.placed.length ? a.placed.map(k => a.order[k]) : [];
  $('composeWork').querySelectorAll('button, input').forEach(b => b.disabled = true);
  $('composeWork').querySelector('.line')?.classList.add(hit ? 'yes' : 'no');
  $('composeWork').querySelectorAll('.bank, .bank-note, [data-check], [data-tiles], form p, form button').forEach(x => x.hidden = true);
  $('composeAfter').innerHTML = `<p class="verdict ${hit ? 'ok' : 'bad'}">${hit ? tr('Đúng!') : tr('Chưa khớp với đáp án.')}</p>
    ${hit ? '' : `<p>${diagnose(typed, a.item.answers)}</p>`}
    <div class="tip swap"><div>${zhLine(a.hit)}</div><button class="icon" data-hear aria-label="${tr('Nghe câu')}">${SPEAKER}</button></div>
    ${others.length ? `<p class="muted">${tr('Cũng đúng:')} ${others.map(x => zhSpan(x.replace(/ /g, '') + markOf(x))).join(' ')}</p>` : ''}
    ${!hit && used.includes(a.item.frame.trap) || !hit && !a.again ? `<p class="mix"><b>${tr('Hay nhầm:')}</b> ${local(a.item.frame.miss)}</p>` : ''}
    <button class="btn primary" data-next>${tr('Tiếp tục')}</button>
    ${hit ? '' : `<button class="link" data-mine>${tr('Tôi nghĩ câu của tôi cũng đúng')}</button>`}`;
  $('composeAfter').querySelector('[data-next]').focus({ preventScroll: true });
  $('composeAfter').scrollIntoView({ block: 'nearest' });
  if (zhVoice() || clipsFor(zhTokens(a.hit))) sayZh(a.hit);
}
// Câu tình huống có lịch ôn riêng. Đúng khi chưa đến ngày ôn thì giữ nguyên lịch
function reschedule(item, ok) {
  if (!item.tell) return;
  const old = store.says[item.id], now = today(), level = ok ? Math.min((old?.level || 0) + 1, DAYS.length - 1) : 0;
  if (!ok || !old || old.due <= now) store.says[item.id] = { level, due: now + DAYS[level], t: Date.now() };
}
// Ghi kết quả một câu
function settle(ok) {
  const a = work.ask, { item, again } = a, now = today();
  a.before = { says: item.tell && store.says[item.id] };
  store.log[now] = (store.log[now] || 0) + 1;
  reschedule(item, ok);
  if (ok && !again) { work.right++; countWords(a.hit); }
  if (!ok) { if (!again) work.items.push(item); work.wrong.push(item); }
  save();
}
function countWords(text) {
  for (const w of new Set(zhTokens(text).map(t => t.word))) {
    if (!w || w.extra) continue;
    const n = (store.used[w.hanzi]?.n || 0) + 1;
    store.used[w.hanzi] = { n, t: Date.now() };
    if (n === USABLE) work.fresh.push(w);
  }
}
// Người học thấy câu của mình cũng đúng: tính là đúng, nhưng không cộng từ dùng được vì app không kiểm tra được
function acceptMine() {
  const { item, again, before } = work.ask;
  if (item.tell) { if (before.says) store.says[item.id] = before.says; else delete store.says[item.id]; }
  work.wrong.pop();
  if (!again) { work.items.pop(); work.right++; }
  reschedule(item, true);
  save();
  nextAsk();
}
function nextAsk() {
  if (++work.i < work.items.length) return renderAsk();
  stopSound();
  pathDone(work.frame ? { kind: 'frame', id: work.frame.id } : { kind: 'says' });
  syncIfNeeded();
  const { frame, right, total, fresh, wrong } = work, missed = [...new Set(wrong)], next = nextFrame(), due = saysDue().length;
  composeTop(`${total}/${total}`, 1);
  $('composeBox').innerHTML = `<div class="exam-score"><p class="muted">${frame ? local(frame.name) : tr('Ôn câu')}</p><h2 tabindex="-1" id="composeTitle">${right}<small>/${total}</small></h2><p>${tr('câu đúng ngay lần đầu')}</p></div>
    ${pathButton()}
    ${fresh.length ? `<div class="tip"><p><b>${tr`${fresh.length} từ mới dùng được:`}</b></p><div class="chips">${fresh.map(w => `<button data-detail="${w.hanzi}"><span class="zh" lang="zh-CN">${w.hanzi}</span> ${w.pinyin}</button>`).join('')}</div></div>` : ''}
    ${missed.length ? `<h3>${tr('Câu cần xem lại')}</h3><ul class="missed">${missed.map(x => `<li>${zhLine(x.answers[0])}<p class="muted">${x.meaning}</p></li>`).join('')}</ul>` : ''}
    <div class="actions">${due && !frame ? `<button class="btn primary" data-review>${tr`Ôn ${Math.min(due, SAY_MAX)} câu`}</button>` : next ? `<button class="btn primary" data-frame="${next.id}">${tr`Khung tiếp theo: ${local(next.name)}`}</button>` : ''}
    <button class="btn" data-list>${tr('Danh sách khung câu')}</button></div>`;
  scrollTo(0, 0);
  $('composeTitle').focus({ preventScroll: true });
  work = { done: true };
}
// show() gọi khi rời màn luyện
function leaveCompose() { if (work) { stopSound(); work = null; } }

// ---------- Ở các trang khác ----------
// Khung câu có dùng từ này
const framesWith = new Map();
function framesUsing(w) {
  if (!framesWith.size) for (const f of FRAMES) {
    const text = [...f.form, ...Object.values(f.slots).flatMap(r => r.split('\n').map(l => l.split('|')[0])), ...asksOf(f).map(a => a.answers[0])].join(' ');
    for (const h of new Set(text.split(' '))) framesWith.set(h, [...framesWith.get(h) || [], f]);
  }
  // Khung có từ này trong mẫu câu thì đứng trước
  return [...framesWith.get(w.hanzi) || []].sort((a, b) => b.form[0].split(' ').includes(w.hanzi) - a.form[0].split(' ').includes(w.hanzi)).slice(0, 3);
}
function detailFrames(w) {
  const list = framesUsing(w), n = store.used[w.hanzi]?.n || 0;
  if (!list.length) return '';
  return `<h3>${tr('Đặt câu với từ này')}</h3><p class="muted">${n >= USABLE ? tr`Bạn đã dùng được từ này, đúng ${n} lần trong câu.` : tr`Bạn đã dùng đúng ${n}/${USABLE} lần trong câu.`}</p>
    ${document.body.classList.contains('playing') ? '' : `<div class="chips">${list.map(f => `<button data-frame="${f.id}">${local(f.name)}</button>`).join('')}</div>`}`;
}
function usablePanel() {
  const words = ofLevel(1), known = words.filter(card).length, usable = words.filter(isUsable).length, pct = n => `${n / words.length * 100}%`;
  return `<div class="panel"><h3>${tr('Từ dùng được trong câu')}</h3><div class="by-level">
      <div><p><b>${tr('Đã học')}</b><span>${tr`${known}/${words.length} từ HSK 1`}</span></p><div class="meter"><i class="l" style="width:${pct(known)}"></i></div></div>
      <div><p><b>${tr('Dùng được')}</b><span>${tr`${usable}/${words.length} từ HSK 1`}</span></p><div class="meter"><i class="k" style="width:${pct(usable)}"></i></div></div></div>
    <p class="muted">${tr`Một từ là "dùng được" khi bạn đặt đúng ${USABLE} câu có từ đó, ngay lần đầu.`}</p>
    <button class="btn" data-frames>${tr('Tập đặt câu')}</button></div>`;
}
function mergeCompose(data) {
  const time = r => Number(r.t) || 0;
  for (const [id, r] of Object.entries(data.says || {})) {
    if (!ASKS.has(id) || !Number.isInteger(r?.level) || !(r.level in DAYS) || !Number.isInteger(r.due)) continue;
    if (!store.says[id] || time(r) > store.says[id].t) store.says[id] = { level: r.level, due: r.due, t: time(r) };
  }
  for (const [h, r] of Object.entries(data.used || {})) if (byHanzi.has(h) && Number.isInteger(r?.n) && r.n > 0)
    store.used[h] = { n: Math.max(r.n, store.used[h]?.n || 0), t: Math.max(time(r), store.used[h]?.t || 0) };
}
function initCompose() {
  $('framesReview').onclick = reviewSays;
  $('frameList').onclick = e => { const id = e.target.closest('[data-frame]')?.dataset.frame; if (id) openFrame(id); };
  $('composeQuit').onclick = () => leaveTo('frames');
  $('composeBox').onsubmit = e => { e.preventDefault(); checkSentence($('composeInput').value); };
  $('composeBox').onclick = e => {
    const b = e.target.closest('button'), d = b?.dataset, a = work?.ask;
    if (!b || b.form && b.form.id === 'composeForm') return;
    if (d.slot) { work.pick[d.slot] = +d.i; drawSwap(); }
    else if ('hear' in d) sayZh(a ? a.hit : fillFrame(work.frame, work.pick).answers[0]);
    else if ('practice' in d) practise(work.frame);
    else if ('talk' in d) { const f = work.frame; startTalk(frameTalk(f, work.pick), () => openFrame(f.id), local(f.name)); }
    else if (d.frame) openFrame(d.frame);
    else if ('list' in d) show('frames');
    else if ('review' in d) reviewSays();
    else if (d.detail) openDetail(d.detail);
    else if ('next' in d) nextAsk();
    else if ('mine' in d) acceptMine();
    else if ('tiles' in d) { a.typing = false; drawWork(); }
    else if ('check' in d) checkSentence(a.placed.map(k => a.order[k]).join(''));
    else if (d.in) { a.placed.push(+d.in); drawWork(); }
    else if (d.out) { a.placed.splice(a.placed.indexOf(+d.out), 1); drawWork(); }
  };
}
