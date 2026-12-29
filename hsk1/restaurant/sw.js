// Service worker: giúp chơi được khi mất mạng. Cách lưu file giống app flashcard và dùng chung kho với app đó.
// Đăng ký từ trang này, và từ app flashcard (pwa.js) để người chưa mở trò chơi lần nào vẫn chơi được khi mất mạng.
// Thêm file mới vào trò chơi thì thêm vào CORE.
importScripts('../flashcard/sw-cache.js');

const CORE = [
  './', 'style.css', 'art.js', 'game.js', '../flashcard/audio/index.js',
  'audio/pan2.mp3', 'audio/bei1.mp3', 'audio/ping2.mp3', 'audio/yi2.mp3', 'audio/yi4.mp3', 'audio/ni2.mp3'
];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(save(CORE));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const { request } = e, url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.endsWith('.mp3')) return e.respondWith(audio(request));
  const root = new URL('./', location.href).href;
  e.respondWith(request.mode === 'navigate' ? networkFirst(root, root) : networkFirst(request, request.url));
});
// Trang gửi danh sách bản thu mà khách có thể nói
self.addEventListener('message', e => { if (e.data?.audio) e.waitUntil(saveSlowly(e.data.audio)); });
