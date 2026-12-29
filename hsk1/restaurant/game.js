// Quán ăn nhỏ: nghe khách gọi món, chọn món và số lượng, rồi tính tiền.
// Một lời nói là danh sách mảnh {zh, py, a}. a là các file âm thanh (pinyin + số thanh), dùng khi máy không có giọng đọc tiếng Trung.
const $ = id => document.getElementById(id);
const KEY = 'hsk-restaurant';
const GUEST_COUNT = 6, HEARTS = 5, MAX = GUEST_COUNT * HEARTS;
const PASS = 18; // số tim cần có để mở ngày tiếp theo

// ---------- Dữ liệu ----------
// mw: lượng từ. max: số lượng nhiều nhất trong một lần gọi
const MW = {
  碗: { py: 'wǎn', a: 'wan3', vi: 'bát' }, 盘: { py: 'pán', a: 'pan2', vi: 'đĩa' }, 个: { py: 'ge', a: 'ge4', vi: 'cái' },
  条: { py: 'tiáo', a: 'tiao2', vi: 'con' }, 杯: { py: 'bēi', a: 'bei1', vi: 'cốc' }, 瓶: { py: 'píng', a: 'ping2', vi: 'chai' },
  块: { py: 'kuài', a: 'kuai4', vi: 'miếng' }, 根: { py: 'gēn', a: 'gen1', vi: 'quả' }
};
const DISHES = [
  { id: 'rice', zh: '米饭', py: 'mǐfàn', a: ['mi3fan4'], vi: 'cơm', mw: '碗', price: 3, max: 4 },
  { id: 'noodle', zh: '面条', py: 'miàntiáo', a: ['mian4', 'tiao2'], vi: 'mì', mw: '碗', price: 12, max: 3 },
  { id: 'dumpling', zh: '饺子', py: 'jiǎozi', a: ['jiao3zi5'], vi: 'sủi cảo', mw: '盘', price: 15, max: 2 },
  { id: 'bun', zh: '包子', py: 'bāozi', a: ['bao1zi5'], vi: 'bánh bao', mw: '个', price: 2, max: 4 },
  { id: 'egg', zh: '鸡蛋', py: 'jīdàn', a: ['ji1dan4'], vi: 'trứng gà', mw: '个', mwVi: 'quả', price: 1, max: 4 },
  { id: 'fish', zh: '鱼', py: 'yú', a: ['yu2'], vi: 'cá', mw: '条', price: 30, max: 1 },
  { id: 'tea', zh: '茶', py: 'chá', a: ['cha2'], vi: 'trà', mw: '杯', price: 5, max: 4 },
  { id: 'milk', zh: '牛奶', py: 'niúnǎi', a: ['niu2nai3'], vi: 'sữa', mw: '杯', price: 6, max: 3 },
  { id: 'water', zh: '水', py: 'shuǐ', a: ['shui3'], vi: 'nước', mw: '瓶', price: 2, max: 4 },
  { id: 'beer', zh: '啤酒', py: 'píjiǔ', a: ['pi2jiu3'], vi: 'bia', mw: '瓶', price: 8, max: 3 },
  { id: 'lamb', zh: '羊肉', py: 'yángròu', a: ['yang2', 'rou4'], vi: 'thịt cừu', mw: '盘', price: 25, max: 2 },
  { id: 'coffee', zh: '咖啡', py: 'kāfēi', a: ['ka1fei1'], vi: 'cà phê', mw: '杯', price: 10, max: 3 },
  { id: 'apple', zh: '苹果', py: 'píngguǒ', a: ['ping2guo3'], vi: 'táo', mw: '个', mwVi: 'quả', price: 3, max: 4 },
  { id: 'bread', zh: '面包', py: 'miànbāo', a: ['mian4bao1'], vi: 'bánh mì', mw: '个', price: 4, max: 4 },
  { id: 'cake', zh: '蛋糕', py: 'dàngāo', a: ['dan4gao1'], vi: 'bánh ngọt', mw: '块', price: 9, max: 3 },
  { id: 'melon', zh: '西瓜', py: 'xīguā', a: ['xi1gua1'], vi: 'dưa hấu', mw: '块', price: 3, max: 4 },
  { id: 'banana', zh: '香蕉', py: 'xiāngjiāo', a: ['xiang1jiao1'], vi: 'chuối', mw: '根', price: 2, max: 4 },
  { id: 'soda', zh: '饮料', py: 'yǐnliào', a: ['yin3liao4'], vi: 'nước ngọt', mw: '瓶', price: 7, max: 3 }
];
const dishOf = id => DISHES.find(d => d.id === id);
const mwVi = d => d.mwVi || MW[d.mw].vi;
// Các ngày, khó dần. guests: mỗi khách một mã gồm số món, thêm f là quên nói số lượng, c là đổi ý, p là đưa tiền chẵn để thối lại.
// menu: món có trên bảng (không ghi thì lấy ngẫu nhiên 10 món). wait: số giây trước khi mất một tim. rate: tốc độ nói.
const DAYS = [
  { name: 'Khai trương', note: 'Khách gọi một hoặc hai món, nói chậm.', menu: 'rice noodle dumpling bun egg tea milk water', guests: '1 1 1 1 2 2', wait: 60, rate: .8 },
  { name: 'Khách hay quên', note: 'Khách có lúc quên nói số lượng. Bấm "Hỏi lại" để hỏi.', menu: 'rice noodle dumpling bun egg fish tea milk water beer', guests: '1 1f 2 2f 2 2f', wait: 55, rate: .85 },
  { name: 'Món mới', note: 'Bảng có món mới, khách gọi tới ba món.', menu: 'rice noodle dumpling fish lamb bread apple coffee tea beer', guests: '1 2 2f 3 3 3f', wait: 55, rate: .85 },
  { name: 'Khách đổi ý', note: 'Bạn đang lấy món thì khách đổi món khác. Nghe kỹ và bỏ món cũ khỏi khay.', menu: 'noodle dumpling bun fish lamb cake melon coffee milk water', guests: '1c 2 2c 2f 3c 3', wait: 50, rate: .9 },
  { name: 'Trả tiền thừa', note: 'Khách đưa 50 hoặc 100 块. Tính tiền xong, chọn số tiền thối lại.', menu: 'rice dumpling egg lamb cake apple banana soda tea beer', guests: '1p 2p 2cp 2fp 3p 3cp', wait: 50, rate: .9 },
  { name: 'Quán đông', note: 'Mọi thử thách cùng lúc, khách nói nhanh hơn. Mỗi lần chơi có bảng món khác.', guests: '2c 2f 3p 3c 3fp 3cp', wait: 40, rate: 1 }
].map(d => ({ ...d, menu: d.menu?.split(' '), guests: d.guests.split(' ').map(g => ({ lines: +g[0], forget: g.includes('f'), change: g.includes('c'), pay: g.includes('p') })) }));
// Món lần đầu xuất hiện ở ngày đó
const newDishes = day => (DAYS[day].menu || []).filter(id => !DAYS.slice(0, day).some(d => d.menu?.includes(id))).map(dishOf);

const W = {
  hello: { zh: '你好！', py: 'Nǐ hǎo!', a: ['ni2', 'hao3'] },
  and: { zh: '和', py: 'hé', a: ['he2'] },
  no: { zh: '不对。', py: 'Bú duì.', a: ['bu4', 'dui4'] },
  dontWant: { zh: '不要', py: 'bú yào', a: ['bu2yao4'] },
  thanks: { zh: '谢谢！', py: 'Xièxie!', a: ['xie4xie5'] },
  bye: { zh: '再见！', py: 'Zàijiàn!', a: ['zai4jian4'] },
  sorry: { zh: '对不起，', py: 'Duìbuqǐ,', a: ['dui4bu5qi3'] },
  give: { zh: '给你', py: 'gěi nǐ', a: ['gei3', 'ni3'] },
  howMuch: { zh: '一共多少钱？', py: 'Yígòng duōshao qián?', a: ['yi2gong4', 'duo1shao5', 'qian2'] }
};
const OPENERS = [
  { zh: '我要', py: 'wǒ yào', a: ['wo3', 'yao4'], vi: 'Tôi muốn' },
  { zh: '我想要', py: 'wǒ xiǎng yào', a: ['wo3', 'xiang3', 'yao4'], vi: 'Tôi muốn' },
  { zh: '请给我', py: 'qǐng gěi wǒ', a: ['qing3', 'gei3', 'wo3'], vi: 'Cho tôi' }
];

// ---------- Câu nói ----------
const shuffle = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = list => list[Math.floor(Math.random() * list.length)];
const join = parts => ({
  zh: parts.map(p => p.zh).join(''),
  py: parts.map(p => p.py).join(' ').replace(/ ([.,!?])/g, '$1').replace(/(^|[.!?] )(\p{Ll})/gu, (_, a, b) => a + b.toUpperCase()),
  a: parts.flatMap(p => p.a || [])
});
const mark = zh => ({ zh, py: { '。': '.', '、': ',' }[zh] });
// Số đứng trước lượng từ: 2 là 两. 一 đọc yí trước thanh 4 (个, 块), còn lại đọc yì
function numberPart(n, mw) {
  if (n === 1) return '个块'.includes(mw) ? { zh: '一', py: 'yí', a: ['yi2'] } : { zh: '一', py: 'yì', a: ['yi4'] };
  return [null, null, { zh: '两', py: 'liǎng', a: ['liang3'] }, { zh: '三', py: 'sān', a: ['san1'] }, { zh: '四', py: 'sì', a: ['si4'] }][n];
}
const mwPart = d => ({ zh: d.mw, py: MW[d.mw].py, a: [MW[d.mw].a] });
const amount = (d, n) => [numberPart(n, d.mw), mwPart(d)];
const viAmount = (d, n) => `${[, 'một', 'hai', 'ba', 'bốn'][n]} ${mwVi(d)} ${d.vi}`;
// full: nói đủ số lượng, kể cả món mà lúc đầu khách quên nói
function orderSpeech(order, full, before = []) {
  const parts = [...before, order.opener], vi = [];
  order.lines.forEach((l, i) => {
    const said = full || !l.forgot;
    if (i) parts.push(i === order.lines.length - 1 ? W.and : mark('、'));
    if (said) parts.push(...amount(l.dish, l.n));
    parts.push(l.dish);
    vi.push(said ? viAmount(l.dish, l.n) : l.dish.vi);
  });
  parts.push(mark('。'));
  const list = vi.length > 1 ? `${vi.slice(0, -1).join(', ')} và ${vi.at(-1)}` : vi[0];
  return { ...join(parts), vi: `${before.length ? (before[0] === W.no ? 'Không đúng. ' : 'Xin chào! ') : ''}${order.opener.vi} ${list}.` };
}
// Khách đổi ý: "对不起，不要茶了，要两瓶水。"
function changeSpeech({ from, line }) {
  return { ...join([W.sorry, W.dontWant, from, { zh: '了，', py: 'le,' }, { zh: '要', py: 'yào', a: ['yao4'] }, ...amount(line.dish, line.n), line.dish, mark('。')]),
    vi: `Xin lỗi, không lấy ${from.vi} nữa, cho tôi ${viAmount(line.dish, line.n)}.` };
}
const chain = (a, b) => ({ zh: a.zh + b.zh, py: `${a.py} ${b.py}`, vi: `${a.vi} ${b.vi}`, a: [...a.a, ...b.a] });
const DIGITS = '〇一二三四五六七八九';
const hanNumber = n => n < 10 ? DIGITS[n] : `${n < 20 ? '' : DIGITS[Math.floor(n / 10)]}十${n % 10 ? DIGITS[n % 10] : ''}`; // 1 đến 99
const totalOf = order => order.lines.reduce((sum, l) => sum + l.n * l.dish.price, 0);

const changed = order => ({ ...order, lines: order.lines.map((l, i) => i === order.change.at ? order.change.line : l) });

function makeOrder({ lines, forget, change, pay }, used, menu, need = () => 0) {
  let dishes, order;
  do {
    // Món cần ôn được gọi nhiều hơn. Món đã gọi rồi thì ít gặp lại, để vẫn gặp nhiều món.
    dishes = draw(menu.filter(d => !forget || d.max > 1), lines, d => (1 + need(d)) * (used.has(d.id) ? need(d) ? .5 : .1 : 1));
    order = { pay, opener: pick(OPENERS), lines: dishes.map((dish, i) => ({ dish, n: 1 + Math.floor(Math.random() * dish.max), forgot: forget && i === lines - 1 })) };
    if (change) { // đổi một món đã nói đủ số lượng sang món khác
      const dish = pick(menu.filter(d => !dishes.includes(d)));
      order.change = { at: Math.floor(Math.random() * (forget ? lines - 1 : lines)), line: { dish, n: 1 + Math.floor(Math.random() * dish.max) } };
      order.change.from = dishes[order.change.at];
    }
  } while (totalOf(order) > 99 || order.change && totalOf(changed(order)) > 99);
  dishes.forEach(d => used.add(d.id));
  return order;
}

// ---------- Nối với app flashcard ----------
// Hai trang cùng địa chỉ nên dùng chung localStorage. Luôn đọc lại ngay trước khi ghi, và chỉ sửa đúng phần cần sửa.
// Dạng dữ liệu xem ở đầu ../flashcard/app.js. App flashcard tự nhận thay đổi và đồng bộ lên tài khoản.
const CARDS_KEY = 'hsk1-flashcard';
function readCards() {
  try { const s = JSON.parse(localStorage.getItem(CARDS_KEY)); return s && typeof s === 'object' ? s : null; } catch { return null; }
}
function writeCards(edit) {
  const s = readCards() || {};
  edit(s);
  s.dirty = true;
  try { localStorage.setItem(CARDS_KEY, JSON.stringify(s)); } catch {}
}
function today() {
  const d = new Date();
  return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
}
// Mức cần ôn của một món: hay sai nặng nhất, rồi đến đánh dấu sao và đến hạn ôn. 0 là không cần ưu tiên.
function needOf(dish, s) {
  if (!s) return 0;
  const m = s.miss?.[dish.zh], c = s.cards?.[dish.zh];
  return Math.min(typeof m === 'number' ? m : m?.n || 0, 3) * 2 + (s.stars?.[dish.zh] > 0 ? 2 : 0) + (c && c.due <= today() ? 2 : 0);
}
const isStarred = dish => readCards()?.stars?.[dish.zh] > 0;
// Rút n món theo trọng số, không lặp
function draw(dishes, n, weight) {
  const left = [...dishes], out = [];
  while (out.length < n && left.length) {
    let r = Math.random() * left.reduce((sum, d) => sum + weight(d), 0), i = 0;
    while (i < left.length - 1 && (r -= weight(left[i])) >= 0) i++;
    out.push(...left.splice(i, 1));
  }
  return out;
}

// ---------- Âm thanh ----------
const synth = window.speechSynthesis;
synth?.getVoices();
const sound = new Audio();
let turn = 0; // tăng mỗi lần nói, để câu cũ dừng lại
const LOCAL = new Set(['pan2', 'bei1', 'ping2', 'yi2', 'yi4', 'ni2', 'mian4', 'hao3', 'tiao2'].filter(n => !AUDIO.has(n)));
const fileOf = name => LOCAL.has(name) ? `audio/${name}.mp3` : AUDIO.has(name) ? `../flashcard/audio/${name}.mp3` : '';
function hush() { turn++; synth?.cancel(); sound.pause(); }
// Mỗi bản thu có khoảng lặng ở đầu và cuối, cắt bớt 0,2 giây mỗi bên để câu liền hơn. Các file này gần như không có khoảng lặng ở đầu.
const NO_TRIM = new Set(['pi2jiu3', 'xie4xie5', 'pan2']);
async function playFiles(names, mine) {
  for (const name of names) {
    if (mine !== turn) return;
    if (!fileOf(name)) continue;
    const head = NO_TRIM.has(name) ? 0 : .2;
    sound.src = fileOf(name);
    sound.playbackRate = 1.2;
    sound.currentTime = head;
    try { await sound.play(); } catch (e) { if (e.name === 'NotAllowedError') return; continue; }
    await new Promise(done => setTimeout(done, ((sound.duration || 1.2) - head - .2) / 1.2 * 1000));
  }
  if (mine === turn) sound.pause();
}
// Giọng đọc của máy nói cả câu tự nhiên hơn. Không có thì ghép các bản thu từng từ.
function speak(s) {
  hush();
  // Mất mạng thì bỏ qua các giọng phải đọc qua mạng
  const mine = turn, voice = synth?.getVoices().filter(v => /^(zh|cmn)/i.test(v.lang) && (navigator.onLine || v.localService)).sort((a, b) => /CN|Hans/i.test(b.lang) - /CN|Hans/i.test(a.lang))[0];
  if (!voice) return playFiles(s.a, mine);
  const u = new SpeechSynthesisUtterance(s.zh);
  u.lang = voice.lang; u.voice = voice; u.rate = G?.day.rate || .85;
  u.onerror = e => { if (!['interrupted', 'canceled'].includes(e.error) && mine === turn) playFiles(s.a, mine); };
  synth.speak(u);
}

// ---------- Chơi khi mất mạng ----------
// Lưu sẵn mọi bản thu mà khách có thể nói. Thêm lời nói mới ngoài các bảng ở đầu file thì thêm tên bản thu vào đây.
const SPOKEN = new Set([...[...Object.values(W), ...OPENERS, ...DISHES].flatMap(p => p.a), ...Object.values(MW).map(m => m.a),
  'yi2', 'yi4', 'liang3', 'san1', 'si4', 'wu3', 'shi2', 'bai3']);
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(e => console.warn('SW', e));
  navigator.serviceWorker.ready.then(r => {
    if (!navigator.connection?.saveData) r.active.postMessage({ audio: [...SPOKEN].map(fileOf).filter(Boolean).map(f => new URL(f, location.href).href) });
  });
}

// ---------- Ván chơi ----------
let G = null;
let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch {} };
const screen = id => { for (const s of ['start', 'play', 'end']) $(s).hidden = s !== id; scrollTo(0, 0); };
const later = (fn, ms) => { const g = G; setTimeout(() => { if (G === g) fn(); }, ms); };
const zh = text => `<span class="zh" lang="zh-CN">${text}</span>`;

function startGame() {
  const day = DAYS[saved.day];
  saved.text = $('optText').checked;
  saved.art = $('optArt').checked;
  keep();
  const used = new Set();
  const cards = readCards(), need = d => needOf(d, cards);
  const menu = day.menu ? day.menu.map(dishOf) : draw(DISHES, 10, d => 1 + need(d));
  G = { i: 0, money: 0, day, menu, orders: day.guests.map(p => makeOrder(p, used, menu, need)), log: [], wrong: new Set() };
  // iPhone chỉ cho phát tiếng nếu lần đầu được gọi ngay trong lúc chạm
  if (synth) synth.speak(new SpeechSynthesisUtterance(''));
  screen('play');
  nextGuest();
}
function nextGuest() {
  const order = G.orders[G.i];
  Object.assign(G, { order, hearts: HEARTS, tray: new Map(), misses: 0, waited: 0, shown: saved.text ? 1 : 0, asking: false, step: 'order', pending: !!order.change });
  G.speech = G.first = orderSpeech(order, false, [W.hello]);
  $('count').textContent = `Ngày ${saved.day + 1}, khách ${G.i + 1}/${GUEST_COUNT}`;
  $('money').innerHTML = `Thu ${G.money} ${zh('块')}`;
  $('guest').innerHTML = guestArt(G.i, HEARTS);
  $('guest').className = 'in';
  drawMood();
  drawMenu();
  say(G.speech, saved.text ? 1 : 0);
}
function lose(n = 1) { G.hearts = Math.max(0, G.hearts - n); drawMood(); }
function drawMood() {
  $('mood').textContent = '♥'.repeat(G.hearts) + '♡'.repeat(HEARTS - G.hearts);
  $('mood').setAttribute('aria-label', `Hài lòng ${G.hearts}/${HEARTS}`);
  $('guest').innerHTML = guestArt(G.i, G.hearts);
}
// shown: 0 chỉ nghe, 1 hiện chữ và pinyin, 2 hiện cả nghĩa
function say(speech, shown, spoken = speech) {
  G.speech = speech;
  G.shown = shown;
  $('bubble').innerHTML = !shown ? '<span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="hint">Nghe khách nói</span>'
    : `<p class="zh" lang="zh-CN">${speech.zh}</p><p class="py">${speech.py}</p>${shown > 1 ? `<p class="vi">${speech.vi}</p>` : ''}`;
  if (spoken) speak(spoken);
  drawTools();
}
function drawTools() {
  $('tools').innerHTML = `<button class="btn" data-do="again">Nghe lại</button>` +
    (G.step === 'order' ? `<button class="btn" data-do="reveal" ${G.shown > 1 ? 'disabled' : ''}>${G.shown ? 'Xem nghĩa' : 'Xem chữ'}</button>
      <button class="btn" data-do="ask" aria-expanded="${G.asking}">Hỏi lại</button>` : '');
}

// Bảng món và khay
function drawMenu(note = '') {
  if (G.asking) return drawAsk();
  const items = [...G.tray];
  $('panel').innerHTML = `<div class="tray" aria-label="Khay">${items.length ? items.map(([id, n]) => { const d = dishOf(id); return `<button data-less="${id}" aria-label="Bớt một ${d.vi}, đang có ${n}">${DISH_ART[id]}<b>×${n}</b><i aria-hidden="true">−</i></button>`; }).join('')
    : '<p>Khay đang trống. Chạm vào món để thêm.</p>'}</div>
    <p class="note" role="status">${note}</p>
    <div class="menu${saved.art ? '' : ' no-art'}" style="--cols:${Math.ceil(G.menu.length / 2)}">${G.menu.map(d => `<button data-add="${d.id}" aria-label="${d.py}, ${d.price} tệ">${saved.art ? DISH_ART[d.id] : ''}<span class="name zh" lang="zh-CN">${d.zh}</span><span class="price">${d.price}${zh('块')}</span></button>`).join('')}</div>
    <button class="btn go" data-do="serve" ${items.length ? '' : 'disabled'}>Mang món ra</button>`;
}
// Ba câu hỏi: hỏi số lượng món khách gọi, hỏi món khách không gọi, hỏi gọi thêm
function questions() {
  const mine = G.order.lines.find(l => l.forgot) || pick(G.order.lines), other = pick(G.menu.filter(d => !G.order.lines.some(l => l.dish === d)));
  const howMany = d => ({ zh: `您要几${d.mw}${d.zh}？`, py: `Nín yào jǐ ${MW[d.mw].py} ${d.py}?` });
  return shuffle([
    { ...howMany(mine.dish), line: mine, reply: { ...join([...amount(mine.dish, mine.n), mark('。')]), vi: `${viAmount(mine.dish, mine.n).replace(/^./, c => c.toUpperCase())}.` } },
    { ...howMany(other), reply: { ...join([{ zh: '我', py: 'wǒ', a: ['wo3'] }, W.dontWant, other, mark('。')]), vi: `Tôi không gọi ${other.vi}.` } },
    { zh: '还要别的吗？', py: 'Hái yào biéde ma?', reply: { ...join([W.dontWant, { zh: '了，', py: 'le,' }, { ...W.thanks, py: 'xièxie!' }]), vi: 'Không, cảm ơn!' } }
  ]);
}
function drawAsk() {
  $('panel').innerHTML = `<p class="note">Bạn muốn hỏi khách câu nào?</p><div class="asks">${G.questions.map((q, i) => `<button class="btn" data-q="${i}">${zh(q.zh)}<small>${q.py}</small></button>`).join('')}</div>
    <button class="btn" data-do="ask">Quay lại bảng món</button>`;
}
// Khách đổi ý ngay sau khi người chơi lấy món đầu tiên
function changeMind() {
  G.pending = false;
  const c = changeSpeech(G.order.change);
  G.order = changed(G.order);
  say(chain(G.first, c), saved.text ? 1 : 0, c);
}
function serve() {
  const { lines } = G.order;
  const wrongDish = G.tray.size !== lines.length || lines.some(l => !G.tray.has(l.dish.id));
  const wrongCount = !wrongDish && lines.some(l => G.tray.get(l.dish.id) !== l.n);
  if (!wrongDish && !wrongCount) return askBill();
  G.misses++;
  lines.filter(l => !G.tray.has(l.dish.id)).forEach(l => G.wrong.add(l.dish));
  lose();
  // Sai hai lần thì hiện chữ để không bị kẹt
  say(orderSpeech(G.order, true, [W.no]), G.misses > 1 ? 2 : saved.text ? 1 : 0);
  drawMenu(wrongDish ? 'Chưa đúng món. Nghe lại nhé.' : 'Đúng món rồi, nhưng sai số lượng.');
}

// Tính tiền
function askBill() {
  G.step = 'bill';
  G.due = totalOf(G.order);
  G.choices = sumChoices(G.due);
  say({ ...W.howMuch, vi: 'Tất cả bao nhiêu tiền?' }, 2);
  drawBill();
}
function sumChoices(total) {
  const choices = new Set([total]);
  // Đáp án nhiễu: đảo chữ số, lệch 10, lệch 1
  const flip = total % 10 * 10 + Math.floor(total / 10);
  for (const n of [...shuffle([flip, total + 10, total - 10]), ...shuffle([total + 1, total - 1, total + 2, total + 3])]) if (choices.size < 4 && n > 0 && n < 100) choices.add(n);
  return shuffle([...choices]);
}
// Khách đưa tiền chẵn, chọn số tiền thối lại
function askChange() {
  const total = totalOf(G.order), given = total < 50 ? 50 : 100;
  G.step = 'change';
  G.given = given;
  G.due = given - total;
  G.choices = sumChoices(G.due);
  const paper = given === 50 ? { zh: '五十块', py: 'wǔshí kuài', a: ['wu3', 'shi2', 'kuai4'] } : { zh: '一百块', py: 'yìbǎi kuài', a: ['yi4', 'bai3', 'kuai4'] };
  say({ ...join([W.give, paper, mark('。')]), vi: `Gửi bạn ${given} tệ.` }, 2);
  drawBill();
}
function drawBill(note = '') {
  $('panel').innerHTML = `<table class="bill"><caption>Hóa đơn</caption>${(G.step === 'change' ? [] : G.order.lines).map(l => `<tr><td>${zh(amount(l.dish, l.n).map(p => p.zh).join('') + l.dish.zh)}</td><td>${l.dish.price} × ${l.n}</td></tr>`).join('')}${G.step === 'change' ? `<tr><td>Tổng</td><td>${G.given - G.due}</td></tr><tr><td>Khách đưa</td><td>${G.given}</td></tr>` : ''}</table>
    <p class="note" role="status">${note || (G.step === 'change' ? 'Thối lại cho khách bao nhiêu?' : 'Cộng lại rồi chọn số tiền.')}</p>
    <div class="sums">${G.choices.map(n => `<button class="btn" data-sum="${n}" ${G.tried?.has(n) ? 'disabled' : ''}>${zh(`${n === 2 ? '两' : hanNumber(n)}块`)}</button>`).join('')}</div>`;
}
function pay(n) {
  const total = totalOf(G.order);
  if (n !== G.due) {
    (G.tried ??= new Set()).add(n);
    lose();
    return drawBill(`${zh(hanNumber(n))} là ${n}. ${G.step === 'change' ? 'Trừ' : 'Cộng'} lại xem nào.`);
  }
  G.tried = null;
  if (G.step === 'bill' && G.order.pay) return askChange();
  G.step = 'done';
  G.money += total;
  $('money').innerHTML = `Thu ${G.money} ${zh('块')}`;
  G.log.push({ order: G.order, hearts: G.hearts });
  // Mỗi món tính là một lượt học trong ngày. Không đổi lịch ôn, giống các trò trong app flashcard.
  if (readCards()) writeCards(s => { s.log = { ...s.log, [today()]: (s.log?.[today()] || 0) + G.order.lines.length }; });
  say({ ...join([W.thanks, W.bye]), vi: 'Cảm ơn! Tạm biệt!' }, 2);
  $('tools').innerHTML = '';
  $('panel').innerHTML = `<div class="paid" role="status"><p class="big">+${total} ${zh('块')}</p><p>${G.hearts >= 4 ? 'Khách rất hài lòng.' : G.hearts >= 2 ? 'Khách khá hài lòng.' : 'Lần sau nghe kỹ hơn nhé.'}</p>
    <button class="btn go" data-do="next">${G.i + 1 < GUEST_COUNT ? 'Đón khách tiếp theo' : 'Đóng cửa, xem kết quả'}</button></div>`;
}
const starButton = d => { const on = isStarred(d); return `<button class="btn" data-star="${d.id}" aria-pressed="${on}" aria-label="Đánh dấu sao ${d.py}">${on ? '★ Đã đánh dấu' : '☆ Đánh dấu'}</button>`; };
function next() {
  hush();
  if (++G.i < GUEST_COUNT) return nextGuest();
  const hearts = G.log.reduce((s, l) => s + l.hearts, 0), max = MAX, day = saved.day, old = saved.days[day] || 0, record = hearts > old, first = !old;
  if (record) { saved.days[day] = hearts; keep(); }
  const more = day + 1 < DAYS.length, open = more && unlocked(day + 1);
  $('end').innerHTML = `<h1>Hết ngày ${day + 1}: ${DAYS[day].name}</h1>
    <p class="result"><b>${hearts}/${max}</b> tim, thu ${G.money} ${zh('块')}</p>
    <p class="lead">${record && !first ? 'Kỷ lục mới! ' : ''}${hearts >= max * .85 ? 'Quán của bạn được khen rất nhiều.' : hearts >= max * .55 ? 'Khách khá hài lòng. Nghe lại các câu bên dưới nhé.' : 'Hãy bật "Luôn hiện chữ Hán" cho dễ, rồi thử lại.'}</p>
    ${open && old < PASS ? `<p class="unlock">Đã mở ngày ${day + 2}: <b>${DAYS[day + 1].name}</b></p>` : more && !open ? `<p class="unlock">Cần ${PASS} tim để mở ngày ${day + 2}.</p>` : ''}
    ${open ? `<button class="btn go" data-do="tomorrow">Sang ngày ${day + 2}</button>` : ''}
    <div class="row"><button class="btn${open ? '' : ' go'}" data-do="replay">Chơi lại ngày ${day + 1}</button><button class="btn" data-do="home">Chọn ngày khác</button></div>
    ${G.wrong.size ? `<h2>Món cần ôn lại</h2><p class="small">Đánh dấu sao để ôn trong app flashcard, ở phạm vi "Từ đánh dấu sao".</p>
    <ul class="log">${[...G.wrong].map(d => `<li><div><p class="zh" lang="zh-CN">${d.zh}</p><p class="py">${d.py}</p><p class="vi">${d.vi}</p></div>${starButton(d)}</li>`).join('')}</ul>` : ''}
    <p><a href="../flashcard/">Mở app flashcard</a></p>
    <h2>Các câu khách đã gọi</h2>
    <ul class="log">${G.log.map((l, i) => { const s = orderSpeech(l.order, true); return `<li><div><p class="zh" lang="zh-CN">${s.zh}</p><p class="py">${s.py}</p><p class="vi">${s.vi}</p><p class="mood" role="img" aria-label="Hài lòng ${l.hearts}/${HEARTS}">${'♥'.repeat(l.hearts)}${'♡'.repeat(HEARTS - l.hearts)}</p></div><button class="btn" data-hear="${i}" aria-label="Nghe câu ${i + 1}">Nghe</button></li>`; }).join('')}</ul>`;
  screen('end');
}
function home() {
  hush();
  G = null;
  drawDays();
  screen('start');
}

// ---------- Chọn ngày ----------
const unlocked = day => day === 0 || (saved.days[day - 1] || 0) >= PASS;
function drawDays() {
  $('days').innerHTML = DAYS.map((d, i) => {
    const open = unlocked(i), best = saved.days[i];
    return `<button data-day="${i}" ${open ? '' : 'disabled'} aria-pressed="${i === saved.day}"><b>Ngày ${i + 1}</b><span>${d.name}</span><small>${!open ? 'Chưa mở' : best ? `♥ ${best}/${MAX}` : 'Chưa chơi'}</small></button>`;
  }).join('');
  const fresh = newDishes(saved.day), locked = DAYS.findIndex((_, i) => !unlocked(i));
  $('dayNote').textContent = DAYS[saved.day].note;
  $('fresh').hidden = !fresh.length;
  $('freshTitle').textContent = saved.day ? `${fresh.length} món mới hôm nay, chạm để nghe` : 'Món hôm nay, chạm để nghe';
  $('freshList').innerHTML = fresh.map(d => `<button data-taste="${d.id}">${DISH_ART[d.id]}<span class="zh" lang="zh-CN">${d.zh}</span><small>${d.py}</small><small>${d.vi}</small></button>`).join('');
  // Món trong ngày mà người học cần ôn, lấy từ app flashcard
  const cards = readCards(), weak = (DAYS[saved.day].menu?.map(dishOf) || DISHES).filter(d => needOf(d, cards)).sort((a, b) => needOf(b, cards) - needOf(a, cards));
  $('weak').innerHTML = weak.length ? `Khách sẽ gọi nhiều hơn các món bạn cần ôn trong flashcard: ${weak.slice(0, 6).map(d => zh(d.zh)).join(', ')}${weak.length > 6 ? '…' : ''}` : '';
  $('open').textContent = `Mở cửa ngày ${saved.day + 1}`;
  $('lockNote').textContent = locked < 0 ? '' : `Đạt ${PASS}/${MAX} tim ở ngày ${locked} để mở ngày ${locked + 1}.`;
}

// ---------- Sự kiện ----------
const ACTIONS = {
  again: () => speak(G.speech),
  reveal: () => { if (G.shown > 1) return; lose(); say(G.speech, G.shown + 1, null); },
  ask: () => { G.asking = !G.asking; if (G.asking) G.questions = questions(); drawTools(); drawMenu(); },
  serve, next, home, replay: startGame,
  tomorrow: () => { saved.day++; keep(); home(); }
};
document.addEventListener('click', e => {
  const b = e.target.closest('button'), d = b?.dataset;
  if (!d) return;
  if (d.day) { saved.day = +d.day; keep(); return drawDays(); }
  if (d.taste) { const x = dishOf(d.taste); return speak(join([...amount(x, 1), x])); }
  if (!G) return;
  if (d.star) {
    const x = dishOf(d.star), on = !isStarred(x);
    writeCards(s => { s.stars = { ...s.stars, [x.zh]: on ? Date.now() : -Date.now() }; }); // số âm là lúc bỏ dấu
    b.outerHTML = starButton(x);
    return $('end').querySelector(`[data-star="${x.id}"]`).focus();
  }
  if (d.do) ACTIONS[d.do]();
  else if (d.add) {
    const n = (G.tray.get(d.add) || 0) + 1;
    if (n > 9) return;
    G.tray.set(d.add, n);
    const twist = G.pending;
    if (twist) changeMind();
    drawMenu(twist ? 'Khách vừa đổi ý! Nghe kỹ nhé.' : '');
    $('panel').querySelector(`[data-add="${d.add}"]`).focus({ preventScroll: true });
  } else if (d.less) {
    const n = G.tray.get(d.less) - 1;
    if (n) G.tray.set(d.less, n); else G.tray.delete(d.less);
    drawMenu();
  } else if (d.q) {
    G.asking = false;
    say(G.questions[d.q].reply, saved.text ? 1 : 0);
    drawMenu();
  } else if (d.sum) pay(+d.sum);
  else if (d.hear) speak(orderSpeech(G.log[d.hear].order, true));
});
$('open').onclick = startGame;
$('quit').onclick = home;
// Khách chờ lâu thì mất tim, nhưng không bao giờ bỏ đi
setInterval(() => {
  if (!G || G.step !== 'order' || document.hidden || $('play').hidden) return;
  if (++G.waited % G.day.wait === 0 && G.hearts > 1) lose();
}, 1000);

// Quay lại từ app flashcard thì cập nhật danh sách món cần ôn
addEventListener('pageshow', () => { if (!$('start').hidden) drawDays(); });
saved.days ||= {};
saved.day = DAYS[saved.day] && unlocked(saved.day) ? saved.day : 0;
$('optText').checked = !!saved.text;
$('optArt').checked = saved.art !== false;
home();
