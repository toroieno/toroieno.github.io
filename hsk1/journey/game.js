// Tây Du Ký: trò nhập vai đánh theo lượt để ôn từ. Từ vựng và âm thanh lấy từ ../flashcard/lang.js.
// Mỗi khu có 5 quái, mỗi quái giữ 3 từ, rồi đến trùm với 3 câu. Thêm khu mới: thêm vào ZONES và vẽ rối trong art.js.
const $ = id => document.getElementById(id);
const KEY = 'hsk-journey';
const HP = 100, FULL_QI = 3, HINTS = 3;
const DAMAGE = { mean: 10, tone: 15, order: 30 };
const REST = 20, CLOUD_HEAL = 15, FAN_USES = 2;
// Các khu, qua khu trước mới mở khu sau.
// hit, bossHit: máu mất khi sai. hp: máu của quái thường. recall: lửa che chữ Hán, chỉ thấy nghĩa và phải tự nhớ ra chữ.
// listen: tơ nhện bịt mắt, chỉ nghe được từ; câu của trùm luôn có từ thừa. item: vật dùng khi đánh trùm, do quái có gift để lại.
// foes: 5 quái thường (gift: thắng thì được item của khu). forms: ba lần biến hình của trùm. last: hình cuối khi trùm thua.
const ZONES = [
  { name: tr('Bạch Hổ Lĩnh'), boss: tr('Bạch Cốt Tinh'), note: tr('Thấy chữ, chọn nghĩa'), scenery: 'tiger', poster: 'bones', hit: 15, bossHit: 25, hp: 30,
    foes: [{ art: 'imp', name: tr('Tiểu yêu') }, { art: 'wolf', name: tr('Sói tinh') }, { art: 'bat', name: tr('Dơi tinh') }, { art: 'snake', name: tr('Rắn tinh') }, { art: 'tiger', name: tr('Hổ tinh') }],
    forms: [
      { art: 'girl', name: tr('Cô gái lạ'), say: tr('Một cô gái xách giỏ cơm đi tới. Ngộ Không nhận ra yêu quái!') },
      { art: 'granny', name: tr('Bà lão'), say: tr('Nó thoát xác, biến thành bà lão đi tìm con gái.') },
      { art: 'oldman', name: tr('Ông lão'), say: tr('Lần này là ông lão. Đánh trúng lần cuối nó sẽ hiện nguyên hình!') }
    ],
    last: { art: 'bones', say: tr('Bạch Cốt Tinh hiện nguyên hình là bộ xương!') } },
  { name: tr('Hỏa Diệm Sơn'), boss: tr('Ngưu Ma Vương'), note: tr('Thấy nghĩa, tự nhớ chữ'), scenery: 'fire', poster: 'bullking', hit: 20, bossHit: 30, hp: 30, recall: true,
    item: { name: tr('Quạt Ba Tiêu'), got: tr('Thắng rồi! Ngộ Không mượn được Quạt Ba Tiêu.'), how: tr('quạt thổi bay từ thừa (nếu có)') },
    foes: [{ art: 'flame', name: tr('Hỏa yêu') }, { art: 'ox', name: tr('Lính trâu') }, { art: 'carp', name: tr('Cá tinh') }, { art: 'fox', name: tr('Hồ ly Ngọc Diện') },
      { art: 'princess', name: tr('Thiết Phiến'), say: tr('Thiết Phiến công chúa giữ Quạt Ba Tiêu. Thắng thì mượn được quạt!'), gift: true }],
    forms: [
      { art: 'bullking', name: tr('Ngưu Ma Vương'), say: tr('Ngưu Ma Vương vác côn sắt ra đòi lại quạt!') },
      { art: 'bear', name: tr('Gấu lớn'), say: tr('Ngưu Ma Vương hóa thành con gấu lớn.') },
      { art: 'bull', name: tr('Trâu trắng'), say: tr('Nó hiện nguyên hình: một con trâu trắng khổng lồ!') }
    ],
    last: { art: 'bull', cool: true, say: tr('Ngưu Ma Vương chịu thua. Ngộ Không quạt tắt lửa, thầy trò đi tiếp!') } },
  { name: tr('Động Bàn Tơ'), boss: tr('Nhện chúa'), note: tr('Nghe âm, nhận ra từ'), scenery: 'web', poster: 'queen', hit: 20, bossHit: 30, hp: 30, listen: true,
    item: { name: tr('Kim thêu thần'), got: tr('Thắng rồi! Tỳ Lam Bà Bồ Tát cho Ngộ Không mượn cây kim thêu thần.'), how: tr('kim đâm rách tơ, bỏ hết từ thừa') },
    foes: [{ art: 'bee', name: tr('Ong tinh'), say: tr('Tơ nhện bịt mắt Ngộ Không. Hãy nghe để nhận ra từ!') }, { art: 'dragonfly', name: tr('Chuồn chuồn') }, { art: 'beetle', name: tr('Bọ hung tinh') }, { art: 'hopper', name: tr('Cào cào tinh') },
      { art: 'weaver', name: tr('Nhện út'), say: tr('Nhện út là em gái Nhện chúa, giữ cửa động.'), gift: true }],
    forms: [
      { art: 'queen', name: tr('Nhện chúa'), say: tr('Nhện chúa phun tơ quấn vào câu. Câu nào cũng có từ thừa!') },
      { art: 'spider', name: tr('Nhện khổng lồ'), say: tr('Nó hiện nguyên hình: một con nhện khổng lồ!') },
      { art: 'centipede', name: tr('Đa Mục Quái'), say: tr('Sư huynh của nó tới cứu: Đa Mục Quái, con rết trăm mắt!') }
    ],
    last: { art: 'centipede', cool: true, say: tr('Kim thần phá hết mắt của Đa Mục Quái. Tơ tan, Sư phụ được cứu!') } }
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
// best: {'khu-cấp HSK': tỉ lệ đúng}. Bản đầu chỉ có một khu nên khóa chỉ là cấp HSK
saved.best = Object.fromEntries(Object.entries(saved.best || {}).map(([k, v]) => [k.includes('-') ? k : `0-${k}`, v]));
const bestKey = () => `${saved.zone}-${saved.level}`;
const cleared = i => Object.keys(saved.best).some(k => k.startsWith(`${i}-`)); // qua khu ở cấp nào cũng được
const unlocked = i => i === 0 || cleared(i - 1);
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch {} };
const later = (fn, ms) => { const g = G; setTimeout(() => { if (G === g) fn(); }, ms); };

// ---------- Chọn từ ----------
const tilesOf = w => splitSentence(w)?.tiles || [];
const FITS = WORDS.filter(w => syllables(w.pinyin).length <= 3 && tilesOf(w).length >= 3 && tilesOf(w).length <= 7);
// 15 từ: từ cần ôn trước, rồi từ đã học, rồi từ mới theo thứ tự trong danh sách
function pickWords(level, zone = ZONES[saved.zone], n = 15) {
  const cards = readCards(), all = FITS.filter(w => w.level === level && (!zone.listen || hasAudio(w) || zhVoice())), need = w => needOfWord(w.hanzi, cards);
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
  // Khu phải tự nhớ chữ: có 1, 2 chữ nhìn gần giống (同学 và 学生)
  const alike = G.zone.recall ? shuffle(WORDS.filter(x => x.level === w.level && x !== w && [...x.hanzi].some(c => w.hanzi.includes(c)))).slice(0, 2) : [];
  // Khu phải nghe: có 1, 2 từ nghe gần giống (水 và 睡), nhưng không được đọc y hệt vì sẽ không phân biệt được
  const listen = G.zone.listen, sounds = x => syllables(x.pinyin).map(s => s.text);
  if (listen) alike.push(...shuffle(WORDS.filter(x => x.level === w.level && x !== w && sounds(x).some(s => sounds(w).includes(s)))).slice(0, 2));
  for (const x of [...alike, ...shuffle(G.words), ...shuffle(WORDS.filter(x => x.level === w.level))]) {
    if (out.length === n) break;
    if ([w, ...out].every(o => !sameSense(o, x)) && !(listen && audioName(x) === audioName(w))) out.push(x);
  }
  return out;
}
// Mỗi quái giữ một từ khó nhất và hai từ khác. Từ hay sai thì quái nhiều máu hơn.
function makeFoes(words, zone) {
  const cards = readCards();
  return zone.foes.map((z, i) => {
    const misses = missesOf(words[i].hanzi, cards), hp = zone.hp + 10 * Math.min(misses, 2);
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
  const zone = ZONES[saved.zone], words = pickWords(saved.level, zone);
  G = { zone, words, foes: makeFoes(words, zone), fan: 0, boss: bossWords(words), at: 0, hp: HP, qi: 0, hints: HINTS, right: 0, total: 0, falls: 0, wrong: new Set() };
  if (synth) synth.speak(new SpeechSynthesisUtterance('')); // iPhone chỉ cho phát tiếng nếu lần đầu được gọi trong lúc chạm
  cacheSounds(words);
  screen('play');
  $('hero').innerHTML = HERO;
  dress('stage', zone);
  meet();
}
const isBoss = () => G.at >= G.foes.length;
// Cảnh nền của khu
function dress(id, zone) {
  $(id).querySelector('.hills')?.remove();
  $(id).insertAdjacentHTML('afterbegin', SCENERY[zone.scenery]);
  for (const name in SCENERY) $(id).classList.toggle(name, name === zone.scenery);
  $(id).classList.remove('cool');
}
function meet() {
  const boss = isBoss();
  if (boss) G.foe = { ...G.zone.forms[0], form: 0, hp: G.zone.forms.length, max: G.zone.forms.length, words: G.boss };
  else G.foe = G.foes[G.at];
  showFoe('enter');
  drawPath();
  bars();
  say(G.foe.say || (G.foe.misses ? tr`${G.foe.name} giữ một từ bạn hay sai, nên nhiều máu hơn.` : tr`${G.foe.name} chặn đường!`));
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
const say = (text, cls = '') => { $('say').className = cls; $('say').innerHTML = text; }; // text do trò chơi tự ghép, không có nội dung người dùng nhập
function drawPath() {
  $('path').innerHTML = [...G.foes, 0].map((_, i) => `<li class="${i < G.at ? 'done' : i === G.at ? 'now' : ''}"></li>`).join('');
  $('path').setAttribute('aria-label', tr`Chặng ${G.at + 1} trên ${G.foes.length + 1}`);
  $('place').textContent = isBoss() ? tr('Trùm') : `${G.at + 1}/${G.foes.length + 1}`;
}
function bars() {
  const bar = (name, n, max, text) => `${name} <span>${text}</span><div class="hp"><i style="width:${Math.max(0, n / max * 100)}%"></i></div>`;
  $('heroBar').innerHTML = bar(tr('Ngộ Không'), G.hp, HP, Math.max(0, G.hp));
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
    float('foe', boss ? tr('Trúng!') : `-${damage}`);
    if (!boss && kind !== 'order') G.qi = Math.min(FULL_QI, G.qi + 1);
    if (bonus) heal(CLOUD_HEAL);
  } else {
    const damage = boss ? G.zone.bossHit : G.zone.hit;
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
    const { forms, last } = G.zone, form = forms.length - G.foe.hp;
    if (form === G.foe.form) return choose(); // sai: làm lại câu này
    if (form < forms.length) {
      Object.assign(G.foe, forms[form], { form });
      showFoe('puff');
      bars();
      say(G.foe.say);
      return choose();
    }
    G.foe.art = last.art;
    showFoe('puff');
    say(last.say, 'yes');
    $('panel').innerHTML = '';
    if (last.cool) $('stage').classList.add('cool');
    later(() => act('foe', 'fall'), 1700);
    return later(finish, 2700);
  }
  if (G.foe.hp > 0) { say(''); return choose(); }
  act('foe', 'fall');
  heal(REST);
  bars();
  $('panel').innerHTML = '';
  if (G.foe.gift) {
    G.fan = FAN_USES;
    say(G.zone.item.got, 'yes');
    $('panel').innerHTML = `<p class="center">${tr`Khi đánh trùm, bấm "${G.zone.item.name}" lúc đang xếp câu: ${G.zone.item.how} và đặt sẵn từ đầu tiên. Dùng được ${FAN_USES} lần.`}</p><button class="btn go" data-do="onward">${tr`Gặp ${G.zone.boss}`}</button>`;
    return;
  }
  say(tr`Hạ được ${G.foe.name}! Ngộ Không nghỉ một lát.`, 'yes');
  later(onward, 1100);
}
function onward() { G.at++; meet(); }
function faint() {
  G.falls++;
  act('hero', 'fall');
  say(tr('Ngộ Không kiệt sức.'), 'no');
  $('panel').innerHTML = `<p class="center">${tr('Sư phụ chữa cho Ngộ Không. Trận này đánh lại từ đầu với đầy đủ máu.')}</p><button class="btn go" data-do="revive">${tr('Đứng dậy đánh tiếp')}</button>`;
}
function revive() {
  G.hp = HP;
  act('hero', 'puff');
  if (!isBoss()) G.foe.hp = G.foe.max;
  meet();
}

// ---------- Chọn đòn ----------
const wordHtml = w => zh(w.hanzi, [...w.hanzi].length > 3 ? 'long' : '');
// Mặt của câu hỏi: chữ Hán, nghĩa khi chữ bị lửa che, hoặc nút nghe khi bị tơ bịt mắt.
// Không nghe được thì bấm "Hiện pinyin": hiện âm không dấu, riêng câu hỏi thanh điệu thì hiện chữ Hán để không lộ đáp án
const toneless = w => syllables(w.pinyin).map(s => s.text).join(' ');
const face = (w, tone) => G.zone.recall ? `<p class="veil">${w.meaning}</p>` : !G.zone.listen ? wordHtml(w)
  : `<div class="veil silk"><button class="btn" data-do="listen">${tr('Nghe lại')}</button>${G.peek ? tone ? wordHtml(w) : `<b>${toneless(w)}</b>` : `<button class="plain" data-do="peek">${tone ? tr('Hiện chữ') : tr('Hiện pinyin')}</button>`}</div>`;
const answerText = w => `${G.zone.recall || G.zone.listen ? `${zh(w.hanzi)} ` : ''}${w.pinyin}: ${w.meaning}`;
const canHear = w => !!(zhVoice() || clipsOf(w));
function choose() {
  const w = G.w = isBoss() ? G.boss[G.foe.form] : G.foe.words[0];
  G.onTap = null;
  G.peek = false;
  const skill = (id, name, about, em, off) => `<button class="btn skill" data-skill="${id}" ${off ? 'disabled' : ''}><span>${name}</span><small>${about}</small><em>${em}</em></button>`;
  if (isBoss()) {
    $('panel').innerHTML = `<p class="center">${tr('Xếp đúng câu để đánh trúng nó.')}</p><div class="skills">
      ${canHear(w) ? skill('hear', tr('Hỏa nhãn kim tinh'), tr('Nghe câu rồi xếp lại'), tr`+${CLOUD_HEAL} máu`) : ''}
      ${skill('read', tr('Gậy Như Ý'), tr('Xem nghĩa tiếng Việt rồi xếp'), '')}</div>`;
    return;
  }
  const qi = `<span class="qi" role="img" aria-label="${tr`${G.qi} trên ${FULL_QI} khí`}">${[...Array(FULL_QI)].map((_, i) => `<i class="${i < G.qi ? 'on' : ''}"></i>`).join('')}</span>`;
  $('panel').innerHTML = `<div class="word"><div id="face">${face(w)}</div><button class="plain" data-do="hint" ${G.hints ? '' : 'hidden'}>${tr`Hỏi Sư phụ (còn ${G.hints})`}</button></div>
    <div class="skills">
      ${skill('mean', tr('Gậy Như Ý'), G.zone.recall ? tr('Chọn chữ Hán có nghĩa này') : G.zone.listen ? tr('Chọn nghĩa của từ vừa nghe') : tr('Chọn nghĩa của từ'), `-${DAMAGE.mean}`)}
      ${skill('tone', tr('Phép 72 biến'), G.zone.listen ? tr('Chọn thanh điệu vừa nghe') : tr('Chọn thanh điệu'), `-${DAMAGE.tone}`)}
      ${skill('order', tr`Cân đẩu vân ${qi}`, G.qi < FULL_QI ? tr`Nghe và xếp câu. Cần đủ ${FULL_QI} khí` : canHear(w) ? tr('Nghe và xếp câu có từ này') : tr('Xếp câu có từ này'), `-${DAMAGE.order}`, G.qi < FULL_QI)}
    </div>`;
  if (G.zone.listen) sayWord(w);
}
function peek() {
  G.peek = true;
  $('face').innerHTML = face(G.w, G.asking === 'tone');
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
  if (ok) return later(advance, G.zone.listen ? 1500 : 1000); // khu phải nghe: chờ đọc xong từ này rồi mới đọc từ sau
  $('panel').insertAdjacentHTML('beforeend', `<button class="btn go" data-do="next">${tr('Tiếp tục')}</button>`);
}

// ---------- Ba kiểu hỏi ----------
function askMeaning(w) {
  G.asking = 'mean';
  const recall = G.zone.recall;
  say(recall ? tr('Chữ nào có nghĩa này?') : tr('Từ này nghĩa là gì?'));
  $('panel').innerHTML = `<div class="word" id="face">${face(w)}</div><div class="options">${shuffle([w, ...decoys(w, 3)]).map(o => `<button class="btn" data-w="${o.hanzi}">${recall ? zh(o.hanzi) : o.meaning}</button>`).join('')}</div>`;
  G.onTap = b => {
    if (!b.dataset.w) return;
    G.onTap = null;
    const ok = b.dataset.w === w.hanzi;
    for (const o of $('panel').querySelectorAll('[data-w]')) { o.disabled = true; if (o.dataset.w === w.hanzi) o.classList.add('right'); }
    if (!ok) b.classList.add('wrong');
    sayWord(w);
    say(`${ok ? `${tr('Đúng!')} ` : ''}${answerText(w)}`, ok ? 'yes' : 'no');
    answered(w, ok, 'mean');
    settle(ok);
  };
}
const TONES = [['ā', 'ngang'], ['á', tr('lên')], ['ǎ', tr('xuống lên')], ['à', tr('xuống')], ['a', tr('nhẹ')]];
function askTone(w) {
  G.asking = 'tone';
  const syl = syllables(w.pinyin), picked = [];
  say(tr('Chọn thanh điệu cho từng âm'));
  $('panel').innerHTML = `<div class="word" id="face">${face(w, true)}</div><div class="tones" id="slots"></div>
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
    say(`${ok ? `${tr('Đúng!')} ` : `${tr('Đáp án:')} `}${answerText(w)}`, ok ? 'yes' : 'no');
    answered(w, ok, 'tone');
    settle(ok);
  };
}
function askOrder(w, hear) {
  const s = splitSentence(w), bound = isBoss() && G.zone.listen, placed = [];
  // Từ thừa. Khi xếp theo nghĩa thì từ thừa không được cùng nghĩa với từ trong câu, vì thay vào vẫn đúng
  const same = x => s.tiles.some(t => { const o = byHanzi.get(t.replace(/，/g, '')); return o && sameSense(o, byHanzi.get(x)); });
  const extra = hear ? extraTiles(w, s, 2, G.words) : bound ? extraTiles(w, s, 12, G.words).filter(x => !same(x)).slice(0, 2) : [];
  const tiles = [...s.tiles, ...extra];
  const bare = t => t.replace(/，/g, ''), answers = [bare(s.tiles.join('')), ...(!hear && ALT_ORDER[w.hanzi] || [])];
  let order, words = s.tiles.length; // words: số từ đúng, các từ thừa nằm sau
  do order = shuffle(tiles.map((_, k) => k)); while (answers.some(a => bare(order.map(k => tiles[k]).join('')).startsWith(a)));
  say(`${hear ? tr('Nghe rồi xếp lại câu.') : tr('Xếp thành câu.')}${extra.length ? ` ${tr`Có ${extra.length} từ thừa.`}` : ''}`);
  $('panel').innerHTML = `${hear ? `<div class="row" id="ears"><button class="btn" data-hear="1">${tr('Nghe lại')}</button><button class="btn" data-slow="1">${tr('Nghe chậm')}</button></div>` : `<p class="center"><b>${w.exMeaning}</b></p>`}
    <div class="line zh" lang="zh-CN" id="line"></div><div class="bank zh" lang="zh-CN" id="bank"></div>
    ${isBoss() && G.fan ? `<button class="btn fan" data-fan="1">${tr`${G.zone.item.name} (còn ${G.fan})`}</button>` : ''}`;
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
    if (b.dataset.fan) {
      G.fan--;
      b.remove();
      act('hero', 'hit-out');
      order = order.filter(k => k < words);
      placed.splice(0, placed.length, 0);
      return draw();
    }
    if (b.dataset.in) placed.push(+b.dataset.in);
    else if (b.dataset.out) placed.splice(placed.indexOf(+b.dataset.out), 1);
    else return;
    draw();
    if (placed.length < s.tiles.length) return;
    over = true;
    const ok = answers.includes(bare(placed.map(k => tiles[k]).join('')));
    $('line').classList.add(ok ? 'yes' : 'no');
    $('bank').remove();
    $('panel').querySelector('.fan')?.remove();
    say(ok ? tr('Đúng!') : tr('Chưa đúng. Xem lại câu nhé.'), ok ? 'yes' : 'no');
    $('panel').insertAdjacentHTML('beforeend', `<div class="after">${ok ? '' : zh(w.ex)}<p>${w.exPinyin}</p>${hear ? `<p class="small">${w.exMeaning}</p>` : ''}</div>`);
    if (!hear) saySentence(w);
    answered(w, ok, 'order', isBoss() && hear);
    if (!ok) return settle(false);
    $('panel').insertAdjacentHTML('beforeend', `<button class="btn go" data-do="next">${tr('Tiếp tục')}</button>`); // câu dài, để người chơi đọc xong rồi bấm
  };
}

// ---------- Kết quả ----------
const starButton = w => `<button class="btn" data-star="${w.hanzi}" aria-pressed="${starred(w.hanzi)}">${starred(w.hanzi) ? tr('★ Đã đánh dấu') : tr('☆ Đánh dấu')}</button>`;
function finish() {
  const { right, total, wrong, falls } = G, score = Math.round(right / total * 100), best = saved.best[bestKey()], next = saved.zone + 1, opened = next < ZONES.length && !unlocked(next);
  if (best === undefined || score > best) { saved.best[bestKey()] = score; keep(); }
  $('end').innerHTML = `<h1>${tr`Qua được ${G.zone.name}`}</h1>
    ${opened ? `<p class="opened">${tr`Đã mở khu mới: ${ZONES[next].name}`}</p>` : ''}
    <p class="result"><b>${score}%</b> ${tr`trả lời đúng (${right}/${total})`}</p>
    <p>${best === undefined ? tr('Đây là chuyến đầu tiên của bạn ở cấp này.') : score > best ? tr('Kỷ lục mới!') : tr`Kỷ lục: ${best}%`}${falls ? ` ${tr`Ngộ Không kiệt sức ${falls} lần.`}` : ` ${tr('Ngộ Không không ngã lần nào.')}`}</p>
    ${next < ZONES.length ? `<button class="btn go" data-next="${next}">${tr`Sang ${ZONES[next].name}`}</button>` : ''}
    <div class="row"><button class="btn ${next < ZONES.length ? '' : 'go'}" data-do="again">${tr('Đi lại khu này')}</button><button class="btn" data-do="home">${tr('Màn hình đầu')}</button></div>
    ${wrong.size ? `<h2>${tr('Từ cần ôn lại')}</h2><p class="small">${tr('Đánh dấu sao để ôn trong app flashcard, ở phạm vi "Từ đánh dấu sao".')}</p>
    <ul class="review">${[...wrong].map(w => `<li><div>${zh(w.hanzi)}<div>${w.pinyin}</div><div class="small">${w.meaning}</div></div>${starButton(w)}</li>`).join('')}</ul>` : `<p class="yes">${tr('Bạn không sai câu nào!')}</p>`}
    <p><a href="../flashcard/">${tr('Mở app flashcard')}</a></p>`;
  G = null;
  screen('end');
}

// ---------- Màn hình đầu ----------
function home() {
  G = null;
  stopSound();
  const zone = ZONES[saved.zone];
  dress('poster', zone);
  $('posterFoe').innerHTML = FOES[zone.poster];
  $('zones').innerHTML = ZONES.map((z, i) => `<button class="btn" data-zone="${i}" aria-pressed="${i === saved.zone}" ${unlocked(i) ? '' : 'disabled'}>${z.name}<small>${unlocked(i) ? z.note : tr`Qua ${ZONES[i - 1].name} để mở`}</small></button>`).join('');
  $('open').textContent = tr`Vào ${zone.name}`;
  $('levels').innerHTML = [1, 2, 3].map(n => `<button class="btn" data-level="${n}" aria-pressed="${n === saved.level}">HSK ${n}</button>`).join('');
  const cards = readCards(), weak = FITS.filter(w => w.level === saved.level && needOfWord(w.hanzi, cards)).sort((a, b) => needOfWord(b.hanzi, cards) - needOfWord(a.hanzi, cards));
  $('plan').innerHTML = (weak.length ? tr`Yêu quái sẽ giữ các từ bạn cần ôn: ${weak.slice(0, 5).map(w => zh(w.hanzi)).join(', ')}${weak.length > 5 ? '…' : ''}` : tr('Chưa có từ nào cần ôn ở cấp này, bạn sẽ gặp từ đã học và từ mới.')) +
    (saved.best[bestKey()] === undefined ? '' : ` ${tr`Kỷ lục: ${saved.best[bestKey()]}%.`}`);
  screen('start');
}
document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b || b.disabled) return;
  const d = b.dataset;
  if (d.level) { saved.level = +d.level; keep(); home(); }
  else if (d.zone) { saved.zone = +d.zone; keep(); home(); }
  else if (d.next) { saved.zone = +d.next; keep(); startTrip(); }
  else if (d.star) {
    writeCards(s => { s.stars = { ...s.stars, [d.star]: (s.stars?.[d.star] > 0 ? -1 : 1) * Date.now() }; });
    b.outerHTML = starButton(byHanzi.get(d.star));
  } else if (d.do === 'home') home();
  else if (d.do === 'again') startTrip();
  else if (!G) return;
  else if (d.do === 'hint') hint();
  else if (d.do === 'listen') sayWord(G.w);
  else if (d.do === 'peek') peek();
  else if (d.do === 'next') { b.remove(); stopSound(); advance(); }
  else if (d.do === 'onward') onward();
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

$('poster').innerHTML = `<div class="title zh" lang="zh-CN">西游记</div><div class="who hero">${HERO}</div><div class="who foe" id="posterFoe"></div>`;
saved.zone = ZONES[saved.zone] && unlocked(saved.zone) ? saved.zone : 0;
saved.level ||= +/^\*?([123])/.exec(readCards()?.topic || '')?.[1] || readCards()?.goal?.level || 1;
home();
