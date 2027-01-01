// Service worker: giúp mở app khi mất mạng.
// File của app: ưu tiên bản mới trên mạng, mất mạng thì dùng bản đã lưu. Vì vậy không cần đổi số phiên bản khi sửa code.
// Âm thanh và thư viện Firebase không đổi nội dung nên dùng bản đã lưu trước.
// Thêm file mới vào app thì thêm vào CORE.
importScripts('audio/index.js', 'sw-cache.js'); // AUDIO, và các hàm lưu file

const CORE = [
  './', 'style.css', 'i18n.js', 'theme.js', 'en/ui.js', 'en/words.js', 'en/chars.js', 'en/grammar.js', 'en/stories.js', 'en/exams.js', 'words.js', 'words2.js', 'words3.js', 'words4.js', 'audio/index.js', 'lang.js', 'games.js', 'account.js', 'community.js', 'pwa.js', 'push.js', 'radicals.js', 'chars.js', 'grammar.js', 'detail.js', 'setup.js', 'effects.js', 'milestone.js', 'dashboard.js', 'goal.js', 'stories.js', 'read.js', 'hard.js', 'exams.js', 'exam.js', 'frames.js', 'compose.js', 'talk.js', 'rescue.js', 'mine.js', 'scenes.js', 'scene.js', 'quick.js', 'lesson.js', 'practice.js', 'app.js',
  'vendor/hanzi-writer.min.js', 'vendor/strokes.js', 'vendor/stroke-names.js', 'steps.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/badge.png'
];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(save(CORE));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const { request } = e, url = new URL(request.url);
  if (request.method !== 'GET') return;
  if (url.host === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/')) return e.respondWith(cacheFirst(request.url));
  // Nét của các chữ không có trong vendor/strokes.js: tải một lần rồi giữ lại để tập viết khi mất mạng
  if (url.host === 'cdn.jsdelivr.net' && url.pathname.includes('/hanzi-writer-data@')) return e.respondWith(cacheFirst(request.url));
  if (url.origin !== location.origin) return;
  if (url.pathname.endsWith('.mp3')) return e.respondWith(audio(request));
  const root = new URL('./', location.href).href;
  e.respondWith(request.mode === 'navigate' ? networkFirst(root, root) : networkFirst(request, request.url));
});

// Trang gửi 'audio' khi đã mở xong: tải dần toàn bộ âm thanh (khoảng 10 MB) để nghe được khi mất mạng
self.addEventListener('message', e => {
  if (e.data !== 'audio') return;
  e.waitUntil(saveSlowly([...AUDIO].map(n => new URL(`audio/${n}.mp3`, location.href).href)));
});

// ---------- Thông báo từ vựng ----------
// words: ["超市|chāoshì|siêu thị", ...]. Cùng tag nên từ mới thay thế từ cũ, không chất thành nhiều thông báo.
function showWord(words, i = 0, quiet = false) {
  const [hanzi, pinyin, meaning] = words[i].split('|');
  // Tin gửi tới không ghi ngôn ngữ. Nghĩa của cả nhóm từ không có chữ có dấu nào thì là tiếng Anh (xem i18n.js)
  const en = words.length > 1 && !words.some(w => /[à-ỹđ]/i.test(w.split('|')[2]));
  return self.registration.showNotification(`${hanzi}  ${pinyin}`, {
    body: meaning, lang: en ? 'en' : 'vi', tag: 'tu-vung', silent: quiet, renotify: !quiet,
    icon: 'icons/icon-192.png', badge: 'icons/badge.png', data: { words, i },
    actions: words.length > 1 ? [{ action: 'next', title: en ? 'Next word' : 'Từ khác' }] : []
  });
}
self.addEventListener('push', e => {
  let words;
  try { words = e.data.json().words; } catch {}
  // Trình duyệt bắt buộc hiện thông báo mỗi khi nhận được tin
  e.waitUntil(showWord(words?.length ? words : ['学习|xuéxí|học, học tập']));
});
self.addEventListener('message', e => { if (e.data?.show?.length) e.waitUntil(showWord(e.data.show)); });
self.addEventListener('notificationclick', e => {
  const { words, i } = e.notification.data;
  if (e.action === 'next') return e.waitUntil(showWord(words, (i + 1) % words.length, true));
  e.notification.close();
  const root = new URL('./', location.href).href;
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(open => {
    const app = open.find(c => c.url.startsWith(root));
    return app ? app.focus() : self.clients.openWindow(root);
  }));
});
