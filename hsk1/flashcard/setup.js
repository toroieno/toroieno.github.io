// Cài đặt lượt học: từ cần học, cách học, số từ mới. Mở bằng nút Cài đặt cạnh nút Góp ý.
// Chọn xong là lưu ngay. File này chỉ khai báo, app.js gọi initSetup().
const MODES = {
  zh: { group: 'Lật thẻ', name: 'Xem chữ Hán', note: 'Nhìn chữ, nhớ nghĩa' },
  vi: { group: 'Lật thẻ', name: 'Xem nghĩa', note: 'Nhìn nghĩa, nhớ chữ Hán' },
  audio: { group: 'Lật thẻ', name: 'Nghe', note: 'Nghe từ rồi đoán' },
  quiz: { group: 'Bài tập', name: 'Trắc nghiệm', note: 'Chọn 1 trong 4 đáp án' },
  pinyin: { group: 'Bài tập', name: 'Gõ pinyin', note: 'Nhìn chữ, gõ cách đọc' },
  tone: { group: 'Bài tập', name: 'Thanh điệu', note: 'Nghe rồi chọn thanh cho từng âm' },
  write: { group: 'Bài tập', name: 'Viết chữ', note: 'Viết từng nét theo thứ tự' }
};
const MODE_ICONS = {
  zh: 'M4 5h16v14H4zM12 8v8M8 11h8', vi: 'M4 5h16v14H4zM8 10h8M8 14h5', audio: 'M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11',
  quiz: 'M4 7l2 2 3-4M4 16l2 2 3-4M13 7h7M13 16h7', pinyin: 'M3 7h18v11H3zM7 11h.01M11 11h.01M15 11h.01M8 15h8', tone: 'M4 16l5-8 5 8 6-10', write: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3'
};
const LIMITS = ['5', '10', '20', '30'];

// Tên ngắn của phạm vi từ, xem inScope trong app.js
const SCOPES = { '*1': 'HSK 1', '*2': 'HSK 2', '*3': 'HSK 3', '*all': 'Tất cả từ', '*star': 'Từ đánh dấu sao', '*hard': 'Từ hay sai', '*9': 'Từ của chuẩn cũ' };
const scopeName = s => s === '*goal' ? `Mục tiêu HSK ${goal()?.level || 1}` : SCOPES[s] || (s.startsWith('r:') ? `Bộ ${s.slice(2)} ${radicalOf(s.slice(2)).name}` : `HSK ${s[0]}: ${s.slice(2)}`);
const modeOf = () => MODES[store.mode] ? store.mode : 'zh';

// Dòng tóm tắt trong khung xanh
function renderSummary() {
  $('setupLine').innerHTML = [scopeName(store.topic).replace('&', '&amp;'), MODES[modeOf()].name, store.topic === '*goal' ? `${freshWords([]).length} từ mới` : `${store.limit} từ mới`].map(t => `<span>${t}</span>`).join('');
}
function renderSetup() {
  $('topic').innerHTML = topicOptions(true);
  $('topic').value = store.topic;
  $('modes').innerHTML = ['Lật thẻ', 'Bài tập'].map(g => `<p class="muted">${g}</p><div class="mode-grid ${g === 'Lật thẻ' ? 'three-up' : ''}">${Object.entries(MODES).filter(([, m]) => m.group === g).map(([k, m]) =>
    `<button data-key="mode" data-value="${k}"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${MODE_ICONS[k]}"/></svg>${m.name}</button>`).join('')}</div>`).join('');
  $('limits').innerHTML = LIMITS.map(n => `<button data-key="limit" data-value="${n}">${n}</button>`).join('');
  markSetup();
}
// Đánh dấu lựa chọn hiện tại, không vẽ lại nút để không mất vị trí đang chọn
function markSetup() {
  $('setup').querySelectorAll('[data-key]').forEach(b => b.setAttribute('aria-pressed', String(store[b.dataset.key]) === b.dataset.value));
  $('limitSet').hidden = store.topic === '*goal'; // mục tiêu tự chia số từ mới
  $('modeNote').textContent = MODES[modeOf()].note;
  $('setupResult').textContent = $('headline').textContent;
}
function setOption(key, value) {
  store[key] = value;
  save(false);
  renderHome();
  if (view === 'games') renderGames();
  markSetup();
}
function initSetup() {
  $('openSetup').onclick = $('setupLine').onclick = () => {
    renderHome(); // để dòng kết quả đúng cả khi mở từ tab khác
    renderSetup();
    $('setup').showModal();
    $('setupBody').scrollTop = 0;
  };
  $('topic').onchange = e => setOption('topic', e.target.value);
  $('setupBody').onclick = e => { const b = e.target.closest('[data-key]'); if (b) setOption(b.dataset.key, b.dataset.value); };
  $('setupClose').onclick = $('setupDone').onclick = () => $('setup').close();
  $('setup').onclick = e => { if (e.target === $('setup')) $('setup').close(); }; // bấm ra ngoài bảng
}
