// Phần lưu file dùng chung cho service worker của flashcard và của quán ăn (../restaurant/sw.js).
// Hai bên chung một kho nên âm thanh chỉ tải một lần.
const CACHE = 'flashcard-hsk';
const save = files => caches.open(CACHE).then(c => c.addAll(files.map(u => new Request(u, { cache: 'reload' }))));
// Tải dần các file chưa có, mỗi lần 6 file. File nào lỗi thì cuối cùng thử lại một lần, vẫn lỗi thì để lần mở app sau.
async function saveSlowly(urls, again = true) {
  const list = [...urls], failed = [];
  while (list.length) await Promise.all(list.splice(0, 6).map(u => cacheFirst(u).then(r => { if (!r.ok) failed.push(u); }, () => failed.push(u))));
  if (failed.length && again) await saveSlowly(failed, false);
}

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
