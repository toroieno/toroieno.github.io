// Mốc chuỗi ngày học: màn chúc mừng khi vừa đạt, và huy hiệu trong tab Tiến độ.
// Ngày đạt mốc tính lại từ lịch học (streakInfo trong app.js), nên không cần lưu thêm và máy nào đăng nhập cũng có đủ huy hiệu.
// Mỗi mốc kèm một câu tiếng Trung. Thêm mốc thì thêm một dòng, theo thứ tự tăng dần.
const MILESTONES = [
  { n: 7, zh: '好的开始', pinyin: 'hǎo de kāishǐ', vi: tr('Khởi đầu tốt đẹp') },
  { n: 30, zh: '坚持就是胜利', pinyin: 'jiānchí jiù shì shènglì', vi: tr('Kiên trì là chiến thắng') },
  { n: 100, zh: '水滴石穿', pinyin: 'shuǐ dī shí chuān', vi: tr('Nước chảy đá mòn') },
  { n: 365, zh: '学无止境', pinyin: 'xué wú zhǐ jìng', vi: tr('Việc học không có điểm dừng') }
];
const SEEN_KEY = 'hsk1-milestone'; // các màn chúc mừng đã xem trên máy này: ["7:20818", ...]
let shownMilestone = null;

function openMilestone(m, day) {
  shownMilestone = m;
  const next = MILESTONES.find(x => x.n > m.n);
  $('mileFire').innerHTML = fire(m.n, true);
  $('mileTitle').textContent = tr`${m.n} ngày liên tiếp!`;
  $('mileDay').textContent = tr`Đạt được: ${dateText(day, { day: 'numeric', month: 'numeric', year: 'numeric' })}`;
  $('mileZh').textContent = m.zh;
  $('milePinyin').textContent = m.pinyin;
  $('mileVi').textContent = m.vi;
  $('mileNext').textContent = next ? tr`Mốc tiếp theo: ${next.n} ngày` : tr('Bạn đã đạt mốc cao nhất.');
  $('milestone').showModal();
}
// show() gọi mỗi khi đổi màn hình. Chỉ chúc mừng mốc đạt hôm nay hoặc hôm qua, và không chen ngang lúc đang học, chơi.
function cheerMilestone() {
  if (document.body.classList.contains('playing') || document.querySelector('dialog[open]')) return;
  const { reached } = streakInfo(), now = today();
  let seen = [];
  try { seen = JSON.parse(localStorage.getItem(SEEN_KEY)) || []; } catch {}
  const m = MILESTONES.findLast(x => reached[x.n] >= now - 1 && !seen.includes(`${x.n}:${reached[x.n]}`));
  if (!m) return;
  try { localStorage.setItem(SEEN_KEY, JSON.stringify([...seen, `${m.n}:${reached[m.n]}`].slice(-20))); } catch { return; } // không lưu được thì thôi, tránh hiện đi hiện lại
  openMilestone(m, reached[m.n]);
}
function renderMilestones() {
  const { n: streak, reached } = streakInfo(), next = MILESTONES.find(m => m.n > streak);
  $('badges').innerHTML = MILESTONES.map(m => {
    const day = reached[m.n];
    return `<li><button data-mile="${m.n}" ${day ? '' : 'disabled'}><span class="medal">${fire(day ? 1 : 0, true)}</span><b>${tr`${m.n} ngày`}</b><small>${day ? dateText(day, { day: 'numeric', month: 'numeric', year: '2-digit' }) : tr('Chưa đạt')}</small></button></li>`;
  }).join('');
  $('badgeNext').innerHTML = next ? `${tr`Còn ${next.n - streak} ngày đến mốc ${next.n} ngày`}<span class="meter" aria-hidden="true"><i class="k" style="width:${Math.round(streak / next.n * 100)}%"></i></span>` : tr('Bạn đã đạt mốc cao nhất.');
}
function initMilestones() {
  $('badges').onclick = e => {
    const n = +e.target.closest('[data-mile]')?.dataset.mile;
    if (n) openMilestone(MILESTONES.find(m => m.n === n), streakInfo().reached[n]);
  };
  $('mileSay').onclick = () => sayText(shownMilestone.zh, null);
  $('mileClose').onclick = () => $('milestone').close();
  $('milestone').addEventListener('close', stopSound);
}
