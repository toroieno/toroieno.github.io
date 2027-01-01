// Trang chi tiết của từ: Hán Việt, cách dùng, cấu tạo từng chữ, mẹo nhớ và từ liên quan.
// Dữ liệu ở chars.js và grammar.js. File này chỉ khai báo, app.js gọi initDetail().
// Tiếng Anh: chars.js được thay bằng en/chars.js (chữ | nghĩa | mẹo nhớ | cấu tạo nếu khác), không có âm Hán Việt
const rowsOf = text => new Map(text.trim().split('\n').map(line => { const [key, ...rest] = line.trim().split('|'); return [key, rest]; }));
const CHARS_IN_EN = rowsOf(EN && typeof CHARS_EN !== 'undefined' ? CHARS_EN : ''), GRAMMAR_IN_EN = rowsOf(EN && typeof GRAMMAR_EN !== 'undefined' ? GRAMMAR_EN : '');
const CHAR = new Map(CHARS.trim().split('\n').map(line => {
  const [char, hv, viet, parts, tip] = line.split('|'), [gloss, tipEn, partsEn] = CHARS_IN_EN.get(char) || [], made = partsEn || parts;
  return [char, { hv, viet: gloss ? '' : viet, gloss, tip: tipEn || tip, parts: made ? made.split('+') : [] }];
}));
const USAGE = new Map(GRAMMAR.trim().split('\n').map(line => {
  const [word, use, pattern, ex, exPinyin, exMeaning, tip] = line.split('|');
  const en = GRAMMAR_IN_EN.get(word);
  return [word, en ? { use: en[0], pattern: en[1], ex, exPinyin, exMeaning: en[2], tip: en[3] } : { use, pattern, ex, exPinyin, exMeaning, tip }];
}));
// Từ có âm Hán Việt khác với âm chính của từng chữ (chữ nhiều âm), và tên riêng
const HANVIET = {
  爱好: 'ái hiếu', 高兴: 'cao hứng', 因为: 'nhân vị', 为什么: 'vị thậm ma', 为: 'vị', 什么: 'thậm ma', 只: 'chích',
  校长: 'hiệu trưởng', 音乐: 'âm nhạc', 要求: 'yêu cầu', 兴趣: 'hứng thú', 感兴趣: 'cảm hứng thú', 银行: 'ngân hàng', 银行卡: 'ngân hàng tạp',
  假期: 'giá kỳ', 放假: 'phóng giá', 请假: 'thỉnh giá', 休假: 'hưu giá', 相机: 'tướng cơ', 照相: 'chiếu tướng', 几乎: 'cơ hồ', 应该: 'ưng cai',
  嫦娥: 'Thường Nga', 干将莫邪: 'Can Tương Mạc Tà', 司马懿: 'Tư Mã Ý', 司空震: 'Tư Không Chấn', 大司命: 'Đại Tư Mệnh', 少司缘: 'Thiếu Tư Duyên',
  貂蝉: 'Điêu Thuyền', 诸葛亮: 'Gia Cát Lượng', 卡芬妮: 'Ca Phân Ni', 暃: 'phi', 将进酒: 'Tương Tiến Tửu', 为了: 'vị liễu', 干: 'cán', 更: 'cánh', 方便面: 'phương tiện miến',
  越南: 'Việt Nam', 泰国: 'Thái Quốc', 日本: 'Nhật Bản', 韩国: 'Hàn Quốc', 美国: 'Mỹ Quốc', 英国: 'Anh Quốc', 法国: 'Pháp Quốc', 德国: 'Đức Quốc',
  俄罗斯: 'Nga La Tư', 新加坡: 'Tân Gia Ba', 马来西亚: 'Mã Lai Tây Á', 澳大利亚: 'Úc Đại Lợi Á', 中国: 'Trung Quốc', 北京: 'Bắc Kinh', 西安: 'Tây An', 汉语: 'Hán ngữ', 汉字: 'Hán tự', 中文: 'Trung văn'
};
const hanVietOf = w => HANVIET[w.hanzi] || [...w.hanzi].map(c => CHAR.get(c)?.hv.replace(/ \(.*/, '') || c).join(' ');

// Tìm theo âm Hán Việt. Gõ có dấu thì phải đúng dấu, gõ không dấu thì bỏ qua dấu.
// Dấu thanh được đưa về cuối âm để "hòa" và "hoà", "kỳ" và "kì" là một.
const TONES_VI = /[\u0300\u0301\u0303\u0309\u0323]/g;
const vietKey = s => s.toLowerCase().normalize('NFD').split(/\s+/).map(x =>
  x.replace(TONES_VI, '').replace(/y$/, 'i') + (x.match(TONES_VI) || []).join('')).join(' ');
function matchHanViet(text) {
  const s = text.trim().toLowerCase();
  if (s.length < 2) return () => false;
  const key = plain(s) === s ? plain : vietKey;
  return w => ` ${key(hanVietOf(w))}`.includes(` ${key(s)}`);
}

// Tên các phần hay gặp mà không có trong radicals.js
const PARTS = {
  冫: tr('băng'), 广: tr('mái hiên'), 阝: tr('gò đất, thành phố'), 攵: tr('tay cầm roi'), 禾: tr('lúa'), 贝: tr('vỏ sò, tiền'), 页: tr('cái đầu'), 虫: tr('côn trùng'), 衤: tr('áo'),
  礻: tr('thần'), 灬: tr('lửa'), 扌: 'tay', 巾: tr('khăn'), 力: tr('sức'), 田: tr('ruộng'), 刀: 'dao', 斤: tr('rìu'), 户: tr('cửa'), 立: tr('đứng'), 糸: tr('sợi tơ'), 矢: tr('mũi tên'),
  匚: tr('hộp'), 戈: tr('giáo'), 欠: tr('há miệng'), 又: tr('bàn tay'), 寸: tr('tấc'), 穴: 'hang', 牙: tr('răng'), 舌: tr('lưỡi'), 隹: 'chim', 豕: tr('lợn'), 止: tr('bàn chân'),
  冖: tr('khăn phủ'), 爫: tr('bàn tay'), 山: tr('núi'), 毛: tr('lông'), 酉: tr('bình rượu'), 夕: tr('buổi tối'), 厶: tr('riêng tư'), 耂: tr('người già'), 示: tr('bày ra'), 音: tr('âm thanh'), 勹: tr('bao bọc'),
  马: tr('ngựa'), 鸟: 'chim', 羊: tr('cừu'), 鱼: tr('cá'), 犬: tr('chó'), 尸: tr('mái nhà, thân người'), 弓: tr('cây cung'), 云: tr('mây'), 水: tr('nước'), 斗: tr('cái đấu'), 舟: tr('thuyền'),
  皿: tr('đồ đựng'), 瓦: tr('đất nung'), 甘: tr('ngọt'), 革: tr('da thuộc'), 言: tr('lời nói'), 爪: tr('móng vuốt'), 角: tr('sừng'), 彡: tr('râu tóc, nét vẽ'), 彐: tr('cái chổi'), 儿: tr('đôi chân'),
  人: tr('người'), 大: 'to', 小: tr('nhỏ'), 少: tr('ít'), 白: tr('trắng'), 衣: tr('áo'), 林: tr('rừng'), 厂: tr('vách đá'), 千: tr('nghìn'), 里: tr('dặm'), 井: tr('cái giếng'), 夂: tr('bàn chân')
};
const partName = c => radicalOf(c)?.[EN ? 'name' : 'meaning'].split(/[;,]/)[0] || PARTS[c] || '';
const partsOf = info => info.parts.map(p => {
  const sound = p.endsWith('*'), c = sound ? p.slice(0, -1) : p, name = partName(c);
  if (c.length > 1) return `<span>${c}</span>`; // phần không gõ được thành chữ, ghi bằng lời
  return `<span><b class="zh" lang="zh-CN">${c}</b>${[name, sound && tr('gợi âm đọc')].filter(Boolean).join(', ')}</span>`;
}).join('<i>+</i>');

// Các từ khác có cùng chữ, ưu tiên cùng cấp HSK. 儿 và 子 ở cuối từ chỉ là hậu tố nên bỏ qua
const RELATED = 8;
const relatedOf = (w, c) => w.hanzi.length > 1 && '儿子'.includes(c) && !w.hanzi.startsWith(c) && w.hanzi !== '儿子' ? []
  : WORDS.filter(x => x !== w && x.hanzi.includes(c)).sort((a, b) => (a.level !== w.level) - (b.level !== w.level)).slice(0, RELATED);

const example = (zh, pinyin, meaning, say) => `<div class="sample"><div><p class="zh" lang="zh-CN">${zh}</p><p>${pinyin}</p><p class="muted">${meaning}</p></div>
  <button class="icon" data-speak="${say}" aria-label="${tr('Nghe câu này')}">${SPEAKER}</button></div>`;
function charBlock(w, c) {
  const info = CHAR.get(c), radicals = RADICALS.filter(r => r.chars.has(c)), words = relatedOf(w, c);
  if (!info) return '';
  return `<details class="char">
    <summary><span class="emblem zh" lang="zh-CN">${c}</span>
      <span class="char-name"><b>${info.gloss || info.hv}</b>${info.viet ? `<span class="muted">${info.viet}</span>` : ''}</span></summary>
    <div class="char-more">
      ${info.parts.length ? `<div><h4>${tr('Cấu tạo')}</h4><p class="parts">${partsOf(info)}</p></div>` : ''}
      ${info.tip ? `<div><h4>${tr('Mẹo nhớ')}</h4><p>${info.tip}</p></div>` : ''}
      <p class="chips"><button data-write="${c}" aria-label="${tr`Xem nét và tập viết chữ ${c}`}">${icon('pen')}${tr('Tập viết')}</button>${radicals.map(r =>
        `<button data-radical="${r.char}">${icon('layers')}<span>${tr('Bộ')} <span class="zh" lang="zh-CN">${r.char}</span> ${r.name}</span></button>`).join('')}</p>
      ${words.length ? `<div><h4>${tr('Từ khác có chữ này')}</h4><ul class="same">${words.map(x =>
        `<li><button data-detail="${x.hanzi}"><span class="zh" lang="zh-CN">${x.hanzi}</span><span>${x.pinyin} ${levelTag(x)}<span class="muted">${x.senses[0] || x.meaning}</span></span></button></li>`).join('')}</ul></div>` : ''}
    </div>
  </details>`;
}

let trail = []; // các từ đã xem trong lần mở này, từ đang xem nằm cuối
function openDetail(hanzi) {
  if (!$('detail').open) { trail = []; $('detail').showModal(); }
  if (trail.at(-1) !== hanzi) trail.push(hanzi);
  renderDetail();
}
function detailBack() {
  trail.pop();
  if (trail.length) renderDetail();
  else $('detail').close();
}
function renderDetail() {
  stopSound();
  const w = byHanzi.get(trail.at(-1)), c = card(w), use = USAGE.get(w.hanzi);
  const state = [tr(w.topic), c ? (c.level >= KNOWN ? tr('Đã thuộc') : tr`Đang học, ôn lại ${c.due <= today() ? tr('hôm nay') : dateText(c.due, { day: 'numeric', month: 'numeric' })}`) : tr('Chưa học'), isHard(w) && tr('Hay sai')].filter(Boolean).join(' · ');
  $('detailBody').innerHTML = `
    <div class="detail-top">${cellsOf(w)}</div>
    <div class="detail-main"><h2 id="detailWord" tabindex="-1">${w.pinyin}</h2>
    <p class="meaning">${w.meaning}</p>
    ${EN ? '' : `<p>Hán Việt: <b>${hanVietOf(w)}</b></p>`}
    <p class="muted">${levelTag(w)} ${state.replace('&', '&amp;')}</p>
    <div class="tools trio"><button class="say" data-word="${w.hanzi}">${icon('sound')}${tr('Nghe từ')}</button><button class="say" data-write="${w.hanzi}">${icon('pen')}${tr('Cách viết')}</button><button class="say star" data-star="${w.hanzi}" aria-pressed="${isStar(w)}"><b aria-hidden="true">${isStar(w) ? '★' : '☆'}</b>${tr('Đánh dấu')}</button></div></div>
    ${use ? `<h3>${tr('Cách dùng')}</h3><p>${use.use}</p><p class="pattern">${use.pattern}</p>${example(use.ex, use.exPinyin, use.exMeaning, 'use')}${use.tip ? `<p><b>${tr('Lưu ý:')}</b> ${use.tip}</p>` : ''}` : ''}
    <h3>${tr('Ví dụ')}</h3>${example(w.ex, w.exPinyin, w.exMeaning, 'ex')}
    ${detailFrames(w)}
    <h3>${[...w.hanzi].length > 1 ? tr('Từng chữ trong từ') : tr('Về chữ này')}</h3>
    <p class="muted">${tr('Bấm vào chữ để xem cấu tạo, mẹo nhớ và từ liên quan.')}</p>
    ${[...new Set(w.hanzi)].map(x => charBlock(w, x)).join('')}
    <button class="link" data-report="${w.hanzi}">${icon('flag')}${tr('Báo lỗi từ này')}</button>`;
  $('detailClose').innerHTML = trail.length > 1 ? `${icon('back')}${tr('Quay lại')}` : `${icon('close')}${tr('Đóng')}`;
  $('detailLearn').hidden = view === 'study'; // đang học dở thì không cắt ngang
  $('detailBody').scrollTop = 0;
  $('detailWord').focus({ preventScroll: true });
}
function initDetail() {
  $('detailBody').onclick = e => {
    const b = e.target.closest('button'), d = b?.dataset, w = byHanzi.get(trail.at(-1));
    if (!b) return;
    if (d.word) sayWord(w);
    else if (d.speak) { stopSound(); speak(d.speak === 'ex' ? w.ex : USAGE.get(w.hanzi).ex); }
    else if (d.star) { toggleStar(b); if (view === 'list') renderList(true); }
    else if (d.write) openStrokes(d.write, d.write === w.hanzi ? '' : `${d.write}: ${CHAR.get(d.write).gloss || CHAR.get(d.write).hv}`);
    else if (d.detail) openDetail(d.detail);
    else if (d.frame) { $('detail').close(); openFrame(d.frame); }
    else if (d.report) openFeedback(d.report);
    else if (d.radical) { $('detail').close(); openRadical(d.radical); }
  };
  // Phím Esc cũng quay lại từ trước, giống nút bấm
  $('detail').oncancel = e => { if (trail.length > 1) { e.preventDefault(); detailBack(); } };
  $('detailClose').onclick = detailBack;
  $('detailLearn').onclick = () => {
    const w = byHanzi.get(trail.at(-1));
    document.querySelectorAll('dialog[open]').forEach(d => d.close());
    start(true, [w]);
  };
  $('detail').onclose = stopSound;
}
