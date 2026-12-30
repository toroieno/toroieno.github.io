// Thi thử HSK 1: danh sách đề, màn hình làm bài có tính giờ, chấm điểm và xem lại. Nội dung nằm ở exams.js.
// Bài đang làm lưu riêng ở EXAM_KEY sau mỗi thay đổi, nên thoát ra hay tải lại trang vẫn làm tiếp được. Đồng hồ dừng khi rời màn này.
// store.exams: {id: {n: điểm cao nhất, t}}. File này chỉ khai báo, app.js gọi initExam().
const EXAM_KEY = 'hsk1-exam';
const EXAM_PASS = 120, EXAM_FULL = 200; // điểm đạt và điểm tối đa của HSK 1
const EXAM_PLAYS = 2;                   // số lần đọc mỗi câu nghe
const SIDES = [ // hai phần thi: các dạng câu và số phút
  { name: tr('Phần nghe'), parts: ['l1', 'l2', 'l3', 'l4'], minutes: 15 },
  { name: tr('Phần đọc'), parts: ['r1', 'r2', 'r3', 'r4'], minutes: 20 }
];
const SIDE_SIZE = 20;
const EXAM_PARTS = {
  l1: tr('Nghe câu, chọn tranh đúng'), l2: tr('Nghe câu hỏi, chọn câu trả lời'), l3: tr('Nghe hội thoại, chọn tranh đúng'), l4: tr('Nghe rồi trả lời câu hỏi'),
  r1: tr('Đọc câu, chọn tranh đúng'), r2: tr('Chọn câu trả lời phù hợp'), r3: tr('Chọn từ điền vào chỗ trống'), r4: tr('Đọc đoạn ngắn rồi trả lời')
};
const PICTURED = ['l1', 'l3', 'r1'];
const examTitle = id => tr`Đề ${EXAMS.findIndex(x => x.id === id) + 1}`;

// ---------- Nội dung ----------
// 40 câu của một đề: {part, bank, lines: [{list, vi, blank}], options: [{pic} hoặc {list}], right, key}. bank: 6 đáp án dùng chung cả phần
const examSets = new Map();
function examOf(id) {
  if (examSets.has(id)) return examSets.get(id);
  const exam = EXAMS.find(x => x.id === id), names = { id: 'exam', extra: EXAM_NAMES };
  const en = EN && typeof EXAMS_EN !== 'undefined' ? EXAMS_EN[id] : null;
  const line = (zh, vi) => ({ list: tokens(names, zh.replace(/[[\]]/g, '')), vi, blank: zh.trim().split(/\s+/).findIndex(t => t.startsWith('[')) });
  const option = (part, text) => PICTURED.includes(part) ? { pic: text.trim() } : { list: tokens(names, text) };
  const out = Object.keys(EXAM_PARTS).flatMap(part => {
    const rows = exam[part].trim().split('\n'), spare = rows.filter(r => r[0] === '+').map(r => r.slice(1));
    const items = rows.filter(r => r[0] !== '+').map(r => r.split('|'));
    const shared = spare.length ? [...items.map(([zh, , answer]) => answer || /\[(.+?)\]/.exec(zh)[1]), ...spare].map(t => option(part, t)) : null;
    return items.map(([zh, vi, answers, key], i) => {
      const says = (en?.[part][i] || vi).split(' // ');
      return { part, bank: !!shared, lines: zh.split(' // ').map((t, n) => line(t, says[n])), options: shared || answers.split(' / ').map(t => option(part, t)), right: shared ? i : 0, key };
    });
  });
  examSets.set(id, out);
  return out;
}
// Kiểm tra nội dung khi sửa exams.js: gõ examErrors() trong Console. Danh sách rỗng là đúng hết
const examErrors = () => EXAMS.flatMap(x => {
  const all = examOf(x.id), bad = all.length === SIDE_SIZE * 2 ? [] : [`${x.id}: có ${all.length} câu`];
  all.forEach((a, n) => {
    const words = [...a.lines, ...a.options].flatMap(o => o.list || []), wrong = words.filter(t => !t.word || !t.word.extra && t.word.level > 1).map(t => t.hanzi);
    if (byHanzi.get(a.key)?.level !== 1) wrong.push(`từ kiểm tra ${a.key}`);
    if (a.options.length !== (a.bank ? 6 : 3)) wrong.push('số đáp án');
    if (new Set(a.options.map(o => o.pic || textOf(o.list))).size !== a.options.length) wrong.push('đáp án trùng');
    if (a.lines.some(l => !l.vi) || a.part === 'r3' && a.lines[0].blank < 0) wrong.push('thiếu bản dịch hoặc chỗ trống');
    if (wrong.length) bad.push(`${x.id} câu ${n + 1}: ${wrong.join(' ')}`);
  });
  return bad;
});

// ---------- Bài đang làm ----------
// sit: {id, side: 0 nghe hoặc 1 đọc, at: câu đang xem, used: [giây nghe, giây đọc], picks: {câu: đáp án}, heard: {câu: số lần đã nghe}, order: {câu: thứ tự đáp án}}
let sit = null, examTimer = 0, examRun = null; // examRun: lượt đọc đang chạy
let examDone = null; // kết quả vừa chấm: {id, picks, order, wrong}
function savedSit() {
  try {
    const s = JSON.parse(localStorage.getItem(EXAM_KEY));
    return s && EXAMS.some(x => x.id === s.id) && s.used && s.picks && s.heard && Object.keys(s.order).length === SIDE_SIZE * 2 ? s : null;
  } catch { return null; }
}
function saveSit() { if (sit) try { localStorage.setItem(EXAM_KEY, JSON.stringify(sit)); } catch {} }
function dropSit() { sit = null; try { localStorage.removeItem(EXAM_KEY); } catch {} }
function newSit(id) {
  const order = {};
  examOf(id).forEach((a, n, all) => { order[n] = a.bank && all[n - 1]?.part === a.part ? order[n - 1] : shuffle(a.options.map((_, i) => i)); });
  return { id, side: 0, at: 0, used: [0, 0], picks: {}, heard: {}, order };
}
const clockText = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const timeLeft = () => Math.max(0, SIDES[sit.side].minutes * 60 - sit.used[sit.side]);
const blanksLeft = () => [...Array(SIDE_SIZE)].filter((_, i) => sit.picks[sit.side * SIDE_SIZE + i] === undefined).length;

// ---------- Danh sách đề ----------
function renderExams() {
  const now = savedSit();
  $('examList').innerHTML = EXAMS.map((x, i) => {
    const best = store.exams[x.id], doing = now?.id === x.id;
    const state = doing ? tr`Đang làm dở, ${Object.keys(now.picks).length}/${SIDE_SIZE * 2} câu` : best ? tr`Cao nhất ${best.n}/${EXAM_FULL} điểm` : tr('Chưa làm');
    return `<li><button data-exam="${x.id}"><span class="emblem zh" lang="zh-CN" aria-hidden="true">${'一二三四五六七八九'[i]}</span><b>${examTitle(x.id)}</b>
      <span class="muted">${state}</span>${!doing && best?.n >= EXAM_PASS ? `<span class="pass">${tr('Đạt')}</span>` : doing ? `<span class="pass">${tr('Làm tiếp')}</span>` : ''}</button></li>`;
  }).join('');
}
function examNote() {
  const now = savedSit(), best = Math.max(-1, ...EXAMS.map(x => store.exams[x.id]?.n ?? -1));
  return now ? tr`Đang làm dở ${examTitle(now.id)}` : best >= 0 ? tr`Cao nhất ${best}/${EXAM_FULL} điểm` : tr`${EXAMS.length} đề, mỗi đề 40 câu trong 35 phút`;
}
// running: đang làm bài. Trang giới thiệu và trang kết quả thì nút góc trái chỉ để quay lại
function setRunning(on) {
  $('exam').classList.toggle('running', on);
  $('examQuit').textContent = on ? tr('Tạm dừng') : tr('Danh sách đề');
}
// Máy không có giọng tiếng Trung thì chỉ đọc được câu có đủ bản thu
const soundNote = () => zhVoice() ? tr('Bật âm lượng trước khi bắt đầu.') : tr('Máy chưa có giọng đọc tiếng Trung nên một số câu nghe sẽ không có tiếng. Hãy cài giọng này trong cài đặt hệ thống trước khi làm.');
function openExam(id) {
  const now = savedSit();
  if (now && now.id !== id && !confirm(tr`Bạn đang làm dở ${examTitle(now.id)}. Làm đề khác thì bài đó sẽ bị xóa.`)) return;
  show('exam');
  if (now?.id === id) { sit = now; return runExam(); }
  if (now) dropSit();
  examDone = null;
  setRunning(false);
  $('examBox').innerHTML = `<h2>${examTitle(id)}</h2>
    <ul class="exam-rules">
      <li>${tr`Phần nghe: 20 câu, ${SIDES[0].minutes} phút. App tự đọc mỗi câu ${EXAM_PLAYS} lần, không nghe lại thêm được.`}</li>
      <li>${tr`Phần đọc: 20 câu, ${SIDES[1].minutes} phút. Sang phần đọc rồi thì không quay lại phần nghe.`}</li>
      <li>${tr`Mỗi phần 100 điểm. Đạt từ ${EXAM_PASS}/${EXAM_FULL} điểm.`}</li>
      <li>${tr('Đáp án chỉ hiện sau khi nộp bài. Bấm Tạm dừng thì đồng hồ dừng, lần sau làm tiếp.')}</li>
    </ul>
    <div class="actions"><button class="btn primary" data-begin="${id}">${tr('Bắt đầu làm bài')}</button><button class="btn" data-sound>${icon('sound')}${tr('Thử âm thanh')}</button></div>
    <p class="muted" id="examSound" role="status">${soundNote()}</p>`;
}

// ---------- Làm bài ----------
function runExam() {
  setRunning(true);
  let last = performance.now(), saved = 0;
  clearInterval(examTimer);
  examTimer = setInterval(() => {
    const now = performance.now(), step = Math.min(now - last, 1500) / 1000;
    last = now;
    if (document.hidden) return; // đang ở app khác thì không tính giờ
    sit.used[sit.side] += step;
    if ((saved += step) > 3) { saved = 0; saveSit(); }
    showClock();
    if (timeLeft() <= 0) timeUp();
  }, 500);
  renderQuestion();
}
function showClock() {
  const left = timeLeft();
  $('examClock').textContent = clockText(Math.ceil(left));
  $('examClock').classList.toggle('low', left <= 60);
}
// Rời màn thi: dừng đồng hồ và tiếng, giữ bài lại
function leaveExam() {
  clearInterval(examTimer);
  examRun = null;
  saveSit();
  sit = null;
}
function timeUp() {
  if (sit.side) { note(tr('Hết giờ. Bài đã được nộp.')); return finishExam(); }
  note(tr('Hết giờ phần nghe, chuyển sang phần đọc.'));
  nextSide();
}
function nextSide() {
  sit.side = 1;
  goTo(SIDE_SIZE);
}
function goTo(n) {
  sit.at = n;
  saveSit();
  renderQuestion();
  scrollTo(0, 0);
}
const lineHtml = (l, fill) => l.list.map((t, i) => t.before + (i === l.blank ? `<span class="gap">${fill ? rubyOf(fill) : '　　'}</span>` : rubyOf(t)) + t.after).join('');
const isMany = pic => !pic.includes('\u200d') && [...pic.replace(/\ufe0f/g, '')].length > 1;
const optionHtml = o => o.pic ? `<span class="pic${isMany(o.pic) ? ' many' : ''}">${o.pic}</span>` : `<span class="zh" lang="zh-CN">${plainWords(o.list)}</span>`;
const LETTERS = 'ABCDEF';
function renderQuestion() {
  const all = examOf(sit.id), n = sit.at, a = all[n], side = SIDES[sit.side], first = sit.side * SIDE_SIZE, last = n === first + SIDE_SIZE - 1;
  const listening = !sit.side, pictured = !!a.options[0].pic;
  examRun = null;
  stopSound();
  showClock();
  $('examBox').innerHTML = `
    <p class="exam-part"><b>${tr`Câu ${n + 1}`}</b><span class="muted">${side.name} ${side.parts.indexOf(a.part) + 1}: ${EXAM_PARTS[a.part]}</span></p>
    ${listening ? `<div class="exam-hear"><button class="btn" data-hear>${icon('sound')}${tr('Nghe')}</button><p id="examHear" role="status"></p></div>`
    : `<div class="exam-text zh" lang="zh-CN">${a.lines.map((l, i) => `<p${i ? ' class="ask-line"' : ''} data-line>${lineHtml(l)}</p>`).join('')}</div>`}
    <div class="exam-options ${pictured ? 'pics' : a.part === 'r3' ? 'words' : ''}" role="group" aria-label="${tr('Đáp án')}">${sit.order[n].map((o, i) =>
      `<button class="btn" data-pick="${o}"${pictured ? ` aria-label="${tr`Tranh ${LETTERS[i]}`}"` : ''}><i>${LETTERS[i]}</i>${optionHtml(a.options[o])}<small></small></button>`).join('')}</div>
    <div class="two exam-move"><button class="btn" data-go="${n - 1}"${n === first ? ' disabled' : ''}>${tr('Câu trước')}</button>
      ${last ? `<button class="btn primary" data-end>${listening ? tr('Sang phần đọc') : tr('Nộp bài')}</button>` : `<button class="btn primary" data-go="${n + 1}">${tr('Câu tiếp')}</button>`}</div>
    <div class="exam-map" role="group" aria-label="${tr('Các câu của phần này')}">${[...Array(SIDE_SIZE)].map((_, i) => `<button data-go="${first + i}">${first + i + 1}</button>`).join('')}</div>
    <div class="exam-foot"><button class="link" data-pinyin></button>${last ? '' : `<button class="link" data-end>${listening ? tr('Sang phần đọc ngay') : tr('Nộp bài ngay')}</button>`}</div>`;
  markPicks();
  showPinyin();
  if (listening) { showHeard(); if ((sit.heard[n] || 0) < EXAM_PLAYS) playQuestion(); }
}
function markPicks() {
  const all = examOf(sit.id), n = sit.at, a = all[n], mine = sit.picks[n];
  // Đáp án dùng chung đã chọn cho câu nào thì ghi số câu đó
  const usedBy = o => a.bank ? all.findIndex((x, i) => i !== n && x.part === a.part && sit.picks[i] === o) : -1;
  $('examBox').querySelectorAll('[data-pick]').forEach(b => {
    const o = +b.dataset.pick, other = usedBy(o);
    b.setAttribute('aria-pressed', o === mine);
    b.classList.toggle('used', other >= 0);
    b.querySelector('small').textContent = other >= 0 ? tr`câu ${other + 1}` : '';
  });
  $('examBox').querySelectorAll('.exam-map [data-go]').forEach(b => {
    const i = +b.dataset.go, done = sit.picks[i] !== undefined;
    b.classList.toggle('done', done);
    b.toggleAttribute('aria-current', i === n);
    b.setAttribute('aria-label', tr`Câu ${i + 1}, ${done ? tr('đã làm') : tr('chưa làm')}`);
  });
  if (a.part === 'r3') $('examBox').querySelector('[data-line]').innerHTML = lineHtml(a.lines[0], mine === undefined ? null : a.options[mine].list[0]);
  $('examBar').value = Object.keys(sit.picks).length;
}
function pickOption(o) {
  const all = examOf(sit.id), n = sit.at;
  // Mỗi đáp án dùng chung chỉ dùng cho một câu: chọn lại ở đây thì câu kia trở về chưa làm
  if (all[n].bank) all.forEach((x, i) => { if (i !== n && x.part === all[n].part && sit.picks[i] === o) delete sit.picks[i]; });
  sit.picks[n] = o;
  saveSit();
  markPicks();
}
function showPinyin() {
  const on = store.examPinyin !== false;
  $('exam').classList.toggle('show-pinyin', on);
  const b = $('examBox').querySelector('[data-pinyin]');
  if (b) b.textContent = on ? tr('Ẩn pinyin') : tr('Hiện pinyin');
}
function showHeard() {
  const n = sit.heard[sit.at] || 0, b = $('examBox').querySelector('[data-hear]');
  b.disabled = !!examRun || n >= EXAM_PLAYS;
  $('examHear').textContent = examRun ? tr`Đang đọc lần ${n + 1}/${EXAM_PLAYS}` : n >= EXAM_PLAYS ? tr`Đã đọc ${EXAM_PLAYS} lần` : tr`Còn nghe được ${EXAM_PLAYS - n} lần`;
}
const pause = ms => new Promise(done => setTimeout(done, ms));
// Đọc các lượt nói của một câu. Hội thoại: hai người có giọng cao thấp khác nhau. Trả về true nếu đọc hết
async function sayQuestion(a, run) {
  for (const [i, l] of a.lines.entries()) {
    if (i) await pause(a.part === 'l4' ? 800 : 350);
    if (examRun !== run) return false;
    if (!await sayText(textOf(l.list), clipsFor(l.list), false, a.part === 'l3' ? [1.2, .75][i] : 1)) return false;
  }
  return true;
}
async function playQuestion() {
  const run = examRun = {}, n = sit.at, a = examOf(sit.id)[n];
  showHeard();
  await pause(500);
  while (examRun === run && (sit.heard[n] || 0) < EXAM_PLAYS) {
    const ok = await sayQuestion(a, run);
    if (examRun !== run) return;
    if (!ok) break; // không đọc được thì không tính, người thi bấm Nghe để thử lại
    sit.heard[n] = (sit.heard[n] || 0) + 1;
    saveSit();
    showHeard();
    if (sit.heard[n] < EXAM_PLAYS) await pause(1500);
  }
  if (examRun !== run) return;
  examRun = null;
  showHeard();
}
function endSide() {
  const left = blanksLeft(), more = left ? `${tr`Còn ${left} câu chưa làm.`} ` : '';
  if (!sit.side) { if (confirm(more + tr('Sang phần đọc? Bạn sẽ không quay lại phần nghe được.'))) nextSide(); }
  else if (!left || confirm(more + tr('Vẫn nộp bài?'))) finishExam();
}

// ---------- Kết quả ----------
function finishExam() {
  const { id, picks, order } = sit, all = examOf(id), right = n => picks[n] === all[n].right;
  clearInterval(examTimer);
  examRun = null;
  stopSound();
  dropSit();
  const score = side => all.filter((_, n) => Math.floor(n / SIDE_SIZE) === side && right(n)).length * 100 / SIDE_SIZE;
  const parts = [score(0), score(1)], total = parts[0] + parts[1], before = store.exams[id];
  // Từ của câu trả lời sai vào thẳng danh sách từ hay sai. Câu bỏ trống thì không tính
  const words = [...new Set(all.filter((_, n) => picks[n] !== undefined && !right(n)).map(a => byHanzi.get(a.key)))];
  for (const w of words) store.miss[w.hanzi] = { n: Math.max(HARD, (store.miss[w.hanzi]?.n || 0) + 1), t: Date.now() };
  const answered = Object.keys(picks).length;
  if (answered) store.log[today()] = (store.log[today()] || 0) + answered;
  store.exams[id] = { n: Math.max(total, before?.n || 0), t: Date.now() };
  save();
  syncIfNeeded();
  examDone = { id, picks, order, words, wrong: all.map((_, n) => n).filter(n => !right(n)) };
  const bar = (name, value, text) => `<li><b>${name}</b><span class="meter"><i class="k" style="width:${value}%"></i></span><span>${text}</span></li>`;
  const partRows = Object.keys(EXAM_PARTS).map(p => { const mine = all.map((a, n) => [a, n]).filter(([a]) => a.part === p), ok = mine.filter(([, n]) => right(n)).length; return `<li><span>${EXAM_PARTS[p]}</span><span class="${ok < 3 ? 'weak' : 'muted'}">${ok}/${mine.length}</span></li>`; }).join('');
  setRunning(false);
  $('examBox').innerHTML = `<div class="exam-score"><p class="muted">${tr`Kết quả ${examTitle(id)}`}</p><h2 tabindex="-1" id="examScore">${total}<small>/${EXAM_FULL}</small></h2>
      <p class="${total >= EXAM_PASS ? 'ok' : 'bad'}">${total >= EXAM_PASS ? tr('Đạt') : tr`Chưa đạt, cần thêm ${EXAM_PASS - total} điểm`}</p>
      ${before ? `<p class="muted">${total > before.n ? tr`Điểm cao nhất mới, lần trước là ${before.n}.` : tr`Điểm cao nhất: ${before.n}.`}</p>` : ''}</div>
    <ul class="test-result">${bar(tr('Phần nghe'), parts[0], `${parts[0]}/100`)}${bar(tr('Phần đọc'), parts[1], `${parts[1]}/100`)}</ul>
    <details><summary>${tr('Số câu đúng từng dạng')}</summary><ul class="exam-parts">${partRows}</ul></details>
    ${words.length ? `<div class="tip"><p>${tr`Đã đưa ${words.length} từ của câu sai vào "Ôn từ hay sai":`}</p><p class="zh" lang="zh-CN">${words.map(w => w.hanzi).join('、')}</p>
      <button class="btn primary" data-words>${tr`Ôn ${Math.min(words.length, HARD_MAX)} từ này`}</button></div>` : ''}
    <div class="actions"><button class="btn" data-again="${id}">${tr('Làm lại đề này')}</button><button class="btn" data-exams>${tr('Danh sách đề')}</button></div>
    <h3>${tr('Xem lại bài làm')}</h3>
    <div class="seg pair" role="group" aria-label="${tr('Chọn câu để xem')}"><button data-review="wrong">${tr`Câu sai (${examDone.wrong.length})`}</button><button data-review="all">${tr`Tất cả (${all.length})`}</button></div>
    <ol class="exam-review" id="examReview"></ol>
    <p class="muted small-note">${tr('Đề do app tự viết theo dạng câu hỏi của HSK 1, mỗi câu 5 điểm. Điểm thi thật có thể khác.')}</p>`;
  renderReview(examDone.wrong.length ? 'wrong' : 'all');
  scrollTo(0, 0);
  $('examScore').focus({ preventScroll: true });
}
function renderReview(which) {
  const { id, picks, order, wrong } = examDone, all = examOf(id);
  $('examBox').querySelectorAll('[data-review]').forEach(b => b.setAttribute('aria-pressed', b.dataset.review === which));
  const answer = (n, o) => `${LETTERS[order[n].indexOf(o)]}. ${optionHtml(all[n].options[o])}`;
  $('examReview').innerHTML = (which === 'wrong' ? wrong : all.map((_, n) => n)).map(n => {
    const a = all[n], ok = picks[n] === a.right;
    return `<li><p class="exam-part"><b>${tr`Câu ${n + 1}`}</b><span class="${ok ? 'ok' : 'bad'}">${ok ? tr('Trả lời đúng') : picks[n] === undefined ? tr('Bỏ trống') : tr('Trả lời sai')}</span>
        <button class="icon" data-replay="${n}" aria-label="${tr`Nghe câu ${n + 1}`}">${SPEAKER}</button></p>
      ${a.lines.map(l => `<p class="zh" lang="zh-CN">${lineHtml(l, l.blank >= 0 ? l.list[l.blank] : null)}</p><p class="muted">${l.vi}</p>`).join('')}
      <p class="mark ok">${tr('Đáp án:')} ${answer(n, a.right)}</p>${ok || picks[n] === undefined ? '' : `<p class="mark bad">${tr('Bạn chọn:')} ${answer(n, picks[n])}</p>`}</li>`;
  }).join('') || `<li>${tr('Bạn không sai câu nào!')}</li>`;
}

function initExam() {
  $('openExams').onclick = () => show('exams');
  $('examList').onclick = e => { const b = e.target.closest('[data-exam]'); if (b) openExam(b.dataset.exam); };
  $('examQuit').onclick = () => show('exams');
  $('exam').addEventListener('click', async e => {
    const b = e.target.closest('#examBox button');
    if (!b) return;
    const d = b.dataset;
    if (d.pick) pickOption(+d.pick);
    else if (d.go) goTo(+d.go);
    else if ('end' in d) endSide();
    else if ('hear' in d) playQuestion();
    else if ('pinyin' in d) { store.examPinyin = store.examPinyin === false; save(false); showPinyin(); }
    else if (d.begin) { sit = newSit(d.begin); saveSit(); runExam(); scrollTo(0, 0); }
    else if ('sound' in d) {
      const list = tokens({ id: 'exam' }, '你好！');
      const ok = await sayText(textOf(list), clipsFor(list));
      if (ok && $('examSound')) $('examSound').textContent = zhVoice() ? tr('Nếu bạn vừa nghe "nǐ hǎo" thì âm thanh đã sẵn sàng.') : soundNote();
    }
    else if (d.again) openExam(d.again);
    else if ('exams' in d) show('exams');
    else if ('words' in d) startHard(examDone.words.slice(0, HARD_MAX));
    else if (d.review) renderReview(d.review);
    else if (d.replay) sayQuestion(examOf(examDone.id)[d.replay], examRun = {});
  });
  addEventListener('pagehide', saveSit);
}
