// Tab "Phiên bản": thay đổi của tướng và trang bị theo ngày. Số liệu ở updates.js, bản dịch ở terms.js.
const UP = window.VGVD_UP || { date: '', heroes: [], items: [] };
// Nhãn của nguồn: [tên, hướng]. Hướng chỉ dùng để tô màu và đếm
const TAGS = {
  '增强': ['Tăng sức mạnh', 'up'], '升级': ['Nâng cấp', ''], '平衡': ['Cân bằng', ''], '调整': ['Điều chỉnh', ''],
  '降温': ['Hạ nhiệt', 'down'], '削弱': ['Giảm sức mạnh', 'down'], '修复': ['Sửa lỗi', ''],
};
const SKILLS = { '一技能': 'Chiêu 1', '二技能': 'Chiêu 2', '三技能': 'Chiêu 3', '四技能': 'Chiêu 4', '被动': 'Nội tại', '主动': 'Chiêu khác' };
const patchState = { kind: '', q: '' };

const vi = s => {
  if (!s) return '';
  const t = window.VGVD_VI(s);
  return t.zh ? `<span lang="zh">${esc(t.text)}</span>` : esc(t.text);
};
const gearName = cn => window.VGVD_GEAR(cn) || cn;
const tagHtml = tag => { const [label, dir] = TAGS[tag] || TAGS['调整']; return `<b class="tag ${dir}">${label}</b>`; };

// Gộp các dòng cùng một chiêu
function heroRows(u) {
  const groups = new Map();
  for (const [pos, skill, title, was, now] of u.rows) {
    const k = pos + '|' + skill;
    if (!groups.has(k)) groups.set(k, { pos, skill, list: [] });
    groups.get(k).list.push([title === '调整内容' ? '' : title, was, now]);
  }
  return [...groups.values()].map(({ pos, skill, list }) => {
    const label = window.VGVD_GEAR(skill);
    const head = pos || skill ? `<h4>${esc(SKILLS[pos] || pos)}${label ? `: ${esc(label)}` : ''} <span lang="zh">${esc(skill)}</span></h4>` : '';
    return head + `<ul>${list.map(([title, was, now]) =>
      `<li>${title ? `<span class="what">${vi(title)}:</span> ` : ''}${was ? `<span class="was"><span class="sr">Trước: </span>${vi(was)}</span> <span aria-hidden="true">→</span> <span class="sr">Sau: </span>` : ''}<span class="now">${vi(now) || 'bỏ'}</span></li>`).join('')}</ul>`;
  }).join('');
}

const heroCard = u => {
  const h = HEROES.get(u.id), s = byId(me.level, u.id);
  return `<li><div class="patch-top"><button type="button" class="link" data-hero="${u.id}">${esc(heroName(u.id))}${h ? ` <span lang="zh">${esc(h.cn)}</span>` : ''}</button>${tagHtml(u.tag)}</div>
    ${s ? `<p class="muted">Hiện thắng ${pct(s.win)}, chọn ${pct(s.pick)}, cấm ${pct(s.ban)}</p>` : ''}${heroRows(u)}</li>`;
};
const itemCard = u => `<li><div class="patch-top"><strong>${esc(gearName(u.cn))} <span lang="zh">${esc(u.cn)}</span></strong></div><ul>${u.lines.map(l => `<li>${vi(l)}</li>`).join('')}</ul></li>`;

function patches() {
  const q = plain(patchState.q.trim()), raw = patchState.q.trim(), kind = patchState.kind;
  const hit = (...names) => !q || names.some(n => plain(n).includes(q) || n.includes(raw));
  const heroes = kind === 'item' ? [] : UP.heroes.filter(u => (kind !== 'pool' || me.pool.includes(u.id)) && hit(heroName(u.id), HEROES.get(u.id)?.cn || ''));
  const items = kind === 'hero' || kind === 'pool' ? [] : UP.items.filter(u => hit(gearName(u.cn), u.cn));
  const days = [...new Set([...heroes, ...items].map(u => u.date))].sort().reverse();
  $('p-level').textContent = SEGS[me.level].name;
  $('p-list').innerHTML = days.map((d, i) => {
    const hs = heroes.filter(u => u.date === d), is = items.filter(u => u.date === d);
    const versions = [...new Set([...is, ...hs].map(u => u.v).filter(Boolean))].join(', ');
    const count = dir => hs.filter(u => TAGS[u.tag]?.[1] === dir).length;
    const sum = [hs.length && `${hs.length} tướng`, is.length && `${is.length} trang bị`, count('up') && `${count('up')} tăng`, count('down') && `${count('down')} giảm`].filter(Boolean).join(', ');
    const url = UP.items.find(u => u.date === d && u.url)?.url;
    // Sửa lỗi ít ảnh hưởng nên để cuối
    hs.sort((a, b) => (a.tag === '修复') - (b.tag === '修复'));
    return `<details class="card patch"${i === 0 || q || kind === 'pool' ? ' open' : ''}><summary><strong>${vnDate(d)}</strong>${versions ? ` <span class="ver">${esc(versions)}</span>` : ''} <span class="muted">${sum}</span></summary>
      ${url ? `<p><a href="${esc(url)}" target="_blank" rel="noopener">Thông báo chính thức (tiếng Trung)</a></p>` : ''}
      ${hs.length ? `<h3>Tướng</h3><ul class="patch-list">${hs.map(heroCard).join('')}</ul>` : ''}
      ${is.length ? `<h3>Trang bị</h3><ul class="patch-list">${is.map(itemCard).join('')}</ul>` : ''}</details>`;
  }).join('') || `<p class="card muted">${kind === 'pool' ? (me.pool.length ? 'Tướng trong hồ của bạn không có thay đổi nào gần đây.' : 'Hồ tướng đang trống. Thêm tướng ở tab "Của tôi".') : 'Không có thay đổi phù hợp.'}</p>`;
}

// Lần chỉnh gần nhất, trong hộp chi tiết tướng. app.js gọi
function lastPatchHtml(id) {
  const u = UP.heroes.find(x => x.id === id && x.tag !== '修复');
  return u ? `<h3>Chỉnh gần nhất: ${vnDate(u.date)}</h3><div class="patch-one">${tagHtml(u.tag)}${heroRows(u)}</div>` : '';
}

$('p-date').textContent = UP.date ? vnDate(UP.date) : 'chưa có';
$('p-kind').onchange = e => { patchState.kind = e.target.value; patches(); };
$('p-q').oninput = e => { patchState.q = e.target.value; patches(); };
patchState.kind = $('p-kind').value; patchState.q = $('p-q').value; // trình duyệt giữ lựa chọn cũ khi tải lại
