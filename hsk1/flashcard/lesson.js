// Bài hôm nay trên trang chính: 3 bước Học từ, Dùng từ, Nói. App tự chọn nội dung, người học chỉ cần bấm nút lớn.
// store.path: {day, use, speak: việc đã chọn {kind, id}, done: {use, speak}}. Bước Học từ không cần lưu, vì tính được từ các thẻ.
// Người mới (chưa học gì) chỉ thấy một nút. File này chỉ khai báo, app.js gọi renderHome() và initLesson().
const FIRST_WORDS = 5;    // số từ mới của ngày đầu tiên
const STEPS = ['learn', 'use', 'speak'];
let onPath = false;       // đang làm theo bài hôm nay, để cuối mỗi phần có nút sang bước tiếp theo
const isNew = () => !Object.keys(store.cards).length && !Object.keys(store.log).length;
const isFirstDay = () => Object.keys(store.log).every(d => +d === today());

// ---------- Bước 1: học từ ----------
// Mỗi ngày đủ số từ mới trong Cài đặt (hoặc theo mục tiêu) và hết từ đến hạn là xong.
// up: đã học qua hết cấp đang chọn thì gợi ý cấp tiếp theo
function learnPlan() {
  const words = inTopic(), due = words.filter(isDue), got = words.filter(w => card(w)?.s === today()).length;
  const most = isFirstDay() ? Math.min(FIRST_WORDS, +store.limit) : +store.limit;
  const fresh = freshWords(words).slice(0, store.topic === '*goal' ? undefined : Math.max(0, most - got));
  return { words, due, fresh, got, count: due.length + fresh.length, up: !due.length && !got && words.length && words.every(card) ? nextLevel() : 0 };
}
function learnText({ words, due, fresh, got, count, up } = learnPlan()) {
  if (!words.length) return store.topic === '*star' ? tr('Chưa có từ nào được đánh dấu sao') : tr`Chưa có từ nào sai từ ${HARD} lượt trở lên`;
  if (count) return [fresh.length && tr`${fresh.length} từ mới`, due.length && tr`${due.length} từ cần ôn`].filter(Boolean).join(', ');
  return up ? tr`Bạn đã học qua hết từ HSK ${up - 1}` : got ? tr`Đã học ${got} từ mới hôm nay` : tr('Hôm nay không còn từ nào cần học');
}
// Từ mới học thêm khi đã xong phần hôm nay
const moreWords = () => store.topic === '*goal' ? goalMore() : freshWords(inTopic());
function runLearn() {
  if (isNew() && !inTopic().length) { store.topic = '*1'; save(false); }
  const { words, due, fresh, count, up } = learnPlan();
  if (!words.length) return $('openSetup').click();
  if (count) return start(false, null, [...shuffle(due), ...fresh]);
  if (up) { store.topic = `*${up}`; save(false); return runLearn(); }
  const more = moreWords();
  if (more.length) start(false, null, more); else start(true);
}

// ---------- Bước 2 và 3: chọn việc cho hôm nay ----------
// Đặt câu là chính, xen kẽ với ôn từ hay sai và đọc bài. Chỉ chọn bài đọc khi đã học ít nhất nửa số từ của bài
function pickUse(day) {
  const turn = ['frame', 'hard', 'frame', 'story'][day % 4];
  if (turn === 'hard' && hardWords().length >= 3) return { kind: 'hard' };
  if (turn === 'story') {
    const ready = STORIES.filter(s => { const { words } = parseStory(s); return words.filter(card).length >= words.length / 2; });
    const s = ready.sort((a, b) => (store.read[a.id]?.t || 0) - (store.read[b.id]?.t || 0))[0];
    if (s) return { kind: 'story', id: s.id };
  }
  const next = nextFrame();
  if (saysDue().length >= (next ? 5 : 1)) return { kind: 'says' };
  return { kind: 'frame', id: (next || FRAMES[day % FRAMES.length]).id };
}
// Vài ngày đầu chỉ có tình huống, vì trả lời nhanh khó hơn
function pickSpeak(day) {
  if (SCENES.filter(s => store.scenes[s.id]).length >= 2 && day % 2) return { kind: 'quick' };
  return { kind: 'scene', id: [...SCENES].sort((a, b) => (store.scenes[a.id]?.t || 0) - (store.scenes[b.id]?.t || 0))[0].id };
}
// Mỗi việc: thuộc bước nào, tên hiện ra, và cách mở. Tên rỗng nghĩa là nội dung không còn trong app
const TASKS = {
  frame: { step: 'use', name: id => frameOf(id) && tr`Đặt câu: ${local(frameOf(id).name)}`, run: openFrame },
  says: { step: 'use', name: () => tr('Ôn các câu đã đặt'), run: () => saysDue().length ? reviewSays() : show('frames') },
  hard: { step: 'use', name: () => tr('Ôn từ hay sai'), run: () => hardWords().length ? startHard() : show('hard') },
  story: { step: 'use', name: id => storyOf(id) && tr`Đọc: ${titleOf(storyOf(id))}`, run: openStory },
  scene: { step: 'speak', name: id => sceneOf(id) && tr`Tình huống: ${local(sceneOf(id).name)}`, run: openScene },
  quick: { step: 'speak', name: () => tr('Phản xạ 8 giây'), run: () => startQuick(pickQuick()) }
};
const taskName = (step, t) => Object.hasOwn(TASKS, t?.kind) && TASKS[t.kind].step === step && TASKS[t.kind].name(t.id) || '';
function pathNow() {
  const day = today(), old = store.path?.day === day ? store.path : null;
  return store.path = {
    day, done: { ...old?.done },
    use: taskName('use', old?.use) ? old.use : pickUse(day),
    speak: taskName('speak', old?.speak) ? old.speak : pickSpeak(day)
  };
}
const stepDone = step => {
  if (step !== 'learn') return !!pathNow().done[step];
  const { words, count, up } = learnPlan();
  return !!words.length && !count && !up;
};
const nextStep = () => STEPS.find(s => !stepDone(s));
const stepName = step => ({ learn: tr('Học từ'), use: tr('Dùng từ'), speak: tr('Nói') })[step];

// Các phần gọi khi làm xong. Tự làm từ tab Luyện tập cũng được tính
function pathDone(task) {
  const p = pathNow(), { step } = TASKS[task.kind];
  if (p.done[step]) return;
  p.done[step] = 1;
  p[step] = task;
  save();
}
// Nhận từ máy khác: cùng ngày thì gộp các bước đã xong
function mergePath(x) {
  if (x?.day !== today()) return;
  const p = pathNow();
  for (const step of ['use', 'speak']) if (x.done?.[step] && !p.done[step] && taskName(step, x[step])) { p.done[step] = 1; p[step] = { ...x[step] }; }
}

function runStep(step) {
  onPath = true;
  if (step === 'learn') return runLearn();
  const { kind, id } = pathNow()[step];
  TASKS[kind].run(id);
}
// Nút ở màn kết quả của mỗi phần
const pathLabel = () => { const s = nextStep(); return !s ? tr('Xong cả 3 bước, về trang chính') : tr`Bước tiếp theo: ${stepName(s)}`; };
const pathButton = () => onPath ? `<button class="btn primary" data-path>${pathLabel()}</button>` : '';
// Nút Dừng: đang làm bài hôm nay thì về trang chính, không thì về danh sách của phần đó
const leaveTo = name => show(onPath ? 'home' : name);

// ---------- Hiển thị ----------
const TICK = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.500 4.500L19 7.500"/></svg>';
function renderLesson() {
  const fresh = isNew(), l = learnPlan(), next = fresh ? 'learn' : nextStep(), p = pathNow();
  $('home').classList.toggle('first', fresh);
  $('steps').hidden = $('heroStreakBox').hidden = $('homeCount').hidden = fresh;
  $('headline').textContent = fresh ? tr('Bắt đầu học tiếng Trung') : next ? tr('Bài hôm nay') : tr('Xong bài hôm nay!');
  $('heroSub').textContent = fresh ? tr('Xem chữ, nghe đọc, rồi tự chấm đã nhớ hay chưa. App sẽ nhắc bạn ôn đúng lúc.')
    : !next ? tr('Ngày mai app sẽ chuẩn bị bài mới cho bạn.')
    : next !== 'learn' && store.log[today()] ? tr('Hôm nay đã được tính vào chuỗi ngày. Làm tiếp để dùng được từ vừa học.') : '';
  $('steps').innerHTML = STEPS.map((s, i) => {
    const done = stepDone(s), text = s === 'learn' ? (l.count ? `${scopeName(store.topic).replace('&', '&amp;')}: ` : '') + learnText(l) : taskName(s, p[s]);
    return `<li class="${done ? 'done' : s === next ? 'now' : ''}"><button data-step="${s}" ${s === next ? 'aria-current="step"' : ''}><i>${done ? TICK : i + 1}</i>
      <span><b>${stepName(s)}${done ? `<span class="sr"> ${tr('đã xong')}</span>` : ''}</b><span>${text}</span></span></button></li>`;
  }).join('');
  const more = moreWords().length;
  $('start').textContent = fresh ? tr`Học ${l.fresh.length || Math.min(FIRST_WORDS, +store.limit)} từ đầu tiên`
    : !next ? more ? tr`Học thêm ${more} từ mới` : tr('Chơi trò chơi')
    : next !== 'learn' ? tr`Tiếp tục: ${stepName(next)}`
    : !l.words.length ? tr('Chọn từ khác để học') : l.up ? tr`Bắt đầu HSK ${l.up}` : tr`Học ${l.count} từ`;
}
function initLesson() {
  $('steps').onclick = e => { const s = e.target.closest('[data-step]')?.dataset.step; if (s) runStep(s); };
  $('start').onclick = () => {
    const next = isNew() ? 'learn' : nextStep();
    if (next) runStep(next); else if (moreWords().length) start(false, null, moreWords()); else show('games');
  };
  document.addEventListener('click', e => {
    if (!e.target.closest('[data-path]')) return;
    const next = nextStep();
    if (next) runStep(next); else show('home');
  });
}
