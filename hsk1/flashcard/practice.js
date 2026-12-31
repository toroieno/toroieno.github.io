// Tab Luyện tập: mọi cách học ngoài bài hôm nay, chia theo nhóm. Mục vừa dùng nằm trên cùng.
// Thêm một phần học mới thì thêm một dòng vào PRACTICE. File này chỉ khai báo, app.js gọi initPractice().
const LAST_KEY = 'hsk1-last'; // mục dùng gần nhất trên máy này
const RESCUE_WAY = { id: 'openRescue', name: tr('Câu cứu nguy'), note: () => tr('Khi không hiểu hoặc cần giúp gấp'), run: () => show('rescue'),
  icon: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.3-1 .8-1 1.700M12 17v.01' };
const PRACTICE = [
  { title: tr('Nói'), ways: [
    { id: 'openScenes', name: tr('Tình huống thật'), note: () => sceneNote(), run: () => show('scenes'), icon: 'M3 5h12v8H8l-3 3v-3H3zM18 9h3v8h-2v3l-3-3h-5' },
    { id: 'openFrames', name: tr('Tập đặt câu'), note: () => composeNote(), run: () => show('frames'), icon: 'M4 5h16v11H11l-4 4v-4H4zM8 9h8M8 12h5' },
    { id: 'openQuick', name: tr('Phản xạ 8 giây'), note: () => quickNote(), run: () => show('quick'), icon: 'M12 7a7 7 0 1 0 0 14a7 7 0 1 0 0-14M12 10v4l2.500 1.500M9 3h6' },
    { id: 'openMine', name: tr('Câu của tôi'), note: () => mineNote(), run: () => { mineEdit = false; show('mine'); }, icon: 'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3' }
  ] },
  { title: tr('Ôn từ'), ways: [
    { id: 'free', name: tr('Ôn tự do'), note: () => tr`${scopeName(store.topic)}, ${inTopic().length} từ`, run: () => start(true), hide: () => !inTopic().length, icon: 'M4 8h12a4 4 0 0 1 4 4M13 5l3 3-3 3M20 16H8a4 4 0 0 1-4-4M11 19l-3-3 3-3' },
    { id: 'openHard', name: tr('Ôn từ hay sai'), note: () => { const n = WORDS.filter(isHard).length; return n ? tr`${n} từ, tập phân biệt với các từ dễ nhầm` : tr('Chưa có từ nào'); }, run: () => show('hard'), icon: 'M12 4l9 16H3zM12 10v4M12 17v.01' }
  ] },
  { title: tr('Đọc và thi thử'), ways: [
    { id: 'openStories', name: tr('Đọc đoạn ngắn'), note: () => readNote(), run: () => show('stories'), icon: 'M12 6c-2-1.500-5-2-9-2v14c4 0 7 .5 9 2 2-1.500 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14' },
    { id: 'openExams', name: tr('Thi thử HSK 1'), note: () => examNote(), run: () => show('exams'), icon: 'M6 3h9l4 4v14H6zM9 12l2 2 4-4M9 18h6' }
  ] },
  { title: tr('Chơi'), ways: [
    { id: 'openGames', name: tr('Trò chơi'), note: () => tr`${Object.keys(GAMES).length + 2} trò, có Quán ăn nhỏ và Tây Du Ký`, run: () => show('games'), icon: 'M7 8h10a5 5 0 0 1 4.800 6.400l-.6 2a2.600 2.600 0 0 1-4.400.9L15 15H9l-1.800 2.300a2.600 2.600 0 0 1-4.400-.9l-.6-2A5 5 0 0 1 7 8zM8 10v3M6.500 11.500h3M16 11.500v.01' }
  ] }
];
const wayRow = (w, id, note) => `<li><button ${id ? `id="${w.id}"` : ''} data-way="${w.id}"><span class="way-ico"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${w.icon}"/></svg></span>
  <span class="way-text"><b>${w.name}</b><span class="muted">${note}</span></span></button></li>`;
const wayOf = id => [RESCUE_WAY, ...PRACTICE.flatMap(g => g.ways)].find(w => w.id === id);
function renderPractice() {
  let last = null;
  try { last = PRACTICE.flatMap(g => g.ways).find(w => w.id === localStorage.getItem(LAST_KEY)); } catch {}
  if (last?.hide?.()) last = null;
  $('practiceTop').innerHTML = (last ? wayRow(last, false, tr('Dùng gần đây nhất')) : '') + wayRow(RESCUE_WAY, true, RESCUE_WAY.note());
  $('practiceGroups').innerHTML = PRACTICE.map(g => `<div><h3>${g.title}</h3><ul class="ways">${g.ways.filter(w => !w.hide?.()).map(w => wayRow(w, true, w.note())).join('')}</ul></div>`).join('');
}
function initPractice() {
  $('practice').onclick = e => {
    const w = wayOf(e.target.closest('[data-way]')?.dataset.way);
    if (!w) return;
    if (w !== RESCUE_WAY) try { localStorage.setItem(LAST_KEY, w.id); } catch {}
    w.run();
  };
}
