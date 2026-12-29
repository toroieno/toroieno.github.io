// Tây Du Ký: trò nhập vai đánh theo lượt để ôn từ. Từ vựng và âm thanh lấy từ ../flashcard/lang.js.
// Khu đầu tiên là Bạch Hổ Lĩnh: 5 quái, mỗi quái giữ 3 từ, rồi đến Bạch Cốt Tinh với 3 câu.
const $ = id => document.getElementById(id);
const KEY = 'hsk-journey';
const HP = 100, FULL_QI = 3, HINTS = 3;
const DAMAGE = { mean: 10, tone: 15, order: 30 };
const FOE_HIT = 15, BOSS_HIT = 25, REST = 20, CLOUD_HEAL = 15;
const ZONE = [
  { art: 'imp', name: 'Tiểu yêu' }, { art: 'wolf', name: 'Sói tinh' }, { art: 'bat', name: 'Dơi tinh' }, { art: 'snake', name: 'Rắn tinh' }, { art: 'tiger', name: 'Hổ tinh' }
];
const FORMS = [
  { art: 'girl', name: 'Cô gái lạ', say: 'Một cô gái xách giỏ cơm đi tới. Ngộ Không nhận ra yêu quái!' },
  { art: 'granny', name: 'Bà lão', say: 'Nó thoát xác, biến thành bà lão đi tìm con gái.' },
  { art: 'oldman', name: 'Ông lão', say: 'Lần này là ông lão. Đánh trúng lần cuối nó sẽ hiện nguyên hình!' }
];

const zh = (text, cls = '') => `<span class="zh ${cls}" lang="zh-CN">${text}</span>`;
function note(text) {
  $('note').textContent = text;
  $('note').hidden = false;
  clearTimeout(note.timer);
  note.timer = setTimeout(() => $('note').hidden = true, 5000);
}
const screen = id => { for (const s of ['start', 'play', 'end']) $(s).hidden = s !== id; scrollTo(0, 0); };
let G = null; // chuyến đang đi
let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
saved.best ||= {};
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch {} };
const later = (fn, ms) => { const g = G; setTimeout(() => { if (G === g) fn(); }, ms); };

// ---------- Chọn từ ----------
const tilesOf = w => splitSentence(w)?.tiles || [];
const FITS = WORDS.filter(w => syllables(w.pinyin).length <= 3 && tilesOf(w).length >= 3 && tilesOf(w).length <= 7);
// 15 từ: từ cần ôn trước, rồi từ đã học, rồi từ mới theo thứ tự trong danh sách
function pickWords(level, n = 15) {
  const cards = readCards(), all = FITS.filter(w => w.level === level), need = w => needOfWord(w.hanzi, cards);
  const weak = shuffle(all.filter(need)).sort((a, b) => need(b) - need(a)), learned = shuffle(all.filter(w => !need(w) && cards?.cards?.[w.hanzi]));
  const fresh = all.filter(w => !weak.includes(w) && !learned.includes(w)), out = [];
  for (const w of [...weak, ...learned, ...shuffle(fresh.slice(0, 40)), ...fresh]) {
    if (out.length === n) break;
    if (!out.some(x => x === w || sameSense(x, w))) out.push(w);
  }
  return out;
}
function decoys(w, n) {
  const out = [];
  for (const x of [...shuffle(G.words), ...shuffle(WORDS.filter(x => x.level === w.level))]) {
    if (out.length === n) break;
    if ([w, ...out].every(o => !sameSense(o, x))) out.push(x);
  }
  return out;
}
// Mỗi quái giữ một từ khó nhất và hai từ khác. Từ hay sai thì quái nhiều máu hơn.
function makeFoes(words) {
  const cards = readCards();
  return ZONE.map((z, i) => {
    const misses = missesOf(words[i].hanzi, cards), hp = 30 + 10 * Math.min(misses, 2);
    return { ...z, hp, max: hp, misses, words: [words[i], words[i + 5], words[i + 10]] };
  });
}
// Ba câu của trùm: lấy từ các từ vừa gặp, câu sau dài hơn câu trước
function bossWords(words) {
  const seen = new Set(), list = words.filter(w => !seen.has(w.ex) && seen.add(w.ex)).sort((a, b) => tilesOf(b).length - tilesOf(a).length);
  return shuffle(list.slice(0, 6)).slice(0, 3).sort((a, b) => tilesOf(a).length - tilesOf(b).length);
}

// ---------- Diễn biến ----------
function startTrip() {
  const words = pickWords(saved.level);
  G = { words, foes: makeFoes(words), boss: bossWords(words), at: 0, hp: HP, qi: 0, hints: HINTS, right: 0, total: 0, falls: 0, wrong: new Set() };
  if (synth) synth.speak(new SpeechSynthesisUtterance('')); // iPhone chỉ cho phát tiếng nếu lần đầu được gọi trong lúc chạm
  cacheSounds(words);
  screen('play');
  $('hero').innerHTML = HERO;
  meet();
}
const isBoss = () => G.at >= G.foes.length;
function meet() {
  const boss = isBoss();
  if (boss) G.foe = { ...FORMS[0], form: 0, hp: FORMS.length, max: FORMS.length, words: G.boss };
  else G.foe = G.foes[G.at];
  showFoe('enter');
  drawPath();
  bars();
  say(boss ? G.foe.say : G.foe.misses ? `${G.foe.name} giữ một từ bạn hay sai, nên nhiều máu hơn.` : `${G.foe.name} chặn đường!`);
  choose();
}
function showFoe(how) {
  $('foe').innerHTML = FOES[G.foe.art];
  act('foe', how);
}
function act(id, name) { // chạy lại hiệu ứng, kể cả khi trùng tên
  const el = $(id);
  el.classList.remove('enter', 'puff', 'hit-out', 'hurt', 'fall');
  void el.offsetWidth;
  if (name) el.classList.add(name);
}
function float(id, text, heal) {
  const el = document.createElement('b');
  el.className = heal ? 'dmg heal' : 'dmg';
  el.textContent = text;
  el.style[id === 'hero' ? 'left' : 'right'] = '20%';
  $('stage').append(el);
  setTimeout(() => el.remove(), 1000);
}
const say = (text, cls = '') => { $('say').className = cls; $('say').textContent = text; };
function drawPath() {
  $('path').innerHTML = [...G.foes, 0].map((_, i) => `<li class="${i < G.at ? 'done' : i === G.at ? 'now' : ''}"></li>`).join('');
  $('path').setAttribute('aria-label', `Chặng ${G.at + 1} trên ${G.foes.length + 1}`);
  $('place').textContent = isBoss() ? 'Trùm' : `${G.at + 1}/${G.foes.length + 1}`;
}
function bars() {
  const bar = (name, n, max, text) => `${name} <span>${text}</span><div class="hp"><i style="width:${Math.max(0, n / max * 100)}%"></i></div>`;
  $('heroBar').innerHTML = bar('Ngộ Không', G.hp, HP, Math.max(0, G.hp));
  $('foeBar').innerHTML = bar(G.foe.name, G.foe.hp, G.foe.max, isBoss() ? `${G.foe.form + 1}/3` : Math.max(0, G.foe.hp));
}
function heal(n) {
  const got = Math.min(n, HP - G.hp);
  if (got > 0) { G.hp += got; float('hero', `+${got}`, true); }
}

// Trả lời xong một câu. kind: mean, tone, order. bonus: câu trùm xếp bằng tai thì được hồi máu
function answered(w, ok, kind, bonus) {
  G.total++;
  if (ok) G.right++; else G.wrong.add(w);
  if (readCards()) writeCards(s => { s.log = { ...s.log, [today()]: (s.log?.[today()] || 0) + 1 }; }); // tính vào lịch học, không đổi lịch ôn
  const foe = G.foe, boss = isBoss();
  if (ok) {
    const damage = boss ? 1 : DAMAGE[kind];
    foe.hp -= damage;
    act('hero', 'hit-out');
    act('foe', 'hurt');
    float('foe', boss ? 'Trúng!' : `-${damage}`);
    if (!boss && kind !== 'order') G.qi = Math.min(FULL_QI, G.qi + 1);
    if (bonus) heal(CLOUD_HEAL);
  } else {
    const damage = boss ? BOSS_HIT : FOE_HIT;
    G.hp -= damage;
    act('foe', 'hit-out');
    act('hero', 'hurt');
    float('hero', `-${damage}`);
  }
  if (!boss) { // từ sai quay lại sau một từ, từ đúng xuống cuối
    foe.words.shift();
    foe.words.splice(ok ? foe.words.length : 1, 0, w);
  }
  bars();
}
function advance() {
  if (G.hp <= 0) return faint();
  if (isBoss()) {
    const form = FORMS.length - G.foe.hp;
    if (form === G.foe.form) return choose(); // sai: làm lại câu này
    if (form < FORMS.length) {
      Object.assign(G.foe, FORMS[form], { form });
      showFoe('puff');
      bars();
      say(G.foe.say);
      return choose();
    }
    G.foe.art = 'bones';
    showFoe('puff');
    say('Bạch Cốt Tinh hiện nguyên hình là bộ xương!', 'yes');
    $('panel').innerHTML = '';
    later(() => act('foe', 'fall'), 1300);
    return later(finish, 2200);
  }
  if (G.foe.hp > 0) { say(''); return choose(); }
  act('foe', 'fall');
  heal(REST);
  bars();
  say(`Hạ được ${G.foe.name}! Ngộ Không nghỉ một lát.`, 'yes');
  $('panel').innerHTML = '';
  later(() => { G.at++; meet(); }, 1100);
}
function faint() {
  G.falls++;
  act('hero', 'fall');
  say('Ngộ Không kiệt sức.', 'no');
  $('panel').innerHTML = `<p class="center">Sư phụ chữa cho Ngộ Không. Trận này đánh lại từ đầu với đầy đủ máu.</p><button class="btn go" data-do="revive">Đứng dậy đánh tiếp</button>`;
}
function revive() {
  G.hp = HP;
  act('hero', 'puff');
  if (!isBoss()) G.foe.hp = G.foe.max;
  meet();
}

// ---------- Chọn đòn ----------
const wordHtml = w => zh(w.hanzi, [...w.hanzi].length > 3 ? 'long' : '');
const canHear = w => !!(zhVoice() || clipsOf(w));
function choose() {
  const w = G.w = isBoss() ? G.boss[G.foe.form] : G.foe.words[0];
  G.onTap = null;
  const skill = (id, name, about, em, off) => `<button class="btn skill" data-skill="${id}" ${off ? 'disabled' : ''}><span>${name}</span><small>${about}</small><em>${em}</em></button>`;
  if (isBoss()) {
    $('panel').innerHTML = `<p class="center">Xếp đúng câu để đánh trúng nó.</p><div class="skills">
      ${canHear(w) ? skill('hear', 'Hỏa nhãn kim tinh', 'Nghe câu rồi xếp lại', `+${CLOUD_HEAL} máu`) : ''}
      ${skill('read', 'Gậy Như Ý', 'Xem nghĩa tiếng Việt rồi xếp', '')}</div>`;
    return;
  }
  const qi = `<span class="qi" role="img" aria-label="${G.qi} trên ${FULL_QI} khí">${[...Array(FULL_QI)].map((_, i) => `<i class="${i < G.qi ? 'on' : ''}"></i>`).join('')}</span>`;
  $('panel').innerHTML = `<div class="word">${wordHtml(w)}<button class="plain" data-do="hint" ${G.hints ? '' : 'hidden'}>Hỏi Sư phụ (còn ${G.hints})</button></div>
    <div class="skills">
      ${skill('mean', 'Gậy Như Ý', 'Chọn nghĩa của từ', `-${DAMAGE.mean}`)}
      ${skill('tone', 'Phép 72 biến', 'Chọn thanh điệu', `-${DAMAGE.tone}`)}
      ${skill('order', `Cân đẩu vân ${qi}`, G.qi < FULL_QI ? `Nghe và xếp câu. Cần đủ ${FULL_QI} khí` : canHear(w) ? 'Nghe và xếp câu có từ này' : 'Xếp câu có từ này', `-${DAMAGE.order}`, G.qi < FULL_QI)}
    </div>`;
}
function hint() {
  const w = G.w;
  G.hints--;
  sayWord(w);
  $('panel').querySelector('.word').innerHTML = `${wordHtml(w)}<p><b>${w.pinyin}</b>: ${w.meaning}</p>`;
}
const SKILLS = {
  mean: w => askMeaning(w),
  tone: w => askTone(w),
  order: w => { G.qi = 0; askOrder(w, canHear(w)); },
  hear: w => askOrder(w, true),
  read: w => askOrder(w, false)
};
// Đúng thì đi tiếp ngay, sai thì dừng lại để xem đáp án
function settle(ok) {
  if (ok) return later(advance, 1000);
  $('panel').insertAdjacentHTML('beforeend', '<button class="btn go" data-do="next">Tiếp tục</button>');
}

// ---------- Ba kiểu hỏi ----------
function askMeaning(w) {
  say('Từ này nghĩa là gì?');
  $('panel').innerHTML = `<div class="word">${wordHtml(w)}</div><div class="options">${shuffle([w, ...decoys(w, 3)]).map(o => `<button class="btn" data-w="${o.hanzi}">${o.meaning}</button>`).join('')}</div>`;
  G.onTap = b => {
    if (!b.dataset.w) return;
    G.onTap = null;
    const ok = b.dataset.w === w.hanzi;
    for (const o of $('panel').querySelectorAll('[data-w]')) { o.disabled = true; if (o.dataset.w === w.hanzi) o.classList.add('right'); }
    if (!ok) b.classList.add('wrong');
    sayWord(w);
    say(`${ok ? 'Đúng! ' : ''}${w.pinyin}: ${w.meaning}`, ok ? 'yes' : 'no');
    answered(w, ok, 'mean');
    settle(ok);
  };
}
const TONES = [['ā', 'ngang'], ['á', 'lên'], ['ǎ', 'xuống lên'], ['à', 'xuống'], ['a', 'nhẹ']];
function askTone(w) {
  const syl = syllables(w.pinyin), picked = [];
  say('Chọn thanh điệu cho từng âm');
  $('panel').innerHTML = `<div class="word">${wordHtml(w)}</div><div class="tones" id="slots"></div>
    <div class="keys">${TONES.map(([a, name], i) => `<button class="btn" data-tone="${i + 1}">${a}<small>${name}</small></button>`).join('')}</div>`;
  const draw = () => { $('slots').innerHTML = syl.map((s, i) => `<span class="${i === picked.length ? 'now' : ''}">${s.text}${picked[i] ? ` ${TONES[picked[i] - 1][0]}` : ''}</span>`).join(''); };
  draw();
  G.onTap = b => {
    if (!b.dataset.tone) return;
    picked.push(+b.dataset.tone);
    draw();
    if (picked.length < syl.length) return;
    G.onTap = null;
    const ok = syl.every((s, i) => s.tone === picked[i]);
    for (const k of $('panel').querySelectorAll('.keys .btn')) k.disabled = true;
    [...$('slots').children].forEach((el, i) => el.classList.add(syl[i].tone === picked[i] ? 'yes' : 'no'));
    sayWord(w);
    say(`${ok ? 'Đúng! ' : 'Đáp án: '}${w.pinyin}: ${w.meaning}`, ok ? 'yes' : 'no');
    answered(w, ok, 'tone');
    settle(ok);
  };
}
function askOrder(w, hear) {
  const s = splitSentence(w), tiles = hear ? [...s.tiles, ...extraTiles(w, s, 2, G.words)] : s.tiles, placed = [];
  const bare = t => t.replace(/，/g, ''), answers = [bare(s.tiles.join('')), ...(!hear && ALT_ORDER[w.hanzi] || [])];
  let order;
  do order = shuffle(tiles.map((_, k) => k)); while (answers.some(a => bare(order.map(k => tiles[k]).join('')).startsWith(a)));
  say(hear ? 'Nghe rồi xếp lại câu. Có 2 từ thừa.' : 'Xếp thành câu');
  $('panel').innerHTML = `${hear ? `<div class="row" id="ears"><button class="btn" data-hear="1">Nghe lại</button><button class="btn" data-slow="1">Nghe chậm</button></div>` : `<p class="center"><b>${w.exMeaning}</b></p>`}
    <div class="line zh" lang="zh-CN" id="line"></div><div class="bank zh" lang="zh-CN" id="bank"></div>`;
  const draw = () => {
    $('line').innerHTML = placed.map(k => `<button class="chip" data-out="${k}">${tiles[k]}</button>`).join('') + `<span>${s.end}</span>`;
    $('bank').innerHTML = order.map(k => `<button class="chip" data-in="${k}" ${placed.includes(k) ? 'disabled' : ''}>${tiles[k]}</button>`).join('');
  };
  draw();
  if (hear) saySentence(w);
  let over = false;
  G.onTap = b => {
    if (b.dataset.hear || b.dataset.slow) return saySentence(w, !!b.dataset.slow);
    if (over) return;
    if (b.dataset.in) placed.push(+b.dataset.in);
    else if (b.dataset.out) placed.splice(placed.indexOf(+b.dataset.out), 1);
    else return;
    draw();
    if (placed.length < s.tiles.length) return;
    over = true;
    const ok = answers.includes(bare(placed.map(k => tiles[k]).join('')));
    $('line').classList.add(ok ? 'yes' : 'no');
    $('bank').remove();
    say(ok ? 'Đúng!' : 'Chưa đúng. Xem lại câu nhé.', ok ? 'yes' : 'no');
    $('panel').insertAdjacentHTML('beforeend', `<div class="after">${ok ? '' : zh(w.ex)}<p>${w.exPinyin}</p>${hear ? `<p class="small">${w.exMeaning}</p>` : ''}</div>`);
    if (!hear) saySentence(w);
    answered(w, ok, 'order', isBoss() && hear);
    if (!ok) return settle(false);
    $('panel').insertAdjacentHTML('beforeend', '<button class="btn go" data-do="next">Tiếp tục</button>'); // câu dài, để người chơi đọc xong rồi bấm
  };
}

// ---------- Kết quả ----------
const starButton = w => `<button class="btn" data-star="${w.hanzi}" aria-pressed="${starred(w.hanzi)}">${starred(w.hanzi) ? '★ Đã đánh dấu' : '☆ Đánh dấu'}</button>`;
function finish() {
  const { right, total, wrong, falls } = G, score = Math.round(right / total * 100), best = saved.best[saved.level];
  if (best === undefined || score > best) { saved.best[saved.level] = score; keep(); }
  $('end').innerHTML = `<h1>Qua được Bạch Hổ Lĩnh</h1>
    <p class="result"><b>${score}%</b> trả lời đúng (${right}/${total})</p>
    <p>${best === undefined ? 'Đây là chuyến đầu tiên của bạn ở cấp này.' : score > best ? 'Kỷ lục mới!' : `Kỷ lục: ${best}%`}${falls ? ` Ngộ Không kiệt sức ${falls} lần.` : ' Ngộ Không không ngã lần nào.'}</p>
    <div class="row"><button class="btn go" data-do="again">Đi chuyến nữa</button><button class="btn" data-do="home">Màn hình đầu</button></div>
    ${wrong.size ? `<h2>Từ cần ôn lại</h2><p class="small">Đánh dấu sao để ôn trong app flashcard, ở phạm vi "Từ đánh dấu sao".</p>
    <ul class="review">${[...wrong].map(w => `<li><div>${zh(w.hanzi)}<div>${w.pinyin}</div><div class="small">${w.meaning}</div></div>${starButton(w)}</li>`).join('')}</ul>` : '<p class="yes">Bạn không sai câu nào!</p>'}
    <p><a href="../flashcard/">Mở app flashcard</a></p>`;
  G = null;
  screen('end');
}

// ---------- Màn hình đầu ----------
function home() {
  G = null;
  stopSound();
  $('levels').innerHTML = [1, 2, 3].map(n => `<button class="btn" data-level="${n}" aria-pressed="${n === saved.level}">HSK ${n}</button>`).join('');
  const cards = readCards(), weak = FITS.filter(w => w.level === saved.level && needOfWord(w.hanzi, cards)).sort((a, b) => needOfWord(b.hanzi, cards) - needOfWord(a.hanzi, cards));
  $('plan').innerHTML = (weak.length ? `Yêu quái sẽ giữ các từ bạn cần ôn: ${weak.slice(0, 5).map(w => zh(w.hanzi)).join(', ')}${weak.length > 5 ? '…' : ''}` : 'Chưa có từ nào cần ôn ở cấp này, bạn sẽ gặp từ đã học và từ mới.') +
    (saved.best[saved.level] === undefined ? '' : ` Kỷ lục: ${saved.best[saved.level]}%.`);
  screen('start');
}
document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b || b.disabled) return;
  const d = b.dataset;
  if (d.level) { saved.level = +d.level; keep(); home(); }
  else if (d.star) {
    writeCards(s => { s.stars = { ...s.stars, [d.star]: (s.stars?.[d.star] > 0 ? -1 : 1) * Date.now() }; });
    b.outerHTML = starButton(byHanzi.get(d.star));
  } else if (d.do === 'home') home();
  else if (d.do === 'again') startTrip();
  else if (!G) return;
  else if (d.do === 'hint') hint();
  else if (d.do === 'next') { b.remove(); stopSound(); advance(); }
  else if (d.do === 'revive') revive();
  else if (d.skill) SKILLS[d.skill](G.w);
  else G.onTap?.(b);
});
$('open').onclick = startTrip;
$('quit').onclick = home;
addEventListener('pageshow', () => { if (!$('start').hidden) home(); }); // quay lại từ flashcard thì cập nhật từ cần ôn

// ---------- Chơi khi mất mạng ----------
const online = 'serviceWorker' in navigator && location.protocol.startsWith('http');
if (online) navigator.serviceWorker.register('sw.js').catch(e => console.warn('SW', e));
// Lưu bản thu của các từ trong chuyến. App flashcard thì lưu sẵn toàn bộ.
function cacheSounds(words) {
  if (!online || navigator.connection?.saveData) return;
  const names = new Set(words.flatMap(w => [...(hasAudio(w) ? [audioName(w)] : []), ...(clipsOf(w) || [])]));
  navigator.serviceWorker.ready.then(r => r.active.postMessage({ audio: [...names].map(n => `${AUDIO_DIR}${n}.mp3`) }));
}

$('poster').innerHTML = `${SCENERY}<div class="title zh" lang="zh-CN">西游记</div><div class="who hero">${HERO}</div><div class="who foe">${FOES.bones}</div>`;
$('stage').insertAdjacentHTML('afterbegin', SCENERY);
saved.level ||= +/^\*?([123])/.exec(readCards()?.topic || '')?.[1] || 1;
home();
