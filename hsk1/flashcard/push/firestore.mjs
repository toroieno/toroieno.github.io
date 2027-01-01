// Đọc và ghi Firestore bằng khóa quản trị. Dùng chung cho send.mjs và feedback.mjs.
import { createSign } from 'node:crypto';

const { FIREBASE_SERVICE_ACCOUNT, FIRESTORE_URL } = process.env;
const account = JSON.parse(FIREBASE_SERVICE_ACCOUNT || '{}');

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
let token; // chỉ đăng nhập khi cần
const API = `${FIRESTORE_URL || 'https://firestore.googleapis.com'}/v1/`;
export const DOCS = `projects/${account.project_id}/databases/(default)/documents`;
export async function firestore(path, options = {}) {
  token ??= accessToken();
  const r = await fetch(API + path, { ...options, headers: { Authorization: `Bearer ${await token}`, 'Content-Type': 'application/json' } });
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
