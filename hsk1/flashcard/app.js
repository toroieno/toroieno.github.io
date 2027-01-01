const $ = id => document.getElementById(id);
const KEY = 'hsk1-flashcard';
const DAYS = [0, 1, 2, 4, 7, 15]; // số ngày chờ theo cấp nhớ 0..5
const KNOWN = 4;                  // từ cấp này trở lên coi là đã thuộc
const HARD = 2;                   // sai từ số lượt này trở lên là "hay sai"
const WEEKS = 18;                 // số tuần trên lịch nhiệt

// ---------- Lưu trữ ----------
// cards: {từ: {level, due, t, s}} (s: ngày học lần đầu, từ cũ có thể không có), stars: {từ: lúc đánh dấu, số âm là lúc bỏ dấu}, miss: {từ: {n: số lượt sai, t}}, log: {ngày: số lượt}, best: {trò chơi: kỷ lục}
// test: kết quả kiểm tra trình độ gần nhất {day, share: {cấp: tỉ lệ biết}}, chỉ lưu trên máy
// hist: {ngày: số từ đã thuộc cuối ngày đó}, ngày không học thì không ghi vì số từ không đổi
const EMPTY = () => ({ cards: {}, stars: {}, miss: {}, log: {}, best: {}, hist: {}, read: {}, exams: {}, says: {}, used: {}, scenes: {}, quick: {}, test: null, goal: null, path: null }); // path: xem lesson.js, says, used: xem compose.js, scenes: xem scene.js, quick: xem quick.js, goal: xem goal.js, read: xem read.js, exams: xem exam.js
const missOf = v => typeof v === 'number' ? { n: v, t: 0 } : v; // bản cũ chỉ lưu con số
let store = { ...EMPTY(), topic: '*1', mode: 'zh', limit: '10' };
try { store = { ...store, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
for (const h in store.miss) store.miss[h] = missOf(store.miss[h]);
let changes = 0; // đếm thay đổi về tiến độ, để biết khi nào cần đồng bộ
// progress = false khi chỉ đổi cài đặt
function save(progress = true) {
  if (progress) { changes++; store.dirty = true; }
  if (Object.keys(store.cards).length) store.hist[today()] = WORDS.filter(w => store.cards[w.hanzi]?.level >= KNOWN).length;
  checkTopic();
  try { localStorage.setItem(KEY, JSON.stringify(store)); }
  catch { note(tr('Trình duyệt không cho lưu, tiến độ sẽ mất khi đóng trang.')); }
}
// Mục tiêu đã bị bỏ, ở máy này hoặc máy khác, thì quay về học HSK 1
function checkTopic() { if (store.topic === '*goal' && !goal()) store.topic = '*1'; }
// Ngày lịch theo giờ địa phương, dạng số nguyên
function today(d = new Date()) {
  return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
}
const dateText = (day, opt = { weekday: 'long', day: 'numeric', month: 'numeric' }) =>
  new Date(day * 864e5).toLocaleDateString(DATE_LANG, { ...opt, timeZone: 'UTC' });

// ---------- Tiện ích ----------
function note(text) {
  $('note').textContent = text;
  $('note').hidden = false;
  clearTimeout(note.timer);
  note.timer = setTimeout(() => $('note').hidden = true, 5000);
}
// ---------- Pinyin ----------
// Nhận cả "xièxie", "xie4xie" và "xiexie"; ü gõ là v hoặc u
function checkPinyin(typed, pinyin) {
  const letters = s => plain(s).replace(/v/g, 'u').replace(/[^a-z]/g, '');
  const tones = s => [...s.normalize('NFD')].map(c => TONE_OF[c] || (/[1-4]/.test(c) ? c : '')).join('');
  if (letters(typed) !== letters(pinyin)) return 'wrong';
  if (!tones(typed)) return 'noTone';
  return tones(typed) === tones(pinyin) ? 'ok' : 'wrongTone';
}

// ---------- Nét chữ (Hanzi Writer) ----------
const loadScript = src => new Promise((ok, fail) => {
  const s = document.createElement('script');
  s.src = src; s.onload = ok;
  s.onerror = () => { s.remove(); fail(new Error(src)); };
  document.head.append(s);
});
let writerReady;
function loadWriter() {
  writerReady ??= Promise.all([loadScript('vendor/hanzi-writer.min.js'), loadScript('vendor/strokes.js'),
    loadScript('vendor/stroke-names.js').catch(() => {})]) // thiếu tên nét thì vẫn xem được nét
    .catch(e => { writerReady = null; throw e; });
  return writerReady;
}
const color = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
// Từ bạn tự thêm có thể chưa có trong strokes.js, khi đó tải từ mạng
const strokeData = async c => {
  if (STROKES[c]) return STROKES[c];
  const r = await fetch(`https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/${encodeURIComponent(c)}.json`);
  if (!r.ok) throw new Error(r.status);
  return STROKES[c] = await r.json();
};
function makeWriter(el, char, onError, size = 240) {
  el.innerHTML = '';
  return HanziWriter.create(el, char, {
    width: size, height: size, padding: size / 20, showCharacter: false, showOutline: false,
    strokeColor: color('--ink'), outlineColor: color('--line'), drawingColor: color('--ink'),
    highlightColor: color('--grid'), drawingWidth: 14, strokeAnimationSpeed: 1.2, delayBetweenStrokes: 250,
    charDataLoader: (c, done, fail) => STROKES[c] ? done(STROKES[c]) : strokeData(c).then(done, fail),
    onLoadCharDataError: onError
  });
}
const NO_STROKES = tr('Không tải được dữ liệu nét của chữ này.');

let dlg = {};
async function openStrokes(hanzi, title) {
  const w = byHanzi.get(hanzi);
  $('strokesTitle').textContent = title || `${w.pinyin}: ${w.meaning}`;
  $('strokesChars').innerHTML = [...hanzi].map((c, i) => `<button data-i="${i}">${c}</button>`).join('');
  $('strokesChars').hidden = [...hanzi].length < 2;
  $('strokesPad').innerHTML = '';
  $('strokesMsg').textContent = '';
  $('strokesSteps').hidden = true;
  $('strokes').showModal();
  dlg = { chars: [...hanzi] };
  try { await loadWriter(); } catch { return $('strokesMsg').textContent = NO_STROKES; }
  if ($('strokes').open) pickChar(0);
}
async function pickChar(i) {
  stopSteps();
  dlg.writer?.cancelQuiz();
  const mine = dlg, char = dlg.chars[i];
  Object.assign(dlg, { at: i, writer: null, steps: null });
  $('strokesSteps').hidden = true;
  $('strokesPad').innerHTML = '';
  $('strokesMsg').textContent = '';
  $('strokesChars').querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-pressed', i === j));
  let data;
  try { data = await strokeData(char); } catch {}
  if (dlg !== mine || dlg.at !== i) return; // đã đóng hộp hoặc đổi chữ trong lúc tải
  if (!data) return $('strokesMsg').textContent = NO_STROKES;
  renderSteps(char, data);
  runSteps();
}
function playStrokes() {
  if (!dlg.steps) return;
  dlg.writer?.cancelQuiz();
  dlg.writer = null;
  runSteps();
}
function tryStrokes() {
  if (!dlg.steps) return;
  stopSteps();
  dlg.writer?.cancelQuiz();
  dlg.writer = makeWriter($('strokesPad'), dlg.steps.char, () => $('strokesMsg').textContent = NO_STROKES, $('strokesPad').clientWidth);
  dlg.writer.showOutline();
  const note = tr('Viết theo nét mờ');
  markStep(0, note);
  dlg.writer.quiz({
    showHintAfterMisses: 2,
    onCorrectStroke: r => { if (r.strokesRemaining) markStep(r.strokeNum + 1, note); },
    onComplete: r => {
      markStep(-1);
      strokeTip(r.totalMistakes ? tr`Viết xong, sai ${r.totalMistakes} lần` : tr('Viết đúng hết!'), tr('Bấm vào một nét để xem tên'));
    }
  });
}
// Chọn nét: bấm vào dòng trong bảng, hoặc bấm thẳng vào nét trong khung chữ
function pickStep(e) {
  const b = e.target.closest('button') || e.target.closest('[data-step]'); // hình nhỏ trong dòng cũng có data-step, nên ưu tiên cả dòng
  if (!b || !dlg.steps) return;
  stopSteps();
  dlg.writer?.cancelQuiz();
  dlg.writer = null;
  drawStep(+b.dataset.step);
}

// ---------- Điều hướng ----------
let view;
const TABS = ['home', 'practice', 'games', 'list', 'radicals', 'stories', 'hard', 'exams', 'frames', 'mine', 'rescue', 'scenes', 'quick', 'rank', 'stats-view'];
// Màn con thuộc tab nào, cũng là nơi nút Quay lại về khi không biết màn trước
const TAB_OF = {
  study: 'home', done: 'home', radicals: 'list', rank: 'stats-view',
  ...Object.fromEntries(['games', 'game', 'stories', 'story', 'hard', 'exams', 'exam', 'frames', 'compose', 'mine', 'rescue', 'talk', 'scenes', 'scene', 'quick', 'reply'].map(id => [id, 'practice']))
};
// Mỗi màn hình là một mục trong lịch sử, để nút Back của điện thoại quay về màn trước thay vì thoát app.
// Lượt học và ván chơi không giữ lại khi rời đi: màn kế tiếp thay thế chúng trong lịch sử.
function remember(name) {
  if (name === view) return;
  const method = !view || !TABS.includes(view) ? 'replaceState' : 'pushState';
  // from: màn đứng ngay trước trong lịch sử, cho nút Quay lại
  const from = method === 'pushState' ? view : history.state?.from;
  try { history[method]({ view: name, from }, '', TABS.includes(name) ? `#${name}` : location.hash || '#home'); } catch {}
}
// Nút Quay lại: về đúng màn vừa rời đi, không biết là màn nào thì về màn cha
function goBack() {
  const from = history.state?.from;
  if (TABS.includes(from) && from !== view) history.back();
  else show(TAB_OF[view] || 'home');
}
function show(name, fromBack) {
  if (!fromBack) remember(name);
  view = name;
  for (const id of ['home', 'practice', 'study', 'done', 'games', 'game', 'list', 'radicals', 'stories', 'story', 'hard', 'exams', 'exam', 'frames', 'compose', 'mine', 'rescue', 'talk', 'scenes', 'scene', 'quick', 'reply', 'rank', 'stats-view']) $(id).hidden = id !== name;
  const tab = onPath && !TABS.includes(name) ? 'home' : TAB_OF[name] || name;
  document.body.classList.toggle('playing', ['game', 'study', 'story', 'exam', 'compose', 'talk', 'scene', 'reply'].includes(name));
  document.querySelectorAll('nav button').forEach(b => b.toggleAttribute('aria-current', b.dataset.view === tab));
  if (name !== 'study') { stopSound(); session?.writer?.cancelQuiz(); session = null; }
  if (name !== 'game') stopGame();
  syncEffect();
  if (name !== 'exam') leaveExam();
  if (name !== 'compose') leaveCompose();
  if (name !== 'talk') leaveTalk();
  if (name !== 'scene') leaveScene();
  if (name !== 'reply') leaveQuick();
  if (TABS.includes(name)) onPath = false;
  if (name === 'home') renderHome();
  if (name === 'practice') renderPractice();
  if (name === 'games') renderGames();
  if (name === 'list') renderList();
  if (name === 'radicals') renderRadicals();
  if (name === 'stories') renderStories();
  if (name === 'hard') renderHard();
  if (name === 'exams') renderExams();
  if (name === 'frames') renderFrames();
  if (name === 'mine') renderMine();
  if (name === 'rescue') renderRescue();
  if (name === 'scenes') renderScenes();
  if (name === 'quick') renderQuick();
  if (name === 'rank') renderRank();
  if (name === 'stats-view') renderStats();
  cheerMilestone();
  if (name !== 'study' && name !== 'game' && name !== 'exam' && !['compose', 'talk', 'scene', 'reply'].includes(name)) syncIfNeeded();
  scrollTo(0, 0);
}

// ---------- Trang chính ----------
const isStar = w => store.stars[w.hanzi] > 0;
const isHard = w => (store.miss[w.hanzi]?.n || 0) >= HARD;
// Phạm vi từ: '*1' cả HSK 1 (tương tự '*2', '*3'), '*9' từ chuẩn cũ, '*all' mọi từ trừ từ trong game, '*any' mọi từ (chỉ ở tab Từ vựng), '*star', '*hard', '1:Tên chủ đề' ('7:' là từ trong game, '8:' là từ mở rộng) hoặc 'r:口' (bộ thủ)
const inScope = scope => ({ '*goal': w => w.level <= (goal()?.level || 1), '*all': w => w.level !== 7, '*any': () => true, '*star': isStar, '*hard': isHard })[scope] ||
  (scope.startsWith('r:') ? w => hasRadical(w, radicalOf(scope.slice(2))) : scope[0] === '*' ? w => w.level === +scope[1] : w => `${w.level}:${w.topic}` === scope);
const inTopic = () => WORDS.filter(inScope(store.topic));
const card = w => store.cards[w.hanzi];
const isDue = w => card(w) && card(w).due <= today();

const topicSize = new Map(); // số từ của các phạm vi không đổi, khỏi đếm lại mỗi lần mở tab Luyện tập
function sizeOf(scope) {
  if (['*goal', '*star', '*hard'].includes(scope)) return WORDS.filter(inScope(scope)).length;
  if (!topicSize.has(scope)) topicSize.set(scope, WORDS.filter(inScope(scope)).length);
  return topicSize.get(scope);
}
function topicOptions(mine) {
  const opt = (value, label) => `<option value="${value.replace('&', '&amp;')}">${label.replace('&', '&amp;')} (${sizeOf(value)})</option>`;
  return (mine && goal() ? opt('*goal', tr`Theo mục tiêu HSK ${goal().level}`) : '') + (mine ? opt('*all', tr('Tất cả từ, trừ từ game')) : opt('*any', tr('Tất cả từ'))) +
    (mine ? `<optgroup label="${tr('Của bạn')}">${opt('*star', tr('Từ đánh dấu sao'))}${opt('*hard', tr('Từ hay sai'))}</optgroup>` : '') +
    Object.entries(LEVELS).map(([n, topics]) => n === '7' ? `<optgroup label="${tr('Vương Giả Vinh Diệu')}">${opt('*7', tr('Toàn bộ từ trong game'))}${Object.keys(topics).map(t => opt(`7:${t}`, tr(t))).join('')}</optgroup>` : n === '8' ? `<optgroup label="${tr('Mở rộng')}">${Object.keys(topics).map(t => opt(`8:${t}`, tr(t))).join('')}</optgroup>` : n === '9' ? `<optgroup label="${tr('Ngoài chuẩn mới')}">${opt('*9', tr('Từ của chuẩn cũ'))}</optgroup>` : `<optgroup label="HSK ${n}">${opt(`*${n}`, tr`Toàn bộ HSK ${n}`)}${Object.keys(topics).map(t => opt(`${n}:${t}`, tr(t))).join('')}</optgroup>`).join('') +
    `<optgroup label="${tr('Theo bộ thủ')}">${RADICALS.map(r => opt(`r:${r.char}`, `${r.char} ${r.name}`)).join('')}</optgroup>`;
}
function renderTopics() {
  $('gameTopic').innerHTML = topicOptions(true);
  $('gameTopic').value = store.topic;
}
// Cấp tiếp theo khi đang chọn cả một cấp HSK, hết cấp thì trả về 0
const nextLevel = () => { const n = /^\*[1-3]$/.test(store.topic) ? +store.topic[1] + 1 : 0; return HSK.includes(n) ? n : 0; };
function renderHome() {
  const words = inTopic();
  const seen = words.filter(card);
  const known = seen.filter(w => card(w).level >= KNOWN).length;
  const pct = n => (words.length ? n / words.length * 100 : 0) + '%';
  $('barKnown').style.width = pct(known);
  $('barLearning').style.width = pct(seen.length - known);
  $('stats').innerHTML = `<span>${tr`${known} đã thuộc`}</span><span>${tr`${seen.length - known} đang học`}</span><span>${tr`${words.length - seen.length} chưa học`}</span>`;
  renderLesson();
  $('goalHome').innerHTML = isNew() ? '' : goalRow();
  // Chữ minh họa: từ sắp gặp trong lượt này
  const next = words.find(isDue) || words.find(w => !card(w)) || words[0] || WORDS[0];
  $('heroWord').innerHTML = cellsOf(next);
  renderYear();
  renderWeek();
}

// Chuỗi ngày học. Hôm nay chưa học thì chuỗi vẫn còn, tính đến hôm qua.
// Cứ học đủ 7 ngày trong chuỗi thì được 1 khiên, giữ tối đa 2. Nghỉ một ngày thì tự dùng 1 khiên và chuỗi không mất.
// Tính lại từ lịch học mỗi lần, nên không cần lưu thêm và đồng bộ giữa các máy luôn đúng.
const SHIELD_EVERY = 7, SHIELD_MAX = 2;
function streakInfo() {
  const now = today(), days = Object.keys(store.log).map(Number).filter(d => d <= now && store.log[d]);
  let n = 0, shields = 0, saved = new Set(), reached = {}; // reached: ngày đầu tiên đạt mỗi mốc, xem milestone.js
  for (let d = Math.max(Math.min(now, ...days), now - 3650); d <= now; d++) {
    if (store.log[d]) {
      if (++n % SHIELD_EVERY === 0) shields = Math.min(SHIELD_MAX, shields + 1);
      if (MILESTONES.some(m => m.n === n)) reached[n] ??= d;
    }
    else if (d === now) break;
    else if (n && shields) { shields--; saved.add(d); }
    else n = 0;
  }
  return { n, shields, saved, reached };
}
const SHIELD = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 4.500-3 8-7 10-4-2-7-5.500-7-10V6z"/></svg>';
function renderWeek() {
  const now = today(), monday = now - (now + 3) % 7;
  const { n: streak, shields, saved } = streakInfo();
  let html = '', days = 0, kept = 0;
  [tr('T2'), tr('T3'), tr('T4'), tr('T5'), tr('T6'), tr('T7'), tr('CN')].forEach((label, i) => {
    const on = !!store.log[monday + i];
    const shield = saved.has(monday + i);
    if (on) days++;
    if (shield) kept++;
    html += `<span class="${on ? 'on' : shield ? 'kept' : ''} ${monday + i === now ? 'now' : ''}"><i>${on ? fire(1, true) : shield ? SHIELD : ''}</i>${label}</span>`;
  });
  $('week').innerHTML = html;
  $('week').setAttribute('aria-label', tr`Tuần này đã học ${days} ngày${kept ? tr`, khiên giữ chuỗi ${kept} ngày` : ''}`);
  $('heroFire').innerHTML = fire(streak, !!store.log[now]);
  $('heroDays').textContent = streak ? tr`Chuỗi ${streak} ngày` : tr('Chưa có chuỗi ngày học');
  $('heroStreak').textContent = !streak ? tr('Học hôm nay để bắt đầu chuỗi ngày.')
    : store.log[now] ? tr`Hôm nay bạn đã học ${store.log[now]} lượt.` : `${saved.has(now - 1) ? `${tr('Khiên đã giữ chuỗi cho ngày hôm qua.')} ` : ''}${shields ? tr('Hãy học hôm nay nhé.') : tr('Học hôm nay để giữ chuỗi.')}`;
  if (shields) $('heroStreak').textContent += ` ${tr`Bạn có ${shields} khiên.`}`;
}

// ---------- Lượt học ----------
const FLIP = ['zh', 'vi', 'audio'];
const KEYS = {
  flip: tr('Phím tắt: Space lật thẻ, 1 chưa nhớ, 2 đã nhớ, S nghe, Z hoàn tác'),
  quiz: tr('Phím tắt: 1 đến 4 chọn đáp án, Enter tiếp tục'),
  pinyin: tr('Phím tắt: Enter kiểm tra và tiếp tục'),
  tone: tr('Phím tắt: 1 đến 4 chọn thanh, 5 thanh nhẹ, S nghe lại, Enter tiếp tục'),
  write: tr('Vẽ từng nét bằng chuột. Enter tiếp tục sau khi viết xong')
};
const SPEAKER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg>';
// Icon đi kèm chữ trên nút
const ICONS = {
  pen: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',
  info: 'M12 11v6M12 7.500v.01M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0',
  close: 'M6 6l12 12M18 6L6 18',
  back: 'M11 5l-7 7 7 7M4 12h16',
  cards: 'M4 7h11v13H4zM8 7V4h12v13h-5',
  flag: 'M5 21V4h13l-3 4 3 4H5',
  layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',
  sound: 'M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11'
};
const icon = name => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[name]}"/></svg>`;
const cellsOf = w => `<div class="cells zh" lang="zh-CN" data-hanzi="${w.hanzi}">${[...w.hanzi].map(c => `<span>${c}</span>`).join('')}</div>`;
// Nhãn cấp của từ. Cấp 7 là từ trong game Vương Giả Vinh Diệu, cấp 8 là từ mở rộng ngoài HSK, cấp 9 là từ của chuẩn cũ, không còn trong HSK 3.0. Từ thêm riêng cho truyện, tình huống thì không có cấp
const levelTag = w => w.level ? `<span class="level l${w.level}">${{ 7: tr('Game'), 8: tr('Mở rộng'), 9: tr('Chuẩn cũ') }[w.level] || `HSK ${w.level}`}</span>` : '';
const starButton = w => `<button class="icon star" data-star="${w.hanzi}" aria-pressed="${isStar(w)}" aria-label="${tr`Đánh dấu sao ${w.pinyin}`}">${isStar(w) ? '★' : '☆'}</button>`;
function toggleStar(button) {
  const h = button.dataset.star;
  const on = !(store.stars[h] > 0);
  store.stars[h] = on ? Date.now() : -Date.now();
  save();
  button.setAttribute('aria-pressed', on);
  (button.querySelector('b') || button).textContent = on ? '★' : '☆'; // nút có kèm chữ thì sao nằm trong <b>
}

let session = null, q; // q: trạng thái của thẻ đang hiện
let lastSession = null; // lượt vừa xong, để hoàn tác thẻ cuối
let lastMissed = []; // từ sai của lượt vừa xong
// list: chỉ ôn tự do các từ này. extra: học thêm các từ mới này
function start(free, list, extra) {
  const words = list || inTopic();
  const queue = extra || (free ? shuffle(words) : [
    ...shuffle(words.filter(isDue)),
    ...freshWords(words)
  ]);
  if (!queue.length) return;
  session = { queue, free, total: queue.length, missed: new Set(), past: [] };
  lastSession = null;
  show('study');
  renderCard();
}

function renderCard() {
  session.writer?.cancelQuiz();
  session.writer = null;
  const w = session.queue[0], mode = session.drill ? 'quiz' : store.mode; // drill: lượt ôn từ hay sai, xem hard.js
  q = { w, mode, flip: FLIP.includes(mode), flipped: false, answered: false, canHear: ['zh', 'audio', 'tone'].includes(mode) };
  const front = {
    zh: () => cellsOf(w),
    vi: () => `<p class="meaning">${w.meaning}</p>`,
    audio: () => `<p class="muted">${tr('Nghe và đoán từ')}</p><button class="btn" data-say="hanzi">${tr('Nghe lại')}</button>`,
    quiz: () => {
      q.toMeaning = session.drill ? firstAsk() : Math.random() < 0.5;
      const others = [...(session.drill ? lookalikes(w) : []), ...shuffle(WORDS.filter(x => x.topic === w.topic && x.level === w.level)), ...shuffle(WORDS.filter(x => x.level === w.level))];
      q.options = [w];
      for (const x of others) {
        if (q.options.length === 4) break;
        if (q.options.every(o => o.hanzi !== x.hanzi && !sameSense(o, x))) q.options.push(x);
      }
      q.options = shuffle(q.options);
      return q.toMeaning ? `<p class="muted">${tr('Từ này nghĩa là gì?')}</p>${cellsOf(w)}` : `<p class="muted">${tr('Chọn từ có nghĩa')}</p><p class="meaning">${w.meaning}</p>`;
    },
    pinyin: () => `<p class="muted">${tr('Từ này đọc thế nào?')}</p>${cellsOf(w)}<p>${w.meaning}</p>`,
    tone: () => {
      q.syl = syllables(w.pinyin);
      q.picks = q.syl.map(() => 0);
      q.active = 0;
      return `<p class="muted">${tr('Chọn thanh điệu cho từng âm')}</p>${cellsOf(w)}<div class="slots" id="slots"></div><button class="say" data-say="hanzi">${tr('Nghe lại')}</button>`;
    },
    write: () => `<p class="meaning">${w.meaning}</p><p>${w.pinyin}</p><p class="muted" id="writeStep" role="status">${tr('Đang tải…')}</p><div class="pad" id="pad"></div>`
  }[mode]();
  // Tạo thẻ mới mỗi lần để đáp án không lộ ra trong lúc lật ngược về
  $('cardBox').innerHTML = `
    <div class="card ${q.flip ? '' : 'exercise'}"><div class="inner">
      <div class="face front">${levelTag(w)}${front}</div>
      <div class="face back" inert>
        ${levelTag(w)}
        ${starButton(w)}
        ${cellsOf(w)}
        <p class="pinyin">${w.pinyin}</p>
        <p class="meaning">${w.meaning}</p>
        ${session.drill ? mixUpRows(w) : ''}
        <div class="tools trio">
          <button class="say" data-say="hanzi">${icon('sound')}${tr('Nghe từ')}</button>
          <button class="say" data-strokes="${w.hanzi}">${icon('pen')}${tr('Cách viết')}</button>
          <button class="say" data-detail="${w.hanzi}">${icon('info')}${tr('Chi tiết')}</button>
        </div>
        <div class="ex">
          <p class="zh" lang="zh-CN">${w.ex}</p>
          <p>${w.exPinyin}</p>
          <p class="muted">${w.exMeaning}</p>
          <button class="link" data-say="ex">${icon('sound')}${tr('Nghe câu')}</button>
          <button class="link" data-report="${w.hanzi}">${icon('flag')}${tr('Báo lỗi từ này')}</button>
        </div>
      </div>
    </div></div>`;
  const finished = session.total - session.queue.length;
  $('progress').max = session.total;
  $('progress').value = finished;
  $('count').textContent = `${finished}/${session.total}`;
  $('keys').textContent = KEYS[q.flip ? 'flip' : mode];
  renderControls();
  if (mode === 'tone') renderSlots();
  if (mode === 'write') startWriting();
  $('undo').hidden = !session.past.length;
  if (mode === 'audio' || mode === 'tone') sayWord(w);
}

function renderControls() {
  const skip = `<button class="link wide" data-act="skip">${tr('Không biết, xem đáp án')}</button>`;
  $('controls').innerHTML = q.answered
    ? `<p class="verdict ${q.ok ? 'ok' : 'bad'}" role="status">${q.verdict}</p>
       <button class="btn primary wide" id="next" data-act="next">${tr('Tiếp tục')}</button>
       <button class="link wide" data-act="override">${q.ok ? tr('Tính là chưa nhớ') : tr('Tính là đã nhớ')}</button>`
    : {
      flip: () => q.seen
        ? `<button class="btn again" data-act="bad">${tr('Chưa nhớ')}</button><button class="btn primary" data-act="good">${tr('Đã nhớ')}</button>`
        : `<button class="btn primary wide" data-act="flip">${tr('Lật thẻ')}</button>`,
      quiz: () => `<div class="options">${q.options.map((o, i) =>
        `<button class="btn" data-act="option" data-i="${i}">${q.toMeaning ? o.meaning : `<span class="zh" lang="zh-CN">${o.hanzi}</span>`}</button>`).join('')}</div>${skip}`,
      pinyin: () => `<form class="typing" id="typing">
          <input id="typed" aria-label="Pinyin" placeholder="${tr('Ví dụ: ni3hao3')}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">
          <button class="btn primary">${tr('Kiểm tra')}</button>
        </form>
        <p class="wide muted">${tr('Thanh điệu không bắt buộc, ghi bằng số 1 đến 4. Gõ ü là v. Nhớ tắt bộ gõ tiếng Việt.')}</p>${skip}`,
      tone: () => `<div class="tones">${[['ā', tr('Thanh 1')], ['á', tr('Thanh 2')], ['ǎ', tr('Thanh 3')], ['à', tr('Thanh 4')], ['a', tr('Nhẹ')]].map(([a, name], i) =>
        `<button class="btn" data-act="tone" data-i="${i + 1}"><b>${a}</b><small>${name}</small></button>`).join('')}</div>${skip}`,
      write: () => `<button class="btn wide" data-act="outline">${tr('Hiện nét mờ')}</button>${skip}`
    }[q.flip ? 'flip' : q.mode]();
  if (q.answered) $('next').focus({ preventScroll: true });
  else if (q.mode === 'pinyin') $('typed').focus();
}

function flip() {
  q.flipped = !q.flipped;
  const root = $('cardBox');
  root.querySelector('.card').classList.toggle('flipped', q.flipped);
  root.querySelector('.front').inert = q.flipped;
  root.querySelector('.back').inert = !q.flipped;
  q.canHear = true;
  if (q.flip && (q.flipped || q.mode === 'zh')) sayWord(q.w); // mặt vừa hiện có chữ Hán thì đọc luôn
  // Đã xem đáp án thì luôn chấm được, kể cả khi lật lại mặt trước
  if (q.flip && !q.seen) { q.seen = true; renderControls(); }
}

// Kết thúc một bài tập: hiện đáp án và chờ người học bấm tiếp
function answer(ok, verdict) {
  if (q.answered) return;
  session.writer?.cancelQuiz();
  Object.assign(q, { answered: true, ok, verdict });
  flip();
  renderControls();
}

function answerQuiz(o) {
  if (!q.toMeaning) sayWord(o); // đáp án là chữ Hán thì đọc từ vừa chọn
  answer(o === q.w, o === q.w ? tr('Đúng!') : tr`Chưa đúng. Bạn chọn ${o.hanzi} (${o.pinyin}): ${o.meaning}`);
}
function answerPinyin() {
  const typed = $('typed').value.trim();
  if (!typed) return;
  const r = checkPinyin(typed, q.w.pinyin);
  const verdict = document.createElement('span');
  verdict.textContent = {
    ok: tr('Đúng cả thanh điệu!'),
    noTone: tr('Đúng! Xem lại thanh điệu ở trên.'),
    wrongTone: tr`Đúng chữ nhưng sai thanh điệu. Bạn gõ: ${typed}`,
    wrong: tr`Chưa đúng. Bạn gõ: ${typed}`
  }[r];
  answer(r === 'ok' || r === 'noTone', verdict.innerHTML);
}

const MARK = ['', 'ˉ', 'ˊ', 'ˇ', 'ˋ', '·'];
function renderSlots() {
  $('slots').innerHTML = q.syl.map((s, i) =>
    `<button data-act="slot" data-i="${i}" ${i === q.active ? 'aria-current="true"' : ''} aria-label="${s.text}, ${q.picks[i] ? `${tr('đã chọn')} ` + (q.picks[i] === 5 ? tr('thanh nhẹ') : `${tr('thanh')} ` + q.picks[i]) : tr('chưa chọn')}">${s.text} ${MARK[q.picks[i]] || '?'}</button>`).join('');
}
function pickTone(n) {
  q.picks[q.active] = n;
  if (q.picks.includes(0)) {
    q.active = q.picks.indexOf(0);
    return renderSlots();
  }
  const right = q.syl.map(s => s.tone);
  // Hai thanh 3 liền nhau: âm trước đọc thành thanh 2, nên chấp nhận cả hai cách chọn
  const spoken = right.map((t, i) => t === 3 && right[i + 1] === 3 ? 2 : t);
  const ok = [right, spoken].some(a => a.join() === q.picks.join());
  const name = t => t === 5 ? tr('nhẹ') : t;
  answer(ok, (ok ? tr('Đúng!') : tr`Chưa đúng. Bạn chọn: ${q.picks.map(name).join(', ')}. Đáp án: ${right.map(name).join(', ')}.`) +
    (right.join() !== spoken.join() ? ` ${tr('Hai thanh 3 liền nhau thì âm trước đọc thành thanh 2.')}` : ''));
}

async function startWriting() {
  const mine = q, chars = [...q.w.hanzi];
  let mistakes = 0;
  const fail = () => { if (q === mine && $('writeStep')) $('writeStep').textContent = NO_STROKES; };
  try { await loadWriter(); } catch { return fail(); }
  const next = i => {
    if (q !== mine || !session || q.answered) return;
    $('writeStep').textContent = chars.length > 1 ? tr`Viết chữ ${i + 1}/${chars.length}` : tr('Viết chữ này');
    const writer = session.writer = makeWriter($('pad'), chars[i], fail);
    if (q.outline) writer.showOutline();
    writer.quiz({
      showHintAfterMisses: 3,
      onComplete: r => {
        mistakes += r.totalMistakes;
        setTimeout(() => {
          if (q !== mine || !session || q.answered) return;
          if (i + 1 < chars.length) return next(i + 1);
          const ok = !q.outline && mistakes <= 2 * chars.length;
          answer(ok, (mistakes ? tr`Viết xong, sai ${mistakes} lần.` : tr('Viết đúng hết!')) +
            (q.outline ? ` ${tr('Đã dùng nét mờ nên tính là chưa nhớ.')}` : ok ? '' : ` ${tr('Sai nhiều hơn 2 lần mỗi chữ nên tính là chưa nhớ.')}`));
        }, 700);
      }
    });
  };
  next(0);
}

// Hoàn tác lần chấm gần nhất và chấm lại thẻ đó
function undo() {
  const p = session?.past.pop();
  if (!p) return;
  const h = p.queue[0].hanzi, t = Date.now(); // mốc thời gian mới, để khi đồng bộ không bị bản đã chấm nhầm ghi đè
  session.queue = p.queue;
  session.missed = p.missed;
  if (p.card) store.cards[h] = { ...p.card, t }; else delete store.cards[h];
  store.miss[h] = { n: p.miss, t };
  store.log[p.day] = Math.max(0, (store.log[p.day] || 0) - 1);
  if (!store.log[p.day]) delete store.log[p.day];
  save();
  renderCard();
  scrollTo(0, 0);
}
function undoLast() {
  if (!lastSession) return;
  session = lastSession;
  lastSession = null;
  show('study');
  undo();
}

function grade(ok) {
  const [first] = session.queue;
  session.past.push({
    queue: [...session.queue], missed: new Set(session.missed), day: today(),
    card: store.cards[first.hanzi], miss: store.miss[first.hanzi]?.n || 0
  });
  const w = session.queue.shift(), h = w.hanzi;
  store.log[today()] = (store.log[today()] || 0) + 1;
  if (!session.free) {
    const level = ok ? Math.min((card(w)?.level ?? 0) + 1, DAYS.length - 1) : 0;
    const s = card(w) ? card(w).s : today();
    store.cards[h] = { level, due: today() + DAYS[level], t: Date.now(), ...(s && { s }) }; // Firestore không nhận undefined
  }
  // Mỗi lượt chỉ tính sai một lần; nhớ ngay từ đầu thì giảm một lần sai
  const half = ok && session.drill && session.queue.includes(w); // từ hay sai: mới đúng câu thứ nhất
  if (!session.missed.has(h) && !half) {
    const n = store.miss[h]?.n || 0;
    if (n || !ok) store.miss[h] = { n: Math.max(0, n + (ok ? -1 : 1)), t: Date.now() };
  }
  save();
  if (!ok) {
    session.missed.add(h);
    session.queue.splice(3, 0, w); // gặp lại sau 3 thẻ
  }
  if (session.queue.length) { renderCard(); return scrollTo(0, 0); }
  const { drill, missed } = session, total = drill ? drill.length : session.total, stillHard = WORDS.filter(isHard).length;
  $('result').textContent = tr`Bạn đã học ${total} từ, nhớ ngay ${total - missed.size} từ.` +
    (missed.size ? ` ${tr`Các từ cần chú ý: ${[...missed].join('、')}.`}` : '') + (!drill && store.topic === '*goal' && !inTopic().some(isDue) && !freshWords(inTopic()).length ? ` ${tr('Bạn đã xong phần hôm nay của mục tiêu.')}` : '');
  const out = drill ? drill.filter(w => !isHard(w)).length : 0;
  if (out) $('result').textContent += ` ${tr`${out} từ không còn là từ hay sai.`}`;
  if (drill) pathDone({ kind: 'hard' });
  lastMissed = [...missed].map(h => byHanzi.get(h));
  const good = !missed.size;
  $('doneWord').innerHTML = cellsOf({ hanzi: good ? '棒' : '好' });
  $('doneTitle').textContent = good ? tr('Tuyệt vời, nhớ hết!') : tr('Xong lượt này!');
  const days = streakInfo().n;
  $('doneStreak').innerHTML = `${fire(days, true)}<b>${tr`Chuỗi ${days} ngày`}</b>`;
  const left = inTopic().some(isDue) || freshWords(inTopic()).length;
  $('doneMissed').hidden = good;
  $('doneMissed').textContent = tr`Ôn lại ${missed.size} từ sai`;
  $('doneMore').hidden = !good || !(drill ? stillHard : left);
  $('doneMore').textContent = drill ? tr`Xem ${stillHard} từ hay sai còn lại` : tr('Học tiếp');
  $('donePath').hidden = !onPath;
  $('donePath').textContent = onPath ? pathLabel() : '';
  $('donePlay').hidden = $('toHome').hidden = onPath;
  if (onPath) $('doneMore').hidden = true;
  $('doneGuest').hidden = !!store.uid;
  lastSession = session;
  show('done');
}

function act(name, i) {
  ({
    flip, good: () => grade(true), bad: () => grade(false),
    next: () => grade(q.ok), override: () => grade(!q.ok),
    skip: () => answer(false, tr('Xem đáp án ở trên, từ này sẽ quay lại.')),
    option: () => answerQuiz(q.options[i]),
    tone: () => pickTone(i),
    slot: () => { q.active = i; renderSlots(); },
    outline: () => { q.outline = true; session.writer?.showOutline(); }
  })[name]();
}

// ---------- Danh sách ----------
const STATES = {
  all: () => true, new: w => !card(w), learning: w => card(w) && card(w).level < KNOWN, known: w => card(w)?.level >= KNOWN,
  due: isDue, star: isStar, hard: isHard
};
// Bỏ dấu cả nghìn từ mỗi lần gõ phím thì chậm, nên tính một lần rồi giữ lại
const plainText = new Map();
function searchText(w) {
  if (!plainText.has(w)) plainText.set(w, { meaning: plain(w.meaning), pinyin: plain(w.pinyin).replace(/[\s']/g, '') });
  return plainText.get(w);
}
const ROWS = 40; // số dòng dựng mỗi lần. Dựng cả danh sách một lúc thì chuyển tab bị khựng
let listWords = [], listShown = 0;
// keep: giữ số dòng đang hiện, để danh sách không nhảy khi chỉ cập nhật một từ
function renderList(keep = false) {
  const s = plain($('search').value.trim());
  const tight = s.replace(/\s/g, '');
  const [topic, state] = [inScope($('listTopic').value), STATES[$('listState').value]];
  const hanViet = matchHanViet($('search').value);
  const found = listWords = WORDS.filter(w => topic(w) && state(w)).filter(w => !s || w.hanzi.includes(s) || searchText(w).meaning.includes(s) || hanViet(w) ||
    searchText(w).pinyin.includes(tight));
  $('found').textContent = found.length ? tr`${found.length} từ. Bấm vào từ để xem chi tiết.` : tr('Không có từ nào khớp. Thử đổi bộ lọc, hoặc gõ pinyin không dấu như "pengyou", Hán Việt như "bằng hữu".');
  const count = keep ? Math.max(ROWS, listShown) : ROWS;
  $('rows').innerHTML = '';
  listShown = 0;
  moreRows(count);
}
// Dựng thêm các dòng tiếp theo khi cuộn gần đến cuối. Trả về false khi đã hết
function moreRows(count = ROWS) {
  const next = listWords.slice(listShown, listShown + count);
  if (!next.length) return false;
  listShown += next.length;
  $('rows').insertAdjacentHTML('beforeend', next.map(w => {
    const c = card(w);
    const label = [c && (c.level >= KNOWN ? tr('Đã thuộc') : tr('Đang học')), isHard(w) && tr('Hay sai')].filter(Boolean).join(', ');
    return `<li><button class="open zh" lang="zh-CN" data-detail="${w.hanzi}">${w.hanzi}<span class="sr" lang="${LANG}"> ${tr('xem chi tiết')}</span></button>
      <div data-detail="${w.hanzi}"><div>${w.pinyin} ${levelTag(w)}${EN ? '' : ` <span class="hv">${hanVietOf(w)}</span>`}</div><div class="muted">${w.meaning}</div><div class="state">${label}</div></div>
      ${starButton(w)}
      <button class="icon" data-word="${w.hanzi}" aria-label="${tr`Nghe ${w.pinyin}`}">${SPEAKER}</button></li>`;
  }).join(''));
  // Theo dõi lại từ đầu, để nếu cuối danh sách vẫn ở gần màn hình thì được báo tiếp
  rowsWatch.disconnect();
  if (listShown < listWords.length) rowsWatch.observe($('rowsEnd'));
  return true;
}
const rowsWatch = new IntersectionObserver(seen => { if (seen.some(e => e.isIntersecting)) moreRows(); }, { rootMargin: '1000px' });

// ---------- Tiến độ ----------
function renderStats() {
  renderAccount();
  renderDashboard();
  renderMilestones();
  const now = today(), log = store.log;
  const { n: streak, shields, saved } = streakInfo();
  $('statFire').innerHTML = fire(streak, !!log[now]);
  $('streak').textContent = streak ? tr`Chuỗi ${streak} ngày học liên tiếp` : tr('Chưa có chuỗi ngày học');
  $('streakNote').textContent = log[now] ? tr`Hôm nay bạn đã học ${log[now]} lượt.`
    : streak ? tr('Học 1 thẻ hoặc chơi 1 ván hôm nay để giữ chuỗi.') : tr('Học 1 thẻ hoặc chơi 1 ván hôm nay để bắt đầu.');
  const wait = SHIELD_EVERY - streak % SHIELD_EVERY;
  $('shieldNote').innerHTML = `${SHIELD}<span><b>${tr`${shields} khiên giữ chuỗi.`}</b> ${tr`Nghỉ một ngày thì khiên tự giữ chuỗi cho bạn. ${shields < SHIELD_MAX ? tr`Học thêm ${wait} ngày để nhận 1 khiên.` : tr('Bạn đã có số khiên tối đa.')}`}</span>`;

  const weekday = (now + 3) % 7; // 0 là thứ Hai
  const first = now - weekday - (WEEKS - 1) * 7;
  const level = n => !n ? 0 : n < 10 ? 1 : n < 25 ? 2 : n < 50 ? 3 : 4;
  let cells = '', table = '', active = 0;
  for (let d = first; d <= now; d++) {
    const n = log[d] || 0;
    cells += `<i data-day="${d}" data-l="${level(n)}"></i>`;
    if (n) { active++; table = `<tr><td>${dateText(d)}</td><td>${n}</td></tr>` + table; }
  }
  $('heat').innerHTML = cells;
  $('heat').setAttribute('aria-label', tr`Lịch học ${WEEKS} tuần gần nhất, có học ${active} ngày. Chi tiết ở bảng bên dưới.`);
  $('heatTable').innerHTML = table || `<tr><td colspan="2">${tr('Chưa có dữ liệu')}</td></tr>`;
  const range = tr`Từ ${dateText(first, { day: 'numeric', month: 'numeric' })} đến hôm nay`;
  $('heatInfo').textContent = range;
  const info = e => {
    const d = e.target.dataset.day;
    $('heatInfo').textContent = d ? `${dateText(+d)}: ${saved.has(+d) ? tr('nghỉ, khiên đã giữ chuỗi') : tr`${log[d] || 0} lượt`}` : range;
  };
  $('heat').onmouseover = $('heat').onclick = info;
  $('heat').onmouseleave = () => $('heatInfo').textContent = range;
}

function exportData() {
  const { cards, stars, miss, log, best, hist, goal, read, exams, says, used, scenes, quick } = store;
  const blob = new Blob([JSON.stringify({ app: KEY, version: 1, cards, stars, miss, log, best, hist, goal, read, exams, says, used, scenes, quick })], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  const d = new Date(), two = n => String(n).padStart(2, '0');
  a.download = `${KEY}-${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// Trộn dữ liệu từ file hoặc từ tài khoản vào tiến độ trên máy, bản mới hơn thắng. Trả về số từ được cập nhật.
function mergeData(data) {
  const count = n => Number.isInteger(n) && n > 0;
  let changed = 0;
  for (const [h, c] of Object.entries(data.cards || {})) {
    if (!byHanzi.has(h) || !Number.isInteger(c?.level) || !(c.level in DAYS) || !Number.isInteger(c.due)) continue;
    const mine = store.cards[h], t = Number(c.t) || 0, mt = mine?.t || 0;
    if (mine && (mt > t || mt === t && mine.level >= c.level)) continue;
    store.cards[h] = { level: c.level, due: c.due, t, ...(Number.isInteger(c.s) && { s: c.s }) };
    changed++;
  }
  for (const [h, v] of Object.entries(data.stars || {}))
    if (byHanzi.has(h) && Number.isFinite(v) && Math.abs(v) > Math.abs(store.stars[h] || 0)) store.stars[h] = v;
  for (const [h, v] of Object.entries(data.miss || {})) {
    const m = missOf(v), mine = store.miss[h];
    if (!byHanzi.has(h) || !Number.isInteger(m?.n) || m.n < 0) continue;
    const t = Number(m.t) || 0;
    if (!mine || t > mine.t || t === mine.t && m.n > mine.n) store.miss[h] = { n: m.n, t };
  }
  // Lấy số lớn hơn, để trộn cùng một dữ liệu hai lần không bị cộng dồn
  for (const [d, n] of Object.entries(data.log || {})) if (/^\d+$/.test(d) && count(n)) store.log[d] = Math.max(n, store.log[d] || 0);
  for (const [d, n] of Object.entries(data.hist || {})) if (/^\d+$/.test(d) && Number.isInteger(n) && n >= 0 && n <= WORDS.length) store.hist[d] = Math.max(n, store.hist[d] || 0);
  for (const [id, n] of Object.entries(data.best || {})) if (Object.hasOwn(GAMES, id) && Number.isFinite(n) && n > 0 && isBetter(id, n)) store.best[id] = n;
  for (const [id, r] of Object.entries(data.read || {})) if (storyOf(id) && Number.isInteger(r?.n) && r.n >= 0 && r.n <= 3)
    store.read[id] = { n: Math.max(r.n, store.read[id]?.n || 0), t: Math.max(Number(r.t) || 0, store.read[id]?.t || 0) };
  for (const [id, r] of Object.entries(data.exams || {})) if (EXAMS.some(x => x.id === id) && Number.isInteger(r?.n) && r.n >= 0 && r.n <= EXAM_FULL)
    store.exams[id] = { n: Math.max(r.n, store.exams[id]?.n || 0), t: Math.max(Number(r.t) || 0, store.exams[id]?.t || 0) };
  mergeCompose(data);
  mergeScenes(data);
  mergeQuick(data);
  mergeGoal(data.goal);
  mergePath(data.path);
  return changed;
}

async function importData(file) {
  let data;
  try { data = JSON.parse(await file.text()); } catch {}
  if (data?.app !== KEY) return note(tr('File này không phải file tiến độ của app.'));
  const changed = mergeData(data);
  save();
  renderStats();
  note(tr`Đã nhập xong, cập nhật ${changed} từ.`);
}

// ---------- Sự kiện ----------
// Bản cũ chỉ có HSK 1 nên lưu tên chủ đề không kèm cấp
if (store.topic in TOPICS_1) store.topic = `1:${store.topic}`;
if (!SCOPES[store.topic] && !WORDS.some(inScope(store.topic || '*'))) store.topic = '*1';
checkTopic();
$('listTopic').innerHTML = topicOptions(false);
$('listTopic').onchange = $('listState').onchange = () => renderList();
document.querySelectorAll('nav button').forEach(b => b.onclick = () => show(b.dataset.view));
document.querySelectorAll('[data-back]').forEach(b => b.onclick = goBack);
$('undo').onclick = undo;
$('doneUndo').onclick = undoLast;
$('doneMissed').onclick = () => lastSession?.drill ? startHard(lastMissed) : start(true, lastMissed);
$('doneMore').onclick = () => lastSession?.drill ? show('hard') : start(false);
$('donePlay').onclick = () => show('games');
$('doneSignup').onclick = () => openForm('signup');
$('quit').onclick = () => show(onPath || !session.free ? 'home' : session.drill ? 'hard' : 'practice');
$('toHome').onclick = () => show('home');
$('search').oninput = () => renderList();
$('rows').onclick = e => {
  const b = e.target.closest('button, [data-detail]');
  if (b?.dataset.word) sayWord(byHanzi.get(b.dataset.word));
  else if (b?.dataset.star) toggleStar(b);
  else if (b?.dataset.detail) openDetail(b.dataset.detail);
};
$('study').onclick = e => {
  const b = e.target.closest('button');
  if (b?.dataset.report) openFeedback(b.dataset.report);
  else if (b?.dataset.act) act(b.dataset.act, +b.dataset.i);
  else if (b?.dataset.say) b.dataset.say === 'ex' ? speak(q.w.ex) : sayWord(q.w);
  else if (b?.dataset.star) toggleStar(b);
  else if (b?.dataset.strokes) openStrokes(b.dataset.strokes);
  else if (b?.dataset.detail) openDetail(b.dataset.detail);
  else if (!b && q?.flip && e.target.closest('.card')) flip();
  else if (!b && e.target.closest('.cells')) sayWord(q.w);
};
$('controls').onsubmit = e => { e.preventDefault(); answerPinyin(); };

$('strokesChars').onclick = e => { const b = e.target.closest('button'); if (b && dlg.chars && typeof STROKES !== 'undefined') pickChar(+b.dataset.i); };
$('strokesPlay').onclick = playStrokes;
$('strokesTry').onclick = tryStrokes;
$('strokesSteps').onclick = $('strokesPad').onclick = pickStep;
$('strokesClose').onclick = () => $('strokes').close();
$('strokes').onclose = () => { stopSteps(); dlg.writer?.cancelQuiz(); dlg = {}; };

$('export').onclick = exportData;
$('import').onclick = () => $('file').click();
$('file').onchange = async e => { if (e.target.files[0]) await importData(e.target.files[0]); e.target.value = ''; };
$('reset').onclick = () => {
  if (!confirm((store.uid ? `${tr('Tiến độ trong tài khoản cũng sẽ bị xóa.')} ` : '') + tr('Xóa toàn bộ tiến độ, dấu sao, lịch học và kỷ lục trò chơi? Không thể khôi phục, hãy xuất file trước nếu cần.'))) return;
  Object.assign(store, EMPTY());
  localStorage.removeItem(DAILY_KEY);
  localStorage.removeItem(MINE_KEY);
  dropSit();
  if (store.uid) store.reset = Date.now(); // để máy khác cũng xóa, không trộn lại bản cũ
  save();
  syncIfNeeded();
  renderStats();
};

document.addEventListener('keydown', e => {
  if (view !== 'study' || document.querySelector('dialog[open]') || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
  if (e.target.closest('input')) return;
  const onButton = e.target.closest('button'); // để nút đang được chọn tự xử lý Space, Enter
  if (e.key === ' ' || e.key === 'Enter') {
    if (onButton) return;
    if (q.answered) { e.preventDefault(); act('next'); }
    else if (q.flip && e.key === ' ') { e.preventDefault(); flip(); }
  }
  else if (e.key.toLowerCase() === 's') { if (q.canHear) sayWord(q.w); }
  else if (e.key.toLowerCase() === 'z') undo();
  else if (/^[1-5]$/.test(e.key) && !q.answered) {
    const n = +e.key;
    if (q.flip && q.seen && n <= 2) grade(n === 2);
    else if (q.mode === 'quiz' && n <= 4) act('option', n - 1);
    else if (q.mode === 'tone') act('tone', n);
  }
});
// Các hộp có thể chồng lên nhau: cách viết nằm trên chi tiết từ, chi tiết từ nằm trên bộ thủ
function closeTop() {
  if (!$('strokes').open && $('detail').open) return detailBack();
  const top = ['strokes', 'radical'].find(id => $(id).open);
  if (top) $(top).close();
  else document.querySelectorAll('dialog[open]').forEach(d => d.close());
}
addEventListener('popstate', e => {
  // Đang mở hộp thoại thì nút Back chỉ đóng hộp thoại, vẫn ở màn hiện tại
  if (document.querySelector('dialog[open]')) {
    closeTop();
    try { history.pushState({ view }, '', TABS.includes(view) ? `#${view}` : location.hash); } catch {}
    return;
  }
  const name = e.state?.view || location.hash.slice(1);
  show(TABS.includes(name) ? name : 'home', true);
});
initGames();
initCommunity();
initPwa();
initPush();
initRadicals();
initDetail();
initSetup();
initEffects();
initTheme();
initMilestones();
initDashboard();
initGoal();
initRead();
initHard();
initExam();
initCompose();
initTalk();
initMine();
initRescue();
initScenes();
initQuick();
initLesson();
initPractice();
show(TABS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home');
initAccount();
