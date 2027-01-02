// Phần dùng chung của matchups.mjs và updates.mjs
import { readFile } from 'node:fs/promises';

export const API = 'https://pvp.mcxssg.net/api/';
export const wait = ms => new Promise(r => setTimeout(r, ms));

// Đọc file dạng "window.X = {...};". Dòng ghi chú ở đầu file không được có dấu {
export const parse = async file => JSON.parse((await readFile(new URL(file, import.meta.url), 'utf8')).replace(/^[^{]*/, '').replace(/;\s*$/, ''));

export async function get(url) {
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
      if (res.status === 404) return null; // nguồn không có số liệu cho mục này
      if (!res.ok) throw new Error(`${res.status} ${url}`);
      return await res.json();
    } catch (e) {
      if (i === 3) throw e;
      await wait(4000 * i);
    }
  }
}

// Chạy lần lượt với 2 luồng, nghỉ giữa các lượt để không làm nặng nguồn
export async function each(jobs, run) {
  const queue = [...jobs];
  await Promise.all([1, 2].map(async () => {
    for (let j; (j = queue.shift());) { await run(j); await wait(250); }
  }));
}
