// Câu của tôi: người học chọn thông tin của mình, app ghép thành bài tự giới thiệu để tập nói và học thuộc.
// Thông tin chỉ lưu trên máy này (MINE_KEY), không đồng bộ, không nằm trong file sao lưu. File này chỉ khai báo, app.js gọi initMine().
// Từ ngoài words*.js thì khai ở TALK_WORDS trong rescue.js. Sửa xong gõ mineErrors() trong Console, kết quả rỗng là đúng.
const MINE_KEY = 'hsk1-mine';
const escapeHtml = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// Mỗi dòng: chữ Hán | tiếng Việt | tiếng Anh. say: câu, {} là lựa chọn. most: chọn được nhiều nhất mấy mục.
const MINE = [
  { id: 'from', ask: ['Bạn là người nước nào?', 'Where are you from?'], say: ['我 是 {} 人。', 'Tôi là người {}.', 'I am from {}.'], rows: `越南|Việt Nam|Vietnam
中国|Trung Quốc|China
日本|Nhật Bản|Japan
韩国|Hàn Quốc|South Korea
美国|Mỹ|the US
英国|Anh|the UK` },
  { id: 'city', ask: ['Bạn sống ở đâu?', 'Where do you live?'], say: ['我 住 在 {}。', 'Tôi sống ở {}.', 'I live in {}.'], rows: `河内|Hà Nội|Hanoi
胡志明市|TP. Hồ Chí Minh|Ho Chi Minh City
岘港|Đà Nẵng|Da Nang
海防|Hải Phòng|Hai Phong
芹苴|Cần Thơ|Can Tho
顺化|Huế|Hue
北京|Bắc Kinh|Beijing
上海|Thượng Hải|Shanghai` },
  { id: 'job', ask: ['Bạn làm gì?', 'What do you do?'], say: ['我 {}。', 'Tôi {}.', 'I {}.'], rows: `是 学生|là học sinh|am a student
是 大学生|là sinh viên|am a university student
是 老师|là giáo viên|am a teacher
是 医生|là bác sĩ|am a doctor
是 工程师|là kỹ sư|am an engineer
在 公司 工作|làm việc ở công ty|work at a company
在 商店 工作|làm việc ở cửa hàng|work in a shop
在 饭店 工作|làm việc ở nhà hàng|work in a restaurant
在 家 工作|làm việc ở nhà|work at home` },
  { id: 'people', ask: ['Nhà bạn có mấy người?', 'How many people are in your family?'], say: ['我 家 有 {} 口 人。', 'Nhà tôi có {} người.', 'There are {} people in my family.'], rows: `两|hai|two
三|ba|three
四|bốn|four
五|năm|five
六|sáu|six
七|bảy|seven` },
  { id: 'kin', most: 4, ask: ['Bạn có những ai?', 'Who do you have?'], say: ['我 有 {}。', 'Tôi có {}.', 'I have {}.'], rows: `一 个 哥哥|một anh trai|an older brother
一 个 姐姐|một chị gái|an older sister
一 个 弟弟|một em trai|a younger brother
一 个 妹妹|một em gái|a younger sister
一 个 儿子|một con trai|a son
一 个 女儿|một con gái|a daughter
一 只 猫|một con mèo|a cat
一 只 狗|một con chó|a dog` },
  { id: 'like', most: 3, ask: ['Bạn thích làm gì?', 'What do you like doing?'], say: ['我 喜欢 {}。', 'Tôi thích {}.', 'I like {}.'], rows: `看 书|đọc sách|reading
听 歌|nghe nhạc|listening to songs
看 电影|xem phim|watching films
做饭|nấu ăn|cooking
喝 茶|uống trà|drinking tea
跑步|chạy bộ|running
游泳|bơi|swimming
跳舞|nhảy múa|dancing
旅游|du lịch|travelling
睡觉|ngủ|sleeping` },
  { id: 'why', ask: ['Vì sao bạn học tiếng Trung?', 'Why are you learning Chinese?'], say: ['{}， 所以 我 学习 中文。', '{}, nên tôi học tiếng Trung.', '{}, so I am learning Chinese.'], rows: `我 想 去 中国 旅游|Tôi muốn đi Trung Quốc du lịch|I want to travel to China
我 想 去 中国 工作|Tôi muốn sang Trung Quốc làm việc|I want to work in China
我 想 去 中国 读书|Tôi muốn sang Trung Quốc học|I want to study in China
我 喜欢 看 中国 电影|Tôi thích xem phim Trung Quốc|I like watching Chinese films
我 有 中国 朋友|Tôi có bạn người Trung Quốc|I have Chinese friends` }
];
const MINE_START = '大家 好！|Chào mọi người!|Hello everyone!';
const MINE_END = `我 会 说 一点儿 中文。|Tôi biết nói một chút tiếng Trung.|I can speak a little Chinese.
认识 大家 很 高兴！|Rất vui được làm quen với mọi người!|Nice to meet you all!`;
const mineRows = f => f.rows.split('\n').map(line => line.split('|'));
const DIGITS = [...'零一二三四五六七八九'];
const numberZh = n => n < 10 ? DIGITS[n] : [n >= 20 && DIGITS[Math.floor(n / 10)], '十', n % 10 && DIGITS[n % 10]].filter(Boolean).join(' ');

// {name, age, và id của từng mục: [số thứ tự dòng]}. Dữ liệu hỏng thì coi như chưa có
function readMine() {
  let data;
  try { data = JSON.parse(localStorage.getItem(MINE_KEY)); } catch {}
  if (!data || typeof data !== 'object') return null;
  const age = Math.round(Number(data.age)), out = { name: String(data.name || '').trim().slice(0, 30), age: age >= 1 && age <= 99 ? age : 0 };
  for (const f of MINE) out[f.id] = (Array.isArray(data[f.id]) ? data[f.id] : []).filter(i => Number.isInteger(i) && mineRows(f)[i]).slice(0, f.most || 1);
  return out;
}
const joinWith = (list, comma, and) => list.length < 2 ? list.join('') : list.slice(0, -1).join(comma) + and + list.at(-1);
// Các câu của bài giới thiệu, mục nào bỏ trống thì bỏ câu đó
function mineItems(me) {
  const item = (zh, vi, en) => talkItem(talkTokens(zh), EN ? en : vi), line = text => item(...text.split('|'));
  const out = [line(MINE_START)];
  if (me.name) { // tên có thể là chữ Latin hoặc chữ Hán, đặt sau khi tách từ vì tên có khoảng trắng
    const list = talkTokens('我 叫 @。'), clips = clipsFor(list.slice(0, 2));
    out.push({ id: 'name', text: `我叫${me.name}。`, pinyin: `Wǒ jiào ${me.name}`, meaning: EN ? `My name is ${me.name}.` : `Tôi tên là ${me.name}.`, clips });
  }
  if (me.age) out.push({ id: 'age', ...item(`我 今年 ${numberZh(me.age)} 岁。`, `Năm nay tôi ${me.age} tuổi.`, `I am ${me.age} years old this year.`) });
  for (const f of MINE) {
    const rows = me[f.id].map(i => mineRows(f)[i]);
    if (!rows.length) continue;
    const pick = [joinWith(rows.map(r => r[0]), '、 ', ' 和 '), joinWith(rows.map(r => r[1]), ', ', ' và '), joinWith(rows.map(r => r[2]), ', ', ' and ')];
    out.push({ id: f.id, ...item(...f.say.map((s, k) => s.replace('{}', pick[k]))) }); // id: để Phản xạ 8 giây lấy câu trả lời của người học
  }
  return [...out, ...MINE_END.split('\n').map(line)];
}
const wholeItem = items => ({ long: true, lines: items, text: items.map(x => x.text).join(''), pinyin: '', meaning: '', clips: items.every(x => x.clips) ? items.flatMap(x => x.clips) : null });
const mineErrors = () => [MINE_START, ...MINE_END.split('\n'), ...MINE.flatMap(f => mineRows(f).map(r => `${f.say[0].replace('{}', r[0])}|${r.slice(1).join('|')}`))]
  .flatMap(line => line.split('|').length === 3 ? talkTokens(line.split('|')[0]).filter(t => !t.word || !t.pinyin).map(t => t.hanzi) : [line]);

// ---------- Màn hình ----------
let mineEdit = false, mineSee = 'all'; // mineSee: hiện đủ, chỉ chữ Hán, hoặc chỉ nghĩa để tự nhớ
const mineNote = () => readMine() ? tr('Tập nói bài giới thiệu bản thân') : tr('Tạo bài tự giới thiệu của riêng bạn');
function renderMine() {
  const me = readMine();
  if (!me || mineEdit) return renderMineForm(me);
  const items = mineItems(me);
  $('mineBox').innerHTML = `<p class="muted">${tr`Bài của bạn có ${items.length} câu. Nghe và nói theo từng câu, rồi thử nói cả bài.`}</p>
    <div class="actions mine-go"><button class="btn primary" data-talk="each">${MIC}${tr('Nói theo từng câu')}</button><button class="btn" data-talk="whole">${tr('Nói cả bài')}</button></div>
    <div class="seg" role="group" aria-label="${tr('Chọn phần hiện ra')}">${[['all', tr('Hiện đủ')], ['zh', tr('Chỉ chữ Hán')], ['vi', tr('Chỉ nghĩa')]].map(([k, name]) => `<button data-see="${k}" aria-pressed="${mineSee === k}">${name}</button>`).join('')}</div>
    <ol class="mine see-${mineSee}">${items.map((x, i) => `<li><div><p class="zh" lang="zh-CN">${escapeHtml(x.text)}</p><p class="py">${escapeHtml(x.pinyin)}</p><p class="muted">${escapeHtml(x.meaning)}</p></div>
      <button class="icon" data-hear="${i}" aria-label="${tr`Nghe câu ${i + 1}`}">${SPEAKER}</button></li>`).join('')}</ol>
    <div class="actions"><button class="btn" data-edit>${icon('pen')}${tr('Sửa thông tin')}</button></div>`;
}
function renderMineForm(me) {
  $('mineBox').innerHTML = `<form id="mineForm"><p class="muted">${tr('Mục nào không muốn nói thì bỏ trống. Thông tin này chỉ lưu trên máy bạn, không gửi lên tài khoản.')}</p>
    <label>${tr('Tên của bạn')}<input id="mineName" maxlength="30" autocomplete="off" value="${escapeHtml(me?.name || '')}"></label>
    <label>${tr('Tuổi')}<input id="mineAge" type="number" inputmode="numeric" min="1" max="99" value="${me?.age || ''}"></label>
    ${MINE.map(f => `<div role="group" aria-label="${local(f.ask)}"><b>${local(f.ask)}</b>${f.most ? ` <span class="muted">${tr`Chọn tối đa ${f.most}`}</span>` : ''}<div class="chips">${mineRows(f).map((r, i) => `<button type="button" data-field="${f.id}" data-i="${i}" aria-pressed="${!!me?.[f.id].includes(i)}">${EN ? r[2] : r[1]}</button>`).join('')}</div></div>`).join('')}
    <button class="btn primary">${tr('Tạo bài giới thiệu')}</button></form>`;
}
function pickMine(b) {
  const f = MINE.find(x => x.id === b.dataset.field), on = b.getAttribute('aria-pressed') !== 'true', all = [...b.parentElement.children];
  if (on && !f.most) all.forEach(x => x.setAttribute('aria-pressed', false));
  if (on && f.most && all.filter(x => x.ariaPressed === 'true').length >= f.most) return note(tr`Chỉ chọn tối đa ${f.most} mục.`);
  b.setAttribute('aria-pressed', on);
}
function saveMine() {
  const me = { name: $('mineName').value.trim(), age: Number($('mineAge').value) || 0 };
  for (const f of MINE) me[f.id] = [...$('mineBox').querySelectorAll(`[data-field="${f.id}"][aria-pressed=true]`)].map(b => +b.dataset.i);
  try { localStorage.setItem(MINE_KEY, JSON.stringify(me)); } catch { return note(tr('Trình duyệt không cho lưu, tiến độ sẽ mất khi đóng trang.')); }
  mineEdit = false;
  renderMine();
  scrollTo(0, 0);
}
function initMine() {
  $('openMine').onclick = () => { mineEdit = false; show('mine'); };
  $('mineBox').onsubmit = e => { e.preventDefault(); saveMine(); };
  $('mineBox').onclick = e => {
    const b = e.target.closest('button'), d = b?.dataset;
    if (!d) return;
    if (d.field) return pickMine(b);
    if ('edit' in d) { mineEdit = true; renderMine(); return scrollTo(0, 0); }
    if (d.see) { mineSee = d.see; return renderMine(); }
    const items = d.hear || d.talk ? mineItems(readMine()) : [];
    if (d.hear) sayItem(items[d.hear]);
    if (d.talk) startTalk(d.talk === 'whole' ? [wholeItem(items)] : items, 'mine', tr('Câu của tôi'));
  };
}
