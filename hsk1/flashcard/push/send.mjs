// Gửi thông báo từ vựng. GitHub Actions chạy file này (.github/workflows/flashcard-push.yml), clock.js trên Cloudflare gọi mỗi 30 phút.
// Đọc các máy đã đăng ký ở push/{mã} trong Firestore, máy nào đến giờ thì gửi.
// Nhật ký của Actions ai cũng xem được, nên chỉ in số lượng, không in địa chỉ nhận.
import { createSign } from 'node:crypto';
import { readFileSync } from 'node:fs';
import * as webpush from 'web-push';

const { VAPID_PRIVATE_KEY, FIREBASE_SERVICE_ACCOUNT, FIRESTORE_URL, GITHUB_EVENT_NAME } = process.env;
if (!VAPID_PRIVATE_KEY || !FIREBASE_SERVICE_ACCOUNT) {
  console.log('Chưa có VAPID_PRIVATE_KEY hoặc FIREBASE_SERVICE_ACCOUNT trong GitHub Secrets.');
  process.exit(GITHUB_EVENT_NAME === 'schedule' ? 0 : 1); // chưa cài đặt thì không báo lỗi mỗi 30 phút
}
const account = JSON.parse(FIREBASE_SERVICE_ACCOUNT);
const publicKey = /PUSH_PUBLIC = '([^']+)'/.exec(readFileSync(new URL('../push.js', import.meta.url), 'utf8'))[1];
webpush.setVapidDetails('https://toroieno.github.io/', publicKey, VAPID_PRIVATE_KEY.trim());

const HOSTS = /^https:\/\/(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|[a-z0-9-]+\.push\.apple\.com|[a-z0-9-]+\.notify\.windows\.com)\//;
const BATCH = 8;      // số từ trong một thông báo, để bấm "Từ khác"
// Mỗi lần chạy lệch vài phút, nên cho phép gửi sớm tối đa 10 phút.
// Lịch của GitHub chỉ để dự phòng: chỉ gửi cho máy đã trễ 20 phút, để không làm lệch giờ của clock.js
const EARLY = GITHUB_EVENT_NAME === 'schedule' ? -20 : 10;

// ---------- Firestore ----------
async function accessToken() {
  if (FIRESTORE_URL) return 'owner'; // chạy thử với emulator
  const part = o => Buffer.from(JSON.stringify(o)).toString('base64url');
  const now = Math.floor(Date.now() / 1000), aud = 'https://oauth2.googleapis.com/token';
  const text = `${part({ alg: 'RS256', typ: 'JWT' })}.${part({ iss: account.client_email, scope: 'https://www.googleapis.com/auth/datastore', aud, iat: now, exp: now + 600 })}`;
  const assertion = `${text}.${createSign('RSA-SHA256').update(text).sign(account.private_key, 'base64url')}`;
  const r = await fetch(aud, { method: 'POST', body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion }) });
  const data = await r.json();
  if (!r.ok) throw new Error(`Không đăng nhập được Google: ${data.error} ${data.error_description}`);
  return data.access_token;
}
const token = await accessToken();
const API = `${FIRESTORE_URL || 'https://firestore.googleapis.com'}/v1/`;
async function firestore(path, options = {}) {
  const r = await fetch(API + path, { ...options, headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' } });
  if (!r.ok && !(r.status === 404 && options.method)) {
    // Chỉ in mã lỗi của Google, không in cả câu vì có thể chứa mã dự án
    const { error } = await r.json().catch(() => ({}));
    const reason = error?.details?.find(x => x.reason)?.reason;
    const hint = r.status !== 403 ? '' : reason === 'SERVICE_DISABLED' ? '. Dự án trong FIREBASE_SERVICE_ACCOUNT chưa bật Firestore, kiểm tra có đúng dự án không'
      : '. Tài khoản trong FIREBASE_SERVICE_ACCOUNT chưa có quyền, thêm vai trò Cloud Datastore User trong Google Cloud IAM';
    throw new Error(`Firestore ${options.method || 'GET'}: ${[r.status, error?.status, reason].filter(Boolean).join(' ')}${hint}`);
  }
  return r.json();
}
async function* devices() {
  let page = '';
  do {
    const r = await firestore(`projects/${account.project_id}/databases/(default)/documents/push?pageSize=300${page && `&pageToken=${encodeURIComponent(page)}`}`);
    for (const { name, fields } of r.documents || []) {
      const d = Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, 'integerValue' in v ? +v.integerValue : v.stringValue]));
      yield { name, ...d };
    }
    page = r.nextPageToken || '';
  } while (page);
}

// ---------- Gửi ----------
const now = Date.now();
function isTime(d) {
  const hour = new Date(now + d.zone * 60e3).getUTCHours();
  return hour >= d.from && hour < d.to && now - (d.sent || 0) >= (d.gap - EARLY) * 60e3;
}
// Mỗi lần gửi bắt đầu ở một từ khác, đi hết danh sách rồi quay lại
function pick(d) {
  const words = d.words.split('\n').filter(w => w.split('|').length === 3);
  const start = Math.floor(now / (d.gap * 60e3)) % words.length;
  return [...words.slice(start), ...words.slice(0, start)].slice(0, BATCH);
}
const count = { sent: 0, removed: 0, failed: 0 }, codes = {};
async function send(d) {
  try {
    const words = pick(d);
    if (!HOSTS.test(d.endpoint) || !words.length) throw { statusCode: 'dữ liệu sai' };
    await webpush.sendNotification({ endpoint: d.endpoint, keys: { p256dh: d.p256dh, auth: d.auth } }, JSON.stringify({ words }),
      { TTL: d.gap * 60, urgency: 'high', topic: 'tu-vung', timeout: 15e3 });
    count.sent++;
    // Chỉ ghi nếu còn đăng ký, để không tạo lại máy vừa tắt thông báo
    await firestore(`${d.name}?updateMask.fieldPaths=sent&currentDocument.exists=true`, { method: 'PATCH', body: JSON.stringify({ fields: { sent: { integerValue: String(now) } } }) });
  } catch (e) {
    if (e.statusCode === 404 || e.statusCode === 410) { // máy đã gỡ app hoặc tắt thông báo
      count.removed++;
      return firestore(d.name, { method: 'DELETE' }).catch(() => {}); // lần chạy sau sẽ xóa lại
    }
    count.failed++;
    const code = e.statusCode || e.code || e.message;
    codes[code] = (codes[code] || 0) + 1;
  }
}
const due = [];
let total = 0;
for await (const d of devices()) { total++; if (isTime(d)) due.push(d); }
while (due.length) await Promise.all(due.splice(0, 20).map(send));
console.log(`Đăng ký: ${total}. Đã gửi: ${count.sent}. Đã xóa: ${count.removed}. Lỗi: ${count.failed}`, count.failed ? codes : '');
if (count.failed && !count.sent) process.exitCode = 1; // lỗi hết thì báo để chủ kho biết
