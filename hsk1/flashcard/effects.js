// Hiệu ứng nền: mưa, tuyết, lá, hoa, đom đóm. Vẽ trên một canvas nằm sau nội dung, không nhận chạm.
// Chọn trong bảng Cài đặt, chỉ lưu trên máy này. app.js gọi initEffects(), và syncEffect() mỗi khi đổi màn hình.
const EFFECT_KEY = 'hsk1-effect';
// per: mỗi hạt ứng với bao nhiêu điểm ảnh vuông của màn hình, max: số hạt tối đa
const EFFECTS = {
  none: { name: tr('Không dùng'), icon: 'M5 5l14 14M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18' },
  rain: { name: tr('Mưa rơi'), icon: 'M7 15a4 4 0 1 1 .6-7.900A5 5 0 0 1 17 8.500a3.300 3.300 0 0 1 0 6.500M9 17l-1 3M13 17l-1 3M17 17l-1 3', per: 9000, max: 150 },
  snow: { name: tr('Tuyết rơi'), icon: 'M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9M9.500 4.500L12 7l2.500-2.500M9.500 19.500L12 17l2.500 2.500', per: 14000, max: 110 },
  leaf: { name: tr('Lá rơi'), icon: 'M5 19C4 10 9 4 20 4c0 11-6 16-15 15zM5 19l8-8', per: 42000, max: 34 },
  petal: { name: tr('Hoa đào'), icon: 'M12 10c-3-3-2-6 0-7 2 1 3 4 0 7zM12 10c4-1 6 1 7 3-2 1-5 1-7-3zM12 10c2 4 1 7-1 8-1.500-2-1.500-5 1-8zM12 10c-4-1-6 1-7 3 2 1 5 1 7-3z', per: 32000, max: 44 },
  glow: { name: tr('Đom đóm'), icon: 'M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600l1.500 1.500M16.900 16.900l1.500 1.500M5.600 18.400l1.500-1.500M16.900 7.100l1.500-1.500', per: 36000, max: 36 }
};
const QUIET = ['game', 'exam', 'story', 'compose', 'talk', 'scene', 'reply']; // các màn cần tập trung hoặc đọc chữ thì tắt hiệu ứng
const lessMotion = matchMedia('(prefers-reduced-motion: reduce)'), darkMode = matchMedia('(prefers-color-scheme: dark)');
let effect = 'none', sky = null; // sky: hiệu ứng đang chạy {kind, ctx, w, h, bits, frame, last}
try { effect = localStorage.getItem(EFFECT_KEY) || 'none'; } catch {}
if (!Object.hasOwn(EFFECTS, effect)) effect = 'none';

const between = (a, b) => a + Math.random() * (b - a);
// Tạo một hạt. anywhere: rải khắp màn hình lúc bắt đầu, không thì rơi từ mép trên
function newBit({ kind, w, h }, anywhere) {
  const z = Math.random(); // độ gần: hạt gần thì to và nhanh hơn
  const bit = { z, x: between(-40, w + 40), y: anywhere ? between(-20, h) : -30, t: between(0, 6.28), swing: between(.6, 1.4) };
  if (kind === 'rain') return { ...bit, size: 9 + z * 13, vy: 480 + z * 380 };
  if (kind === 'snow') return { ...bit, size: 1.8 + z * 3.2, vy: 22 + z * 38 };
  if (kind === 'glow') return { ...bit, y: between(0, h), size: 1.6 + z * 1.6, vx: between(-14, 14), vy: between(-10, 10) };
  return { ...bit, size: (kind === 'leaf' ? 9 : 6) + z * 7, vy: 28 + z * 34, turn: between(0, 6.28), spin: between(-.9, .9), hue: Math.floor(Math.random() * 4) };
}
const LEAF = ['#c98a2b', '#b8612f', '#8a9a3b', '#d3a63c'], PETAL = ['#f0a3b8', '#f5bccb', '#e98ba6', '#f8cfd9'];
const DRAW = {
  rain(c, b, dark) {
    c.strokeStyle = dark ? '#a9c8d8' : '#5f8a9c';
    c.globalAlpha = .16 + b.z * .26;
    c.lineWidth = 1 + b.z * .6;
    c.beginPath(); c.moveTo(b.x, b.y); c.lineTo(b.x - b.size * .16, b.y + b.size); c.stroke();
  },
  snow(c, b, dark) {
    c.globalAlpha = dark ? .3 + b.z * .5 : .6 + b.z * .4;
    c.fillStyle = '#fff';
    c.beginPath(); c.arc(b.x, b.y, b.size, 0, 6.29); c.fill();
    if (!dark) { c.strokeStyle = 'rgb(70 112 130 / .6)'; c.lineWidth = 1; c.stroke(); } // nền sáng thì cần viền mới thấy
  },
  leaf(c, b) {
    const s = b.size;
    c.fillStyle = LEAF[b.hue];
    c.beginPath(); c.moveTo(-s, 0); c.quadraticCurveTo(0, -s * .85, s, 0); c.quadraticCurveTo(0, s * .85, -s, 0); c.fill();
    c.strokeStyle = 'rgb(70 45 15 / .45)'; c.lineWidth = .9;
    c.beginPath(); c.moveTo(-s * 1.35, 0); c.lineTo(s * .7, 0); c.stroke();
  },
  petal(c, b) {
    const s = b.size;
    c.fillStyle = PETAL[b.hue];
    c.beginPath(); c.moveTo(0, s); c.bezierCurveTo(-s * 1.2, s * .2, -s * .8, -s, 0, -s * .6); c.bezierCurveTo(s * .8, -s, s * 1.2, s * .2, 0, s); c.fill();
  },
  glow(c, b, dark) {
    const shine = (Math.sin(b.t * 1.4) + 1) / 2, r = b.size * 5;
    const light = c.createRadialGradient(b.x, b.y, 0, b.x, b.y, r), rgb = dark ? '226 240 130' : '196 158 20';
    light.addColorStop(0, `rgb(${rgb} / .95)`); light.addColorStop(.25, `rgb(${rgb} / .45)`); light.addColorStop(1, `rgb(${rgb} / 0)`);
    c.globalAlpha = .1 + shine * .8;
    c.fillStyle = light;
    c.beginPath(); c.arc(b.x, b.y, r, 0, 6.29); c.fill();
  }
};
function moveBit(s, b, dt) {
  b.t += dt * b.swing;
  if (s.kind === 'rain') { b.y += b.vy * dt; b.x -= b.vy * .16 * dt; }
  else if (s.kind === 'glow') {
    b.x += (b.vx + Math.sin(b.t) * 10) * dt; b.y += (b.vy + Math.cos(b.t * .8) * 10) * dt;
    if (b.x < -20) b.x = s.w + 20; else if (b.x > s.w + 20) b.x = -20;
    if (b.y < -20) b.y = s.h + 20; else if (b.y > s.h + 20) b.y = -20;
  } else {
    b.y += b.vy * dt; b.x += Math.sin(b.t) * (s.kind === 'snow' ? 14 : 34) * dt;
    if (b.turn !== undefined) b.turn += b.spin * dt;
  }
}
function drawSky(now) {
  const s = sky, c = s.ctx, dt = Math.min((now - s.last) / 1000, .05), dark = darkMode.matches;
  s.last = now;
  c.clearRect(0, 0, s.w, s.h);
  s.bits.forEach((b, i) => {
    moveBit(s, b, dt);
    if (b.y > s.h + 30) b = s.bits[i] = newBit(s, false);
    if (b.turn === undefined) return DRAW[s.kind](c, b, dark);
    c.save();
    c.globalAlpha = .45 + b.z * .4;
    c.translate(b.x, b.y); c.rotate(b.turn); c.scale(1, .35 + .65 * Math.abs(Math.cos(b.t * .9))); // bóp một chiều để trông như đang lật
    DRAW[s.kind](c, b, dark);
    c.restore();
  });
  c.globalAlpha = 1;
  s.frame = requestAnimationFrame(drawSky);
}
function fitSky() {
  if (!sky) return;
  const s = sky, dot = Math.min(devicePixelRatio || 1, 2), { per, max } = EFFECTS[s.kind];
  s.w = innerWidth; s.h = innerHeight;
  s.ctx.canvas.width = s.w * dot; s.ctx.canvas.height = s.h * dot;
  s.ctx.setTransform(dot, 0, 0, dot, 0, 0);
  const n = Math.min(max, Math.ceil(s.w * s.h / per));
  s.bits.length = Math.min(s.bits.length, n);
  while (s.bits.length < n) s.bits.push(newBit(s, true));
}
// Bật, tắt hoặc đổi hiệu ứng cho đúng với lựa chọn và màn hình hiện tại
function syncEffect() {
  const kind = effect === 'none' || lessMotion.matches || document.hidden || QUIET.includes(view) ? null : effect;
  if (kind === (sky?.kind ?? null)) return;
  if (sky) { cancelAnimationFrame(sky.frame); sky.ctx.canvas.remove(); sky = null; }
  if (!kind) return;
  const canvas = document.createElement('canvas');
  canvas.id = 'sky-fx';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);
  sky = { kind, ctx: canvas.getContext('2d'), bits: [], last: performance.now() };
  fitSky();
  sky.frame = requestAnimationFrame(drawSky);
}
function markEffect() {
  $('effects').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.effect === effect));
  $('effectNote').textContent = lessMotion.matches ? tr('Máy đang bật chế độ giảm chuyển động nên hiệu ứng không chạy.') : tr('Tự tắt khi chơi trò chơi, đọc bài và thi thử.');
}
function initEffects() {
  $('effects').innerHTML = Object.entries(EFFECTS).map(([id, x]) => `<button type="button" data-effect="${id}"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${x.icon}"/></svg>${x.name}</button>`).join('');
  $('effects').onclick = e => {
    const id = e.target.closest('[data-effect]')?.dataset.effect;
    if (!id) return;
    effect = id;
    try { localStorage.setItem(EFFECT_KEY, id); } catch {}
    markEffect();
    syncEffect();
  };
  addEventListener('resize', fitSky);
  document.addEventListener('visibilitychange', syncEffect);
  lessMotion.addEventListener('change', () => { markEffect(); syncEffect(); });
  markEffect();
  syncEffect();
}
