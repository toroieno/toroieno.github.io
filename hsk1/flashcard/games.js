// Các trò chơi ôn từ. File này chỉ khai báo, app.js gọi initGames() khi khởi động.
// Trò chơi tính vào lịch học hằng ngày nhưng không thay đổi lịch ôn.

// low: true nghĩa là điểm càng thấp càng tốt
const GAMES = {
  daily:    { name: tr('Ô chữ mỗi ngày'), char: '今', desc: tr('Mỗi ngày một từ hai chữ, đoán trong 6 lần'), low: true, unit: tr('lần đoán'), play: playDaily, note: dailyNote },
  match:    { name: tr('Ghép cặp'), char: '对', desc: tr('Nối chữ Hán với nghĩa, càng nhanh càng tốt'), low: true, unit: tr('giây'), play: playMatch },
  truth:    { name: tr('Đúng hay sai'), char: '是', desc: tr('60 giây xem nghĩa có đúng với chữ không'), unit: tr('điểm'), play: playTruth },
  sentence: { name: tr('Xếp câu'), char: '句', desc: tr('Chạm các từ theo thứ tự để thành câu'), unit: tr('/8 câu'), play: playSentence },
  hear:     { name: tr('Nghe câu'), char: '耳', desc: tr('Nghe cả câu rồi xếp lại, có từ gây nhiễu'), unit: tr('/8 câu'), play: playHear },
  memory:   { name: tr('Lật thẻ trí nhớ'), char: '记', desc: tr('Lật hai thẻ để tìm cặp chữ và nghĩa'), low: true, unit: tr('lượt lật'), play: playMemory },
  listen:   { name: tr('Nghe và chạm'), char: '听', desc: tr('Nghe từ rồi chạm vào chữ đúng'), unit: tr('/10 từ'), play: playListen },
  build:    { name: tr('Ghép chữ'), char: '字', desc: tr('Ghép các chữ Hán thành từ'), unit: tr('/10 từ'), play: playBuild },
  mole:     { name: tr('Đập chuột'), char: '打', desc: tr('45 giây chạm chữ đúng khi nó hiện ra'), unit: tr('điểm'), play: playMole },
  rain:     { name: tr('Mưa chữ'), char: '雨', desc: tr('Gõ pinyin trước khi chữ rơi xuống đất'), unit: tr('điểm'), play: playRain },
  parts:    { name: tr('Lắp chữ'), char: '好', desc: tr('Ghép các bộ phận thành chữ Hán'), unit: tr('/10 chữ'), play: playParts },
  tone:     { name: tr('Vuốt thanh điệu'), char: '声', desc: tr('Nghe từ rồi vuốt theo hướng của thanh'), unit: tr('/10 từ'), play: playTone }
};
const isBetter = (id, n) => store.best[id] === undefined || (GAMES[id].low ? n < store.best[id] : n > store.best[id]);
const scoreText = (id, n) => `${String(n).replace('.', EN ? '.' : ',')}${GAMES[id].unit[0] === '/' ? '' : ' '}${GAMES[id].unit}`;

// ---------- Khung chung ----------
let G = null; // ván đang chơi: {id, wrong, timers, onTap, ...}

function renderGames() {
  renderTopics();
  const learned = inTopic().filter(card).length;
  $('gameNote').textContent = tr`${learned ? tr`Ưu tiên ${learned} từ bạn đã học, thiếu thì thêm từ mới.` : tr('Bạn chưa học từ nào ở đây nên sẽ chơi với từ mới.')} Trò chơi tính vào lịch học nhưng không thay đổi lịch ôn.`;
  $('gameList').innerHTML = Object.entries(GAMES).map(([id, g]) => `<li><button data-game="${id}">
    <span class="emblem zh" aria-hidden="true">${g.char}</span><b>${g.name}</b><span class="muted">${g.desc}</span>
    ${g.note?.() ? `<span class="best">${g.note()}</span>` : store.best[id] === undefined ? '' : `<span class="best">${tr`Kỷ lục: ${scoreText(id, store.best[id])}`}</span>`}</button></li>`).join('') +
    `<li><a href="../restaurant/"><img class="emblem" src="../restaurant/icon.png" alt="" width="56" height="56"><b>${tr('Quán ăn nhỏ')}</b><span class="muted">${tr('Nghe khách gọi món, bưng đúng món rồi tính tiền, 6 ngày khó dần')}</span></a></li>
    <li><a href="../journey/"><img class="emblem" src="../journey/icon.png" alt="" width="56" height="56"><b>${tr('Tây Du Ký')}</b><span class="muted">${tr('Đánh yêu quái bằng nghĩa, thanh điệu và câu, ưu tiên từ bạn hay sai')}</span></a></li>`;
}
function startGame(id) {
  stopGame();
  show('game');
  G = { id, wrong: new Set(), timers: [] };
  info('', 0);
  GAMES[id].play();
}
function stopGame() {
  if (!G) return;
  G.timers.forEach(clearInterval); // clearInterval hủy được cả setTimeout
  G = null;
  stopSound();
}
const later = (fn, ms) => G.timers.push(setTimeout(fn, ms));
// Đồng hồ: không chạy khi người chơi chuyển sang app khác
function clock(onTick) {
  let last = performance.now(), used = 0;
  G.timers.push(setInterval(() => {
    const now = performance.now();
    if (!document.hidden) used += Math.min(now - last, 300) / 1000;
    last = now;
    onTick(used);
  }, 100));
}
function countdown(seconds, end) {
  clock(used => {
    if (used >= seconds) return end();
    info(tr`${G.score} điểm, còn ${Math.ceil(seconds - used)} giây`, 1 - used / seconds);
  });
}
function info(text, part) {
  $('gameInfo').textContent = text;
  $('gameBar').value = part;
}
// Ghi một lần trả lời vào lịch học
function record(w, ok) {
  store.log[today()] = (store.log[today()] || 0) + 1;
  if (!ok) G.wrong.add(w);
  save();
}
function hit(ok) { // đúng liên tiếp 5 lần thì điểm nhân 2, tối đa nhân 4
  G.streak = ok ? (G.streak || 0) + 1 : 0;
  if (ok) G.score += 10 * Math.min(4, 1 + Math.floor((G.streak - 1) / 5));
}
function finish(value) {
  const { id, wrong } = G, g = GAMES[id], first = store.best[id] === undefined;
  G.timers.forEach(clearInterval);
  G.timers = [];
  G.onTap = G.onKey = null;
  const record = value > 0 && isBetter(id, value);
  if (record) { store.best[id] = value; save(); }
  syncIfNeeded();
  info('', 1);
  $('board').innerHTML = `<div class="over">
    <h2>${scoreText(id, value)}</h2>
    <p class="muted">${record ? (first ? tr('Kỷ lục đầu tiên của bạn!') : tr('Kỷ lục mới!')) : first ? tr('Thử lại nhé!') : tr`Kỷ lục: ${scoreText(id, store.best[id])}`}</p>
    <div class="actions"><button class="btn primary" data-again>${tr('Chơi lại')}</button><button class="btn" data-leave>${tr('Trò khác')}</button></div>
    ${wrong.size ? `<h3>${tr('Từ cần xem lại')}</h3><ul class="review">${[...wrong].map(w => `<li><span class="zh" lang="zh-CN" data-hanzi="${w.hanzi}">${w.hanzi}</span>
      <div>${w.pinyin} ${levelTag(w)}<div class="muted">${w.meaning}</div></div>${starButton(w)}</li>`).join('')}</ul>` : ''}</div>`;
  scrollTo(0, 0);
}

// ---------- Chọn từ ----------
// Lấy n từ không trùng nghĩa: từ đã học trong phạm vi đang chọn, từ mới trong phạm vi, rồi mới đến từ ngoài.
// fits có thể chậm (tách câu), nên chỉ thử với từng từ khi cần đến, không thử trước với cả danh sách
function pickWords(n, fits = () => true) {
  const inside = inTopic(), levels = new Set(inside.map(w => w.level));
  if (![...levels].some(n => n <= 3)) levels.add(1); // từ mở rộng và từ chuẩn cũ ít, thiếu thì lấy thêm HSK 1
  const all = WORDS.filter(w => levels.has(w.level)); // không trộn từ cấp cao hơn cho người chỉ học HSK 1
  const picked = [];
  for (const w of [...shuffle(inside.filter(card)), ...inside.filter(w => !card(w)), ...shuffle(all.filter(card)), ...all]) {
    if (picked.length === n) break;
    if (!picked.some(x => x === w || sameSense(x, w)) && fits(w)) picked.push(w);
  }
  return shuffle(picked);
}
const poolSize = () => Math.min(40, Math.max(12, inTopic().filter(card).length));
// Rút lần lượt, hết thì xáo lại, không lặp ngay từ vừa ra
function dealer(words) {
  let left = [], last;
  return () => {
    if (!left.length) {
      left = shuffle(words);
      if (left.at(-1) === last) left.unshift(left.pop());
    }
    return last = left.pop();
  };
}
function decoys(w, n, from) {
  const out = [];
  for (const x of [...shuffle(from), ...shuffle(WORDS.filter(x => x.level === w.level))]) {
    if (out.length === n) break;
    // Bỏ từ đồng âm (他/她, 坐/做) để trò nghe chỉ có một đáp án
    if ([w, ...out].every(o => !sameSense(o, x) && o.pinyin !== x.pinyin)) out.push(x);
  }
  return out;
}
const zhSpan = text => `<span class="zh" lang="zh-CN">${text}</span>`;
// Chạm vào ô có chữ Hán thì đọc chữ đó. Ô có thể ghi sẵn: data-hanzi là từ cần đọc, data-py là pinyin (cho chữ nhiều âm).
// Trả về false nếu ô không có chữ Hán.
function sayTile(el) {
  const hanzi = el.dataset.hanzi || (el.textContent.match(/\p{Script=Han}/gu) || []).join('');
  if (!hanzi) return false;
  const w = { hanzi, pinyin: el.dataset.py || byHanzi.get(hanzi)?.pinyin || '' };
  if (w.pinyin && hasAudio(w)) sayWord(w);
  else {
    stopSound();
    // Không báo lỗi khi máy thiếu giọng đọc, để không làm phiền lúc đang chơi. Bộ thủ như 亻 thì không đọc.
    const clips = syllables(w.pinyin).map(s => audioName({ pinyin: s.raw }));
    if (zhVoice() && (w.pinyin || CHAR.has(hanzi))) speak(hanzi);
    else if (clips.length && clips.every(n => AUDIO.has(n))) playClips(clips);
  }
  return true;
}
const pyAttr = pinyin => pinyin ? ` data-py="${pinyin}"` : '';
function flash(el, name, ms = 400) {
  el.classList.add(name);
  later(() => el.classList.remove(name), ms);
}

// ---------- 1. Ghép cặp ----------
function playMatch() {
  const ROUND = 5, words = pickWords(15);
  let done = 0, penalty = 0, time = 0, sel = null;
  const total = () => Math.round((time + penalty) * 10) / 10;
  const tell = () => info(tr`${Math.floor(total())} giây`, done / words.length);
  const round = () => {
    const now = words.slice(done, done + ROUND);
    const col = (side, show) => `<div>${shuffle(now).map(w => `<button class="tile" data-w="${w.hanzi}" data-side="${side}">${show(w)}</button>`).join('')}</div>`;
    $('board').innerHTML = `<div class="pairs">${col('zh', w => zhSpan(w.hanzi))}${col('vi', w => w.meaning)}</div>`;
  };
  round();
  clock(used => { time = used; tell(); });
  G.onTap = b => {
    if (!b.dataset.w || b.classList.contains('gone')) return;
    if (!sel || sel.dataset.side === b.dataset.side) {
      const same = sel === b;
      sel?.classList.remove('on');
      sel = same ? null : b;
      sel?.classList.add('on');
      return;
    }
    const a = sel, ok = a.dataset.w === b.dataset.w;
    sel = null;
    a.classList.remove('on');
    record(byHanzi.get(a.dataset.w), ok);
    if (!ok) {
      penalty++;
      flash(a, 'no'); flash(b, 'no');
      return;
    }
    a.classList.add('gone'); b.classList.add('gone');
    a.disabled = b.disabled = true;
    done++;
    if (done === words.length) return finish(total());
    if (done % ROUND === 0) later(round, 250);
  };
}

// ---------- 2. Đúng hay sai ----------
function playTruth() {
  const words = pickWords(poolSize()), next = dealer(words);
  let w, truth, locked;
  G.score = 0;
  const ask = () => {
    w = next();
    truth = Math.random() < 0.5;
    locked = false;
    $('board').innerHTML = `<div class="ask">${cellsOf(w)}<p class="meaning">${truth ? w.meaning : decoys(w, 1, words)[0].meaning}</p>
      <p id="say" role="status"></p></div>
      <div class="two"><button class="btn again" data-v="0">${tr('Sai')}</button><button class="btn primary" data-v="1">${tr('Đúng')}</button></div>`;
  };
  ask();
  countdown(60, () => finish(G.score));
  G.onTap = b => {
    if (!b.dataset.v || locked) return;
    locked = true;
    const ok = (b.dataset.v === '1') === truth;
    record(w, ok);
    hit(ok);
    $('say').className = ok ? 'yes' : 'no';
    $('say').textContent = ok ? (G.streak >= 5 ? tr`Đúng ${G.streak} lần liên tiếp!` : tr('Chính xác!')) : `${w.pinyin}: ${w.meaning}`;
    later(ask, ok ? 350 : 1500);
  };
}

// ---------- 3. Xếp câu và nghe câu ----------
function playSentence() { playOrder(false); }
function playHear() { playOrder(true); }
// hear: nghe câu rồi xếp lại, có thêm 2 từ gây nhiễu. Không thì xem nghĩa rồi xếp.
function playOrder(hear) {
  const count = w => splitSentence(w)?.tiles.length || 0;
  const recorded = hear && !zhVoice(); // máy không có giọng tiếng Trung thì chỉ lấy câu ghép được từ bản thu
  const words = pickWords(8, w => count(w) >= 3 && (!hear || count(w) <= 7 && (!recorded || clipsOf(w))));
  if (hear) words.sort((a, b) => count(a) - count(b)); // câu ngắn trước
  const total = words.length;
  let i = 0, right = 0;
  const ask = () => {
    const w = words[i], s = splitSentence(w), placed = [], again = i >= total;
    const tiles = hear ? [...s.tiles, ...extraTiles(w, s, 2, words)] : s.tiles;
    const bare = t => t.replace(/，/g, '');
    // Trò nghe thì phải đúng thứ tự đã nghe
    const answers = [bare(s.tiles.join('')), ...(!hear && ALT_ORDER[w.hanzi] || [])];
    let order;
    do order = shuffle(tiles.map((_, k) => k)); while (answers.some(a => bare(order.map(k => tiles[k]).join('')).startsWith(a)));
    info(again ? tr`Làm lại câu sai ${i - total + 1}/${words.length - total}` : tr`Câu ${i + 1}/${total}`, i / words.length);
    $('board').innerHTML = `<div class="ask">${hear ? `<p class="muted">${tr('Nghe rồi xếp lại câu. Có 2 từ thừa.')}</p>
      <div class="two"><button class="btn primary" data-say="1">${tr('Nghe lại')}</button><button class="btn" data-slow="1">${tr('Nghe chậm')}</button></div>
      <button class="link" data-hint="1">${tr('Khó quá? Hiện nghĩa')}</button>` : `<p class="muted">${tr('Xếp thành câu')}</p><p class="meaning">${w.exMeaning}</p>`}</div>
      <div class="line zh" lang="zh-CN" id="line"></div><div class="bank zh" lang="zh-CN" id="bank"></div><div id="after"></div>`;
    const draw = () => {
      $('line').innerHTML = placed.map(k => `<button class="chip" data-out="${k}"${pyAttr(s.readings[k])}>${tiles[k]}</button>`).join('') + `<span>${s.end}</span>`;
      $('bank').innerHTML = order.map(k => `<button class="chip" data-in="${k}"${pyAttr(s.readings[k])} ${placed.includes(k) ? 'disabled' : ''}>${tiles[k]}</button>`).join('');
    };
    draw();
    if (hear) saySentence(w);
    let over = false;
    G.onTap = b => {
      if (b.dataset.next) { stopSound(); i++; return i < words.length ? ask() : finish(right); }
      if (b.dataset.say || b.dataset.slow) return saySentence(w, !!b.dataset.slow);
      if (b.dataset.hint) return b.outerHTML = `<p class="meaning">${w.exMeaning}</p>`;
      if (over) return;
      if (b.dataset.in) placed.push(+b.dataset.in);
      else if (b.dataset.out) placed.splice(placed.indexOf(+b.dataset.out), 1);
      else return;
      draw();
      if (placed.length < s.tiles.length) return;
      over = true;
      const ok = answers.includes(bare(placed.map(k => tiles[k]).join('')));
      if (ok && !again) right++; // câu làm lại không tính điểm
      if (!ok && !again) words.push(w);
      record(w, ok);
      $('line').classList.add(ok ? 'yes' : 'no');
      $('bank').hidden = true;
      if (hear) $('board').querySelector('.ask').hidden = true;
      $('after').innerHTML = `<p class="${ok ? 'yes' : 'no'}" role="status">${ok ? tr('Đúng!') : tr`Chưa đúng. Đáp án: ${zhSpan(w.ex)}`}</p><p>${w.exPinyin}</p>${hear ? `<p class="muted">${w.exMeaning}</p>` : ''}
        <div class="two"><button class="btn" data-say="1">${tr('Nghe câu')}</button><button class="btn primary" data-next="1">${tr('Tiếp tục')}</button></div>`;
    };
  };
  ask();
}

// ---------- 4. Lật thẻ trí nhớ ----------
function playMemory() {
  const words = pickWords(6, w => w.meaning.length <= 22); // nghĩa ngắn để vừa ô
  const cards = shuffle(words.flatMap(w => [{ w, html: zhSpan(w.hanzi), kind: tr('chữ') }, { w, html: w.meaning, kind: tr('nghĩa') }]));
  let open = [], turns = 0, found = 0;
  $('board').innerHTML = `<p class="muted hint">${tr('Tìm chữ Hán và nghĩa của nó')}</p><div class="grid memory">${cards.map((c, i) => `<button class="tile" data-i="${i}" aria-label="${tr`Thẻ úp ${i + 1}`}"></button>`).join('')}</div>`;
  const tell = () => info(tr`${turns} lượt lật`, found / words.length);
  const face = (b, up) => {
    const c = cards[b.dataset.i];
    b.classList.toggle('up', up);
    b.innerHTML = up ? c.html : '';
    if (up) b.removeAttribute('aria-label'); else b.setAttribute('aria-label', tr`Thẻ úp ${+b.dataset.i + 1}`);
  };
  const close = () => { open.forEach(b => face(b, false)); open = []; };
  tell();
  G.onTap = b => {
    if (!b.dataset.i || b.classList.contains('up')) return;
    if (open.length === 2) close(); // chạm sớm thì úp luôn cặp sai, không phải chờ
    face(b, true);
    open.push(b);
    if (open.length < 2) return;
    turns++;
    const [x, y] = open.map(o => cards[o.dataset.i].w);
    if (x === y) {
      open.forEach(o => o.classList.add('yes'));
      open = [];
      found++;
      record(x, true);
      if (found === words.length) later(() => finish(turns), 700);
    } else {
      const pair = open;
      later(() => { if (open === pair) close(); }, 1300);
    }
    tell();
  };
}

// ---------- 5. Nghe và chạm ----------
function playListen() {
  // Máy không có giọng đọc tiếng Trung thì chỉ lấy từ có bản thu
  const voices = synth?.getVoices() || [];
  const canSpeak = synth && (!voices.length || voices.some(v => /^(zh|cmn)/i.test(v.lang)));
  const words = pickWords(10, w => canSpeak || hasAudio(w));
  let i = 0, right = 0;
  const ask = () => {
    const w = words[i];
    let over = false;
    info(tr`Từ ${i + 1}/${words.length}`, i / words.length);
    $('board').innerHTML = `<div class="ask"><button class="btn primary" data-say="1">${tr('Nghe lại')}</button><button class="link" data-hint="1">${tr('Không nghe được? Hiện pinyin')}</button>
      <p id="say" role="status"></p></div>
      <div class="grid three">${shuffle([w, ...decoys(w, 5, words)]).map(o => `<button class="tile" data-w="${o.hanzi}">${zhSpan(o.hanzi)}</button>`).join('')}</div>`;
    sayWord(w);
    G.onTap = b => {
      if (b.dataset.say) return sayWord(w);
      if (b.dataset.hint) return b.outerHTML = `<p class="pinyin">${w.pinyin}</p>`;
      if (!b.dataset.w || over) return;
      over = true;
      const ok = b.dataset.w === w.hanzi;
      if (ok) right++;
      record(w, ok);
      b.classList.add(ok ? 'yes' : 'no');
      if (!ok) $('board').querySelector(`[data-w="${w.hanzi}"]`).classList.add('yes');
      $('say').textContent = `${w.pinyin}: ${w.meaning}`;
      later(() => { i++; i < words.length ? ask() : finish(right); }, ok ? 900 : 2000);
    };
  };
  ask();
}

// ---------- 6. Ghép chữ ----------
function playBuild() {
  const words = pickWords(10, w => [...w.hanzi].length > 1);
  let i = 0, right = 0;
  const ask = () => {
    const w = words[i], need = [...w.hanzi], extra = new Set();
    for (const c of shuffle(words.flatMap(x => [...x.hanzi]))) if (need.length + extra.size < 6 && !need.includes(c)) extra.add(c);
    const tiles = shuffle([...need, ...extra]), placed = [];
    // Âm đọc của chữ theo từ chứa nó, ưu tiên từ đang hỏi
    const reading = c => {
      for (const x of [w, ...words]) {
        const k = [...x.hanzi].indexOf(c), syl = syllables(x.pinyin);
        if (k >= 0 && syl.length === [...x.hanzi].length) return syl[k].raw;
      }
    };
    let over = false;
    info(tr`Từ ${i + 1}/${words.length}`, i / words.length);
    $('board').innerHTML = `<div class="ask"><p class="meaning">${w.meaning}</p><div class="cells zh" lang="zh-CN" id="line"></div><p id="say" role="status">&nbsp;</p></div>
      <div class="grid three">${tiles.map((c, k) => `<button class="tile" data-k="${k}"${pyAttr(reading(c))}>${zhSpan(c)}</button>`).join('')}</div>
      <button class="link" data-undo="1">${tr('Bỏ chữ cuối')}</button>`;
    const draw = () => {
      $('line').innerHTML = need.map((_, k) => `<span>${tiles[placed[k]] || ''}</span>`).join('');
      $('board').querySelectorAll('[data-k]').forEach(b => b.disabled = placed.includes(+b.dataset.k));
    };
    draw();
    G.onTap = b => {
      if (over) return;
      if (b.dataset.undo) placed.pop();
      else if (b.dataset.k) placed.push(+b.dataset.k);
      draw();
      if (placed.length < need.length) return;
      over = true;
      const ok = placed.map(k => tiles[k]).join('') === w.hanzi;
      if (ok) right++;
      record(w, ok);
      $('say').className = ok ? 'yes' : 'no';
      $('say').innerHTML = ok ? tr`Đúng! ${w.pinyin}` : tr`Đáp án: ${zhSpan(w.hanzi)} ${w.pinyin}`;
      later(() => { i++; i < words.length ? ask() : finish(right); }, ok ? 900 : 2200);
    };
  };
  ask();
}

// ---------- 7. Đập chuột ----------
function playMole() {
  const words = pickWords(poolSize()), next = dealer(words);
  let w = next(), wave = 0;
  G.score = 0;
  $('board').innerHTML = `<div class="ask"><p class="muted">${tr('Chạm vào chữ có nghĩa')}</p><p class="meaning" id="goal"></p><p id="say" role="status">&nbsp;</p></div>
    <div class="grid three moles">${'<button class="tile hole" disabled></button>'.repeat(9)}</div>`;
  const holes = [...$('board').querySelectorAll('.hole')];
  const clear = () => holes.forEach(h => { h.className = 'tile hole'; h.innerHTML = ''; h.disabled = true; delete h.dataset.w; });
  const pop = () => {
    const mine = ++wave;
    clear();
    $('goal').textContent = w.meaning;
    const spots = shuffle(holes);
    [w, ...decoys(w, 2, words)].forEach((x, k) => {
      const h = spots[k];
      h.dataset.w = x.hanzi;
      h.innerHTML = zhSpan(x.hanzi);
      h.disabled = false;
      h.classList.add('up');
    });
    // Càng nhiều điểm thì chữ hiện càng ngắn; lỡ thì chữ đó hiện lại ở chỗ khác
    later(() => { if (mine === wave) pop(); }, Math.max(1500, 3000 - G.score * 3));
  };
  pop();
  countdown(45, () => finish(G.score));
  G.onTap = b => {
    if (!b.dataset.w || b.disabled) return;
    const ok = b.dataset.w === w.hanzi, tapped = byHanzi.get(b.dataset.w);
    record(w, ok);
    hit(ok);
    $('say').className = ok ? 'yes' : 'no';
    $('say').textContent = ok ? tr`${w.pinyin}, đúng!` : tr`Đó là ${tapped.pinyin}: ${tapped.meaning}`;
    b.classList.add(ok ? 'yes' : 'no');
    b.disabled = true;
    if (!ok) return;
    holes.forEach(h => h.disabled = true);
    wave++; // hủy hẹn giờ của đợt này
    w = next();
    later(pop, 350);
  };
}

// ---------- 8. Mưa chữ ----------
// Gõ pinyin không dấu, đủ chữ là tự bắn. Bàn phím vẽ sẵn để bàn phím của máy không che chữ đang rơi.
const typed = s => plain(s).replace(/v/g, 'u').replace(/[^a-z]/g, ''); // nǚ gõ là nv hoặc nu
function playRain() {
  const TIME = 90, words = pickWords(poolSize()), next = dealer(words), again = [];
  const drops = []; // {w, key, el, born, life, lane}
  let text = '', lives = 3, used = 0, spawnAt = 0;
  G.score = 0;
  const key = c => `<button class="key" data-key="${c}">${c}</button>`;
  $('board').innerHTML = `<div class="sky" id="sky" lang="zh-CN"></div>
    <p id="say" role="status">${tr('Gõ pinyin không dấu, ví dụ: ni hao')}</p>
    <div class="typed" id="typed" aria-live="polite"></div>
    <div class="keys-abc">${['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map(r => `<div>${[...r].map(key).join('')}${r[0] === 'z' ? `<button class="key wide-key" data-del="1" aria-label="${tr('Xóa')}">⌫</button>` : ''}</div>`).join('')}</div>`;
  const sky = $('sky');
  const draw = () => {
    $('typed').textContent = text || '\u00a0';
    drops.forEach(d => d.el.classList.toggle('on', !!text && d.key.startsWith(text)));
  };
  const tell = (msg, name) => { $('say').className = name; $('say').textContent = msg; };
  const remove = d => { drops.splice(drops.indexOf(d), 1); d.el.remove(); };
  const spawn = () => {
    const lanes = [0, 1, 2].filter(l => !drops.some(d => d.lane === l && (used - d.born) / d.life < .35));
    if (!lanes.length || drops.length >= 4) return;
    // Bỏ từ có pinyin trùng hoặc là phần đầu của từ đang rơi (是 và 时候), để gõ không bắn nhầm
    let w;
    for (let i = 0; i < 8 && !w; i++) {
      const c = again.length && again[0].at <= used ? again.shift().w : next(), k = typed(c.pinyin);
      if (!drops.some(d => d.key.startsWith(k) || k.startsWith(d.key))) w = c;
    }
    if (!w) return;
    const el = document.createElement('div'), lane = shuffle(lanes)[0];
    // Từ chưa học thì hiện sẵn pinyin để làm quen
    el.className = `drop${[...w.hanzi].length > 3 ? ' long' : ''}`;
    el.dataset.hanzi = w.hanzi;
    el.innerHTML = `<span class="zh">${w.hanzi}</span><small>${card(w) ? '' : w.pinyin}</small>`;
    el.style.left = `${lane * 100 / 3}%`;
    sky.append(el);
    drops.push({ w, key: typed(w.pinyin), el, lane, born: used, life: Math.max(6, 11 - used / 18) });
    spawnAt = used + Math.max(1.7, 3.2 - used / 60);
    draw();
  };
  const type = c => {
    text = c ? (text + c).slice(-20) : text.slice(0, -1);
    const d = drops.find(d => d.key === typed(text));
    if (d) {
      record(d.w, true);
      hit(true);
      sayWord(d.w);
      tell(`${d.w.pinyin}: ${d.w.meaning}`, 'yes');
      remove(d);
      text = '';
      if (!drops.length) spawnAt = Math.min(spawnAt, used + .4);
    } else if (text && !drops.some(d => d.key.startsWith(typed(text)))) {
      hit(false);
      tell(tr`Không có chữ nào đọc là "${text}"`, 'no');
      text = '';
    }
    draw();
  };
  clock(t => {
    used = t;
    if (used >= TIME) return finish(G.score);
    const height = sky.clientHeight;
    for (const d of [...drops]) {
      const part = (used - d.born) / d.life;
      d.el.style.transform = `translateY(${Math.min(part, 1) * (height - d.el.offsetHeight)}px)`;
      if (part > .55 && card(d.w)) d.el.lastChild.textContent = `${d.w.pinyin[0]}…`; // gợi ý chữ cái đầu
      if (part < 1) continue;
      record(d.w, false);
      hit(false);
      tell(tr`${d.w.hanzi} là ${d.w.pinyin}: ${d.w.meaning}`, 'no');
      again.push({ w: d.w, at: used + 10 }); // chữ bị lỡ sẽ rơi lại
      remove(d);
      if (!drops.some(x => x.key.startsWith(typed(text)))) text = '';
      draw();
      if (!--lives) return finish(G.score);
    }
    if (used >= spawnAt) spawn();
    info(tr`${G.score} điểm, ${lives} mạng, ${Math.ceil(TIME - used)} giây`, 1 - used / TIME);
  });
  G.onKey = type;
  G.onTap = b => { if (b.dataset.key) type(b.dataset.key); else if (b.dataset.del) type(''); };
}

// ---------- 9. Lắp chữ ----------
// Chỉ dùng chữ mà mọi phần đều là một chữ có tên hoặc một chữ đã có trong app
const bareParts = c => (CHAR.get(c)?.parts || []).map(p => p.replace('*', ''));
const canAssemble = c => { const p = bareParts(c); return p.length > 1 && p.every(x => [...x].length === 1 && (partName(x) || CHAR.has(x))); };
function playParts() {
  const words = pickWords(10, w => [...w.hanzi].some(canAssemble));
  const goals = words.map(w => shuffle([...w.hanzi].filter(canAssemble))[0]);
  let i = 0, right = 0;
  const ask = () => {
    const w = words[i], c = goals[i], need = bareParts(c), extra = new Set();
    const spare = shuffle([...goals, ...[...CHAR.keys()].filter(canAssemble).slice(0, 80)].flatMap(bareParts));
    for (const p of spare) if (need.length + extra.size < 6 && !need.includes(p)) extra.add(p);
    const tiles = shuffle([...need, ...extra]), placed = [];
    let over = false;
    info(tr`Chữ ${i + 1}/${words.length}`, i / words.length);
    $('board').innerHTML = `<div class="ask"><div class="cells zh" lang="zh-CN" id="goalWord" data-hanzi="${w.hanzi}">${[...w.hanzi].map(x => `<span>${x === c ? '?' : x}</span>`).join('')}</div>
      <p class="pinyin">${w.pinyin}</p><p class="meaning">${w.meaning}</p></div>
      <div class="line parts-line zh" lang="zh-CN" id="line"></div>
      <div class="grid three" id="bank">${tiles.map((p, k) => `<button class="tile" data-k="${k}">${zhSpan(p)}<small>${partName(p)}</small></button>`).join('')}</div><div id="after"></div>`;
    const draw = () => {
      $('line').innerHTML = need.map((_, k) => placed[k] === undefined ? '<span class="part-gap"></span>'
        : `<button class="chip" data-out="${k}" aria-label="${tr`Bỏ ${tiles[placed[k]]}`}">${tiles[placed[k]]}</button>`).join('<i>+</i>');
      $('bank').querySelectorAll('[data-k]').forEach(b => b.disabled = placed.includes(+b.dataset.k));
    };
    draw();
    G.onTap = b => {
      if (b.dataset.next) { i++; return i < words.length ? ask() : finish(right); }
      if (b.dataset.say) return sayWord(w);
      if (over) return;
      if (b.dataset.k) placed.push(+b.dataset.k);
      else if (b.dataset.out) placed.splice(+b.dataset.out, 1);
      else return;
      draw();
      if (placed.length < need.length) return;
      over = true;
      // Xếp phần nào trước cũng được
      const ok = placed.map(k => tiles[k]).sort().join() === [...need].sort().join();
      if (ok) right++;
      record(w, ok);
      $('goalWord').innerHTML = [...w.hanzi].map(x => `<span${x === c ? ' class="found"' : ''}>${x}</span>`).join('');
      $('line').classList.add(ok ? 'yes' : 'no');
      $('line').querySelectorAll('button').forEach(x => x.disabled = true);
      $('bank').hidden = true;
      $('after').innerHTML = `<p class="${ok ? 'yes' : 'no'}" role="status"><b>${ok ? tr('Đúng!') : tr('Chưa đúng.')}</b> ${zhSpan(`${need.join(' + ')} = ${c}`)}</p>
        <p>${EN ? '' : `Hán Việt: <b>${CHAR.get(c).hv}</b>. `}${CHAR.get(c).tip}</p>
        <div class="two"><button class="btn" data-say="1">${tr('Nghe từ')}</button><button class="btn primary" data-next="1">${tr('Tiếp tục')}</button></div>`;
    };
  };
  ask();
}

// ---------- 10. Vuốt thanh điệu ----------
const SWIPES = [[1, 'ā', tr('Thanh 1')], [2, 'á', tr('Thanh 2')], [3, 'ǎ', tr('Thanh 3')], [4, 'à', tr('Thanh 4')], [5, 'a', tr('Nhẹ')]];
const toneName = n => n === 5 ? tr('thanh nhẹ') : tr`thanh ${n}`;
// Đổi đường vuốt thành số thanh: ngang 1, lên 2, xuống rồi lên 3, xuống 4, chạm 5. Trục y hướng xuống.
function toneOfSwipe(points) {
  const [x0, y0] = points[0], [x1, y1] = points.at(-1);
  const far = Math.max(...points.map(([x, y]) => Math.hypot(x - x0, y - y0)));
  if (far < 12) return 5;
  if (far < 30) return 0; // vuốt quá ngắn, không tính
  const low = Math.max(...points.map(p => p[1])), bend = Math.max(18, far * .2);
  if (low - y0 > bend && low - y1 > bend) return 3;
  const dx = Math.abs(x1 - x0), dy = y1 - y0;
  return Math.abs(dy) < dx * .36 ? 1 : dy < 0 ? 2 : 4;
}
function playTone() {
  // Chỉ lấy từ có bản thu giọng người. Bỏ từ có hai thanh 3 liền nhau vì khi đọc thanh đầu đổi thành thanh 2.
  const words = pickWords(10, w => {
    const s = syllables(w.pinyin);
    return hasAudio(w) && s.length < 3 && s.length === [...w.hanzi].length && !(s[0].tone === 3 && s[1]?.tone === 3);
  });
  let i = 0, right = 0;
  const ask = () => {
    const w = words[i], syl = syllables(w.pinyin), picks = [];
    info(tr`Từ ${i + 1}/${words.length}`, i / words.length);
    $('board').innerHTML = `<div class="ask tone-ask"><button class="btn primary" data-say="1">${tr('Nghe lại')}</button><div class="tone-slots" id="tones"></div><p id="say" role="status"></p></div>
      <div class="swipe" id="pad"><svg aria-hidden="true"><polyline/></svg><p>${tr('Vuốt theo hướng của thanh')}<br><span class="muted">${tr('Thanh nhẹ thì chạm một cái')}</span></p></div>
      <div class="tone-keys">${SWIPES.map(([n, mark, name]) => `<button class="btn" data-tone="${n}"><b aria-hidden="true">${mark}</b>${name}</button>`).join('')}</div>`;
    const draw = () => {
      $('tones').innerHTML = syl.map((s, k) => {
        const done = picks[k] !== undefined, ok = picks[k] === s.tone;
        return `<span class="${done ? (ok ? 'yes' : 'no') : k === picks.length ? 'now' : ''}">${s.text}<b>${done ? `${SWIPES[s.tone - 1][1]} ${ok ? '✓' : '✗'}` : '?'}</b></span>`;
      }).join('');
    };
    const pick = tone => {
      if (picks.length === syl.length) return;
      const s = syl[picks.length], ok = tone === s.tone;
      picks.push(tone);
      draw();
      $('say').className = ok ? 'yes' : 'no';
      $('say').textContent = ok ? tr('Đúng!') : tr`Bạn chọn ${toneName(tone)}, đáp án là ${toneName(s.tone)}`;
      if (picks.length < syl.length) return;
      const all = syl.every((x, k) => x.tone === picks[k]);
      if (all) right++;
      record(w, all);
      $('pad').innerHTML = `<p class="swipe-word" data-hanzi="${w.hanzi}">${zhSpan(w.hanzi)}<b>${w.pinyin}</b><span>${w.meaning}</span></p>`;
      if (!all) sayWord(w);
      later(() => { i++; i < words.length ? ask() : finish(right); }, all ? 1400 : 2800);
    };
    draw();
    sayWord(w);
    // Đường vuốt
    const pad = $('pad'), line = pad.querySelector('polyline');
    let points = null;
    const at = e => { const r = pad.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    pad.onpointerdown = e => { if (points || picks.length === syl.length) return; points = [at(e)]; pad.setPointerCapture(e.pointerId); line.setAttribute('points', ''); };
    pad.onpointermove = e => { if (!points) return; points.push(at(e)); line.setAttribute('points', points.join(' ')); };
    pad.onpointercancel = () => { points = null; };
    pad.onpointerup = e => {
      if (!points) return;
      const tone = toneOfSwipe([...points, at(e)]);
      points = null;
      if (tone) return pick(tone);
      $('say').className = '';
      $('say').textContent = tr('Vuốt dài hơn một chút nhé.');
    };
    G.onTap = b => { if (b.dataset.say) sayWord(w); else if (b.dataset.tone) pick(+b.dataset.tone); };
  };
  ask();
}

// ---------- 11. Ô chữ mỗi ngày ----------
// Mỗi ngày một từ hai chữ, ai học cùng cấp HSK thì có cùng từ. Các lần đoán lưu riêng trên máy, không đồng bộ.
const DAILY_KEY = 'hsk1-flashcard-daily', TRIES = 6;
const twoChars = w => [...w.hanzi].length === 2 && syllables(w.pinyin).length === 2;
function dailyAnswer(level, day) {
  const pool = WORDS.filter(w => w.level === level && twoChars(w) && w.hanzi[0] !== w.hanzi[1]);
  // Xáo theo hạt giống cố định, mỗi vòng xáo lại một lần, để đi hết các từ rồi mới lặp
  let seed = level * 7919 + Math.floor(day / pool.length) * 104729;
  const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; };
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  return pool[day % pool.length];
}
// Ván của hôm nay: {day, word, guesses}. Từ được giữ nguyên cả ngày dù người chơi đổi phạm vi học.
function dailyState(create) {
  let s = null;
  try { s = JSON.parse(localStorage.getItem(DAILY_KEY)); } catch {}
  if (s?.day === today() && byHanzi.has(s.word) && Array.isArray(s.guesses)) return { ...s, guesses: s.guesses.filter(h => byHanzi.has(h)).slice(0, TRIES) };
  if (!create) return null;
  const inside = inTopic().map(w => w.level).filter(n => n <= 3), level = Math.min(...(inside.length ? inside : [1]));
  return { day: today(), word: dailyAnswer(level, today()).hanzi, guesses: [] };
}
const dailyOver = s => s.guesses.includes(s.word) || s.guesses.length >= TRIES;
function dailyNote() {
  const s = dailyState();
  return !s?.guesses.length ? '' : s.guesses.includes(s.word) ? tr`Hôm nay: xong sau ${s.guesses.length} lần` : dailyOver(s) ? tr('Hôm nay: chưa đoán ra') : tr`Đang chơi: ${s.guesses.length}/${TRIES} lần`;
}
// Mỗi chữ gồm: chữ Hán, âm đầu, vần, thanh
const pieces = w => syllables(w.pinyin).map((s, k) => {
  const start = s.text.match(/^(?:[zcs]h|[bpmfdtnlgkhjqxrzcsyw])?/)[0];
  return [[...w.hanzi][k], start, s.text.slice(start.length), s.tone];
});
// So từng loại: 'ok' đúng chỗ, 'near' có nhưng ở chữ kia, 'off' không có
function compareWords(guess, answer) {
  const a = pieces(guess), b = pieces(answer);
  return a.map((p, k) => p.map((x, t) => x === b[k][t] ? 'ok' : x === b[1 - k][t] && a[1 - k][t] !== x ? 'near' : 'off'));
}
function playDaily() {
  const s = dailyState(true), answer = byHanzi.get(s.word);
  const keep = () => { try { localStorage.setItem(DAILY_KEY, JSON.stringify(s)); } catch {} };
  const SAY = { ok: tr('đúng chỗ'), near: tr('có ở chữ kia'), off: tr('không có') };
  const row = h => {
    const g = byHanzi.get(h), marks = compareWords(g, answer);
    return `<li data-hanzi="${h}">${pieces(g).map((p, k) => `<div class="guess-char"><b class="zh ${marks[k][0]}" lang="zh-CN">${p[0]}<span class="sr" lang="${LANG}"> ${SAY[marks[k][0]]}</span></b>
      <div>${p.slice(1).map((x, t) => t === 0 && !x ? '' : `<span class="${marks[k][t + 1]}">${t === 2 ? `<i aria-hidden="true">${SWIPES[x - 1][1]}</i><span class="sr">${SWIPES[x - 1][2]}</span>` : x}<span class="sr"> ${SAY[marks[k][t + 1]]}</span></span>`).join('')}</div></div>`).join('')}</li>`;
  };
  const rows = () => `<ol class="guesses" reversed>${[...s.guesses].reverse().map(row).join('')}</ol>`;
  const legend = `<p class="guess-legend"><span class="ok">${tr('Đúng chỗ')}</span><span class="near">${tr('Có ở chữ kia')}</span><span class="off">${tr('Không có')}</span></p>`;
  const end = () => {
    const won = s.guesses.includes(s.word), n = s.guesses.length;
    info('', 1);
    $('board').innerHTML = `<div class="over"><h2>${won ? tr`Đoán đúng sau ${n} lần!` : tr('Hết lượt đoán')}</h2>
      <div class="ask">${cellsOf(answer)}<p class="pinyin">${answer.pinyin}</p><p class="meaning">${answer.meaning}</p></div>
      <p class="muted">${tr`Ngày mai có từ mới.${store.best.daily ? ` ${tr`Kỷ lục: ${scoreText('daily', store.best.daily)}.`}` : ''}`}</p>
      <div class="actions"><button class="btn primary" data-leave>${tr('Trò khác')}</button><button class="btn" data-info="1">${tr('Xem chi tiết từ')}</button></div>${rows()}</div>`;
    G.onTap = b => { if (b.dataset.info) openDetail(answer.hanzi); };
    scrollTo(0, 0);
  };
  if (dailyOver(s)) return end();
  const pool = WORDS.filter(twoChars);
  $('board').innerHTML = `<div class="daily"><p>${tr('Đoán từ hai chữ. Gợi ý:')} <b>HSK ${answer.level}, ${tr(answer.topic)}</b></p>
    <p id="clue"></p>
    <label>${tr('Gõ pinyin hoặc nghĩa, rồi chọn từ')}<input type="search" id="guess" placeholder="${tr('Ví dụ: xuesheng')}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"></label>
    <div class="bank picks" id="picks" aria-live="polite"></div>${legend}<div id="guessRows"></div></div>`;
  const draw = () => {
    info(tr`Lần ${s.guesses.length + 1}/${TRIES}`, s.guesses.length / TRIES);
    $('guessRows').innerHTML = rows();
    $('clue').innerHTML = s.guesses.length < 3 ? '' : s.clue ? `${tr('Nghĩa:')} <b>${answer.meaning}</b>` : `<button class="link" data-clue="1">${tr('Khó quá? Xem nghĩa của từ')}</button>`;
  };
  const suggest = () => {
    const text = $('guess').value.trim(), key = typed(text), vi = plain(text);
    // Từ có pinyin bắt đầu bằng chữ đã gõ đứng trước, rồi đến từ có nghĩa hoặc chữ Hán khớp
    const score = w => typed(w.pinyin) === key && key ? 0 : key && typed(w.pinyin).startsWith(key) ? 1 : w.hanzi.includes(text) || ` ${plain(w.meaning)}`.includes(` ${vi}`) ? 2 : 9;
    const found = !text ? [] : pool.filter(w => !s.guesses.includes(w.hanzi)).map(w => [score(w), w]).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0]).slice(0, 6);
    $('picks').innerHTML = found.map(([, w]) => `<button class="chip" data-guess="${w.hanzi}">${zhSpan(w.hanzi)}<small>${w.pinyin}</small></button>`).join('') ||
      (text ? `<p class="muted">${tr('Không có từ hai chữ nào khớp, hoặc bạn đã đoán từ đó.')}</p>` : '');
  };
  $('guess').oninput = suggest;
  draw();
  G.onTap = b => {
    if (b.dataset.clue) { s.clue = true; keep(); return draw(); }
    if (!b.dataset.guess) return;
    s.guesses.push(b.dataset.guess);
    keep();
    if (dailyOver(s)) {
      const won = s.guesses.includes(s.word), n = s.guesses.length;
      if (won && isBetter('daily', n)) store.best.daily = n;
      record(answer, won);
      syncIfNeeded();
      return end();
    }
    $('guess').value = '';
    suggest();
    draw();
    $('guess').focus({ preventScroll: true });
  };
}

function initGames() {
  // Máy có bàn phím thật thì gõ thẳng
  document.addEventListener('keydown', e => {
    if (!G?.onKey || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
    if (/^[a-z]$/i.test(e.key)) G.onKey(e.key.toLowerCase());
    else if (e.key === 'Backspace') { e.preventDefault(); G.onKey(''); }
  });
  $('gameTopic').onchange = e => { store.topic = e.target.value; save(false); renderGames(); };
  $('gameList').onclick = e => { const b = e.target.closest('[data-game]'); if (b) startGame(b.dataset.game); };
  $('gameQuit').onclick = () => show(G?.id === 'test' ? 'stats-view' : 'games');
  $('board').onclick = e => {
    const b = e.target.closest('button, [data-hanzi]');
    if (!b || !G) return;
    if (b.tagName !== 'BUTTON') return sayTile(b);
    if ('again' in b.dataset) startGame(G.id);
    else if ('leave' in b.dataset) show('games');
    else if (b.dataset.star) toggleStar(b);
    else {
      // Đọc trước khi xử lý, để âm thanh của trò chơi (nếu có) được ưu tiên. Thẻ úp thì lật lên rồi mới đọc.
      const said = sayTile(b);
      G?.onTap?.(b);
      if (!said && b.isConnected) sayTile(b);
    }
  };
}
