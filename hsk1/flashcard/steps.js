// Các bước viết một chữ trong hộp "Cách viết": bảng tên nét, nét đang viết thì tên hiện lớn và dòng của nó sáng lên.
// Loại nét của từng chữ nằm ở vendor/stroke-names.js, nét vẽ ở vendor/strokes.js. File này chỉ khai báo, app.js gọi.
const STROKE_KINDS = { // mã: [chữ Hán, tên tiếng Việt, tên tiếng Anh]
  j: ['横', 'nét ngang', 'horizontal'], f: ['竖', 'nét sổ', 'vertical'], s: ['撇', 'nét phẩy', 'left-falling'], l: ['捺', 'nét mác', 'right-falling'],
  k: ['点', 'nét chấm', 'dot'], i: ['提', 'nét hất', 'rising'],
  c: ['横折', 'ngang gập', 'horizontal, turn'], r: ['横折钩', 'ngang gập móc', 'horizontal, turn, hook'], E: ['横钩', 'ngang móc', 'horizontal, hook'],
  e: ['横撇', 'ngang phẩy', 'horizontal, left-falling'], v: ['横折弯', 'ngang gập cong', 'horizontal, turn, bend'], p: ['横折提', 'ngang gập hất', 'horizontal, turn, rise'],
  o: ['横折斜钩', 'ngang gập xiên móc', 'horizontal, slant, hook'], O: ['横折弯钩', 'ngang gập cong móc', 'horizontal, bend, hook'],
  a: ['横折折撇', 'ngang gập gập phẩy', 'horizontal, two turns, left-falling'], w: ['横撇弯钩', 'ngang phẩy cong móc', 'horizontal, left-falling, bend, hook'],
  W: ['横折折折钩', 'ngang gập ba lần, móc', 'horizontal, three turns, hook'],
  g: ['竖钩', 'sổ móc', 'vertical, hook'], h: ['竖提', 'sổ hất', 'vertical, rise'], b: ['竖弯', 'sổ cong', 'vertical, bend'], B: ['竖折', 'sổ gập', 'vertical, turn'],
  u: ['竖弯钩', 'sổ cong móc', 'vertical, bend, hook'], z: ['竖折折钩', 'sổ gập gập móc', 'vertical, two turns, hook'],
  n: ['撇折', 'phẩy gập', 'left-falling, turn'], m: ['撇点', 'phẩy chấm', 'left-falling, dot'],
  t: ['弯钩', 'cong móc', 'curve, hook'], y: ['斜钩', 'xiên móc', 'slant, hook'], Y: ['卧钩', 'nằm móc', 'lying hook']
};
// Tên các nét của chữ. Từ người dùng tự thêm có thể chưa có, khi đó chỉ hiện số bước
function strokeKinds(char, count) {
  const codes = typeof STROKE_NAMES === 'undefined' ? '' : STROKE_NAMES[char] || '';
  return codes.length === count ? [...codes].map(k => STROKE_KINDS[k]) : Array(count).fill(null);
}
const kindName = kind => kind ? kind[EN ? 2 : 1].replace(/^./, c => c.toUpperCase()) : '';
// Dữ liệu nét có trục y hướng lên, nên phải lật lại. Lề 57 để chữ trùng với chữ của Hanzi Writer trong cùng khung
const strokeSvg = (data, now, extra = '') => `<svg viewBox="-57 -57 1138 1138" aria-hidden="true"><g transform="translate(0 900) scale(1 -1)">${
  data.strokes.map((d, i) => `<path class="${i < now ? 'past' : i === now ? 'now' : 'next'}" data-step="${i}" d="${d}"/>`).join('')}${extra}</g></svg>`;

// dlg.steps: {char, data, kinds, at, timer}. Đặt lại mỗi khi đổi chữ
function renderSteps(char, data) {
  const kinds = strokeKinds(char, data.strokes.length);
  dlg.steps = { char, data, kinds };
  $('strokesSteps').innerHTML = kinds.map((kind, i) => `<li><button data-step="${i}"><b>${i + 1}</b>${strokeSvg(data, i)}<span>${kindName(kind) || tr`Bước ${i + 1}`}</span>${kind ? zhSpan(kind[0]) : ''}</button></li>`).join('');
  $('strokesSteps').hidden = false;
  $('strokesSteps').scrollTop = 0;
}
// Hiện tên nét thứ i và đưa dòng của nó vào giữa bảng. Chỉ cuộn bảng, không cuộn cả hộp. i = -1: không chọn nét nào
function markStep(i, note = '') {
  const { kinds } = dlg.steps, kind = kinds[i], list = $('strokesSteps');
  list.querySelectorAll('button').forEach((b, k) => b.toggleAttribute('aria-current', k === i));
  if (i < 0) return;
  $('strokesMsg').innerHTML = `<b>${kindName(kind) || tr`Bước ${i + 1}`}${kind ? ` ${zhSpan(kind[0])}` : ''}</b><small>${tr`Bước ${i + 1}/${kinds.length}`}${note && ` · ${note}`}</small>`;
  const row = list.children[i];
  list.scrollTo({ top: row.offsetTop - (list.clientHeight - row.offsetHeight) / 2, behavior: calmMotion() ? 'auto' : 'smooth' });
}
const strokeTip = (title, text) => { $('strokesMsg').innerHTML = `<b>${title}</b><small>${text}</small>`; };
const calmMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
// Vẽ nét thứ i trong khung lớn: một đường to chạy dọc theo nét, chỉ lộ ra trong phạm vi của nét. Trả về thời gian vẽ
function drawStep(i) {
  const { data } = dlg.steps, line = data.medians[i];
  const length = line.slice(1).reduce((sum, p, k) => sum + Math.hypot(p[0] - line[k][0], p[1] - line[k][1]), 0), time = 300 + length * .6;
  $('strokesPad').innerHTML = strokeSvg(data, i, `<clipPath id="stepClip"><path d="${data.strokes[i]}"/></clipPath>
    <polyline class="brush" clip-path="url(#stepClip)" pathLength="1" style="animation-duration:${Math.round(time)}ms" points="${line.map(p => p.join()).join(' ')}"/>`);
  $('strokesPad').firstElementChild.classList.add('drawing');
  markStep(i);
  return time;
}
function stopSteps() { clearTimeout(dlg.steps?.timer); }
// Viết cả chữ, từng nét một
function runSteps(i = 0) {
  stopSteps();
  const { steps } = dlg, last = i === steps.kinds.length - 1, time = drawStep(i);
  steps.timer = setTimeout(() => {
    if (dlg.steps !== steps) return;
    if (!last) return runSteps(i + 1);
    $('strokesPad').innerHTML = strokeSvg(steps.data, steps.kinds.length);
    markStep(-1);
    strokeTip(tr`${steps.kinds.length} nét`, tr('Bấm vào một nét để xem tên'));
  }, time + (last ? 1000 : 550));
}
