// Tình huống thật: hội thoại có rẽ nhánh, người đối diện đáp lại theo câu người học chọn. Nội dung nằm ở scenes.js.
// store.scenes: {id: {n: số lần đã làm xong, t}}. File này chỉ khai báo, app.js gọi initScenes().
const THINK_KEY = 'hsk1-think'; // '1' là tự nói trước rồi mới hiện các câu trả lời
const sceneOf = id => SCENES.find(s => s.id === id);
const inLang = (vi, en) => EN ? en : vi;
const talkLine = text => { const [zh, vi, en] = text.split(/\||;/).map(x => x.trim()); return talkItem(talkTokens(zh), inLang(vi, en)); };
const repliesOf = step => step.replies.split('\n').map(line => {
  const [zh, vi, en, next, whyVi, whyEn] = line.split('|');
  return { ...talkItem(talkTokens(zh), inLang(vi, en)), next: next === 'x' ? null : next, why: inLang(whyVi, whyEn) };
});
const quickList = () => QUICK.split('\n').map(line => {
  const [id, zh, vi, en, answers] = line.split('|');
  return { id, ...talkItem(talkTokens(zh), inLang(vi, en)), answers: answers.split(' / ').map(talkLine) };
});
function sceneErrors() {
  const bad = [], check = (where, zh) => { const w = talkTokens(zh).filter(t => !t.word).map(t => t.hanzi); if (w.length) bad.push(`${where}: ${w.join(' ')}`); };
  for (const s of SCENES) {
    const seen = new Set(['a']);
    check(s.id, s.zh);
    for (const [k, step] of Object.entries(s.steps)) {
      const at = `${s.id} ${k}`;
      check(at, step.say.split('|')[0]);
      if (step.say.split('|').length !== 3) bad.push(`${at}: thiếu cột`);
      if (!step.replies) continue;
      const rows = step.replies.split('\n').map(l => l.split('|'));
      if (step.ask?.length !== 2 || rows.filter(r => r[3] !== 'x').length < 2 || rows.filter(r => r[3] === 'x').length < 1) bad.push(`${at}: cần ask, ít nhất 2 câu hợp và 1 câu không hợp`);
      for (const r of rows) {
        check(at, r[0]);
        if (r.length !== (r[3] === 'x' ? 6 : 4) || r[3] !== 'x' && !s.steps[r[3]]) bad.push(`${at}: ${r[0]}`);
        seen.add(r[3]);
      }
    }
    for (const k of Object.keys(s.steps)) if (!seen.has(k)) bad.push(`${s.id}: không có đường đến lượt ${k}`);
  }
  for (const line of QUICK.split('\n')) {
    const cols = line.split('|');
    check(cols[0], cols[1]);
    if (cols.length !== 5) bad.push(`${cols[0]}: thiếu cột`);
    else for (const a of cols[4].split(' / ')) { check(cols[0], a.split(';')[0]); if (a.split(';').length !== 3) bad.push(`${cols[0]}: ${a}`); }
  }
  return bad;
}

// ---------- Danh sách ----------
const thinkFirst = () => { try { return localStorage.getItem(THINK_KEY) === '1'; } catch { return false; } };
const sceneNote = () => { const n = SCENES.filter(s => store.scenes[s.id]).length; return n ? tr`Đã làm ${n}/${SCENES.length} tình huống` : tr`${SCENES.length} tình huống, nhiều cách trả lời`; };
function renderScenes() {
  $('sceneMode').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', (b.dataset.think === '1') === thinkFirst()));
  $('sceneModeNote').textContent = thinkFirst() ? tr('Tự nói câu trả lời thành tiếng, rồi mới mở các câu gợi ý.') : tr('Chọn ngay một câu trả lời trong các câu có sẵn.');
  $('sceneList').innerHTML = SCENES.map(s => `<li><button data-scene="${s.id}"><span class="emblem zh" lang="zh-CN">${s.char}</span>
    <b>${local(s.name)}</b><span class="zh" lang="zh-CN">${s.zh.replace(/ /g, '')}</span>
    <span class="muted">${store.scenes[s.id] ? tr`Đã làm ${store.scenes[s.id].n} lần` : tr('Chưa làm')}</span></button></li>`).join('');
}

// ---------- Hội thoại ----------
// play: {s, at: lượt hiện tại, log: [{mine, item}], replies, missed: lượt này đã chọn sai, right, total, busy, over}
let play = null;
function openScene(id) {
  stopSound();
  const s = sceneOf(id);
  play = { s, at: 'a', log: [], right: 0, total: 0 };
  show('scene');
  $('sceneBox').innerHTML = `<div><h2 tabindex="-1" id="sceneTitle">${local(s.name)}</h2><p class="muted">${withZh(local(s.set))}</p></div>
    <ol class="chat" id="chat" aria-live="polite"></ol><div id="sceneTurn"></div>`;
  scrollTo(0, 0);
  $('sceneTitle').focus({ preventScroll: true });
  theirTurn('a');
}
// Chữ Hán nằm lẫn trong câu giải thích thì đổi sang phông chữ Hán
const withZh = text => text.replace(/[\p{Script=Han}…]*\p{Script=Han}[\p{Script=Han}…]*/gu, zhSpan);
function addLine(item, mine) {
  const k = play.log.push({ item, mine }) - 1;
  $('chat').insertAdjacentHTML('beforeend', `<li class="${mine ? 'me' : ''}">${chatLine(play.log[k], k)}</li>`);
}
const chatLine = ({ item, mine }, k) => `<span class="muted">${mine ? tr('Bạn') : local(play.s.who)}</span>
  <div class="bubble"><p class="zh" lang="zh-CN">${item.text}</p><p>${item.pinyin}</p><p class="muted" ${mine ? '' : 'hidden'}>${item.meaning}</p>
  <div><button class="icon" data-hear="${k}" aria-label="${tr`Nghe: ${item.text}`}">${SPEAKER}</button>${mine ? '' : `<button class="link" data-mean>${tr('Xem nghĩa')}</button>`}</div></div>`;
function theirTurn(at) {
  const step = play.s.steps[at], item = talkLine(step.say);
  Object.assign(play, { at, busy: false, missed: false });
  addLine(item, false);
  sayItem(item);
  if (!step.replies) return endScene();
  play.replies = shuffle(repliesOf(step));
  play.total++;
  drawTurn(!thinkFirst());
}
function drawTurn(open) {
  $('sceneTurn').innerHTML = `<p class="your-turn"><b>${tr('Việc của bạn:')}</b> ${withZh(local(play.s.steps[play.at].ask))}</p>
    ${open ? `<div class="replies">${play.replies.map((r, i) => `<button data-reply="${i}"><span class="zh" lang="zh-CN">${r.text}</span><span>${r.pinyin}</span></button>`).join('')}</div>` : `<p class="muted">${tr('Hãy nói câu trả lời thành tiếng trước.')}</p><button class="btn primary" data-open>${tr('Tôi đã nói, xem các câu gợi ý')}</button>`}
    <div id="replyWhy" role="status"></div>`;
  $('sceneTurn').scrollIntoView({ block: 'end' });
}
async function reply(i) {
  if (play.busy) return;
  const r = play.replies[i], mine = play, b = $('sceneTurn').querySelector(`[data-reply="${i}"]`);
  if (!r.next) {
    play.missed = true;
    b.disabled = true;
    b.classList.add('wrong');
    $('replyWhy').innerHTML = `<p class="mix"><b>${tr('Chưa hợp:')}</b> ${r.meaning} ${withZh(r.why)}</p>`;
    $('replyWhy').scrollIntoView({ block: 'nearest' });
    return;
  }
  play.busy = true;
  if (!play.missed) play.right++;
  store.log[today()] = (store.log[today()] || 0) + 1;
  save();
  $('sceneTurn').innerHTML = '';
  addLine(r, true);
  $('chat').lastElementChild.scrollIntoView({ block: 'nearest' });
  await sayOrWait(r);
  if (play === mine) theirTurn(r.next);
}
// Đọc xong thì đi tiếp. Có máy không báo khi đọc xong, nên chờ nhiều nhất một khoảng theo độ dài câu
const sayOrWait = item => Promise.race([sayItem(item), new Promise(done => setTimeout(done, 1500 + item.text.length * 350))]);
function endScene() {
  const { s, right, total } = play, next = SCENES.find(x => x !== s && !store.scenes[x.id]);
  play.over = true;
  store.scenes[s.id] = { n: (store.scenes[s.id]?.n || 0) + 1, t: Date.now() };
  save();
  pathDone({ kind: 'scene', id: s.id });
  syncIfNeeded();
  $('sceneTurn').innerHTML = `<div class="tip"><h3 tabindex="-1" id="sceneEnd">${tr('Bạn đã xong hội thoại này')}</h3><p>${tr`Chọn hợp ngay lần đầu ${right}/${total} lượt.`} ${tr('Làm lại và chọn câu khác, người đối diện sẽ đáp khác.')}</p></div>
    ${pathButton()}
    <button class="btn primary" data-talk>${MIC}${tr('Nói theo các câu của bạn')}</button>
    <div class="actions"><button class="btn" data-again>${tr('Thử cách khác')}</button>${next ? `<button class="btn" data-next="${next.id}">${tr`Tiếp: ${local(next.name)}`}</button>` : ''}</div>`;
  $('sceneTurn').scrollIntoView({ block: 'end' });
  $('sceneEnd').focus({ preventScroll: true });
}
// show() gọi khi rời màn hội thoại
function leaveScene() { if (play) { stopSound(); play = null; } }
function mergeScenes(data) {
  for (const [id, r] of Object.entries(data.scenes || {})) if (sceneOf(id) && Number.isInteger(r?.n) && r.n > 0)
    store.scenes[id] = { n: Math.max(r.n, store.scenes[id]?.n || 0), t: Math.max(Number(r.t) || 0, store.scenes[id]?.t || 0) };
}
function initScenes() {
  $('sceneMode').onclick = e => {
    const v = e.target.closest('button')?.dataset.think;
    if (!v) return;
    try { localStorage.setItem(THINK_KEY, v); } catch {}
    renderScenes();
  };
  $('sceneList').onclick = e => { const id = e.target.closest('button')?.dataset.scene; if (id) openScene(id); };
  $('sceneQuit').onclick = () => leaveTo('scenes');
  $('sceneBox').onclick = e => {
    const b = e.target.closest('button'), d = b?.dataset;
    if (!d || !play) return;
    if (d.hear) { if (!play.busy) sayItem(play.log[d.hear].item); }
    else if ('mean' in d) { b.closest('.bubble').querySelector('.muted').hidden = false; b.remove(); }
    else if ('open' in d) drawTurn(true);
    else if (d.reply) reply(+d.reply);
    else if ('again' in d) openScene(play.s.id);
    else if (d.next) openScene(d.next);
    else if ('talk' in d) startTalk(play.log.filter(x => x.mine).map(x => x.item), onPath ? 'home' : 'scenes', local(play.s.name));
  };
}
