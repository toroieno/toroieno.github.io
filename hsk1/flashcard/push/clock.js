// Đồng hồ báo giờ: Cloudflare Worker, cứ 30 phút gọi GitHub Actions chạy send.mjs.
// Lịch hẹn của GitHub hay chậm hoặc bỏ lượt nên cần nơi khác gọi. Khóa Firebase và VAPID vẫn chỉ nằm ở GitHub.
// Cách cài: xem README, phần "Gửi đúng giờ". File này dán vào Cloudflare, web không dùng.
const WORKFLOW = 'https://api.github.com/repos/toroieno/toroieno.github.io/actions/workflows/flashcard-push.yml';

async function github(env, path, method, body) {
  const r = await fetch(WORKFLOW + path, {
    method, body: body && JSON.stringify(body), signal: AbortSignal.timeout(20e3),
    headers: { Authorization: `Bearer ${env.GITHUB_TOKEN.trim()}`, Accept: 'application/vnd.github+json', 'User-Agent': 'flashcard-clock' }
  });
  return { ok: r.ok, status: r.status, data: await r.json().catch(() => ({})) };
}
const start = env => github(env, '/dispatches', 'POST', { ref: 'main' });

export default {
  // Không có fetch() nên người ngoài mở địa chỉ của Worker cũng không gọi được
  async scheduled(event, env) {
    if (!env.GITHUB_TOKEN) throw new Error('Chưa có secret GITHUB_TOKEN');
    let r = await start(env);
    // GitHub tự tắt workflow khi kho không có thay đổi trong 60 ngày. Chủ kho tự tắt thì giữ nguyên.
    if (r.status === 422 && (await github(env, '', 'GET')).data.state === 'disabled_inactivity') {
      await github(env, '/enable', 'PUT');
      r = await start(env);
    }
    if (!r.ok) throw new Error(`GitHub trả lời ${r.status}: ${r.data.message || ''}${r.status === 401 ? '. Token sai hoặc hết hạn, tạo token mới' : r.status === 403 || r.status === 404 ? '. Token cần quyền Actions: Read and write cho đúng kho' : ''}`);
    console.log('Đã gọi GitHub Actions');
  }
};
