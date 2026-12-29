// Nối các trò chơi ở thư mục khác (../restaurant, ../journey) với dữ liệu học của app flashcard. App flashcard không nạp file này.
// Hai trang cùng địa chỉ nên dùng chung localStorage. Luôn đọc lại ngay trước khi ghi, và chỉ sửa đúng phần cần sửa.
// Dạng dữ liệu xem ở đầu app.js. App flashcard tự nhận thay đổi và đồng bộ lên tài khoản.
const CARDS_KEY = 'hsk1-flashcard';
function readCards() {
  try { const s = JSON.parse(localStorage.getItem(CARDS_KEY)); return s && typeof s === 'object' ? s : null; } catch { return null; }
}
function writeCards(edit) {
  const s = readCards() || {};
  edit(s);
  s.dirty = true;
  try { localStorage.setItem(CARDS_KEY, JSON.stringify(s)); } catch {}
}
function today() {
  const d = new Date();
  return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
}
// Mức cần ôn của một từ: hay sai nặng nhất, rồi đến đánh dấu sao và đến hạn ôn. 0 là không cần ưu tiên.
const missesOf = (hanzi, s) => { const m = s?.miss?.[hanzi]; return typeof m === 'number' ? m : m?.n || 0; };
function needOfWord(hanzi, s) {
  if (!s) return 0;
  const c = s.cards?.[hanzi];
  return Math.min(missesOf(hanzi, s), 3) * 2 + (s.stars?.[hanzi] > 0 ? 2 : 0) + (c && c.due <= today() ? 2 : 0);
}
const starred = hanzi => readCards()?.stars?.[hanzi] > 0;
