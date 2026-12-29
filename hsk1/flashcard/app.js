const $ = id => document.getElementById(id);
// Gộp dữ liệu của words.js (HSK 1), words2.js (HSK 2, từ chuẩn cũ) và words3.js (HSK 3). Cấp 9 là từ không còn trong chuẩn mới
const LEVELS = { 1: TOPICS_1, 2: TOPICS_2, 3: TOPICS_3, 9: TOPICS_OLD };
const WORDS = Object.entries(LEVELS).flatMap(([level, topics]) => Object.entries(topics).flatMap(([topic, text]) =>
  text.trim().split('\n').map(line => {
    const [hanzi, pinyin, meaning, ex, exPinyin, exMeaning] = line.trim().split('|');
    const senses = meaning.replace(/\(.*?\)/g, '').split(/[,;]/).map(s => s.trim()).filter(Boolean);
    return { hanzi, pinyin, meaning, senses, ex, exPinyin, exMeaning, topic, level: +level };
  })));
// Hai từ có chung một nghĩa (那里/那儿, 学/学习) thì không được cùng làm đáp án
const sameSense = (a, b) => a.senses.some(s => b.senses.includes(s));
const KEY = 'hsk1-flashcard';
const DAYS = [0, 1, 2, 4, 7, 15]; // số ngày chờ theo cấp nhớ 0..5
const KNOWN = 4;                  // từ cấp này trở lên coi là đã thuộc
const HARD = 2;                   // sai từ số lượt này trở lên là "hay sai"
const WEEKS = 18;                 // số tuần trên lịch nhiệt

// ---------- Lưu trữ ----------
// cards: {từ: {level, due, t}}, stars: {từ: lúc đánh dấu, số âm là lúc bỏ dấu}, miss: {từ: {n: số lượt sai, t}}, log: {ngày: số lượt}, best: {trò chơi: kỷ lục}
const EMPTY = () => ({ cards: {}, stars: {}, miss: {}, log: {}, best: {} });
const missOf = v => typeof v === 'number' ? { n: v, t: 0 } : v; // bản cũ chỉ lưu con số
let store = { ...EMPTY(), topic: '*1', mode: 'zh', limit: '10' };
try { store = { ...store, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
for (const h in store.miss) store.miss[h] = missOf(store.miss[h]);
let changes = 0; // đếm thay đổi về tiến độ, để biết khi nào cần đồng bộ
// progress = false khi chỉ đổi cài đặt
function save(progress = true) {
  if (progress) { changes++; store.dirty = true; }
  try { localStorage.setItem(KEY, JSON.stringify(store)); }
  catch { note('Trình duyệt không cho lưu, tiến độ sẽ mất khi đóng trang.'); }
}
// Ngày lịch theo giờ địa phương, dạng số nguyên
function today() {
  const d = new Date();
  return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
}
const dateText = (day, opt = { weekday: 'long', day: 'numeric', month: 'numeric' }) =>
  new Date(day * 864e5).toLocaleDateString('vi-VN', { ...opt, timeZone: 'UTC' });

// ---------- Tiện ích ----------
function note(text) {
  $('note').textContent = text;
  $('note').hidden = false;
  clearTimeout(note.timer);
  note.timer = setTimeout(() => $('note').hidden = true, 5000);
}
function shuffle(a) {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const byHanzi = new Map(WORDS.map(w => [w.hanzi, w]));

const synth = window.speechSynthesis;
synth?.getVoices(); // kích hoạt tải danh sách giọng
function speak(text) {
  if (!synth) return note('Trình duyệt này không hỗ trợ phát âm.');
  const voices = synth.getVoices();
  const zh = voices.filter(v => /^(zh|cmn)/i.test(v.lang));
  if (voices.length && !zh.length) return note('Máy chưa có giọng đọc tiếng Trung. Hãy cài thêm giọng này trong cài đặt hệ thống.');
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'zh-CN';
  u.rate = 0.8;
  const voice = zh.find(v => /CN|Hans/i.test(v.lang)) || zh[0];
  if (voice) u.voice = voice;
  synth.cancel();
  synth.speak(u);
}

// Phát âm một từ: dùng bản thu giọng người nếu có, không thì dùng giọng đọc của máy
const sound = new Audio();
const audioName = w => syllables(w.pinyin).map(s => s.text.replace('ü', 'v') + s.tone).join('');
const hasAudio = w => AUDIO.has(audioName(w));
let turn = 0; // tăng mỗi lần dừng, để chuỗi bản thu đang phát tự ngừng
function stopSound() {
  turn++;
  synth?.cancel();
  sound.pause();
}
function sayWord(w) {
  stopSound();
  if (!hasAudio(w)) return speak(w.hanzi);
  sound.src = `audio/${audioName(w)}.mp3`;
  sound.play().catch(e => {
    // AbortError: đã chuyển sang từ khác. NotAllowedError: trình duyệt chặn tự phát, bấm nút nghe là được.
    if (!['AbortError', 'NotAllowedError'].includes(e.name)) speak(w.hanzi);
  });
}

// ---------- Pinyin ----------
const TONE_OF = { '\u0304': 1, '\u0301': 2, '\u030c': 3, '\u0300': 4 };
const SYLLABLE = /(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(?:iang|iong|uang|ang|eng|ing|ong|ian|iao|uai|uan|ai|ei|ao|ou|an|en|in|un|ia|ie|iu|ua|ue|ui|uo|er|a|e|i|o|u)r?(?![aeiou])/g;
// "xièxie" -> [{text: 'xie', tone: 4}, {text: 'xie', tone: 5}], thanh 5 là thanh nhẹ
function syllables(pinyin) {
  return pinyin.toLowerCase().normalize('NFC').split(/[\s']+/).flatMap(part =>
    [...plain(part).matchAll(SYLLABLE)].map(m => {
      const marked = part.slice(m.index, m.index + m[0].length);
      const tone = [...marked.normalize('NFD')].map(c => TONE_OF[c]).find(Boolean) || 5;
      return { text: marked.normalize('NFD').replace(/[\u0304\u0301\u030c\u0300]/g, '').normalize('NFC'), tone };
    }));
}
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
  writerReady ??= Promise.all([loadScript('vendor/hanzi-writer.min.js'), loadScript('vendor/strokes.js')])
    .catch(e => { writerReady = null; throw e; });
  return writerReady;
}
const color = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
function makeWriter(el, char, onError) {
  el.innerHTML = '';
  return HanziWriter.create(el, char, {
    width: 240, height: 240, padding: 12, showCharacter: false, showOutline: false,
    strokeColor: color('--ink'), outlineColor: color('--line'), drawingColor: color('--ink'),
    highlightColor: color('--grid'), drawingWidth: 14, strokeAnimationSpeed: 1.2, delayBetweenStrokes: 250,
    // Từ bạn tự thêm có thể chưa có trong strokes.js, khi đó tải từ mạng
    charDataLoader: (c, done, fail) => STROKES[c] ? done(STROKES[c])
      : fetch(`https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/${encodeURIComponent(c)}.json`)
          .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(done, fail),
    onLoadCharDataError: onError
  });
}
const NO_STROKES = 'Không tải được dữ liệu nét của chữ này.';

let dlg = {};
async function openStrokes(hanzi, title) {
  const w = byHanzi.get(hanzi);
  $('strokesTitle').textContent = title || `${w.pinyin}: ${w.meaning}`;
  $('strokesChars').innerHTML = [...hanzi].map((c, i) => `<button data-i="${i}">${c}</button>`).join('');
  $('strokesChars').hidden = [...hanzi].length < 2;
  $('strokesPad').innerHTML = '';
  $('strokesMsg').textContent = '';
  $('strokes').showModal();
  dlg = { chars: [...hanzi] };
  try { await loadWriter(); } catch { return $('strokesMsg').textContent = NO_STROKES; }
  if ($('strokes').open) pickChar(0);
}
function pickChar(i) {
  dlg.writer?.cancelQuiz();
  $('strokesChars').querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-pressed', i === j));
  dlg.writer = makeWriter($('strokesPad'), dlg.chars[i], () => $('strokesMsg').textContent = NO_STROKES);
  playStrokes();
}
function playStrokes() {
  if (!dlg.writer) return;
  dlg.writer.cancelQuiz();
  dlg.writer.showOutline();
  dlg.writer.animateCharacter();
  $('strokesMsg').textContent = 'Xem thứ tự nét';
}
function tryStrokes() {
  if (!dlg.writer) return;
  dlg.writer.showOutline();
  $('strokesMsg').textContent = 'Viết theo nét mờ';
  dlg.writer.quiz({
    showHintAfterMisses: 2,
    onComplete: r => $('strokesMsg').textContent = r.totalMistakes ? `Viết xong, sai ${r.totalMistakes} lần` : 'Viết đúng hết!'
  });
}

// ---------- Điều hướng ----------
let view;
const TABS = ['home', 'games', 'list', 'radicals', 'rank', 'stats-view'];
// Mỗi màn hình là một mục trong lịch sử, để nút Back của điện thoại quay về màn trước thay vì thoát app.
// Lượt học và ván chơi không giữ lại khi rời đi: màn kế tiếp thay thế chúng trong lịch sử.
function remember(name) {
  if (name === view) return;
  const method = !view || !TABS.includes(view) ? 'replaceState' : 'pushState';
  try { history[method]({ view: name }, '', TABS.includes(name) ? `#${name}` : location.hash || '#home'); } catch {}
}
function show(name, fromBack) {
  if (!fromBack) remember(name);
  view = name;
  for (const id of ['home', 'study', 'done', 'games', 'game', 'list', 'radicals', 'rank', 'stats-view']) $(id).hidden = id !== name;
  const tab = { study: 'home', done: 'home', game: 'games', radicals: 'list' }[name] || name;
  document.body.classList.toggle('playing', name === 'game' || name === 'study');
  document.querySelectorAll('nav button').forEach(b => b.toggleAttribute('aria-current', b.dataset.view === tab));
  if (name !== 'study') { stopSound(); session?.writer?.cancelQuiz(); session = null; }
  if (name !== 'game') stopGame();
  if (name === 'home') renderHome();
  if (name === 'games') renderGames();
  if (name === 'list') renderList();
  if (name === 'radicals') renderRadicals();
  if (name === 'rank') renderRank();
  if (name === 'stats-view') renderStats();
  if (name !== 'study' && name !== 'game') syncIfNeeded();
  scrollTo(0, 0);
}

// ---------- Trang chính ----------
const isStar = w => store.stars[w.hanzi] > 0;
const isHard = w => (store.miss[w.hanzi]?.n || 0) >= HARD;
// Phạm vi từ: '*1' cả HSK 1 (tương tự '*2', '*3'), '*9' từ chuẩn cũ, '*all', '*star', '*hard', '1:Tên chủ đề' hoặc 'r:口' (bộ thủ)
const inScope = scope => ({ '*all': () => true, '*star': isStar, '*hard': isHard })[scope] ||
  (scope.startsWith('r:') ? w => hasRadical(w, radicalOf(scope.slice(2))) : scope[0] === '*' ? w => w.level === +scope[1] : w => `${w.level}:${w.topic}` === scope);
const inTopic = () => WORDS.filter(inScope(store.topic));
const card = w => store.cards[w.hanzi];
const isDue = w => card(w) && card(w).due <= today();

function topicOptions(mine) {
  const opt = (value, label) => `<option value="${value.replace('&', '&amp;')}">${label.replace('&', '&amp;')} (${WORDS.filter(inScope(value)).length})</option>`;
  return opt('*all', 'Tất cả từ') +
    (mine ? `<optgroup label="Của bạn">${opt('*star', 'Từ đánh dấu sao')}${opt('*hard', 'Từ hay sai')}</optgroup>` : '') +
    Object.entries(LEVELS).map(([n, topics]) => n === '9' ? `<optgroup label="Ngoài chuẩn mới">${opt('*9', 'Từ của chuẩn cũ')}</optgroup>` : `<optgroup label="HSK ${n}">${opt(`*${n}`, `Toàn bộ HSK ${n}`)}${
      Object.keys(topics).map(t => opt(`${n}:${t}`, t)).join('')}</optgroup>`).join('') +
    `<optgroup label="Theo bộ thủ">${RADICALS.map(r => opt(`r:${r.char}`, `${r.char} ${r.name}`)).join('')}</optgroup>`;
}
function renderTopics() {
  $('gameTopic').innerHTML = topicOptions(true);
  $('gameTopic').value = store.topic;
}
// Cấp tiếp theo khi đang chọn cả một cấp HSK, hết cấp thì trả về 0
const nextLevel = () => { const n = /^\*[1-8]$/.test(store.topic) ? +store.topic[1] + 1 : 0; return LEVELS[n] && n < 9 ? n : 0; };
function renderHome() {
  renderSummary();
  const words = inTopic();
  const seen = words.filter(card);
  const known = seen.filter(w => card(w).level >= KNOWN).length;
  const due = words.filter(isDue).length;
  const fresh = Math.min(words.length - seen.length, +store.limit);
  const pct = n => (words.length ? n / words.length * 100 : 0) + '%';
  $('barKnown').style.width = pct(known);
  $('barLearning').style.width = pct(seen.length - known);
  $('stats').innerHTML = `<span>${known} đã thuộc</span><span>${seen.length - known} đang học</span><span>${words.length - seen.length} chưa học</span>`;
  $('headline').textContent = !words.length
    ? (store.topic === '*star' ? 'Chưa có từ nào được đánh dấu sao' : `Chưa có từ nào sai từ ${HARD} lượt trở lên`)
    : due + fresh
      ? 'Hôm nay: ' + [due && `${due} từ cần ôn`, fresh && `${fresh} từ mới`].filter(Boolean).join(', ')
      : 'Hôm nay không còn từ nào cần ôn';
  $('start').textContent = `Học ${due + fresh} từ`;
  $('start').hidden = !(due + fresh);
  // Mô tả của các cách học khác
  $('freeNote').textContent = `${scopeName(store.topic)}, ${words.length} từ`;
  $('radicalNote').textContent = `${RADICALS.length} bộ, nhớ mặt chữ theo nhóm`;
  renderPushNote();
  $('free').parentElement.hidden = !words.length;
  $('heroPlay').hidden = due + fresh > 0;
  $('heroSub').textContent = Object.keys(store.cards).length ? '' : 'Lật thẻ rồi tự chấm đã nhớ hay chưa. App sẽ nhắc bạn ôn đúng lúc.';
  const higher = nextLevel(), passed = higher && seen.length === words.length && !due;
  $('heroNext').hidden = !passed;
  if (passed) $('heroPlay').hidden = true;
  if (passed) $('heroNext').textContent = `Bắt đầu HSK ${higher}`;
  if (passed) $('heroSub').textContent = `Bạn đã học qua hết từ HSK ${higher - 1}. Có thể bắt đầu HSK ${higher}.`;
  // Chữ minh họa: từ sắp gặp trong lượt này
  const next = words.find(isDue) || words.find(w => !card(w)) || words[0] || WORDS[0];
  $('heroWord').innerHTML = cellsOf(next);
  renderWeek();
}

// Chuỗi ngày học. Hôm nay chưa học thì chuỗi vẫn còn, tính đến hôm qua.
// Cứ học đủ 7 ngày trong chuỗi thì được 1 khiên, giữ tối đa 2. Nghỉ một ngày thì tự dùng 1 khiên và chuỗi không mất.
// Tính lại từ lịch học mỗi lần, nên không cần lưu thêm và đồng bộ giữa các máy luôn đúng.
const SHIELD_EVERY = 7, SHIELD_MAX = 2;
function streakInfo() {
  const now = today(), days = Object.keys(store.log).map(Number).filter(d => d <= now && store.log[d]);
  let n = 0, shields = 0, saved = new Set();
  for (let d = Math.max(Math.min(now, ...days), now - 3650); d <= now; d++) {
    if (store.log[d]) { if (++n % SHIELD_EVERY === 0) shields = Math.min(SHIELD_MAX, shields + 1); }
    else if (d === now) break;
    else if (n && shields) { shields--; saved.add(d); }
    else n = 0;
  }
  return { n, shields, saved };
}
const SHIELD = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 4.500-3 8-7 10-4-2-7-5.500-7-10V6z"/></svg>';
function renderWeek() {
  const now = today(), monday = now - (now + 3) % 7;
  const { n: streak, shields, saved } = streakInfo();
  let html = '', days = 0, kept = 0;
  ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].forEach((label, i) => {
    const on = !!store.log[monday + i];
    const shield = saved.has(monday + i);
    if (on) days++;
    if (shield) kept++;
    html += `<span class="${on ? 'on' : shield ? 'kept' : ''} ${monday + i === now ? 'now' : ''}"><i>${on ? '✓' : shield ? SHIELD : ''}</i>${label}</span>`;
  });
  $('week').innerHTML = html;
  $('week').setAttribute('aria-label', `Tuần này đã học ${days} ngày${kept ? `, khiên giữ chuỗi ${kept} ngày` : ''}`);
  $('heroStreak').textContent = !streak ? 'Học hôm nay để bắt đầu chuỗi ngày.'
    : store.log[now] ? `Chuỗi ${streak} ngày. Hôm nay bạn đã học ${store.log[now]} lượt.` : `Chuỗi ${streak} ngày. ${saved.has(now - 1) ? 'Khiên đã giữ chuỗi cho ngày hôm qua. ' : ''}${shields ? 'Hãy học hôm nay nhé.' : 'Học hôm nay để giữ chuỗi.'}`;
  if (shields) $('heroStreak').textContent += ` Bạn có ${shields} khiên.`;
}

// ---------- Lượt học ----------
const FLIP = ['zh', 'vi', 'audio'];
const KEYS = {
  flip: 'Phím tắt: Space lật thẻ, 1 chưa nhớ, 2 đã nhớ, S nghe, Z hoàn tác',
  quiz: 'Phím tắt: 1 đến 4 chọn đáp án, Enter tiếp tục',
  pinyin: 'Phím tắt: Enter kiểm tra và tiếp tục',
  tone: 'Phím tắt: 1 đến 4 chọn thanh, 5 thanh nhẹ, S nghe lại, Enter tiếp tục',
  write: 'Vẽ từng nét bằng chuột. Enter tiếp tục sau khi viết xong'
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
const cellsOf = w => `<div class="cells zh" lang="zh-CN">${[...w.hanzi].map(c => `<span>${c}</span>`).join('')}</div>`;
const starButton = w => `<button class="icon star" data-star="${w.hanzi}" aria-pressed="${isStar(w)}" aria-label="Đánh dấu sao ${w.pinyin}">${isStar(w) ? '★' : '☆'}</button>`;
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
// list: chỉ ôn tự do các từ này
function start(free, list) {
  const words = list || inTopic();
  const queue = free ? shuffle(words) : [
    ...shuffle(words.filter(isDue)),
    ...words.filter(w => !card(w)).slice(0, +store.limit)
  ];
  if (!queue.length) return;
  session = { queue, free, total: queue.length, missed: new Set(), past: [] };
  lastSession = null;
  show('study');
  renderCard();
}

function renderCard() {
  session.writer?.cancelQuiz();
  session.writer = null;
  const w = session.queue[0], mode = store.mode;
  q = { w, mode, flip: FLIP.includes(mode), flipped: false, answered: false, canHear: ['zh', 'audio', 'tone'].includes(mode) };
  const front = {
    zh: () => cellsOf(w),
    vi: () => `<p class="meaning">${w.meaning}</p>`,
    audio: () => '<p class="muted">Nghe và đoán từ</p><button class="btn" data-say="hanzi">Nghe lại</button>',
    quiz: () => {
      q.toMeaning = Math.random() < 0.5;
      const others = [...shuffle(WORDS.filter(x => x.topic === w.topic && x.level === w.level)), ...shuffle(WORDS.filter(x => x.level === w.level))];
      q.options = [w];
      for (const x of others) {
        if (q.options.length === 4) break;
        if (q.options.every(o => o.hanzi !== x.hanzi && !sameSense(o, x))) q.options.push(x);
      }
      q.options = shuffle(q.options);
      return q.toMeaning ? `<p class="muted">Từ này nghĩa là gì?</p>${cellsOf(w)}` : `<p class="muted">Chọn từ có nghĩa</p><p class="meaning">${w.meaning}</p>`;
    },
    pinyin: () => `<p class="muted">Từ này đọc thế nào?</p>${cellsOf(w)}<p>${w.meaning}</p>`,
    tone: () => {
      q.syl = syllables(w.pinyin);
      q.picks = q.syl.map(() => 0);
      q.active = 0;
      return `<p class="muted">Chọn thanh điệu cho từng âm</p>${cellsOf(w)}<div class="slots" id="slots"></div><button class="say" data-say="hanzi">Nghe lại</button>`;
    },
    write: () => `<p class="meaning">${w.meaning}</p><p>${w.pinyin}</p><p class="muted" id="writeStep" role="status">Đang tải…</p><div class="pad" id="pad"></div>`
  }[mode]();
  // Tạo thẻ mới mỗi lần để đáp án không lộ ra trong lúc lật ngược về
  $('cardBox').innerHTML = `
    <div class="card ${q.flip ? '' : 'exercise'}"><div class="inner">
      <div class="face front">${front}</div>
      <div class="face back" inert>
        ${starButton(w)}
        ${cellsOf(w)}
        <p class="pinyin">${w.pinyin}</p>
        <p class="meaning">${w.meaning}</p>
        <div class="tools trio">
          <button class="say" data-say="hanzi">${icon('sound')}Nghe từ</button>
          <button class="say" data-strokes="${w.hanzi}">${icon('pen')}Cách viết</button>
          <button class="say" data-detail="${w.hanzi}">${icon('info')}Chi tiết</button>
        </div>
        <div class="ex">
          <p class="zh" lang="zh-CN">${w.ex}</p>
          <p>${w.exPinyin}</p>
          <p class="muted">${w.exMeaning}</p>
          <button class="link" data-say="ex">${icon('sound')}Nghe câu</button>
          <button class="link" data-report="${w.hanzi}">${icon('flag')}Báo lỗi từ này</button>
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
  const skip = '<button class="link wide" data-act="skip">Không biết, xem đáp án</button>';
  $('controls').innerHTML = q.answered
    ? `<p class="verdict ${q.ok ? 'ok' : 'bad'}" role="status">${q.verdict}</p>
       <button class="btn primary wide" id="next" data-act="next">Tiếp tục</button>
       <button class="link wide" data-act="override">${q.ok ? 'Tính là chưa nhớ' : 'Tính là đã nhớ'}</button>`
    : {
      flip: () => q.seen
        ? '<button class="btn again" data-act="bad">Chưa nhớ</button><button class="btn primary" data-act="good">Đã nhớ</button>'
        : '<button class="btn primary wide" data-act="flip">Lật thẻ</button>',
      quiz: () => `<div class="options">${q.options.map((o, i) =>
        `<button class="btn" data-act="option" data-i="${i}">${q.toMeaning ? o.meaning : `<span class="zh" lang="zh-CN">${o.hanzi}</span>`}</button>`).join('')}</div>${skip}`,
      pinyin: () => `<form class="typing" id="typing">
          <input id="typed" aria-label="Pinyin" placeholder="Ví dụ: ni3hao3" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">
          <button class="btn primary">Kiểm tra</button>
        </form>
        <p class="wide muted">Thanh điệu không bắt buộc, ghi bằng số 1 đến 4. Gõ ü là v. Nhớ tắt bộ gõ tiếng Việt.</p>${skip}`,
      tone: () => `<div class="tones">${[['ā', 'Thanh 1'], ['á', 'Thanh 2'], ['ǎ', 'Thanh 3'], ['à', 'Thanh 4'], ['a', 'Nhẹ']].map(([a, name], i) =>
        `<button class="btn" data-act="tone" data-i="${i + 1}"><b>${a}</b><small>${name}</small></button>`).join('')}</div>${skip}`,
      write: () => `<button class="btn wide" data-act="outline">Hiện nét mờ</button>${skip}`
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
  answer(o === q.w, o === q.w ? 'Đúng!' : `Chưa đúng. Bạn chọn ${o.hanzi} (${o.pinyin}): ${o.meaning}`);
}
function answerPinyin() {
  const typed = $('typed').value.trim();
  if (!typed) return;
  const r = checkPinyin(typed, q.w.pinyin);
  const verdict = document.createElement('span');
  verdict.textContent = {
    ok: 'Đúng cả thanh điệu!',
    noTone: 'Đúng! Xem lại thanh điệu ở trên.',
    wrongTone: `Đúng chữ nhưng sai thanh điệu. Bạn gõ: ${typed}`,
    wrong: `Chưa đúng. Bạn gõ: ${typed}`
  }[r];
  answer(r === 'ok' || r === 'noTone', verdict.innerHTML);
}

const MARK = ['', 'ˉ', 'ˊ', 'ˇ', 'ˋ', '·'];
function renderSlots() {
  $('slots').innerHTML = q.syl.map((s, i) =>
    `<button data-act="slot" data-i="${i}" ${i === q.active ? 'aria-current="true"' : ''} aria-label="${s.text}, ${q.picks[i] ? 'đã chọn ' + (q.picks[i] === 5 ? 'thanh nhẹ' : 'thanh ' + q.picks[i]) : 'chưa chọn'}">${s.text} ${MARK[q.picks[i]] || '?'}</button>`).join('');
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
  const name = t => t === 5 ? 'nhẹ' : t;
  answer(ok, (ok ? 'Đúng!' : `Chưa đúng. Bạn chọn: ${q.picks.map(name).join(', ')}. Đáp án: ${right.map(name).join(', ')}.`) +
    (right.join() !== spoken.join() ? ' Hai thanh 3 liền nhau thì âm trước đọc thành thanh 2.' : ''));
}

async function startWriting() {
  const mine = q, chars = [...q.w.hanzi];
  let mistakes = 0;
  const fail = () => { if (q === mine && $('writeStep')) $('writeStep').textContent = NO_STROKES; };
  try { await loadWriter(); } catch { return fail(); }
  const next = i => {
    if (q !== mine || !session || q.answered) return;
    $('writeStep').textContent = chars.length > 1 ? `Viết chữ ${i + 1}/${chars.length}` : 'Viết chữ này';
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
          answer(ok, (mistakes ? `Viết xong, sai ${mistakes} lần.` : 'Viết đúng hết!') +
            (q.outline ? ' Đã dùng nét mờ nên tính là chưa nhớ.' : ok ? '' : ' Sai nhiều hơn 2 lần mỗi chữ nên tính là chưa nhớ.'));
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
    store.cards[h] = { level, due: today() + DAYS[level], t: Date.now() };
  }
  // Mỗi lượt chỉ tính sai một lần; nhớ ngay từ đầu thì giảm một lần sai
  if (!session.missed.has(h)) {
    const n = store.miss[h]?.n || 0;
    if (n || !ok) store.miss[h] = { n: Math.max(0, n + (ok ? -1 : 1)), t: Date.now() };
  }
  save();
  if (!ok) {
    session.missed.add(h);
    session.queue.splice(3, 0, w); // gặp lại sau 3 thẻ
  }
  if (session.queue.length) { renderCard(); return scrollTo(0, 0); }
  const { total, missed } = session;
  $('result').textContent = `Bạn đã học ${total} từ, nhớ ngay ${total - missed.size} từ.` +
    (missed.size ? ` Các từ cần chú ý: ${[...missed].join('、')}` : '');
  lastMissed = [...missed].map(h => byHanzi.get(h));
  const good = !missed.size;
  $('doneWord').innerHTML = cellsOf({ hanzi: good ? '棒' : '好' });
  $('doneTitle').textContent = good ? 'Tuyệt vời, nhớ hết!' : 'Xong lượt này!';
  const left = inTopic().some(w => isDue(w) || !card(w));
  $('doneMissed').hidden = good;
  $('doneMissed').textContent = `Ôn lại ${missed.size} từ sai`;
  $('doneMore').hidden = !good || !left;
  $('doneMore').textContent = 'Học tiếp';
  $('doneGuest').hidden = !!store.uid;
  lastSession = session;
  show('done');
}

function act(name, i) {
  ({
    flip, good: () => grade(true), bad: () => grade(false),
    next: () => grade(q.ok), override: () => grade(!q.ok),
    skip: () => answer(false, 'Xem đáp án ở trên, từ này sẽ quay lại.'),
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
function renderList() {
  const s = plain($('search').value.trim());
  const tight = s.replace(/\s/g, '');
  const [topic, state] = [inScope($('listTopic').value), STATES[$('listState').value]];
  const hanViet = matchHanViet($('search').value);
  const found = WORDS.filter(w => topic(w) && state(w)).filter(w => !s || w.hanzi.includes(s) || plain(w.meaning).includes(s) || hanViet(w) ||
    plain(w.pinyin).replace(/[\s']/g, '').includes(tight));
  $('found').textContent = found.length ? `${found.length} từ. Bấm vào từ để xem chi tiết.` : 'Không có từ nào khớp. Thử đổi bộ lọc, hoặc gõ pinyin không dấu như "pengyou", Hán Việt như "bằng hữu".';
  $('rows').innerHTML = found.map(w => {
    const c = card(w);
    const label = [c && (c.level >= KNOWN ? 'Đã thuộc' : 'Đang học'), isHard(w) && 'Hay sai'].filter(Boolean).join(', ');
    return `<li><button class="open zh" lang="zh-CN" data-detail="${w.hanzi}">${w.hanzi}<span class="sr" lang="vi"> xem chi tiết</span></button>
      <div data-detail="${w.hanzi}"><div>${w.pinyin} <span class="hv">${hanVietOf(w)}</span></div><div class="muted">${w.meaning}</div><div class="state">${label}</div></div>
      ${starButton(w)}
      <button class="icon" data-word="${w.hanzi}" aria-label="Nghe ${w.pinyin}">${SPEAKER}</button></li>`;
  }).join('');
}

// ---------- Tiến độ ----------
function renderStats() {
  renderAccount();
  const now = today(), log = store.log;
  const { n: streak, shields, saved } = streakInfo();
  $('streak').textContent = streak ? `Chuỗi ${streak} ngày học liên tiếp` : 'Chưa có chuỗi ngày học';
  $('streakNote').textContent = log[now] ? `Hôm nay bạn đã học ${log[now]} lượt.`
    : streak ? 'Học 1 thẻ hoặc chơi 1 ván hôm nay để giữ chuỗi.' : 'Học 1 thẻ hoặc chơi 1 ván hôm nay để bắt đầu.';
  const wait = SHIELD_EVERY - streak % SHIELD_EVERY;
  $('shieldNote').innerHTML = `${SHIELD}<span><b>${shields} khiên giữ chuỗi.</b> Nghỉ một ngày thì khiên tự giữ chuỗi cho bạn. ${shields < SHIELD_MAX ? `Học thêm ${wait} ngày để nhận 1 khiên.` : `Bạn đã có số khiên tối đa.`}</span>`;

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
  $('heat').setAttribute('aria-label', `Lịch học ${WEEKS} tuần gần nhất, có học ${active} ngày. Chi tiết ở bảng bên dưới.`);
  $('heatTable').innerHTML = table || '<tr><td colspan="2">Chưa có dữ liệu</td></tr>';
  const range = `Từ ${dateText(first, { day: 'numeric', month: 'numeric' })} đến hôm nay`;
  $('heatInfo').textContent = range;
  const info = e => {
    const d = e.target.dataset.day;
    $('heatInfo').textContent = d ? `${dateText(+d)}: ${saved.has(+d) ? 'nghỉ, khiên đã giữ chuỗi' : `${log[d] || 0} lượt`}` : range;
  };
  $('heat').onmouseover = $('heat').onclick = info;
  $('heat').onmouseleave = () => $('heatInfo').textContent = range;
}

function exportData() {
  const { cards, stars, miss, log, best } = store;
  const blob = new Blob([JSON.stringify({ app: KEY, version: 1, cards, stars, miss, log, best })], { type: 'application/json' });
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
    store.cards[h] = { level: c.level, due: c.due, t };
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
  for (const [id, n] of Object.entries(data.best || {})) if (Object.hasOwn(GAMES, id) && Number.isFinite(n) && n > 0 && isBetter(id, n)) store.best[id] = n;
  return changed;
}

async function importData(file) {
  let data;
  try { data = JSON.parse(await file.text()); } catch {}
  if (data?.app !== KEY) return note('File này không phải file tiến độ của app.');
  const changed = mergeData(data);
  save();
  renderStats();
  note(`Đã nhập xong, cập nhật ${changed} từ.`);
}

// ---------- Sự kiện ----------
// Bản cũ chỉ có HSK 1 nên lưu tên chủ đề không kèm cấp
if (store.topic in TOPICS_1) store.topic = `1:${store.topic}`;
if (!SCOPES[store.topic] && !WORDS.some(inScope(store.topic || '*'))) store.topic = '*1';
$('listTopic').innerHTML = topicOptions(false);
$('listTopic').onchange = $('listState').onchange = () => renderList();
document.querySelectorAll('nav button').forEach(b => b.onclick = () => show(b.dataset.view));
$('start').onclick = () => start(false);
$('free').onclick = () => start(true);
$('undo').onclick = undo;
$('doneUndo').onclick = undoLast;
$('heroNext').onclick = () => { store.topic = `*${nextLevel()}`; save(false); start(false); };
$('doneMissed').onclick = () => start(true, lastMissed);
$('doneMore').onclick = () => start(false);
$('donePlay').onclick = $('heroPlay').onclick = () => show('games');
$('doneSignup').onclick = () => openForm('signup');
$('quit').onclick = $('toHome').onclick = () => show('home');
$('search').oninput = renderList;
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
};
$('controls').onsubmit = e => { e.preventDefault(); answerPinyin(); };

$('strokesChars').onclick = e => { const b = e.target.closest('button'); if (b && dlg.writer) pickChar(+b.dataset.i); };
$('strokesPlay').onclick = playStrokes;
$('strokesTry').onclick = tryStrokes;
$('strokesClose').onclick = () => $('strokes').close();
$('strokes').onclose = () => { dlg.writer?.cancelQuiz(); dlg = {}; };

$('export').onclick = exportData;
$('import').onclick = () => $('file').click();
$('file').onchange = async e => { if (e.target.files[0]) await importData(e.target.files[0]); e.target.value = ''; };
$('reset').onclick = () => {
  if (!confirm((store.uid ? 'Tiến độ trong tài khoản cũng sẽ bị xóa. ' : '') + 'Xóa toàn bộ tiến độ, dấu sao, lịch học và kỷ lục trò chơi? Không thể khôi phục, hãy xuất file trước nếu cần.')) return;
  Object.assign(store, EMPTY());
  localStorage.removeItem(DAILY_KEY);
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
show(TABS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home');
initAccount();
