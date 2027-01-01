// Gửi góp ý mới về mail của chủ app, chạy cùng lịch với send.mjs (.github/workflows/flashcard-push.yml).
// Góp ý vẫn lưu ở feedback/{mã} trong Firestore. Mốc đã gửi đến đâu nằm ở system/feedback, chỉ khóa quản trị đọc và ghi được.
// Nhật ký của Actions ai cũng xem được, nên chỉ in số lượng, không in nội dung và địa chỉ mail.
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DOCS, firestore } from './firestore.mjs';

const { FEEDBACK_GMAIL, FEEDBACK_GMAIL_PASSWORD, FIREBASE_SERVICE_ACCOUNT, SMTP_URL } = process.env; // SMTP_URL: chỉ để chạy thử
if (!FEEDBACK_GMAIL || !FEEDBACK_GMAIL_PASSWORD || !FIREBASE_SERVICE_ACCOUNT) {
  console.log('Chưa có FEEDBACK_GMAIL, FEEDBACK_GMAIL_PASSWORD hoặc FIREBASE_SERVICE_ACCOUNT trong GitHub Secrets nên không gửi góp ý.');
  process.exit(0);
}
const MAIL = /^[^\s@<>,;:"'()\\]+@[^\s@<>,;:"'()\\]+\.[^\s@<>,;:"'()\\]+$/;
const address = FEEDBACK_GMAIL.trim(), password = FEEDBACK_GMAIL_PASSWORD.replace(/\s/g, ''); // Google hiện mật khẩu thành 4 nhóm cách nhau
if (!MAIL.test(address)) throw new Error('FEEDBACK_GMAIL không phải một địa chỉ mail.');
const LIMIT = 50; // số góp ý tối đa trong một mail, còn lại để lần chạy sau

// ---------- Góp ý mới ----------
const MARK = `${DOCS}/system/feedback`;
async function newFeedback() {
  // firestore() báo lỗi khi GET gặp 404, mà lần đầu chưa có mốc, nên tìm bằng batchGet
  const [{ found }] = await firestore(`${DOCS}:batchGet`, { method: 'POST', body: JSON.stringify({ documents: [MARK] }) });
  const last = found?.fields.last.timestampValue, field = { fieldPath: 'createdAt' };
  const rows = await firestore(`${DOCS}:runQuery`, { method: 'POST', body: JSON.stringify({ structuredQuery: {
    from: [{ collectionId: 'feedback' }], orderBy: [{ field }], limit: LIMIT,
    ...(last && { where: { fieldFilter: { field, op: 'GREATER_THAN', value: { timestampValue: last } } } })
  } }) });
  return rows.filter(r => r.document).map(({ document: { fields } }) =>
    Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, v.stringValue ?? v.timestampValue ?? ''])));
}

// ---------- Soạn mail ----------
const TYPES = { idea: 'Đề xuất cải thiện', bug: 'Báo lỗi app', content: 'Nội dung từ vựng sai' };
const when = t => new Date(t).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', dateStyle: 'short', timeStyle: 'short' });
const base64 = text => Buffer.from(text).toString('base64');
// Tiêu đề có dấu phải mã hóa, mỗi đoạn không quá 75 ký tự
const header = text => (text.match(/.{1,12}/gu) || []).map(part => `=?UTF-8?B?${base64(part)}?=`).join('\r\n ');
function compose(list) {
  const one = f => [`[${TYPES[f.type] || f.type}]${f.word ? ` Từ: ${f.word}` : ''}`, f.message, '',
    `Lúc: ${when(f.createdAt)}`, `Liên hệ: ${f.contact || 'không để lại'}`, `Màn hình: ${f.screen}`].join('\n');
  const subject = list.length > 1 ? `[Flashcard] ${list.length} góp ý mới` : `[Flashcard] ${TYPES[list[0].type] || 'Góp ý'}${list[0].word ? `: ${list[0].word}` : ''}`;
  // Chỉ có một góp ý và người gửi để lại mail thì bấm Trả lời là gửi thẳng cho họ
  const reply = list.length === 1 && MAIL.test(list[0].contact) ? [`Reply-To: <${list[0].contact}>`] : [];
  return [`From: ${header('Góp ý Flashcard')} <${address}>`, `To: <${address}>`, ...reply, `Subject: ${header(subject)}`, `Date: ${new Date().toUTCString().replace('GMT', '+0000')}`,
    'MIME-Version: 1.0', 'Content-Type: text/plain; charset=utf-8', 'Content-Transfer-Encoding: base64', '',
    base64(list.map(one).join('\n\n----------------------------------------\n\n')).replace(/.{76}/g, '$&\r\n'), ''].join('\r\n');
}

// ---------- Gửi bằng curl, có sẵn trên máy của GitHub ----------
async function sendMail(text) {
  const folder = mkdtempSync(join(tmpdir(), 'mail-')), file = join(folder, 'mail.txt');
  try {
    writeFileSync(file, text);
    const url = SMTP_URL || 'smtps://smtp.gmail.com:465';
    const curl = spawn('curl', ['-q', '--silent', '--show-error', '--max-time', '60', '--url', url, '--mail-from', address, '--mail-rcpt', address, '--upload-file', file, '--config', '-'], { stdio: ['pipe', 'ignore', 'ignore'] });
    curl.stdin.end(`user = "${`${address}:${password}`.replace(/["\\]/g, '\\$&')}"\n`); // đưa qua stdin để mật khẩu không hiện trong danh sách tiến trình
    const code = await new Promise((done, fail) => { curl.on('error', fail); curl.on('close', done); });
    if (code) throw new Error(`Không gửi được mail, curl báo mã ${code}${code === 67 ? '. Gmail từ chối đăng nhập, kiểm tra FEEDBACK_GMAIL và mật khẩu ứng dụng' : ''}`);
  } finally { rmSync(folder, { recursive: true, force: true }); }
}

const list = await newFeedback();
if (list.length) {
  await sendMail(compose(list));
  // Gửi xong mới dời mốc: nếu lỗi thì lần sau gửi lại, không bị mất góp ý
  await firestore(MARK, { method: 'PATCH', body: JSON.stringify({ fields: { last: { timestampValue: list.at(-1).createdAt } } }) });
}
console.log(`Góp ý mới đã gửi về mail: ${list.length}`);
