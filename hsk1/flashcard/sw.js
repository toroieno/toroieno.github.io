// Service worker: giúp mở app khi mất mạng.
// File của app: ưu tiên bản mới trên mạng, mất mạng thì dùng bản đã lưu. Vì vậy không cần đổi số phiên bản khi sửa code.
// Âm thanh và thư viện Firebase không đổi nội dung nên dùng bản đã lưu trước.
// Thêm file mới vào app thì thêm vào CORE.
importScripts('audio/index.js'); // AUDIO

const CACHE = 'flashcard-hsk';
const CORE = [
  './', 'style.css', 'words.js', 'words2.js', 'audio/index.js', 'games.js', 'account.js', 'community.js', 'pwa.js', 'app.js',
  'vendor/hanzi-writer.min.js', 'vendor/strokes.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'
];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

async function networkFirst(request, key) {
  const cache = await caches.open(CACHE);
  const network = fetch(request, { cache: 'no-cache' }).then(r => {
    if (r.ok) cache.put(key, r.clone());
    return r;
  });
  network.catch(() => {}); // lỗi được xử lý bên dưới
  const saved = await cache.match(key);
  if (!saved) return network;
  // Mạng quá chậm thì dùng bản đã lưu
  const slow = new Promise(done => setTimeout(done, 4000, saved));
  return Promise.race([network, slow]).catch(() => saved);
}
async function cacheFirst(url) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(url);
  if (saved) return saved;
  const r = await fetch(url);
  if (r.ok) await cache.put(url, r.clone());
  return r;
}
// Safari chỉ phát âm thanh khi được trả lời đúng đoạn (Range) mà nó yêu cầu
async function audio(request) {
  const full = await cacheFirst(request.url);
  const range = /bytes=(\d+)-(\d*)/.exec(request.headers.get('range') || '');
  if (!range || !full.ok) return full;
  const data = await full.arrayBuffer(), size = data.byteLength;
  const from = +range[1], to = Math.min(range[2] ? +range[2] : size - 1, size - 1);
  return new Response(data.slice(from, to + 1), {
    status: 206,
    headers: { 'Content-Type': 'audio/mpeg', 'Content-Range': `bytes ${from}-${to}/${size}`, 'Content-Length': to - from + 1, 'Accept-Ranges': 'bytes' }
  });
}

self.addEventListener('fetch', e => {
  const { request } = e, url = new URL(request.url);
  if (request.method !== 'GET') return;
  if (url.host === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/')) return e.respondWith(cacheFirst(request.url));
  if (url.origin !== location.origin) return;
  if (url.pathname.endsWith('.mp3')) return e.respondWith(audio(request));
  const root = new URL('./', location.href).href;
  e.respondWith(request.mode === 'navigate' ? networkFirst(root, root) : networkFirst(request, request.url));
});

// Trang gửi 'audio' khi đã mở xong: tải dần toàn bộ âm thanh (khoảng 2,7 MB) để nghe được khi mất mạng
self.addEventListener('message', e => {
  if (e.data !== 'audio') return;
  e.waitUntil((async () => {
    const list = [...AUDIO].map(n => new URL(`audio/${n}.mp3`, location.href).href);
    while (list.length) await Promise.all(list.splice(0, 6).map(u => cacheFirst(u).catch(() => {})));
  })());
});
