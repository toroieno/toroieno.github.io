// Học theo bộ thủ: các từ HSK 1, 2, 3 có chung một bộ. File này chỉ khai báo, app.js gọi initRadicals().
// Mỗi dòng: bộ | tên | ý nghĩa | các chữ có bộ này. Chỉ chọn bộ dễ nhận ra trong chữ, không phải đủ 214 bộ.
const RADICALS = `
亻|nhân đứng|người|你们他件候作做住休便什体位但健信假借像
口|khẩu|miệng, tiếng nói|吃喝叫唱听告喂吗呢吧啊咖啡哪嘴咱啤响哭
讠|ngôn|lời nói|谢请话读课语说认识谁词试记诉让调讲议该
女|nữ|phụ nữ|好她女妈姐妹奶妻姓始姨婚如
氵|ba chấm thủy|nước|没汉漂洗游泳酒清注海河激活沙法满演澡渴
木|mộc|cây, gỗ|本校条果桌椅杯机样楼李树梯检板极概根末查
日|nhật|mặt trời, thời gian|明昨日星早晚时是晴春旧
月|nguyệt|mặt trăng; trong chữ chỉ cơ thể thì là thịt|月朋期服有望脑能脸脚腿胖脏育
心|tâm|trái tim, suy nghĩ|您想息怎忘意思急感愿总
忄|tâm đứng|trái tim, cảm xúc|忙快懂情慢惯怕怪
辶|sước|đi, di chuyển|边这道还过送进运远近遍迎迟选遇适
足|túc|chân|路跑足踢跳跟
走|tẩu|đi, chạy|起超走趣越
彳|xích|bước chân|得很往
手|thủ (扌)|tay|手拿找打护扫搬担换持接拍提择挺把据
目|mục|mắt|看睡眼睛相直目
见|kiến|nhìn thấy|见视觉
宀|miên|mái nhà|客家宜室完字容实安定害
门|môn|cửa|门问间闻
囗|vi|bao quanh|四国回因图园
土|thổ|đất|块在坐场地坏城境坚
艹|thảo|cây cỏ|茶菜苹药花草蕉蓝节
竹|trúc (⺮)|tre|第笔等笑篮筷箱简算答
饣|thực|đồ ăn|饭饺馆饮饱饿
钅|kim|kim loại|钟钱铁错银锻
纟|mịch|sợi tơ|给经红绿绍练结绩级终
王|ngọc (王)|ngọc quý|现班玩球理环
火|hỏa (灬)|lửa|火点热然灯烧炼照熊
雨|vũ|mưa|雨雪零需
刂|đao đứng|con dao|前到别刻刮刷刚
子|tử|con, trẻ em|子孩学字季李
犭|khuyển|con vật|猫狗
疒|nạch|bệnh|病疼瘦
父|phụ|cha|爸爷
冫|băng|băng, lạnh|冰凉净决凌冷
衤|y|quần áo|衬衫裙被初
石|thạch|đá|碗码矿
车|xa|xe|车辆较轻
力|lực|sức|力加努办动助男
阝|phụ, ấp|gò đất, thành phố|阿邻附阳除邮院那都
禾|hòa|lúa|种秋季香和
攵|phộc|tay cầm roi|收放数故教
米|mễ|gạo|米糕糖料
耳|nhĩ|tai|耳聊聪闻
牛|ngưu|trâu bò|牛物特
页|hiệt|cái đầu|页顾须题
`.trim().split('\n').map(line => {
  const [char, ...vi] = line.split('|'), chars = vi.pop();
  const [name, meaning] = EN && typeof RADICALS_EN !== 'undefined' && RADICALS_EN[char] || vi;
  return { char, name, meaning, chars: new Set(chars) };
});
const radicalOf = char => RADICALS.find(r => r.char === char);
const hasRadical = (w, r) => !!r && w.level !== 9 && [...w.hanzi].some(c => r.chars.has(c));

function renderRadicals() {
  $('radicalList').innerHTML = RADICALS.map(r => {
    const words = WORDS.filter(w => hasRadical(w, r)), known = words.filter(w => card(w)?.level >= KNOWN).length;
    return `<li><button data-radical="${r.char}"><span class="emblem zh" lang="zh-CN">${r.char}</span>
      <b>${r.name}</b><span class="muted">${r.meaning}</span>
      <span class="best">${tr`${words.length} từ${known ? tr`, thuộc ${known}` : ''}`}</span></button></li>`;
  }).join('');
}
let radicalWords = [], radicalFree = false;
function openRadical(char) {
  const r = radicalOf(char);
  radicalWords = WORDS.filter(w => hasRadical(w, r));
  const ready = radicalWords.filter(isDue).length + Math.min(radicalWords.filter(w => !card(w)).length, +store.limit);
  radicalFree = !ready;
  $('radicalChar').textContent = char;
  $('radicalName').textContent = tr`Bộ ${r.name}`;
  $('radicalMeaning').textContent = tr`Ý nghĩa: ${r.meaning}. Chữ có bộ này được tô màu.`;
  $('radicalStart').textContent = ready ? tr`Học ${ready} từ` : tr`Ôn tự do ${radicalWords.length} từ`;
  $('radicalWords').innerHTML = radicalWords.map(w => `<li>
    <button class="open zh" lang="zh-CN" data-detail="${w.hanzi}">${[...w.hanzi].map(c => r.chars.has(c) ? `<mark>${c}</mark>` : c).join('')}<span class="sr" lang="${LANG}"> ${tr('xem chi tiết')}</span></button>
    <div>${w.pinyin}<div class="muted">${w.meaning}</div></div>
    <button class="icon" data-word="${w.hanzi}" aria-label="${tr`Nghe ${w.pinyin}`}">${SPEAKER}</button></li>`).join('');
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
