// Ôn từ hay sai: danh sách từ, và lượt ôn riêng với đáp án là các từ dễ nhầm.
// Mỗi từ có 2 câu: nhìn chữ chọn nghĩa, rồi nhìn nghĩa chọn chữ. Đúng cả hai ngay lần đầu thì giảm một lần sai (xem grade trong app.js).
// Không làm thay đổi lịch ôn. File này chỉ khai báo, app.js gọi initHard().
const HARD_MAX = 10; // số từ nhiều nhất trong một lượt
const hardWords = () => WORDS.filter(isHard).sort((a, b) => store.miss[b.hanzi].n - store.miss[a.hanzi].n || store.miss[a.hanzi].t - store.miss[b.hanzi].t);

// Mức dễ nhầm của hai từ: cùng âm, chung chữ, hoặc cùng vị trí có hai chữ chung bộ phận (买/卖, 那儿/哪儿)
const traits = new Map(); // tính sẵn cho từng từ, vì phải so với cả nghìn từ
function traitsOf(w) {
  if (!traits.has(w)) {
    const chars = [...w.hanzi];
    traits.set(w, { chars, sound: plain(w.pinyin).replace(/[^a-z]/g, ''), pieces: chars.map(c => (CHAR.get(c)?.parts || []).map(p => p.replace('*', ''))) });
  }
  return traits.get(w);
}
const pieceScore = p => radicalOf(p) ? 1 : 2; // chung bộ thủ thì ít giống hơn
function alike(x, i, y) {
  const c = x.chars[i], d = y.chars[i];
  if (x.pieces[i].includes(d)) return pieceScore(d);
  if (y.pieces[i].includes(c)) return pieceScore(c);
  return x.pieces[i].reduce((n, p) => y.pieces[i].includes(p) ? n + pieceScore(p) : n, 0);
}
function likeness(a, b) {
  const x = traitsOf(a), y = traitsOf(b), size = x.chars.length, same = size === y.chars.length;
  let n = x.sound === y.sound ? 3 : 0;
  n += 2 * x.chars.filter((c, i) => !'儿子'.includes(c) && x.chars.indexOf(c) === i && y.chars.includes(c)).length;
  const differ = same ? x.chars.flatMap((c, i) => c === y.chars[i] ? [] : [i]) : [];
  if (differ.length === 1) n += alike(x, differ[0], y); // chỉ khác nhau một chữ
  return n && n + (same ? 1 : 0) + (card(b) ? .5 : 0);
}
// Hai từ chỉ dễ nhầm khi cùng âm, chung chữ hoặc chung bộ phận. Xếp sẵn theo các điểm chung đó để khỏi so với cả nghìn từ
const keysOf = w => { const { chars, sound, pieces } = traitsOf(w); return new Set([`=${sound}`, ...chars, ...pieces.flat()]); };
let shared = null; // điểm chung -> vị trí các từ trong WORDS
function kinOf(w) {
  if (!shared) {
    shared = new Map();
    WORDS.forEach((x, i) => { for (const k of keysOf(x)) shared.has(k) ? shared.get(k).push(i) : shared.set(k, [i]); });
  }
  return [...new Set([...keysOf(w)].flatMap(k => shared.get(k) || []))].sort((a, b) => a - b).map(i => WORDS[i]);
}
// Các từ dễ nhầm nhất đứng trước. Chỉ lấy từ đã học hoặc không cao hơn cấp của từ này
function lookalikes(w, least = 1) {
  const top = Math.min(w.level, 3);
  return kinOf(w).filter(x => x !== w && (card(x) || x.level <= top)).map(x => [x, likeness(w, x)])
    .filter(([x, n]) => n >= least && !sameSense(x, w)).sort((a, b) => b[1] - a[1]).map(([x]) => x);
}
const mixUps = w => lookalikes(w, 3).slice(0, 2);

const HARD_ROWS = 15; // số dòng dựng mỗi lần, phần còn lại dựng tiếp ngay sau đó để trang mở không bị khựng
let hardTimer;
function renderHard() {
  const words = hardWords(), n = Math.min(words.length, HARD_MAX);
  $('hardNote').textContent = words.length
    ? tr`${words.length} từ. Mỗi từ có 2 câu hỏi, đáp án là các từ dễ nhầm. Đúng cả hai ngay lần đầu thì tính 1 lượt đúng.`
    : tr`Chưa có từ nào. Từ bạn trả lời sai từ ${HARD} lượt trở lên sẽ tự vào đây.`;
  $('hardStart').hidden = !n;
  $('hardStart').textContent = tr`Ôn ${n} từ`;
  clearTimeout(hardTimer);
  $('hardRows').innerHTML = '';
  const more = from => {
    $('hardRows').insertAdjacentHTML('beforeend', words.slice(from, from + HARD_ROWS).map(hardRow).join(''));
    if (from + HARD_ROWS < words.length) hardTimer = setTimeout(more, 30, from + HARD_ROWS);
  };
  more(0);
}
function hardRow(w) {
  const near = mixUps(w);
  return `<li><button class="open zh" lang="zh-CN" data-detail="${w.hanzi}">${w.hanzi}<span class="sr" lang="${LANG}"> ${tr('xem chi tiết')}</span></button>
    <div>${w.pinyin} ${levelTag(w)}<div class="muted">${w.meaning}</div>
      ${near.length ? `<div>${tr('Dễ nhầm với')} ${near.map(x => zhSpan(x.hanzi)).join(', ')}</div>` : ''}
      <div class="muted small-note">${tr`Cần đúng thêm ${store.miss[w.hanzi].n - HARD + 1} lượt`}</div></div>
    <button class="icon" data-word="${w.hanzi}" aria-label="${tr`Nghe ${w.pinyin}`}">${SPEAKER}</button></li>`;
}
// Mỗi từ nằm hai lần trong hàng đợi. Còn một lần nữa ở phía sau nghĩa là đang ở câu thứ nhất
const firstAsk = () => session.queue.indexOf(session.queue[0], 1) > 0;
function startHard(words = hardWords().slice(0, HARD_MAX)) {
  if (!words.length) return;
  words = shuffle(words);
  session = { queue: [...words, ...words], free: true, drill: words, total: words.length * 2, missed: new Set(), past: [] };
  lastSession = null;
  show('study');
  renderCard();
}
// So sánh với từ dễ nhầm, hiện cùng đáp án
function mixUpRows(w) {
  const near = mixUps(w);
  return near.length ? `<div class="mix"><p class="muted">${tr('Dễ nhầm với')}</p>${near.map(x => `<p>${zhSpan(x.hanzi)}<span>${x.pinyin}<span class="muted">${x.meaning}</span></span></p>`).join('')}</div>` : '';
}
// Tính sẵn đặc điểm của từng từ lúc app đang rảnh, mỗi lần một ít, để lần đầu cần từ dễ nhầm không phải chờ
function warmTraits(from = 0) {
  WORDS.slice(from, from + 50).forEach(traitsOf);
  if (from + 50 < WORDS.length) setTimeout(warmTraits, 40, from + 50);
}
function initHard() {
  setTimeout(warmTraits, 2500);
  $('hardStart').onclick = () => startHard();
  $('hardRows').onclick = e => {
    const d = e.target.closest('button')?.dataset;
    if (d?.detail) openDetail(d.detail);
    else if (d?.word) sayWord(byHanzi.get(d.word));
  };
}
