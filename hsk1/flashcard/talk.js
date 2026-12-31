// Nói theo và nghe lại: nghe mẫu, ghi âm giọng mình rồi nghe so sánh. Dùng chung cho Câu của tôi, Câu cứu nguy và Tập đặt câu.
// Bản ghi âm chỉ nằm trong bộ nhớ của trang, không lưu, không gửi đi đâu, sang câu khác là mất.
// Không chấm điểm, vì trình duyệt không chấm phát âm đáng tin cậy. File này chỉ khai báo, app.js gọi initTalk().
const REC_MAX = 20, REC_MAX_LONG = 150; // số giây ghi nhiều nhất cho một câu, và cho cả bài
const canRecord = () => !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
const sayItem = (x, slow) => sayText(x.text, x.clips, slow);
// talk: {items, i, from: tên màn để quay về, hoặc hàm mở lại màn đó, title, said: các câu đã ghi âm, state: idle | wait | rec, url, secs, rec, stream, timer, run}
let talk = null;
const mySound = new Audio();

function startTalk(items, from, title) {
  if (!items.length) return;
  stopSound();
  talk = { items, i: 0, from, title, said: new Set(), state: 'idle', run: 0 };
  show('talk');
  renderTalk();
}
function dropTake() { // bỏ bản ghi của câu hiện tại
  mySound.pause();
  if (talk?.url) URL.revokeObjectURL(talk.url);
  if (talk) talk.url = null;
}
// Dừng ghi âm mà không giữ bản ghi, và tắt micro
function cutRecording() {
  if (!talk) return;
  talk.run++;
  clearInterval(talk.timer);
  if (talk.rec?.state === 'recording') talk.rec.stop();
  talk.stream?.getTracks().forEach(t => t.stop());
  talk.stream = talk.rec = null;
  talk.state = 'idle';
}
function leaveTalk() {
  if (!talk) return;
  cutRecording();
  dropTake();
  stopSound();
  talk = null;
}
function renderTalk() {
  const { items, i, title } = talk, x = items[i];
  $('talkBar').max = items.length;
  $('talkBar').value = i;
  $('talkCount').textContent = `${i + 1}/${items.length}`;
  $('talkBox').innerHTML = `<p class="muted">${title}</p>
    <div class="talk-text ${x.long ? 'long' : ''}" id="talkText" tabindex="-1">${x.lines ? x.lines.map(l => `<p><span class="zh" lang="zh-CN">${escapeHtml(l.text)}</span><span>${escapeHtml(l.pinyin)}</span></p>`).join('')
    : `<p class="zh" lang="zh-CN">${escapeHtml(x.text)}</p><p>${escapeHtml(x.pinyin)}</p><p class="muted">${escapeHtml(x.meaning)}</p>`}</div>
    <div class="two"><button class="btn" data-model>${icon('sound')}${tr('Nghe mẫu')}</button><button class="btn" data-slow>${tr('Nghe chậm')}</button></div>
    <div id="talkRec"></div>
    <button class="btn primary" data-go>${i + 1 < items.length ? tr('Câu tiếp theo') : tr('Xong')}</button>`;
  drawRecorder();
  scrollTo(0, 0);
  $('talkText').focus({ preventScroll: true });
}
const MIC = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
function drawRecorder(message = '') {
  const { state, url, secs } = talk;
  if (!canRecord()) {
    $('talkRec').innerHTML = `<p class="muted">${tr('Trình duyệt này không ghi âm được. Bạn vẫn có thể nghe mẫu rồi nói theo.')}</p>`;
    return;
  }
  const label = state === 'rec' ? tr('Dừng ghi') : state === 'wait' ? tr('Đang mở micro…') : url ? tr('Ghi lại') : tr('Ghi âm giọng tôi');
  $('talkRec').innerHTML = `<button class="rec ${state === 'wait' ? state : ''}" data-rec ${state === 'rec' ? 'data-on' : ''} ${state === 'wait' ? 'disabled' : ''}><span class="rec-dot">${state === 'rec' ? '' : MIC}</span><span>${label}</span><span id="recTime" class="muted">${state === 'rec' ? '0:00' : url ? clockText(secs) : ''}</span></button>
    ${url && state === 'idle' ? `<div class="two"><button class="btn" data-play>${icon('sound')}${tr('Giọng tôi')}</button><button class="btn" data-both>${tr('So với mẫu')}</button></div>
      <p class="muted">${talk.items[talk.i].long ? tr`Bạn đã nói ${Math.round(secs)} giây.` : tr('Nghe xem thanh điệu lên xuống có giống mẫu không. Chưa giống thì ghi lại.')}</p>` : ''}
    <p class="no" role="alert">${message}</p>`;
}
async function recordTake() {
  stopSound();
  dropTake();
  const mine = talk, run = ++talk.run, long = talk.items[talk.i].long;
  talk.state = 'wait';
  drawRecorder();
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
  catch (e) {
    if (talk !== mine || talk.run !== run) return;
    talk.state = 'idle';
    return drawRecorder(e.name === 'NotFoundError' ? tr('Không tìm thấy micro trên máy này.') : tr('App chưa được phép dùng micro. Hãy cho phép trong cài đặt của trình duyệt rồi thử lại.'));
  }
  if (talk !== mine || talk.run !== run) return stream.getTracks().forEach(t => t.stop()); // đã rời câu này trong lúc chờ
  const rec = new MediaRecorder(stream), parts = [], start = Date.now();
  Object.assign(talk, { stream, rec, state: 'rec' });
  rec.ondataavailable = e => { if (e.data.size) parts.push(e.data); };
  rec.onstop = () => {
    stream.getTracks().forEach(t => t.stop());
    if (talk !== mine || talk.run !== run) return;
    clearInterval(talk.timer);
    Object.assign(talk, { stream: null, rec: null, state: 'idle', secs: (Date.now() - start) / 1000 });
    if (!parts.length) return drawRecorder(tr('Chưa ghi được tiếng. Hãy thử lại.'));
    talk.url = URL.createObjectURL(new Blob(parts, { type: rec.mimeType }));
    if (!talk.said.has(talk.i)) { // tính vào lịch học một lần cho mỗi câu
      talk.said.add(talk.i);
      store.log[today()] = (store.log[today()] || 0) + 1;
      save();
    }
    drawRecorder();
    $('talkRec').querySelector('[data-play]').focus({ preventScroll: true });
  };
  rec.start();
  drawRecorder();
  $('talkRec').querySelector('[data-rec]').focus({ preventScroll: true });
  talk.timer = setInterval(() => {
    const s = (Date.now() - start) / 1000;
    $('recTime').textContent = clockText(s);
    if (s >= (long ? REC_MAX_LONG : REC_MAX) && rec.state === 'recording') rec.stop();
  }, 200);
}
function playMine() {
  stopSound();
  mySound.src = talk.url;
  mySound.play().catch(() => note(tr('Không phát được bản ghi. Hãy bấm lại hoặc ghi lại.')));
}
async function playBoth() {
  const mine = talk, url = talk.url;
  mySound.pause();
  const finished = await sayItem(talk.items[talk.i]);
  if (finished && talk === mine && talk.url === url && talk.state === 'idle') playMine();
}
function exitTalk() {
  const from = talk?.from || 'home';
  typeof from === 'function' ? from() : show(from);
}
function nextTalk() {
  if (talk.items[talk.i].long) return exitTalk(); // cả bài chỉ có một mục, không cần màn tổng kết
  cutRecording();
  dropTake();
  stopSound();
  if (++talk.i < talk.items.length) return renderTalk();
  const { items, said, from } = talk;
  $('talkBar').value = items.length;
  $('talkBox').innerHTML = `<div class="exam-score"><h2 tabindex="-1" id="talkEnd">${said.size}<small>/${items.length}</small></h2><p>${tr('câu đã ghi âm')}</p></div>
    <p>${said.size ? tr('Luyện lại vào ngày mai để nói trôi chảy hơn. Khi quen, hãy thử nói mà không nhìn chữ.') : tr('Lần sau hãy thử ghi âm giọng mình, nghe lại sẽ thấy rõ chỗ cần sửa.')}</p>
    <div class="actions"><button class="btn primary" data-restart>${tr('Luyện lại')}</button><button class="btn" data-exit>${tr('Quay lại')}</button></div>`;
  syncIfNeeded();
  scrollTo(0, 0);
  $('talkEnd').focus({ preventScroll: true });
}
function initTalk() {
  $('talkQuit').onclick = exitTalk;
  $('talkBox').onclick = e => {
    const d = e.target.closest('button')?.dataset;
    if (!d || !talk) return;
    const busy = talk.state === 'rec';
    if ('rec' in d) { if (busy) talk.rec.stop(); else recordTake(); }
    else if ('go' in d) nextTalk();
    else if ('exit' in d) exitTalk();
    else if ('restart' in d) startTalk(talk.items, talk.from, talk.title);
    else if (busy) note(tr('Hãy dừng ghi âm trước.')); // không để tiếng mẫu lọt vào bản ghi
    else if ('model' in d || 'slow' in d) { mySound.pause(); sayItem(talk.items[talk.i], 'slow' in d); }
    else if ('play' in d) playMine();
    else if ('both' in d) playBoth();
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden && talk?.state === 'rec') talk.rec.stop(); });
}
