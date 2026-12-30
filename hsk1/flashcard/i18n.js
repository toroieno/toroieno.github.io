// Ngôn ngữ của app: tiếng Việt (gốc) hoặc tiếng Anh. Dùng chung cho flashcard và hai trò ../restaurant, ../journey.
// Trong code viết thẳng tiếng Việt: tr('Đóng') hoặc tr`Học ${n} từ`. Bản tiếng Anh nằm ở en/ui.js, khóa là câu tiếng Việt.
// Câu chưa có bản dịch thì vẫn hiện tiếng Việt. Đổi ngôn ngữ thì tải lại trang, nên mọi bảng dữ liệu chỉ cần tính một lần.
// Nạp file này đầu tiên trong <head>. data-en là các file chỉ cần khi dùng tiếng Anh. Cuối <body> gọi translatePage().
const LANG_KEY = 'hsk-lang';
const readLang = () => { try { return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'vi'; } catch { return 'vi'; } };
const LANG = readLang(), EN = LANG === 'en';
const DATE_LANG = EN ? 'en-GB' : 'vi-VN';

// Trong bản dịch: {0} là giá trị thứ nhất, {0|word|words} chọn từ theo số ít, số nhiều
function tr(text, ...values) {
  const key = typeof text === 'string' ? text : text.reduce((out, part, i) => `${out}{${i - 1}}${part}`);
  const found = EN && typeof UI_EN !== 'undefined' ? UI_EN[key.replace(/\s+/g, ' ')] : undefined;
  return (found ?? key).replace(/\{(\d)(?:\|([^|}]*)\|([^}]*))?\}/g, (all, i, one, many) => one === undefined ? values[i] : Math.abs(values[i]) === 1 ? one : many);
}
function setLang(lang) {
  try { localStorage.setItem(LANG_KEY, lang); } catch { return; }
  location.reload();
}
// Hai nút chọn ngôn ngữ. Tên ngôn ngữ luôn viết bằng chính ngôn ngữ đó để ai cũng tìm được
const langButtons = () => [['vi', 'Tiếng Việt'], ['en', 'English']].map(([id, name]) => `<button type="button" lang="${id}" data-lang="${id}" aria-pressed="${id === LANG}">${name}</button>`).join('');
document.addEventListener('click', e => {
  const lang = e.target.closest('[data-lang]')?.dataset.lang;
  if (lang && lang !== LANG) setLang(lang);
});
// Quay lại bằng nút Back sau khi đã đổi ngôn ngữ ở trang khác
addEventListener('pageshow', e => { if (e.persisted && readLang() !== LANG) location.reload(); });

// Dịch phần chữ viết sẵn trong HTML
function translatePage() {
  document.querySelectorAll('.lang-pick').forEach(el => { el.innerHTML = langButtons(); });
  if (!EN) return;
  const swap = text => { const s = text.trim(); return s ? text.replace(s, () => tr(s)) : text; };
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) if (!/^(SCRIPT|STYLE)$/.test(walk.currentNode.parentNode.tagName)) walk.currentNode.data = swap(walk.currentNode.data);
  for (const name of ['aria-label', 'placeholder', 'title']) document.querySelectorAll(`[${name}]`).forEach(el => el.setAttribute(name, swap(el.getAttribute(name))));
  document.title = swap(document.title);
  document.documentElement.style.visibility = '';
}
if (EN) {
  document.documentElement.lang = 'en';
  document.documentElement.style.visibility = 'hidden'; // không để chữ tiếng Việt hiện ra rồi mới đổi
  for (const src of document.currentScript.dataset.en.split(' ')) document.write(`<script src="${src}"><\/script>`);
}
