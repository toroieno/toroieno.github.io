// Phản xạ 8 giây: nghe câu hỏi, nói câu trả lời trước khi hết giờ, rồi xem câu mẫu và tự chấm. Câu hỏi nằm ở QUICK trong scenes.js.
// store.quick: {id: {ok: 1 trả lời kịp, 0 chưa kịp, t}}. File này chỉ khai báo, app.js gọi initQuick().
const QUICK_ROUND = 8, QUICK_SECS = [8, 15], SECS_KEY = 'hsk1-quick-secs';
const quickSecs = () => { try { return localStorage.getItem(SECS_KEY) === '15' ? 15 : 8; } catch { return 8; } };
// fast: {items, i, ok: [], bad: [], state: hear | count | shown, timer, frame}
let fast = null;
const quickNote = () => { const n = Object.values(store.quick).filter(r => r.ok).length; return n ? tr`Đã trả lời kịp ${n}/${quickList().length} câu` : tr('Nghe câu hỏi và trả lời thật nhanh'); };
function renderQuick() {
  $('quickSecs').innerHTML = QUICK_SECS.map(s => `<button data-secs="${s}" aria-pressed="${s === quickSecs()}">${tr`${s} giây`}</button>`).join('');
}
// Câu chưa kịp trước, rồi câu chưa gặp, rồi câu lâu chưa gặp
function pickQuick() {
  const rank = q => { const r = store.quick[q.id]; return !r ? 1 : r.ok ? 2 : 0; };
  return shuffle(shuffle(quickList()).sort((a, b) => rank(a) - rank(b) || (store.quick[a.id]?.t || 0) - (store.quick[b.id]?.t || 0)).slice(0, QUICK_ROUND));
}
function startQuick(items) {
  stopQuick();
  fast = { items, i: 0, ok: [], bad: [] };
  show('reply');
  askQuick();
}
function stopQuick() {
  if (!fast) return;
  clearTimeout(fast.timer);
  stopSound();
}
function leaveQuick() { stopQuick(); fast = null; }
async function askQuick() {
  const mine = fast, { items, i } = fast, q = items[i], secs = quickSecs(), silent = !zhVoice() && !q.clips;
  fast.state = 'hear';
  $('replyBar').max = items.length;
  $('replyBar').value = i;
  $('replyCount').textContent = `${i + 1}/${items.length}`;
  $('replyBox').innerHTML = `<div class="talk-text" id="quickAsk" tabindex="-1">${silent ? quickText(q) : `<p class="muted">${tr('Nghe câu hỏi…')}</p>`}</div>
    <div class="count" id="quickRing" style="--secs:${secs}s"><span id="countNum" aria-hidden="true">${secs}</span></div>
    <button class="btn primary" data-said>${tr('Tôi đã trả lời')}</button>
    ${silent ? '' : `<button class="link" data-text>${tr('Xem chữ')}</button>`}`;
  scrollTo(0, 0);
  $('quickAsk').focus({ preventScroll: true });
  await sayOrWait(q);
  if (fast !== mine || fast.i !== i || fast.state !== 'hear') return;
  fast.state = 'count';
  $('quickRing').classList.add('on');
  if ($('quickAsk').querySelector('.muted')) $('quickAsk').innerHTML = `<p><b>${tr('Nói câu trả lời thành tiếng!')}</b></p>`;
  const end = Date.now() + secs * 1000;
  const tick = () => {
    const left = Math.ceil((end - Date.now()) / 1000);
    if (left <= 0) return showQuick(true);
    $('countNum').textContent = left;
    fast.timer = setTimeout(tick, 200);
  };
  tick();
}
const quickText = q => `<p class="zh" lang="zh-CN">${q.text}</p><p>${q.pinyin}</p>`;
function showQuick(late) {
  const q = fast.items[fast.i], me = readMine(), own = me && mineItems(me).find(x => x.id === q.id), again = q.answers.filter(x => x.text !== own?.text);
  stopQuick();
  fast.state = 'shown';
  fast.answers = own ? [own, ...again] : again;
  $('replyBox').innerHTML = `<div class="talk-text">${quickText(q)}<p class="muted">${q.meaning}</p></div>
    ${late ? `<p class="verdict bad">${tr('Hết giờ')}</p>` : ''}
    <h3 tabindex="-1" id="quickHead">${tr('Có thể trả lời')}</h3>
    <ul class="phrases">${fast.answers.map((a, k) => `<li><div><p class="zh" lang="zh-CN">${escapeHtml(a.text)}</p><p>${escapeHtml(a.pinyin)}</p><p class="muted">${escapeHtml(a.meaning)}${a === own ? ` (${tr('câu của bạn')})` : ''}</p></div><button class="icon" data-hear="${k}" aria-label="${tr`Nghe: ${escapeHtml(a.meaning)}`}">${SPEAKER}</button></li>`).join('')}</ul>
    <p class="muted">${tr('Câu của bạn khác mẫu mà vẫn đúng ý thì tính là trả lời được.')}</p>
    <div class="two"><button class="btn again" data-mark="0">${tr('Chưa được')}</button><button class="btn primary" data-mark="1">${tr('Trả lời được')}</button></div>`;
  scrollTo(0, 0);
  $('quickHead').focus({ preventScroll: true });
}
function markQuick(ok) {
  const q = fast.items[fast.i];
  stopSound();
  fast[ok ? 'ok' : 'bad'].push(q);
  store.quick[q.id] = { ok: +ok, t: Date.now() };
  store.log[today()] = (store.log[today()] || 0) + 1;
  save();
  if (++fast.i < fast.items.length) return askQuick();
  const { items, ok: good, bad } = fast;
  fast.state = 'end';
  pathDone({ kind: 'quick' });
  $('replyBar').value = items.length;
  $('replyBox').innerHTML = `<div class="exam-score"><h2 tabindex="-1" id="quickEnd">${good.length}<small>/${items.length}</small></h2><p>${tr('câu trả lời được')}</p></div>
    ${pathButton()}
    ${bad.length ? `<h3>${tr('Câu cần tập thêm')}</h3><ul class="missed">${bad.map(x => `<li><p class="zh compose-zh" lang="zh-CN">${x.text}</p><p>${x.pinyin}</p><p class="muted">${x.meaning}</p></li>`).join('')}</ul><button class="btn primary" data-redo>${tr`Tập lại ${bad.length} câu này`}</button>` : ''}
    <div class="actions"><button class="btn ${bad.length ? '' : 'primary'}" data-more>${tr('Lượt mới')}</button><button class="btn" data-exit>${tr('Quay lại')}</button></div>`;
  syncIfNeeded();
  scrollTo(0, 0);
  $('quickEnd').focus({ preventScroll: true });
}
function mergeQuick(data) {
  const ids = new Set(quickList().map(q => q.id));
  for (const [id, r] of Object.entries(data.quick || {})) if (ids.has(id) && (r?.ok === 0 || r?.ok === 1) && (!store.quick[id] || (Number(r.t) || 0) > store.quick[id].t))
    store.quick[id] = { ok: r.ok, t: Number(r.t) || 0 };
}
function initQuick() {
  $('quickSecs').onclick = e => {
    const s = e.target.closest('button')?.dataset.secs;
    if (!s) return;
    try { localStorage.setItem(SECS_KEY, s); } catch {}
    renderQuick();
  };
  $('quickStart').onclick = () => startQuick(pickQuick());
  $('replyQuit').onclick = () => leaveTo('quick');
  $('replyBox').onclick = e => {
    const b = e.target.closest('button'), d = b?.dataset;
    if (!d || !fast) return;
    if ('said' in d) showQuick(false);
    else if ('text' in d) { $('quickAsk').innerHTML = quickText(fast.items[fast.i]); b.remove(); }
    else if (d.hear) sayItem(fast.answers[d.hear]);
    else if (d.mark) markQuick(d.mark === '1');
    else if ('redo' in d) startQuick(fast.bad);
    else if ('more' in d) startQuick(pickQuick());
    else if ('exit' in d) leaveTo('quick');
  };
}
