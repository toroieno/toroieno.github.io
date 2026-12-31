// Tài khoản và đồng bộ tiến độ qua Firebase. File này chỉ khai báo, app.js gọi initAccount() khi khởi động.
// Tiến độ luôn lưu trên máy trước (localStorage). Đăng nhập chỉ thêm một bản trên mạng ở users/{uid}.
// Khách không tải thư viện Firebase, trừ khi mở form tài khoản.

// Cấu hình này được phép công khai. Dữ liệu được bảo vệ bằng Rules trong Firestore.
const FIREBASE = {
  apiKey: 'AIzaSyDG3WbI0KMp7wilbUdVekUx-LL9hD_ou9E',
  authDomain: 'hsk1-flashcard.firebaseapp.com',
  projectId: 'hsk1-flashcard',
  storageBucket: 'hsk1-flashcard.firebasestorage.app',
  messagingSenderId: '731513654948',
  appId: '1:731513654948:web:c4ee3679009b0931a36031'
};
const SDK = 'https://www.gstatic.com/firebasejs/13.5.1/firebase-';

let fb = null;        // {A: thư viện auth, D: thư viện firestore, auth, db}
let fbReady = null;
let user = null;
let leaving = false;  // đang chủ động đăng xuất hoặc xóa tài khoản
let newName = '';     // tên vừa nhập ở form đăng ký
let syncing = null, syncNote = '', lastSync = 0;

function loadFirebase() {
  fbReady ??= (async () => {
    const [App, A, D] = await Promise.all(['app', 'auth', 'firestore-lite'].map(m => import(`${SDK}${m}.js`)));
    const app = App.initializeApp(FIREBASE);
    const auth = A.initializeAuth(app, { persistence: [A.indexedDBLocalPersistence, A.browserLocalPersistence] });
    auth.languageCode = LANG;
    fb = { A, D, auth, db: D.getFirestore(app) };
    A.onAuthStateChanged(auth, onUser);
    await auth.authStateReady();
  })().catch(e => { fbReady = null; throw e; });
  return fbReady;
}

function onUser(u) {
  if (user?.uid !== u?.uid) joinedRank = null;
  user = u;
  if (u && !leaving) {
    // Máy đang giữ tiến độ của tài khoản khác thì không được trộn vào tài khoản này
    if (store.uid && store.uid !== u.uid) clearLocal();
    store.uid = u.uid;
    if (newName) { store.name = newName; newName = ''; }
    save(false);
    sync();
  }
  renderAccount();
}
function clearLocal() {
  const { topic, mode, limit } = store;
  store = { ...EMPTY(), topic, mode, limit };
  save(false);
}

// ---------- Đồng bộ ----------
// Trộn bản trên mạng vào bản trên máy
function absorb(remote) {
  const reset = Number(remote.updatedAt?.reset) || 0, mine = store.reset || 0;
  if (store.joined && reset < mine) return;       // vừa xóa tiến độ ở máy này, bản trên mạng đã cũ
  if (store.joined && reset > mine) Object.assign(store, EMPTY()); // đã xóa tiến độ ở máy khác
  store.reset = reset;
  mergeData({ ...remote, hist: remote.updatedAt?.hist, goal: remote.updatedAt?.goal, read: remote.updatedAt?.read, exams: remote.updatedAt?.exams, says: remote.updatedAt?.says, used: remote.updatedAt?.used, scenes: remote.updatedAt?.scenes, quick: remote.updatedAt?.quick, path: remote.updatedAt?.path });
  if (typeof remote.name === 'string' && remote.name) store.name = remote.name;
}
async function runSync(rename) {
  const uid = user.uid, { D, db } = fb, ref = D.doc(db, 'users', uid);
  let sent = -1;
  await D.runTransaction(db, async tx => {
    const snap = await tx.get(ref);
    if (store.uid !== uid || leaving) return;
    if (snap.exists()) absorb(snap.data());
    sent = changes;
    if (snap.exists() && store.joined && !store.dirty && !rename) return; // chỉ tải về, không có gì để ghi
    const { cards, stars, miss, log, best, hist, goal, read, exams, says, used, scenes, quick, path } = store;
    tx.set(ref, {
      name: rename || store.name || tr('Người học'), cards, stars, miss, log, best,
      updatedAt: { saved: Date.now(), reset: store.reset || 0, hist, goal, read, exams, says, used, scenes, quick, path } // các mục này nằm ở đây vì Rules không cho thêm trường mới ở ngoài
    });
  });
  if (store.uid !== uid || leaving) return;
  if (rename) store.name = rename;
  store.joined = true;
  if (sent === changes) store.dirty = false; // có thay đổi mới trong lúc gửi thì để lần sau
  save(false);
}
// Trả về true nếu thành công. Không chạy hai lần cùng lúc.
async function sync(rename) {
  while (syncing) await syncing;
  if (!user || leaving) return false;
  syncNote = tr('Đang đồng bộ…');
  renderAccount();
  let ok = false;
  // Firebase tự thử lại rất lâu khi mất mạng, nên phải tự giới hạn thời gian chờ
  const limit = new Promise((_, fail) => setTimeout(() => fail(new Error('timeout')), navigator.onLine ? 12e3 : 0));
  syncing = Promise.race([runSync(rename), limit]).then(() => {
    ok = true;
    lastSync = Date.now();
    syncNote = tr`Đã đồng bộ lúc ${new Date().toLocaleTimeString(DATE_LANG, { hour: '2-digit', minute: '2-digit' })}`;
  }, e => {
    console.warn('Sync', e);
    syncNote = tr('Chưa đồng bộ được. Tiến độ vẫn lưu trên máy và sẽ gửi lại sau.');
  });
  await syncing;
  syncing = null;
  if (ok) pushRank();
  if (ok && view === 'home') renderHome();
  if (view === 'stats-view') renderStats(); else renderAccount();
  if (ok && view === 'rank') renderJoin();
  return ok;
}
// Gọi khi xong một lượt học, một ván chơi hoặc rời trang, không gọi sau từng thẻ để tiết kiệm lượt ghi
function syncIfNeeded() {
  if (!store.uid || !store.dirty) return;
  if (user) { if (!syncing) sync(); }
  else loadFirebase().catch(() => {}); // lần trước mất mạng nên chưa tải được thư viện
}

// ---------- Giao diện ----------
const FORMS = {
  signup: { title: tr('Đăng ký'), submit: tr('Đăng ký'), fields: ['name', 'email', 'password'], links: ['login'],
    text: tr('Tiến độ đang có trên máy này sẽ được lưu vào tài khoản.') },
  login: { title: tr('Đăng nhập'), submit: tr('Đăng nhập'), fields: ['email', 'password'], links: ['signup', 'forgot'],
    text: tr('Tiến độ trên máy này sẽ được gộp với tiến độ trong tài khoản.') },
  forgot: { title: tr('Quên mật khẩu'), submit: tr('Gửi link đặt lại'), fields: ['email'], links: ['login'],
    text: tr('Nhập email đã đăng ký, bạn sẽ nhận được link để đặt mật khẩu mới.') },
  rename: { title: tr('Đổi tên hiển thị'), submit: tr('Lưu'), fields: ['name'], links: [], text: '' },
  remove: { title: tr('Xóa tài khoản'), submit: tr('Xóa vĩnh viễn'), fields: ['password'], links: [],
    text: tr('Xóa tài khoản, tiến độ trên mạng và tên trên bảng xếp hạng, không thể khôi phục. Tiến độ trên máy này vẫn được giữ. Nhập mật khẩu để xác nhận.') }
};
const LINKS = { signup: tr('Chưa có tài khoản? Đăng ký'), login: tr('Đã có tài khoản? Đăng nhập'), forgot: tr('Quên mật khẩu?') };
const ERRORS = {
  'auth/email-already-in-use': tr('Email này đã có tài khoản. Hãy đăng nhập.'),
  'auth/invalid-email': tr('Email không hợp lệ.'),
  'auth/weak-password': tr('Mật khẩu quá yếu, hãy dùng ít nhất 8 ký tự.'),
  'auth/password-does-not-meet-requirements': tr('Mật khẩu chưa đủ mạnh, hãy thêm chữ hoa, số hoặc ký tự đặc biệt.'),
  'auth/invalid-credential': tr('Email hoặc mật khẩu không đúng.'),
  'auth/wrong-password': tr('Mật khẩu không đúng.'),
  'auth/user-not-found': tr('Email hoặc mật khẩu không đúng.'),
  'auth/user-disabled': tr('Tài khoản này đã bị khóa.'),
  'auth/too-many-requests': tr('Thử quá nhiều lần. Hãy chờ vài phút rồi thử lại.'),
  'auth/network-request-failed': tr('Không có mạng. Hãy kiểm tra kết nối rồi thử lại.')
};
const errorText = e => ERRORS[e?.code] || (navigator.onLine ? tr('Có lỗi xảy ra, hãy thử lại.') : ERRORS['auth/network-request-failed']);

// Nút ở góc phải đầu trang: chưa đăng nhập (hoặc hết phiên) thì mở form, đã đăng nhập thì hiện chữ cái đầu của tên
const needLogin = () => !store.uid || !user && !!fb;
function renderAccTop() {
  const b = $('accTop'), out = needLogin(), name = store.name || tr('Người học');
  b.classList.toggle('in', !out);
  b.textContent = out ? tr('Đăng nhập') : [...name.trim()][0].toUpperCase();
  if (out) { b.removeAttribute('aria-label'); b.removeAttribute('title'); }
  else { b.title = tr`Tài khoản: ${name}`; b.setAttribute('aria-label', b.title); }
}
function openAccount() {
  if (needLogin()) return openForm('login');
  show('stats-view');
  $('accHead').scrollIntoView();
  $('accHead').focus({ preventScroll: true });
}
function renderAccount() {
  renderAccTop();
  $('hello').hidden = !store.uid || !store.name;
  $('hello').textContent = tr`Chào ${store.name}!`;
  $('accGuest').hidden = !!store.uid;
  $('accUser').hidden = !store.uid;
  if (!store.uid) return;
  $('accName').textContent = store.name || tr('Người học');
  $('accEmail').textContent = user?.email || '';
  const expired = !user && !!fb;
  $('accSync').textContent = expired ? tr('Phiên đăng nhập đã hết. Hãy đăng nhập lại để tiếp tục đồng bộ.')
    : user ? syncNote : navigator.onLine ? tr('Đang kết nối…') : tr('Đang không có mạng. Tiến độ vẫn lưu trên máy.');
  $('accLogin').hidden = !expired;
  for (const id of ['accNow', 'accRename', 'accRemove']) $(id).hidden = !user;
}

let form; // tên form đang mở
// Hiện hoặc ẩn mật khẩu đang gõ. Mắt có gạch chéo nghĩa là đang ẩn
function showPassword(on) {
  $('f_password').type = on ? 'text' : 'password';
  $('passEye').setAttribute('aria-pressed', on);
  $('passEye').title = tr(on ? 'Ẩn mật khẩu' : 'Hiện mật khẩu');
}
function openForm(name) {
  form = name;
  const f = FORMS[name];
  $('accTitle').textContent = f.title;
  $('accText').textContent = f.text;
  $('accSubmit').textContent = f.submit;
  $('accSubmit').className = `btn ${name === 'remove' ? 'again' : 'primary'}`;
  for (const k of ['name', 'email', 'password']) {
    const input = $(`f_${k}`), on = f.fields.includes(k);
    input.closest('.pass, label').hidden = !on;
    input.disabled = !on; // ô bị tắt thì trình duyệt không bắt nhập
  }
  showPassword(false);
  $('f_password').value = '';
  $('f_password').autocomplete = name === 'signup' ? 'new-password' : 'current-password';
  $('f_password').minLength = name === 'signup' ? 8 : 0;
  $('passHint').hidden = name !== 'signup';
  if (name === 'rename') $('f_name').value = store.name || '';
  $('accLinks').innerHTML = f.links.map(l => `<button type="button" class="link" data-form="${l}">${LINKS[l]}</button>`).join('');
  $('accError').textContent = '';
  if (!$('account').open) $('account').showModal();
  $(`f_${f.fields[0]}`).focus();
  loadFirebase().catch(() => {}); // tải trước cho nhanh, lỗi sẽ báo lúc gửi
}
async function submitForm() {
  const name = $('f_name').value.trim(), email = $('f_email').value.trim(), password = $('f_password').value;
  if (['signup', 'rename'].includes(form) && !name) return $('accError').textContent = tr('Hãy nhập tên hiển thị.');
  const task = form;
  $('accError').textContent = '';
  $('accSubmit').disabled = true;
  try {
    await loadFirebase();
    const { A, D, auth, db } = fb;
    if (task === 'signup') {
      newName = name;
      await A.createUserWithEmailAndPassword(auth, email, password);
      note(tr`Đã tạo tài khoản. Chào ${name}!`);
    } else if (task === 'login') {
      await A.signInWithEmailAndPassword(auth, email, password);
      note(tr('Đã đăng nhập.'));
    } else if (task === 'forgot') {
      await A.sendPasswordResetEmail(auth, email);
      note(tr('Nếu email này có tài khoản, link đặt lại mật khẩu đã được gửi. Hãy xem cả thư rác.'));
    } else if (task === 'rename') {
      if (!await sync(name)) throw new Error('rename');
      note(tr('Đã đổi tên hiển thị.'));
    } else {
      await A.reauthenticateWithCredential(user, A.EmailAuthProvider.credential(user.email, password));
      while (syncing) await syncing;
      leaving = true;
      await removeRank();
      await D.deleteDoc(D.doc(db, 'users', user.uid));
      await A.deleteUser(user);
      for (const k of ['uid', 'name', 'joined', 'reset', 'dirty']) delete store[k]; // trở lại làm khách, giữ tiến độ
      save(false);
      note(tr('Đã xóa tài khoản. Tiến độ trên máy này vẫn còn.'));
    }
    $('f_password').value = '';
    $('account').close();
  } catch (e) {
    console.warn('Account', e);
    newName = '';
    $('accError').textContent = errorText(e);
  } finally {
    leaving = false;
    $('accSubmit').disabled = false;
    renderAccount();
    if (view === 'rank') renderRank();
    if (view === 'done') $('doneGuest').hidden = !!store.uid;
  }
}
async function logOut() {
  if (user && store.dirty) await sync();
  const lost = store.dirty ? ` ${tr('Tiến độ mới nhất CHƯA đồng bộ được và sẽ mất.')}` : '';
  if (!confirm(tr`Đăng xuất và xóa tiến độ khỏi máy này? Bản trong tài khoản vẫn còn.${lost}`)) return;
  leaving = true;
  try {
    await loadFirebase(); // cần có thư viện để xóa phiên đăng nhập đã lưu
    await fb.A.signOut(fb.auth);
    clearLocal();
    note(tr('Đã đăng xuất.'));
  } catch { note(tr('Chưa đăng xuất được. Hãy kiểm tra mạng rồi thử lại.')); }
  leaving = false;
  renderStats();
}

function initAccount() {
  $('accTop').onclick = openAccount;
  $('accSignup').onclick = () => openForm('signup');
  $('accSignin').onclick = $('accLogin').onclick = () => openForm('login');
  $('accRename').onclick = () => openForm('rename');
  $('accRemove').onclick = () => openForm('remove');
  $('accNow').onclick = () => sync();
  $('accOut').onclick = logOut;
  $('passEye').onclick = () => {
    const input = $('f_password'), { selectionStart: a, selectionEnd: b } = input;
    showPassword(input.type === 'password');
    input.focus();
    input.setSelectionRange(a, b); // đổi kiểu ô thì con trỏ nhảy về đầu
  };
  $('account').addEventListener('close', () => showPassword(false));
  $('accCancel').onclick = () => $('account').close();
  $('accLinks').onclick = e => { const b = e.target.closest('[data-form]'); if (b) openForm(b.dataset.form); };
  $('accForm').onsubmit = e => { e.preventDefault(); submitForm(); };
  addEventListener('online', () => { if (user) sync(); else if (store.uid) loadFirebase().catch(() => {}); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) syncIfNeeded();
    else if (user && Date.now() - lastSync > 5 * 60e3) sync(); // lấy tiến độ mới từ máy khác
  });
  // App đang mở ở tab khác và vừa lưu: dùng bản đó để hai tab không ghi đè nhau
  addEventListener('storage', e => {
    if (e.key !== KEY || !e.newValue) return;
    const { topic, mode, limit } = store;
    store = { ...EMPTY(), ...JSON.parse(e.newValue), topic, mode, limit };
    checkTopic();
    if (['home', 'practice', 'list', 'games', 'stats-view'].includes(view)) show(view);
    if (store.uid) loadFirebase().catch(() => {});
    renderAccount();
  });
  // Quay lại bằng nút Back: trang được lấy từ bộ nhớ với tiến độ cũ, có thể ghi đè phần trò Quán ăn nhỏ vừa lưu, nên tải lại
  addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
  if (store.uid) loadFirebase().catch(renderAccount);
  renderAccount();
}
