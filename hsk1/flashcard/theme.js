// Màu giao diện: "green" là giao diện gốc (tên hiện là Mặc định), "goat" là giao diện năm Đinh Mùi 2027 (con Dê).
// Ai chưa tự chọn trong Cài đặt thì dùng giao diện mới nhất, tức là dòng cuối của THEMES. Thêm giao diện mới thì thêm vào cuối. Màu nằm ở cuối style.css.
// Nạp trong <head>, sau i18n.js, để trang có đúng màu ngay từ đầu. Chỉ lưu trên máy này. app.js gọi initTheme().
const THEME_KEY = 'hsk1-theme';
const THEMES = { green: { name: tr('Mặc định'), bar: '#1f6b4f' }, goat: { name: tr('Năm Đinh Mùi (2027)'), bar: '#a32a1e' } };
const TET = new Date(2027, 1, 6), NEXT_TET = new Date(2028, 0, 26); // mùng 1 Tết Đinh Mùi và Tết năm sau
const WISH = { zh: '羊年快乐', pinyin: 'yángnián kuàilè' };
const NEWEST = Object.keys(THEMES).at(-1);
let theme = NEWEST;
try { theme = localStorage.getItem(THEME_KEY) || theme; } catch {}
if (!Object.hasOwn(THEMES, theme)) theme = NEWEST;
function paintTheme() {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name=theme-color]').content = THEMES[theme].bar;
}
paintTheme();

// Ngọn lửa của chuỗi ngày học: ba lớp lửa lay động lệch nhịp nhau, thêm tàn lửa bay lên.
// today: hôm nay đã học thì cháy to, chưa học thì cháy nhỏ. Không có chuỗi thì lửa tắt. Chuỗi dài thì lửa to hơn.
function fire(streak, today) {
  const size = !streak ? 'off' : `${today ? 'lit' : 'low'} s${streak >= 30 ? 3 : streak >= 7 ? 2 : 1}`;
  return `<svg class="fire ${size}" viewBox="0 0 48 60" aria-hidden="true">
    <path class="f1" d="M26 3c1 10 16 17 16 34 0 11-8 19-18 19S6 48 6 37c0-8 4-13 7-19 1 4 3 6 6 7 0-8 1-16 7-22z"/>
    <path class="f2" d="M26 21c0 7 9 11 9 21 0 8-5 13-11 13s-11-5-11-12c0-5 2-8 4-12 1 3 2 4 4 4 0-5 1-10 5-14z"/>
    <path class="f3" d="M25 36c0 4 4 6 4 11 0 5-2 8-5 8s-6-3-6-7c0-5 5-7 7-12z"/>
    <g class="sparks"><circle cx="15" cy="16" r="1.600"/><circle cx="34" cy="14" r="1.300"/><circle cx="24" cy="6" r="1.100"/><circle cx="39" cy="24" r="1.200"/></g></svg>`;
}

// Con dê kiểu tranh cắt giấy: thân một màu, hoa văn là nét "cắt" màu vàng
const GOAT = `<svg class="goat" viewBox="0 0 132 112" aria-hidden="true">
  <g class="skin">
    <path d="M57 74h9l-1 34h-8zM69 76h9l1 32h-8zM96 74h9l1 34h-8zM107 70h9l2 38h-8z"/>
    <path class="tail" d="M110 48c6-9 16-11 18-5s-4 12-16 15z"/>
    <path d="M52 40c5-7 13-8 18-4 5-6 14-6 19-1 6-4 14-2 17 4 7 0 12 6 11 13 5 5 4 13-2 16-1 7-8 11-14 9-4 5-12 6-17 2-5 4-13 3-17-2-7 1-13-3-14-10-6-4-7-12-3-17z"/>
    <g class="head">
      <path d="M60 66c-9-2-15-9-18-20l-10 5c-5 3-11 3-14 0-3-2-3-6 0-9l15-14c4-5 10-7 16-5 8 2 13 9 15 17z"/>
      <path d="M22 51c0 6 2 11 6 15 2-5 4-10 4-16z"/>
      <path class="horn" d="M42 24c2-13 14-20 25-15 10 5 11 18 3 23-7 4-15-1-13-8 1-4 6-5 8-2"/>
      <path d="M50 32c7-1 13 2 16 8-7 3-14 1-18-4z" class="ear"/>
      <circle class="eye" cx="35" cy="34" r="2.200"/>
    </g>
  </g>
  <g class="cut">
    <path d="M70 60c-5 0-8-4-6-8s8-4 9 0-3 5-4 3M92 54c-5 0-8-4-6-8s8-4 9 0-3 5-4 3M88 72c-5 0-8-4-6-8s8-4 9 0-3 5-4 3M108 62c-5 0-8-4-6-8s8-4 9 0-3 5-4 3"/>
  </g></svg>`;

// Dòng chúc trên đầu trang chính, dê đứng trên mép khung bên dưới. Hết năm Đinh Mùi thì tự ẩn.
function renderYear() {
  const now = new Date().setHours(0, 0, 0, 0), left = Math.round((TET - now) / 864e5);
  const box = $('year');
  box.hidden = isNew() || theme !== 'goat' || now >= +NEXT_TET;
  if (box.hidden) return;
  const title = left > 0 ? tr`Còn ${left} ngày đến Tết Đinh Mùi` : left > -15 ? tr('Chúc mừng năm mới Đinh Mùi!') : tr('Năm Đinh Mùi, năm con Dê');
  box.innerHTML = `<div><b>${title}</b><button class="wish" data-wish><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6"/></svg><span><span class="zh" lang="zh-CN">${WISH.zh}</span> <span class="muted">${WISH.pinyin}</span><span class="sr">, ${tr('nghe câu chúc năm con Dê vui vẻ')}</span></span></button></div>${GOAT}`;
}
function initTheme() {
  const mark = () => $('themes').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.theme === theme));
  $('themes').innerHTML = Object.entries(THEMES).map(([id, t]) => `<button type="button" data-theme="${id}">${t.name}</button>`).join('');
  $('themes').onclick = e => {
    const id = e.target.closest('button')?.dataset.theme;
    if (!id) return;
    theme = id;
    try { localStorage.setItem(THEME_KEY, id); } catch {}
    paintTheme();
    mark();
    renderYear();
  };
  $('year').onclick = e => {
    if (!e.target.closest('[data-wish]')) return;
    const goat = $('year').querySelector('.goat');
    goat.classList.remove('hop'); goat.getBoundingClientRect(); goat.classList.add('hop'); // bấm lại thì dê nhảy lại
    sayText(WISH.zh, null);
  };
  mark();
}
