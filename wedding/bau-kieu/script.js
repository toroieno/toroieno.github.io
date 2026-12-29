const $ = id => document.getElementById(id);

/* Trước ngày cưới thì đếm ngược, sau ngày cưới thì đếm số ngày đã về chung một nhà */
const WEDDING = new Date('2025-07-22T10:00:00+07:00');
const days = (Date.now() - WEDDING) / 864e5;
$('count-label').textContent = days < 0 ? 'Đám cưới sẽ diễn ra sau' : 'Chúng mình đã về chung một nhà được';
$('count-days').textContent = Math.floor(Math.abs(days)).toLocaleString('vi-VN');
$('count').hidden = false;

/* Xem ảnh lớn: nút, phím mũi tên hoặc vuốt */
const photos = [...document.querySelectorAll('.gallery a')];
const viewer = $('viewer');
let at = 0, startX = null;
function show(i) {
  at = (i + photos.length) % photos.length;
  $('photo').src = photos[at].href;
  $('photo').alt = photos[at].querySelector('img').alt;
}
photos.forEach((a, i) => a.addEventListener('click', e => {
  if (!viewer.showModal) return;
  e.preventDefault(); show(i); viewer.showModal();
}));
$('prev').onclick = () => show(at - 1);
$('next').onclick = () => show(at + 1);
$('close').onclick = () => viewer.close();
viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
viewer.addEventListener('close', () => photos[at].focus({ preventScroll: true }));
viewer.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') show(at - 1);
  if (e.key === 'ArrowRight') show(at + 1);
});
viewer.addEventListener('touchstart', e => { startX = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
viewer.addEventListener('touchend', e => {
  if (startX === null) return;
  const d = e.changedTouches[0].clientX - startX;
  if (Math.abs(d) > 50) show(at + (d < 0 ? 1 : -1));
});

/* Lời chúc: gửi email qua EmailJS và lưu vào Google Sheet, một trong hai thành công là được */
const SHEET = 'https://script.google.com/macros/s/AKfycbytnBxqIcFayPVeVDwrMMn6Hgw2-h7OvRL2LmD29HtVZBkAKq6UCM3Zq-1I97BhAYR5/exec';
const sendMail = data => fetch('https://api.emailjs.com/api/v1.0/email/send', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ service_id: 'service_l42i14e', template_id: 'template_n3v11op', user_id: 'abybPP4vCrr_osE5K', template_params: data }),
}).then(r => { if (!r.ok) throw new Error('email ' + r.status); });
const saveSheet = data => fetch(SHEET + '?' + new URLSearchParams(data), { mode: 'no-cors' });

$('form').addEventListener('submit', async e => {
  e.preventDefault();
  const data = { name: $('name').value.trim(), message: $('message').value.trim() };
  if (!data.name || !data.message) {
    $('status').textContent = 'Bạn điền cả tên và lời chúc nhé.';
    return;
  }
  $('send').disabled = true;
  $('status').textContent = 'Đang gửi, chờ xíu nhé...';
  const done = await Promise.allSettled([sendMail(data), saveSheet(data)]);
  $('send').disabled = false;
  if (done.some(r => r.status === 'fulfilled')) {
    $('form').reset();
    $('status').textContent = 'Cảm ơn bạn vì đã cùng tụi mình tạo nên một kỷ niệm thật đẹp!';
  } else {
    $('status').textContent = 'Chưa gửi được. Bạn kiểm tra mạng rồi bấm gửi lại nhé.';
  }
});
