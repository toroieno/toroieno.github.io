// Học theo bộ thủ: các từ HSK 1, HSK 2 có chung một bộ. File này chỉ khai báo, app.js gọi initRadicals().
// Mỗi dòng: bộ | tên | ý nghĩa | các chữ có bộ này. Chỉ chọn bộ dễ nhận ra trong chữ, không phải đủ 214 bộ.
const RADICALS = `
亻|nhân đứng|người|你们他件候作做住休便什体位但
口|khẩu|miệng, tiếng nói|吃喝叫唱听告喂吗呢吧啊咖啡哪
讠|ngôn|lời nói|谢请话读课语说认识谁词试记诉让
女|nữ|phụ nữ|好她女妈姐妹奶妻姓始
氵|ba chấm thủy|nước|没汉漂洗游泳酒
木|mộc|cây, gỗ|本校条果桌椅杯机样楼
日|nhật|mặt trời, thời gian|明昨日星早晚时是晴
月|nguyệt|mặt trăng; trong chữ chỉ cơ thể thì là thịt|月朋期服有望脑能
心|tâm|trái tim, suy nghĩ|您想息怎忘意思
忄|tâm đứng|trái tim, cảm xúc|忙快懂情慢
辶|sước|đi, di chuyển|边这道还过送进运远近
足|túc|chân|路跑足踢跳跟
走|tẩu|đi, chạy|起超走
彳|xích|bước chân|得很往
手|thủ (扌)|tay|手拿找打
目|mục|mắt|看睡眼睛
见|kiến|nhìn thấy|见视觉
宀|miên|mái nhà|客家宜室完字
门|môn|cửa|门问间
囗|vi|bao quanh|四国回因
土|thổ|đất|块在坐场地坏
艹|thảo|cây cỏ|茶菜苹药花
竹|trúc (⺮)|tre|第笔等笑篮
饣|thực|đồ ăn|饭饺馆
钅|kim|kim loại|钟钱铁错
纟|mịch|sợi tơ|给经红绿绍
王|ngọc (王)|ngọc quý|现班玩球
火|hỏa (灬)|lửa|火点热然
雨|vũ|mưa|雨雪零
刂|đao đứng|con dao|前到别
子|tử|con, trẻ em|子孩学字
犭|khuyển|con vật|猫狗
疒|nạch|bệnh|病疼
父|phụ|cha|爸爷
`.trim().split('\n').map(line => {
  const [char, name, meaning, chars] = line.split('|');
  return { char, name, meaning, chars: new Set(chars) };
});
const radicalOf = char => RADICALS.find(r => r.char === char);
const hasRadical = (w, r) => !!r && w.level !== 9 && [...w.hanzi].some(c => r.chars.has(c));

function renderRadicals() {
  $('radicalList').innerHTML = RADICALS.map(r => {
    const words = WORDS.filter(w => hasRadical(w, r)), known = words.filter(w => card(w)?.level >= KNOWN).length;
    return `<li><button data-radical="${r.char}"><span class="emblem zh" lang="zh-CN">${r.char}</span>
      <b>${r.name}</b><span class="muted">${r.meaning}</span>
      <span class="best">${words.length} từ${known ? `, thuộc ${known}` : ''}</span></button></li>`;
  }).join('');
}
let radicalWords = [], radicalFree = false;
function openRadical(char) {
  const r = radicalOf(char);
  radicalWords = WORDS.filter(w => hasRadical(w, r));
  const ready = radicalWords.filter(isDue).length + Math.min(radicalWords.filter(w => !card(w)).length, +store.limit);
  radicalFree = !ready;
  $('radicalChar').textContent = char;
  $('radicalName').textContent = `Bộ ${r.name}`;
  $('radicalMeaning').textContent = `Ý nghĩa: ${r.meaning}. Chữ có bộ này được tô màu.`;
  $('radicalStart').textContent = ready ? `Học ${ready} từ` : `Ôn tự do ${radicalWords.length} từ`;
  $('radicalWords').innerHTML = radicalWords.map(w => `<li>
    <button class="open zh" lang="zh-CN" data-detail="${w.hanzi}">${[...w.hanzi].map(c => r.chars.has(c) ? `<mark>${c}</mark>` : c).join('')}<span class="sr" lang="vi"> xem chi tiết</span></button>
    <div>${w.pinyin}<div class="muted">${w.meaning}</div></div>
    <button class="icon" data-word="${w.hanzi}" aria-label="Nghe ${w.pinyin}">${SPEAKER}</button></li>`).join('');
  if (!$('radical').open) $('radical').showModal();
  $('radicalWords').scrollTop = 0;
}
function initRadicals() {
  $('openRadicals').onclick = $('listRadicals').onclick = () => show('radicals');
  $('radicalList').onclick = e => { const b = e.target.closest('[data-radical]'); if (b) openRadical(b.dataset.radical); };
  $('radicalWords').onclick = e => {
    const b = e.target.closest('button');
    if (b?.dataset.detail) openDetail(b.dataset.detail);
    else if (b?.dataset.word) sayWord(byHanzi.get(b.dataset.word));
  };
  $('radicalStart').onclick = () => { $('radical').close(); start(radicalFree, radicalWords); };
  $('radicalClose').onclick = () => $('radical').close();
  $('radical').onclose = stopSound;
}
