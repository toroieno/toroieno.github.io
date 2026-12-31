// Hiện từ trên màn hình khóa bằng thông báo. File này chỉ khai báo, app.js gọi initPush().
// Máy đăng ký nhận ở đây, thông tin nằm ở push/{mã} trong Firestore. push/send.mjs chạy trên GitHub Actions đọc và gửi.
// Khóa công khai, đi cùng khóa bí mật VAPID_PRIVATE_KEY trong GitHub Secrets. Đổi khóa thì mọi máy phải bật lại.
const PUSH_PUBLIC = 'BKwV-euOv2ai8JjFhwEgs_d4_O5kDIvN7OUBKeeoj8c7wWOx9fFdtIVWwKRy3SfJVXXwzlZBXzajcgcLyGJ0kME';
const PUSH_KEY = 'hsk1-push';
const PUSH_WORDS = 40;           // số từ gửi lên, sender lấy lần lượt
const PUSH_RENEW = 6 * 3600e3;   // mở app sau khoảng này thì gửi lại danh sách từ theo tiến độ mới
// Lưu riêng, vì cài đặt này thuộc về máy, không thuộc về tài khoản
let push = { on: false, gap: 60, from: 7, to: 22, at: 0, lang: 'vi' }; // lang: ngôn ngữ của danh sách từ đã gửi lên
try { push = { ...push, ...JSON.parse(localStorage.getItem(PUSH_KEY)) }; } catch {}
const savePush = () => { try { localStorage.setItem(PUSH_KEY, JSON.stringify(push)); } catch {} };

const isIos = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const canPush = () => location.protocol.startsWith('http') && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const fromBase64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));

// Ưu tiên: hay sai, cần ôn, đang học, chưa học, đã thuộc
function pushWords() {
  const rank = w => isHard(w) && card(w)?.level < KNOWN ? 0 : isDue(w) ? 1 : !card(w) ? 3 : card(w).level < KNOWN ? 2 : 4;
  const words = inTopic();
  return shuffle(words.length ? words : WORDS.filter(w => w.level === 1)).sort((a, b) => rank(a) - rank(b)).slice(0, PUSH_WORDS)
    .map(w => [w.hanzi, w.pinyin, w.meaning].join('|'));
}
// Mã là SHA-256 của địa chỉ nhận, nên chỉ máy này biết để sửa hoặc xóa
async function pushRef(sub) {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(sub.endpoint));
  return fb.D.doc(fb.db, 'push', [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, '0')).join(''));
}
async function subscribe() {
  const manager = (await navigator.serviceWorker.ready).pushManager;
  const options = { userVisibleOnly: true, applicationServerKey: fromBase64(PUSH_PUBLIC) };
  try { return await manager.subscribe(options); }
  catch (e) {
    const old = e.name === 'InvalidStateError' && await manager.getSubscription(); // đã đăng ký bằng khóa cũ
    if (!old) throw e;
    await old.unsubscribe();
    return manager.subscribe(options);
  }
}
async function uploadPush() {
  const sub = await subscribe(), { keys } = sub.toJSON();
  await online(async () => {
    await loadFirebase();
    // merge để giữ lại giờ gửi gần nhất do sender ghi
    await fb.D.setDoc(await pushRef(sub), {
      endpoint: sub.endpoint, p256dh: keys.p256dh, auth: keys.auth, words: pushWords().join('\n'),
      gap: push.gap, from: push.from, to: push.to, zone: -new Date().getTimezoneOffset(), at: fb.D.serverTimestamp()
    }, { merge: true });
  });
  push.at = Date.now();
  push.lang = LANG;
  savePush();
}

let pushBusy = false;
async function pushTask(doing, task) {
  if (pushBusy) return;
  pushBusy = true;
  renderPush(doing);
  let text = '';
  try { text = await task() || ''; }
  catch (e) {
    console.warn('Push', e);
    text = navigator.onLine ? tr('Chưa thực hiện được. Hãy thử lại sau.') : tr('Bạn đang không có mạng. Hãy thử lại khi có mạng.');
  }
  pushBusy = false;
  renderPush(text);
}
const turnOn = () => pushTask(tr('Đang bật…'), async () => {
  if (await Notification.requestPermission() !== 'granted') return Notification.permission === 'denied' ? '' : tr('Bạn chưa cho phép thông báo.');
  try { await uploadPush(); }
  catch (e) {
    (await (await navigator.serviceWorker.ready).pushManager.getSubscription())?.unsubscribe();
    throw e;
  }
  push.on = true;
  savePush();
  await tryPush();
  return tr('Đã bật. Một thông báo mẫu vừa được gửi tới máy này.');
});
const turnOff = () => pushTask(tr('Đang tắt…'), async () => {
  const sub = await (await navigator.serviceWorker.ready).pushManager.getSubscription();
  push.on = false;
  savePush();
  if (!sub) return;
  await sub.unsubscribe(); // từ lúc này máy không nhận nữa, kể cả khi bước xóa bên dưới lỗi
  await online(async () => { await loadFirebase(); await fb.D.deleteDoc(await pushRef(sub)); }).catch(e => console.warn('Push', e));
  return tr('Đã tắt thông báo.');
});
async function tryPush() {
  const worker = (await navigator.serviceWorker.ready).active;
  worker.postMessage({ show: shuffle(pushWords().slice(0, 12)).slice(0, 8) });
}

function renderPush(text = '') {
  const web = canPush(), denied = web && Notification.permission === 'denied', on = push.on && web && !denied;
  const phone = isIos() && !web;
  $('pushSet').hidden = !web || denied;
  $('pushOn').hidden = on || !web || denied;
  $('pushTry').hidden = $('pushOff').hidden = !on;
  for (const id of ['pushOn', 'pushTry', 'pushOff', 'pushGap', 'pushFrom', 'pushTo']) $(id).disabled = pushBusy;
  $('pushHelp').textContent = phone
    ? tr('Trên iPhone (iOS 16.4 trở lên), hãy mở trang này bằng Safari, bấm Chia sẻ, chọn "Thêm vào MH chính". Sau đó mở app từ màn hình chính và vào lại đây để bật.')
    : !web ? tr('Trình duyệt này không hỗ trợ thông báo. Hãy mở bằng Chrome trên Android, hoặc cài app lên màn hình chính trên iPhone.')
    : denied ? tr('Thông báo đang bị chặn. Hãy mở cài đặt của trình duyệt hoặc của app này trên máy, cho phép thông báo rồi mở lại app.')
    : on ? tr('Đang bật. Từ được lấy theo tiến độ của bạn, ưu tiên từ hay sai và từ cần ôn. Giờ gửi có thể chậm vài phút.')
    : tr('Từ mới sẽ hiện trên màn hình khóa theo giờ bạn chọn, không cần mở app. Trên Android có thể bấm "Từ khác" ngay trên thông báo để xem tiếp.');
  $('pushMsg').textContent = text;
}
function openPush() {
  $('pushGap').value = push.gap;
  $('pushFrom').value = push.from;
  $('pushTo').value = push.to;
  renderPush();
  $('push').showModal();
}

// Trạng thái hiện trong bảng Cài đặt
function renderPushNote() {
  $('pushNote').textContent = push.on ? tr`Đang bật, mỗi ${push.gap < 60 ? tr`${push.gap} phút` : tr`${push.gap / 60} giờ`}` : tr('Xem từ mà không cần mở app');
  $('pushNote').classList.toggle('on', !!push.on);
}
function initPush() {
  const hours = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => `<option value="${a + i}">${a + i}:00</option>`).join('');
  $('pushFrom').innerHTML = hours(0, 23);
  $('pushTo').innerHTML = hours(1, 24);
  $('openPush').onclick = () => { $('setup').close(); openPush(); };
  renderPushNote();
  $('pushClose').onclick = () => $('push').close();
  $('push').addEventListener('close', renderPushNote);
  $('pushOn').onclick = turnOn;
  $('pushOff').onclick = turnOff;
  $('pushTry').onclick = () => pushTask('', tryPush);
  $('pushGap').onchange = $('pushFrom').onchange = $('pushTo').onchange = e => {
    const next = { gap: +$('pushGap').value, from: +$('pushFrom').value, to: +$('pushTo').value };
    if (next.from >= next.to) {
      e.target.value = push[e.target === $('pushFrom') ? 'from' : 'to'];
      return renderPush(tr('Giờ kết thúc phải sau giờ bắt đầu.'));
    }
    Object.assign(push, next);
    savePush();
    if (push.on) pushTask(tr('Đang lưu…'), async () => { await uploadPush(); return tr('Đã lưu.'); });
  };
  // Cập nhật danh sách từ theo tiến độ mới, cũng để đăng ký lại nếu trình duyệt đã đổi địa chỉ nhận
  if (push.on && canPush() && Notification.permission === 'granted' && (push.lang !== LANG || Date.now() - push.at > PUSH_RENEW))
    uploadPush().catch(e => console.warn('Push', e));
}
