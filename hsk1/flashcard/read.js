// Đọc đoạn ngắn: danh sách bài, màn hình đọc, và câu hỏi cuối bài. Nội dung nằm ở stories.js.
// store.read: {id: {n: số câu đúng cao nhất, t}}. File này chỉ khai báo, app.js gọi initRead().
const LEARN_MAX = 10; // số từ mới nhiều nhất khi học từ của bài
const storyOf = id => STORIES.find(s => s.id === id);
const storyEn = s => EN && typeof STORIES_EN !== 'undefined' ? STORIES_EN[s.id] : null;
const titleOf = s => storyEn(s)?.title || s.vi;

// "爸爸 是 医生。" -> [{word, before, after}], word là từ trong WORDS hoặc từ thêm của bài {hanzi, pinyin, meaning, extra}
const extraOf = s => new Map((s.extra || '').split('\n').filter(Boolean).map(line => { const [hanzi, pinyin, meaning] = line.split('|'); return [hanzi, { hanzi, pinyin, meaning: storyEn(s)?.extra[hanzi] || meaning, extra: true }]; }));
function tokens(s, text) {
  const extra = extraOf(s), list = text.trim().split(/\s+/).map(t => {
    const [, before, hanzi, after] = /^([“]*)(.+?)([”，。！？、：]*)$/.exec(t);
    return { word: extra.get(hanzi) || byHanzi.get(hanzi), hanzi, before, after };
  });
  return list.map((t, i) => ({ ...t, pinyin: reading(list, i) }));
}
// Cách đọc trong câu: 不 và 一 đổi thanh theo chữ sau, 个 đọc nhẹ. Giống cách ghi pinyin của các câu ví dụ
function reading(list, i) {
  const { hanzi, word, after } = list[i], prev = list[i - 1]?.hanzi, next = after ? null : list[i + 1];
  const tone = next?.word && (next.hanzi === '个' ? 4 : syllables(next.word.pinyin)[0].tone);
  if (hanzi === '个') return 'ge';
  if (hanzi === '不' && tone === 4) return 'bú';
  if (hanzi === '一' && tone && !/^(第|星期|[一二三四五六七八九十])$/.test(prev || '') && !/^[月号]$/.test(next.hanzi)) return tone === 4 ? 'yí' : 'yì';
  return word?.pinyin || '';
}
// Các bài đã tách sẵn: sentences [{list, vi, para}], asks [{list, vi, options, from}]
const parsed = new Map();
function parseStory(s) {
  if (parsed.has(s.id)) return parsed.get(s.id);
  const en = storyEn(s), left = { text: [...en?.text || []], ask: [...en?.ask || []] }; // bản dịch tiếng Anh, theo đúng thứ tự câu
  const sentences = [], asks = [];
  s.text.trim().split(/\n\s*\n/).forEach((part, para) => part.trim().split('\n').forEach(line => {
    const [zh, vi] = line.split('|');
    sentences.push({ list: tokens(s, zh), vi: left.text.shift() || vi, para });
  }));
  for (const line of s.ask.trim().split('\n')) {
    const [zh, vi, options, from] = line.split('|');
    asks.push({ list: tokens(s, zh), vi: left.ask.shift() || vi, options: options.split(' / ').map(o => tokens(s, o)), from: from - 1 });
  }
  const words = [...new Set(sentences.flatMap(x => x.list.map(t => t.word)))].filter(w => w && !w.extra);
  const out = { title: tokens(s, s.title), sentences, asks, words };
  parsed.set(s.id, out);
  return out;
}
// Kiểm tra nội dung khi sửa stories.js: gõ storyErrors() trong Console. Danh sách rỗng là đúng hết
const storyErrors = () => STORIES.flatMap(s => {
  const p = parseStory(s), bad = [p.title, ...p.sentences.map(x => x.list), ...p.asks.flatMap(a => [a.list, ...a.options])].flat().filter(t => !t.word || !t.word.extra && t.word.level > s.level).map(t => t.hanzi);
  const shape = p.sentences.some(x => !x.vi) || p.asks.some(a => a.options.length !== 3 || !p.sentences[a.from]);
  return bad.length || shape ? [`${s.id}: ${bad.join(' ')}${shape ? ' thiếu bản dịch, đáp án hoặc số câu' : ''}`] : [];
});

const textOf = list => list.map(t => t.before + t.hanzi + t.after).join('');
// Các bản thu của câu, dùng khi máy không có giọng tiếng Trung
function clipsFor(list) {
  const name = syl => syl.map(x => x.text.replace('ü', 'v') + x.tone).join('');
  const out = list.flatMap(t => {
    for (const p of [t.pinyin, t.word.pinyin]) {
      const syl = syllables(p);
      if (AUDIO.has(name(syl))) return [name(syl)];
      if (syl.every(x => AUDIO.has(name([x])))) return syl.map(x => name([x]));
    }
    return [null];
  });
  return out.every(Boolean) ? out : null;
}

// ---------- Danh sách bài ----------
function renderStories() {
  $('storyList').innerHTML = HSK.map(level => `<h3>HSK ${level}</h3><ul class="stories">${STORIES.filter(s => s.level === level).map(s => {
    const { words, asks } = parseStory(s), seen = words.filter(card).length, done = store.read[s.id];
    return `<li><button data-story="${s.id}"><span class="emblem zh" lang="zh-CN">${s.char}</span>
      <b class="zh" lang="zh-CN">${s.title.replace(/ /g, '')}</b><span>${titleOf(s)}</span>
      <span class="muted">${done ? tr`Đã đọc, đúng ${done.n}/${asks.length} câu` : tr`Đã học ${seen}/${words.length} từ của bài`}</span></button></li>`;
  }).join('')}</ul>`).join('');
}
const readNote = () => { const n = STORIES.filter(s => store.read[s.id]).length; return n ? tr`Đã đọc ${n}/${STORIES.length} bài` : tr`${STORIES.length} bài viết bằng từ HSK 1 đến 3`; };

// ---------- Màn hình đọc ----------
let tale = null; // bài đang đọc: {s, p, right, left, at: câu đang chọn, playing}
const sameTale = t => tale === t && view === 'story';
const rubyOf = t => `<ruby>${t.hanzi}<rt>${t.pinyin}</rt></ruby>`;
const plainWords = list => list.map(t => t.before + rubyOf(t) + t.after).join('');
// Dấu câu đi liền với từ để không bị rớt xuống đầu dòng
const tapWords = (list, at) => list.map((t, i) => `<span class="nb">${t.before}<button class="w${t.fresh ? ' fresh' : ''}" data-at="${at}" data-i="${i}">${rubyOf(t)}</button>${t.after}</span>`).join('<wbr>');

function openStory(id) {
  const s = storyOf(id), p = parseStory(s);
  tale = { s, p, right: 0, left: p.asks.length };
  show('story');
  const fresh = new Set(p.words.filter(w => !card(w)));
  // Người mới chưa học từ nào thì không gạch chân, vì gần như cả bài sẽ bị gạch
  const mark = fresh.size <= p.words.length / 2 ? fresh : new Set();
  let html = '', para = 0;
  p.sentences.forEach((x, n) => {
    if (x.para !== para) { html += '</p><p>'; para = x.para; }
    html += `<span class="sen" data-line="${n}">${tapWords(x.list.map(t => ({ ...t, fresh: mark.has(t.word) })), n)}<span class="vi" lang="${LANG}">${x.vi}</span></span>`;
  });
  $('storyTitle').innerHTML = plainWords(p.title);
  $('storyVi').textContent = `${titleOf(s)}, HSK ${s.level}`;
  $('storyText').innerHTML = `<p>${html}</p>`;
  $('storyHint').textContent = tr`Chạm vào từ để xem nghĩa.${mark.size ? ` ${tr`Từ gạch chân là từ bạn chưa học (${mark.size} từ).`}` : ''}`;
  $('storyAsk').innerHTML = p.asks.map((a, n) => `<li data-ask="${n}"><p class="zh" lang="zh-CN">${plainWords(a.list)}</p>
    <div class="story-options">${shuffle(a.options.map((o, i) => [o, i])).map(([o, i]) => `<button class="btn zh" lang="zh-CN" data-option="${i}">${plainWords(o)}</button>`).join('')}</div>
    <div class="story-why" role="status"></div></li>`).join('');
  $('storyDone').hidden = true;
  $('wordBar').hidden = true;
  showHelp();
  setPlaying(false);
}
function showHelp() {
  for (const key of ['pinyin', 'vi']) {
    const on = !!store.reading?.[key];
    $('story').classList.toggle(`show-${key}`, on);
    $('story').querySelector(`[data-help=${key}]`).setAttribute('aria-pressed', on);
  }
}
function pickWord(b) {
  const t = tale.p.sentences[b.dataset.at].list[b.dataset.i], w = t.word;
  $('storyText').querySelector('.w.on')?.classList.remove('on');
  b.classList.add('on');
  markLine(+b.dataset.at);
  tale.at = +b.dataset.at;
  tale.word = w;
  $('wordInfo').innerHTML = `<b class="zh" lang="zh-CN">${w.hanzi}</b><span><b>${w.pinyin} ${levelTag(w)}</b><span>${w.meaning}</span></span>`;
  $('wordDetail').disabled = !!w.extra;
  $('wordVi').hidden = true;
  $('wordBar').hidden = false;
  keepInView(b);
}
function keepInView(b) {
  // Từ ở sát đáy màn hình thì cuộn lên để bảng nghĩa không che mất
  const gap = b.getBoundingClientRect().bottom + 16 - $('wordBar').getBoundingClientRect().top;
  if (gap > 0) scrollBy({ top: gap, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
function markLine(n) {
  $('storyText').querySelectorAll('.sen').forEach((x, i) => x.classList.toggle('now', i === n));
}
const sayWordOf = w => w.extra ? sayText(w.hanzi, clipsFor([{ word: w, pinyin: w.pinyin }])) : sayWord(w);
const sayLine = n => { const { list } = tale.p.sentences[n]; return sayText(textOf(list), clipsFor(list)); };
function setPlaying(on) {
  if (tale) tale.playing = on;
  $('storyPlay').textContent = on ? tr('Dừng') : tr('Nghe cả bài');
  $('storyPlay').setAttribute('aria-pressed', on);
}
async function playStory() {
  const mine = tale;
  if (mine.playing) { stopSound(); return setPlaying(false); }
  setPlaying(true);
  const run = mine.run = {};
  for (let n = 0; n < mine.p.sentences.length; n++) {
    markLine(n);
    $('storyText').querySelector(`[data-line="${n}"]`).scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    if (!await sayLine(n) || !sameTale(mine) || mine.run !== run) break;
    await new Promise(done => setTimeout(done, 350));
    if (!sameTale(mine) || mine.run !== run || !mine.playing) break;
  }
  if (sameTale(mine) && mine.run === run) { setPlaying(false); markLine(-1); }
}
// Bấm nghe thứ khác thì dừng nghe cả bài
function stopStory() { if (tale?.playing) { tale.run = null; setPlaying(false); } }

function answerStory(b) {
  const li = b.closest('[data-ask]'), a = tale.p.asks[li.dataset.ask], ok = b.dataset.option === '0';
  li.querySelectorAll('[data-option]').forEach(x => { x.disabled = true; if (x.dataset.option === '0') x.classList.add('yes'); });
  if (ok) tale.right++; else b.classList.add('no');
  const from = tale.p.sentences[a.from];
  li.querySelector('.story-why').innerHTML = `<p><b>${ok ? tr('Đúng.') : tr('Chưa đúng.')}</b> ${a.vi}</p><p class="zh" lang="zh-CN">${plainWords(from.list)}</p><p class="muted">${from.vi}</p>`;
  if (!--tale.left) finishStory();
}
function finishStory() {
  const { s, p, right } = tale, fresh = p.words.filter(w => !card(w)).slice(0, LEARN_MAX);
  store.read[s.id] = { n: Math.max(right, store.read[s.id]?.n || 0), t: Date.now() };
  store.log[today()] = (store.log[today()] || 0) + 1; // tính vào chuỗi ngày học như một ván chơi
  save();
  pathDone({ kind: 'story', id: s.id });
  const next = STORIES[STORIES.indexOf(s) + 1];
  $('storyDone').innerHTML = `<h2>${tr('Đọc xong!')}</h2><p>${tr`Bạn trả lời đúng ${right}/${p.asks.length} câu.`}</p>
    <div class="actions">${pathButton()}${fresh.length ? `<button class="btn primary" data-learn>${tr`Học ${fresh.length} từ mới của bài`}</button>` : ''}
    ${next ? `<button class="btn${fresh.length ? '' : ' primary'}" data-story="${next.id}">${tr`Bài tiếp: ${titleOf(next)}`}</button>` : ''}
    <button class="btn" data-list>${tr('Danh sách bài')}</button></div>`;
  $('storyDone').hidden = false;
}

function initRead() {
  $('storyList').onclick = e => { const b = e.target.closest('[data-story]'); if (b) openStory(b.dataset.story); };
  $('storyBack').onclick = () => show('stories');
  $('story').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.at) pickWord(b);
    else if (d.help) { store.reading = { ...store.reading, [d.help]: !store.reading?.[d.help] }; save(false); showHelp(); }
    else if (d.option) answerStory(b);
    else if (d.story) openStory(d.story);
    else if ('learn' in d) start(false, null, tale.p.words.filter(w => !card(w)).slice(0, LEARN_MAX));
    else if ('list' in d) show('stories');
  });
  $('storyPlay').onclick = playStory;
  $('wordSay').onclick = () => { stopStory(); sayWordOf(tale.word); };
  $('wordLine').onclick = () => { stopStory(); markLine(tale.at); sayLine(tale.at); };
  $('wordTranslate').onclick = () => { $('wordVi').textContent = tale.p.sentences[tale.at].vi; $('wordVi').hidden = !$('wordVi').hidden; keepInView($('storyText').querySelector('.w.on')); };
  $('wordDetail').onclick = () => { stopStory(); openDetail(tale.word.hanzi); };
  $('wordClose').onclick = () => { $('wordBar').hidden = true; $('storyText').querySelector('.w.on')?.classList.remove('on'); if (!tale.playing) markLine(-1); };
}
