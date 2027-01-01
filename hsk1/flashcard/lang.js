// Từ vựng, pinyin, âm thanh và tách câu. Dùng chung cho app flashcard và trò Tây Du Ký (../journey).
// Cần words.js, words2.js, words3.js, audio/index.js nạp trước, và trang phải có hàm note(text) để báo lỗi.

// ---------- Từ vựng ----------
// Gộp dữ liệu của words.js (HSK 1), words2.js (HSK 2, từ chuẩn cũ) và words3.js (HSK 3). Cấp 9 là từ không còn trong chuẩn mới,
// cấp 8 là từ mở rộng ngoài HSK (cũng ở words2.js), cấp 7 là từ trong game
// Vương Giả Vinh Diệu (words4.js, trò Tây Du Ký không nạp). Các số này chỉ để phân nhóm, không phải HSK 7, 8, 9
const LEVELS = { 1: TOPICS_1, 2: TOPICS_2, 3: TOPICS_3, 7: typeof TOPICS_GAME === 'undefined' ? {} : TOPICS_GAME, 8: TOPICS_EXTRA, 9: TOPICS_OLD };
// Tiếng Anh: nghĩa và bản dịch câu ví dụ lấy từ en/words.js, từ chưa có ở đó thì giữ tiếng Việt
const WORDS_IN_EN = new Map(EN && typeof WORDS_EN !== 'undefined' ? WORDS_EN.trim().split('\n').map(line => { const [hanzi, ...rest] = line.trim().split('|'); return [hanzi, rest]; }) : []);
const sensesOf = meaning => meaning.replace(/\(.*?\)/g, '').split(/[,;]/).map(s => s.trim()).filter(Boolean);
const WORDS = Object.entries(LEVELS).flatMap(([level, topics]) => Object.entries(topics).flatMap(([topic, text]) =>
  text.trim().split('\n').map(line => {
    const [hanzi, pinyin, vi, ex, exPinyin, exVi] = line.trim().split('|');
    const [meaning, exMeaning] = WORDS_IN_EN.get(hanzi) || [vi, exVi], senses = sensesOf(meaning);
    return { hanzi, pinyin, meaning, senses, same: [...senses, ...sensesOf(vi)], ex, exPinyin, exMeaning, topic, level: +level };
  })));
// Hai từ có chung một nghĩa, ở một trong hai ngôn ngữ (那里/那儿, 学/学习), thì không được cùng làm đáp án
const sameSense = (a, b) => a.same.some(s => b.same.includes(s));

function shuffle(a) {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const byHanzi = new Map(WORDS.map(w => [w.hanzi, w]));

// ---------- Pinyin ----------
const TONE_OF = { '\u0304': 1, '\u0301': 2, '\u030c': 3, '\u0300': 4 };
const SYLLABLE = /(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(?:iang|iong|uang|ang|eng|ing|ong|ian|iao|uai|uan|ai|ei|ao|ou|an|en|in|un|ia|ie|iu|ua|ue|ui|uo|er|a|e|i|o|u)r?(?![aeiou])/g;
// "xièxie" -> [{text: 'xie', tone: 4}, {text: 'xie', tone: 5}], thanh 5 là thanh nhẹ. raw là âm còn nguyên dấu
function syllables(pinyin) {
  return pinyin.toLowerCase().normalize('NFC').split(/[\s']+/).flatMap(part =>
    [...plain(part).matchAll(SYLLABLE)].map(m => {
      const marked = part.slice(m.index, m.index + m[0].length);
      const tone = [...marked.normalize('NFD')].map(c => TONE_OF[c]).find(Boolean) || 5;
      return { text: marked.normalize('NFD').replace(/[\u0304\u0301\u030c\u0300]/g, '').normalize('NFC'), tone, raw: marked };
    }));
}

// ---------- Phát âm ----------
const AUDIO_DIR = new URL('audio/', document.currentScript.src).href;
const synth = window.speechSynthesis;
synth?.getVoices(); // kích hoạt tải danh sách giọng
function speak(text) {
  if (!synth) return note(tr('Trình duyệt này không hỗ trợ phát âm.'));
  const voices = synth.getVoices();
  const zh = voices.filter(v => /^(zh|cmn)/i.test(v.lang));
  if (voices.length && !zh.length) return note(tr('Máy chưa có giọng đọc tiếng Trung. Hãy cài thêm giọng này trong cài đặt hệ thống.'));
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'zh-CN';
  u.rate = 0.8;
  const voice = zh.find(v => /CN|Hans/i.test(v.lang)) || zh[0];
  if (voice) u.voice = voice;
  synth.cancel();
  synth.speak(u);
}

// Phát âm một từ: dùng bản thu giọng người nếu có, không thì dùng giọng đọc của máy
const sound = new Audio();
const audioName = w => syllables(w.pinyin).map(s => s.text.replace('ü', 'v') + s.tone).join('');
const hasAudio = w => AUDIO.has(audioName(w));
let turn = 0; // tăng mỗi lần dừng, để chuỗi bản thu đang phát tự ngừng
function stopSound() {
  turn++;
  synth?.cancel();
  sound.pause();
}
function sayWord(w) {
  stopSound();
  if (!hasAudio(w)) {
    const clips = !zhVoice() && clipsOf({ exPinyin: w.pinyin }); // máy không có giọng tiếng Trung thì ghép các bản thu ngắn
    return clips ? void playClips(clips) : speak(w.hanzi);
  }
  sound.src = `${AUDIO_DIR}${audioName(w)}.mp3`;
  sound.play().catch(e => {
    // AbortError: đã chuyển sang từ khác. NotAllowedError: trình duyệt chặn tự phát, bấm nút nghe là được.
    if (!['AbortError', 'NotAllowedError'].includes(e.name)) speak(w.hanzi);
  });
}

// ---------- Câu ----------
// Các cách xếp khác cũng đúng, vì tiếng Trung cho phép đổi chỗ một số từ. Khóa là từ vựng của câu ví dụ.
const ALT_ORDER = {
  '上午': ['上午我学习'], '中午': ['我中午吃米饭'], '下午': ['我下午去商店'], '九': ['九点我睡觉'],
  '回': ['六点我回家'], '来': ['明天他来'], '现在': ['现在他在学校'], '时候': ['什么时候你来'],
  '早上': ['我早上喝咖啡'], '晚上': ['我们晚上看电影'], '去年': ['去年他来中国'], '就': ['现在我就去'], '牛奶': ['每天我喝牛奶'],
  '每': ['每天我跑步'], '鸡蛋': ['我早上吃两个鸡蛋'], '上班': ['八点爸爸上班'], '开始': ['七点电影开始'], '穿': ['今天她穿红衣服'],
  '起床': ['六点我起床'], '跑步': ['他早上去跑步'], '累': ['今天我很累'],
  '今年': ['今年我二十岁'], '明年': ['明年我去中国'], '面包': ['早饭我吃面包'], '上课': ['八点我们上课'], '事': ['今天我有事'],
  '睡': ['昨天我睡得很好'], '晚饭': ['六点我们吃晚饭'], '午饭': ['午饭你吃什么'], '下班': ['六点爸爸下班'], '星期日': ['星期日我休息'],
  '星期天': ['星期天你做什么'], '一半': ['我吃了一半苹果'], '有些': ['我不认识有些字'], '包子': ['早上我吃包子'],
  '出门': ['每天我八点出门', '每天八点我出门'], '开学': ['九月我们开学'], '还是': ['你喝水还是喝茶'], '回去': ['什么时候你回去'],
  '小时候': ['小时候我住在北京'], '有时': ['有时我在家做饭'], '从小': ['从小她喜欢跳舞'],
  '少': ['人今天很少'], '天气': ['天气今天很好'], '和': ['你和我'],
  '春节': ['你春节回家吗'], '除夕': ['我们除夕都在家'], '烟花': ['晚上我们去看烟花']
};

// Tách câu ví dụ thành các mảnh, dựa vào khoảng trắng trong pinyin:
// "我想喝水。" + "Wǒ xiǎng hē shuǐ." -> {tiles: ['我', '想', '喝', '水'], readings: ['Wǒ', 'xiǎng', 'hē', 'shuǐ'], end: '。'}
function splitSentence(w) {
  const chars = [...w.ex], tiles = [], readings = [];
  const isMark = c => /[，。！？、]/.test(c || '');
  for (const word of w.exPinyin.replace(/[.,!?]/g, '').split(/\s+/)) {
    const syl = syllables(word);
    let tile = chars.splice(0, syl.length).join('');
    if (/r$/.test(syl.at(-1)?.text) && syl.at(-1).text !== 'er' && chars[0] === '儿') tile += chars.shift();
    if (!tile || [...tile].some(isMark)) return null;
    if (isMark(chars[0]) && chars.length > 1) tile += chars.shift();
    tiles.push(tile);
    readings.push(word);
  }
  const end = chars.join('');
  return end.length > 1 || (end && !isMark(end)) ? null : { tiles, readings, end };
}

// Các bản thu ghép thành câu ví dụ của từ. Thiếu một bản thu thì trả về null.
function clipsOf(w) {
  const name = list => list.map(s => s.text.replace('ü', 'v') + s.tone).join('');
  const out = w.exPinyin.replace(/[.,!?]/g, '').split(/\s+/).flatMap(word => {
    const syl = syllables(word);
    return AUDIO.has(name(syl)) ? [name(syl)] : syl.map(s => name([s]));
  });
  return out.every(n => AUDIO.has(n)) ? out : null;
}
// Giọng tiếng Trung của máy. Mất mạng thì bỏ qua các giọng phải đọc qua mạng.
const zhVoice = () => {
  const list = (synth?.getVoices() || []).filter(v => /^(zh|cmn)/i.test(v.lang) && (navigator.onLine || v.localService));
  return list.find(v => /CN|Hans/i.test(v.lang)) || list[0];
};
async function playClips(names, slow) {
  const mine = turn;
  for (const n of names) {
    sound.src = `${AUDIO_DIR}${n}.mp3`;
    sound.playbackRate = slow ? .9 : 1.2;
    try { await sound.play(); } catch (e) { if (e.name === 'NotAllowedError' || mine !== turn) return; continue; }
    // Cuối mỗi bản thu có khoảng lặng, bỏ 0,2 giây để câu liền hơn
    await new Promise(done => setTimeout(done, ((sound.duration || 1.2) - .2) / sound.playbackRate * 1000 + (slow ? 250 : 0)));
    if (mine !== turn) return;
  }
}
function saySentence(w, slow = false) { return sayText(w.ex, clipsOf(w), slow); }
// Đọc một câu bất kỳ, clips là các bản thu dự phòng hoặc null. Trả về true khi đọc hết mà không bị dừng giữa chừng.
let speaking = null; // giữ lại câu đang đọc, nếu không Chrome có thể bỏ mất sự kiện onend
async function sayText(text, clips, slow = false, pitch = 1) {
  stopSound();
  const mine = turn, voice = zhVoice(), recorded = async () => { await playClips(clips, slow); return mine === turn; };
  if (!voice) { if (clips) return recorded(); speak(text); return false; }
  const u = speaking = new SpeechSynthesisUtterance(text);
  u.lang = voice.lang;
  u.voice = voice;
  u.rate = slow ? .5 : .85;
  u.pitch = pitch;
  return new Promise(done => {
    u.onend = () => done(mine === turn);
    u.onerror = e => done(clips && mine === turn && !['interrupted', 'canceled'].includes(e.error) ? recorded() : false);
    synth.speak(u);
  });
}
// Từ gây nhiễu cho trò nghe: khác âm với mọi từ trong câu
function extraTiles(w, s, n, words) {
  const taken = new Set(w.exPinyin.toLowerCase().replace(/[.,!?]/g, '').split(/\s+/)), out = [];
  for (const x of [...shuffle(words), ...shuffle(WORDS.filter(x => x.level === w.level))]) {
    if (out.length === n) break;
    const sound = x.pinyin.toLowerCase();
    if ([...x.hanzi].length > 2 || w.ex.includes(x.hanzi) || taken.has(sound) || taken.has(sound.replace(/ /g, ''))) continue;
    taken.add(sound);
    out.push(x.hanzi);
  }
  return out;
}
