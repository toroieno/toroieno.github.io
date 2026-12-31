// Bảng xếp hạng và góp ý. File này chỉ khai báo, app.js gọi initCommunity() khi khởi động.
// Dùng Firebase đã nối ở account.js. Quy tắc bảo mật nằm trong firestore.rules.

// Báo lỗi sớm khi mất mạng, vì Firebase tự thử lại rất lâu
function online(task) {
  if (!navigator.onLine) return Promise.reject(new Error('offline'));
  return Promise.race([task(), new Promise((_, fail) => setTimeout(() => fail(new Error('timeout')), 12e3))]);
}

// ---------- Bảng xếp hạng ----------
const TOP = 20;
const WEEK = 100000; // week = số thứ tự tuần * WEEK + số lượt, để lọc đúng tuần và xếp hạng chỉ bằng một trường
const weekId = () => Math.floor((today() + 3) / 7); // tuần bắt đầu từ thứ Hai
const weekCount = () => {
  let n = 0;
  for (let d = weekId() * 7 - 3; d <= today(); d++) n += store.log[d] || 0;
  return Math.min(n, 9999);
};
// Trò không có ở đây (daily, parts, tone) thì chưa lên bảng. Muốn thêm phải sửa và Publish validBest trong firestore.rules trước,
// nếu không máy chủ sẽ từ chối cả dòng của người học.
const RANGE = { match: [5, 3600], memory: [6, 1000], truth: [1, 7000], mole: [1, 5000], sentence: [1, 8], listen: [1, 10], build: [1, 10], rain: [1, 5000] };
const myRow = () => ({
  name: store.name || tr('Người học'),
  week: weekId() * WEEK + weekCount(),
  known: WORDS.filter(w => card(w)?.level >= KNOWN).length,
  best: Object.fromEntries(Object.entries(store.best).filter(([id, n]) => RANGE[id] && n >= RANGE[id][0] && n <= RANGE[id][1]))
});

let joinedRank = null; // null: chưa biết, true/false: có tên trên bảng hay không
const rankRef = () => fb.D.doc(fb.db, 'leaderboard', user.uid);

// Gọi sau mỗi lần đồng bộ. Chỉ cập nhật khi người học đã tham gia, kể cả tham gia hay rời bảng từ máy khác.
async function pushRank() {
  if (!user || joinedRank === false) return;
  try {
    await online(() => fb.D.runTransaction(fb.db, async tx => {
      const snap = await tx.get(rankRef());
      joinedRank = snap.exists();
      if (joinedRank) tx.set(rankRef(), myRow());
    }));
  } catch (e) { console.warn('Rank', e); }
  if (view === 'rank') renderJoin();
}
async function setJoined(on) {
  $('rankJoin').disabled = $('rankLeave').disabled = true;
  try {
    await online(() => on ? fb.D.setDoc(rankRef(), myRow()) : fb.D.deleteDoc(rankRef()));
    joinedRank = on;
    note(on ? tr('Bạn đã có tên trên bảng xếp hạng.') : tr('Đã xóa tên bạn khỏi bảng xếp hạng.'));
  } catch (e) {
    console.warn('Rank', e);
    note(tr('Chưa thực hiện được. Hãy thử lại sau.'));
  }
  $('rankJoin').disabled = $('rankLeave').disabled = false;
  renderRank();
}
// Khi xóa tài khoản. Lỗi thì ném ra để không xóa dở dang.
async function removeRank() {
  try { await fb.D.deleteDoc(rankRef()); }
  catch (e) { if (e.code !== 'permission-denied') throw e; } // quy tắc cho bảng chưa được bật, tức là chưa có gì để xóa
  joinedRank = null;
}

const rankBoards = {
  week: { label: tr('Lượt học tuần này'), text: n => tr`${n} lượt`, mine: () => weekCount() },
  known: { label: tr('Số từ đã thuộc'), text: n => tr`${n} từ`, mine: () => myRow().known }
};
function rankQuery(id) {
  const { D, db } = fb, from = D.collection(db, 'leaderboard');
  if (id === 'week') return D.query(from, D.where('week', '>', weekId() * WEEK), D.orderBy('week', 'desc'), D.limit(TOP));
  if (id === 'known') return D.query(from, D.where('known', '>', 0), D.orderBy('known', 'desc'), D.limit(TOP));
  return D.query(from, D.orderBy(`best.${id}`, GAMES[id].low ? 'asc' : 'desc'), D.limit(TOP));
}

function renderJoin() {
  $('rankGuest').hidden = !!store.uid;
  $('rankOut').hidden = !user || joinedRank !== false;
  $('rankIn').hidden = !user || joinedRank !== true;
}
// Cúp vàng, bạc, đồng cho hạng 1, 2, 3, số hạng nằm trên thân cúp. Màu ở .cup-1 đến .cup-3 trong style.css
const cup = place => `<svg class="cup cup-${place}" viewBox="0 0 32 32" aria-hidden="true"><path class="ears" d="M8 6H3.500c0 6 2 9 6 9.500M24 6h4.500c0 6-2 9-6 9.500"/><path d="M7.500 3h17v9c0 5-3.500 8.500-8.500 8.500S7.500 17 7.500 12zM14 20h4v4.500h-4zM9.500 24.500h13V29h-13z"/><text x="16" y="15.500" text-anchor="middle">${place}</text></svg><span class="sr">${place}</span>`;
let rankCall = 0;
async function renderRank() {
  const id = $('rankBoard').value, board = rankBoards[id], call = ++rankCall;
  const say = text => { $('rankMsg').textContent = text; $('rankMsg').hidden = !text; };
  renderJoin();
  $('rankRows').innerHTML = '';
  $('rankRetry').hidden = true;
  say(tr('Đang tải…'));
  try {
    let rows;
    await online(async () => {
      await loadFirebase();
      rows = (await fb.D.getDocs(rankQuery(id))).docs;
    });
    if (call !== rankCall) return; // người dùng đã chọn bảng khác
    if (user && joinedRank === null) await pushRank();
    if (call !== rankCall) return;
    let place = 0, last;
    rows.forEach((doc, i) => {
      const d = doc.data();
      const n = id === 'week' ? d.week % WEEK : id === 'known' ? d.known : d.best[id];
      if (n !== last) { place = i + 1; last = n; } // bằng điểm thì cùng hạng
      const li = document.createElement('li'), me = doc.id === user?.uid;
      li.innerHTML = '<b class="place"></b><span class="who"></span><span class="score"></span>';
      li.classList.toggle('me', me);
      li.children[0].innerHTML = place <= 3 ? cup(place) : place;
      li.children[1].textContent = d.name + (me ? ` ${tr('(bạn)')}` : '');
      li.children[2].textContent = board ? board.text(n) : scoreText(id, n);
      $('rankRows').append(li);
    });
    const mine = board ? board.mine() : myRow().best[id];
    say(!rows.length ? tr('Chưa có ai trên bảng này. Hãy là người đầu tiên!')
      : joinedRank && !rows.some(r => r.id === user?.uid)
        ? mine ? tr`Bạn: ${board ? board.text(mine) : scoreText(id, mine)}, chưa vào ${TOP} hạng đầu.` : tr('Bạn chưa có kết quả ở bảng này.')
        : '');
  } catch (e) {
    if (call !== rankCall) return;
    console.warn('Rank', e);
    say(navigator.onLine ? tr('Chưa tải được bảng xếp hạng.') : tr('Bạn đang không có mạng.'));
    $('rankRetry').hidden = false;
  }
}

// ---------- Góp ý ----------
let fbWord = '', fbLast = 0;
function openFeedback(word = '') {
  fbWord = word;
  if (word) $('fbType').value = 'content';
  $('fbAbout').hidden = !word;
  $('fbAbout').textContent = word ? tr`Về từ: ${word} (${byHanzi.get(word).pinyin})` : '';
  $('fbError').textContent = '';
  $('feedback').showModal();
  $('fbText').focus();
}
async function sendFeedback() {
  const message = $('fbText').value.trim();
  const fail = text => $('fbError').textContent = text;
  if (message.length < 5) return fail(tr('Hãy viết ít nhất 5 ký tự.'));
  if (Date.now() - fbLast < 30e3) return fail(tr('Bạn vừa gửi góp ý. Hãy chờ nửa phút rồi gửi tiếp.'));
  fail('');
  $('fbSend').disabled = true;
  try {
    await online(async () => {
      await loadFirebase();
      const { D, db } = fb;
      await D.addDoc(D.collection(db, 'feedback'), {
        type: $('fbType').value, message, contact: $('fbContact').value.trim(), word: fbWord,
        screen: `${innerWidth}x${innerHeight} ${view} ${store.mode}`, createdAt: D.serverTimestamp()
      });
    });
    fbLast = Date.now();
    $('fbText').value = '';
    $('feedback').close();
    note(tr('Đã gửi. Cảm ơn bạn đã góp ý!'));
  } catch (e) {
    console.warn('Feedback', e);
    fail(navigator.onLine ? tr('Chưa gửi được. Nội dung vẫn còn ở đây, hãy thử lại sau.') : tr('Bạn đang không có mạng. Hãy thử lại khi có mạng.'));
  }
  $('fbSend').disabled = false;
}

function initCommunity() {
  $('rankBoard').innerHTML = `<optgroup label="${tr('Học tập')}">${Object.entries(rankBoards).map(([id, b]) => `<option value="${id}">${b.label}</option>`).join('')}</optgroup>
    <optgroup label="${tr('Trò chơi')}">${Object.entries(GAMES).filter(([id]) => RANGE[id]).map(([id, g]) => `<option value="${id}">${g.name}</option>`).join('')}</optgroup>`;
  $('rankBoard').onchange = $('rankRetry').onclick = () => renderRank();
  $('rankSignup').onclick = () => openForm('signup');
  $('rankJoin').onclick = () => setJoined(true);
  $('rankLeave').onclick = () => setJoined(false);
  $('openFeedback').onclick = () => openFeedback();
  $('fbCancel').onclick = () => $('feedback').close();
  $('fbForm').onsubmit = e => { e.preventDefault(); sendFeedback(); };
}
