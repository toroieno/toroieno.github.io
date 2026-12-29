// Trang chi tiết của từ: Hán Việt, cách dùng, cấu tạo từng chữ, mẹo nhớ và từ liên quan.
// Dữ liệu ở chars.js và grammar.js. File này chỉ khai báo, app.js gọi initDetail().
const CHAR = new Map(CHARS.trim().split('\n').map(line => {
  const [char, hv, viet, parts, tip] = line.split('|');
  return [char, { hv, viet, tip, parts: parts ? parts.split('+') : [] }];
}));
const USAGE = new Map(GRAMMAR.trim().split('\n').map(line => {
  const [word, use, pattern, ex, exPinyin, exMeaning, tip] = line.split('|');
  return [word, { use, pattern, ex, exPinyin, exMeaning, tip }];
}));
// Từ có âm Hán Việt khác với âm chính của từng chữ (chữ nhiều âm), và tên riêng
const HANVIET = {
  爱好: 'ái hiếu', 高兴: 'cao hứng', 因为: 'nhân vị', 为什么: 'vị thậm ma', 为: 'vị', 什么: 'thậm ma', 只: 'chích',
  校长: 'hiệu trưởng', 音乐: 'âm nhạc', 要求: 'yêu cầu', 兴趣: 'hứng thú', 感兴趣: 'cảm hứng thú', 银行: 'ngân hàng', 银行卡: 'ngân hàng tạp',
  假期: 'giá kỳ', 放假: 'phóng giá', 请假: 'thỉnh giá', 休假: 'hưu giá', 相机: 'tướng cơ', 照相: 'chiếu tướng', 几乎: 'cơ hồ', 应该: 'ưng cai',
  为了: 'vị liễu', 干: 'cán', 更: 'cánh', 方便面: 'phương tiện miến',
  中国: 'Trung Quốc', 北京: 'Bắc Kinh', 汉语: 'Hán ngữ', 汉字: 'Hán tự', 中文: 'Trung văn'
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
  冫: 'băng', 广: 'mái hiên', 阝: 'gò đất, thành phố', 攵: 'tay cầm roi', 禾: 'lúa', 贝: 'vỏ sò, tiền', 页: 'cái đầu', 虫: 'côn trùng', 衤: 'áo',
  礻: 'thần', 灬: 'lửa', 扌: 'tay', 巾: 'khăn', 力: 'sức', 田: 'ruộng', 刀: 'dao', 斤: 'rìu', 户: 'cửa', 立: 'đứng', 糸: 'sợi tơ', 矢: 'mũi tên',
  匚: 'hộp', 戈: 'giáo', 欠: 'há miệng', 又: 'bàn tay', 寸: 'tấc', 穴: 'hang', 牙: 'răng', 舌: 'lưỡi', 隹: 'chim', 豕: 'lợn', 止: 'bàn chân',
  冖: 'khăn phủ', 爫: 'bàn tay', 山: 'núi', 毛: 'lông', 酉: 'bình rượu', 夕: 'buổi tối', 厶: 'riêng tư', 耂: 'người già', 示: 'bày ra', 音: 'âm thanh', 勹: 'bao bọc',
  马: 'ngựa', 鸟: 'chim', 羊: 'cừu', 鱼: 'cá', 犬: 'chó', 尸: 'mái nhà, thân người', 弓: 'cây cung', 云: 'mây', 水: 'nước', 斗: 'cái đấu', 舟: 'thuyền',
  皿: 'đồ đựng', 瓦: 'đất nung', 甘: 'ngọt', 革: 'da thuộc', 言: 'lời nói', 爪: 'móng vuốt', 角: 'sừng', 彡: 'râu tóc, nét vẽ', 彐: 'cái chổi', 儿: 'đôi chân',
  人: 'người', 大: 'to', 小: 'nhỏ', 少: 'ít', 白: 'trắng', 衣: 'áo', 林: 'rừng', 厂: 'vách đá', 千: 'nghìn', 里: 'dặm', 井: 'cái giếng', 夂: 'bàn chân'
};
const partName = c => radicalOf(c)?.meaning.split(/[;,]/)[0] || PARTS[c] || '';
const partsOf = info => info.parts.map(p => {
  const sound = p.endsWith('*'), c = sound ? p.slice(0, -1) : p, name = partName(c);
  if (c.length > 1) return `<span>${c}</span>`; // phần không gõ được thành chữ, ghi bằng lời
  return `<span><b class="zh" lang="zh-CN">${c}</b>${[name, sound && 'gợi âm đọc'].filter(Boolean).join(', ')}</span>`;
}).join('<i>+</i>');

// Các từ khác có cùng chữ, ưu tiên cùng cấp HSK. 儿 và 子 ở cuối từ chỉ là hậu tố nên bỏ qua
const RELATED = 8;
const relatedOf = (w, c) => w.hanzi.length > 1 && '儿子'.includes(c) && !w.hanzi.startsWith(c) && w.hanzi !== '儿子' ? []
  : WORDS.filter(x => x !== w && x.hanzi.includes(c)).sort((a, b) => (a.level !== w.level) - (b.level !== w.level)).slice(0, RELATED);

const example = (zh, pinyin, meaning, say) => `<div class="sample"><div><p class="zh" lang="zh-CN">${zh}</p><p>${pinyin}</p><p class="muted">${meaning}</p></div>
  <button class="icon" data-speak="${say}" aria-label="Nghe câu này">${SPEAKER}</button></div>`;
function charBlock(w, c) {
  const info = CHAR.get(c), radicals = RADICALS.filter(r => r.chars.has(c)), words = relatedOf(w, c);
  if (!info) return '';
  return `<details class="char">
    <summary><span class="emblem zh" lang="zh-CN">${c}</span>
      <span class="char-name"><b>${info.hv}</b>${info.viet ? `<span class="muted">${info.viet}</span>` : ''}</span></summary>
    <div class="char-more">
      ${info.parts.length ? `<div><h4>Cấu tạo</h4><p class="parts">${partsOf(info)}</p></div>` : ''}
      <div><h4>Mẹo nhớ</h4><p>${info.tip}</p></div>
      <p class="chips"><button data-write="${c}" aria-label="Xem nét và tập viết chữ ${c}">${icon('pen')}Tập viết</button>${radicals.map(r =>
        `<button data-radical="${r.char}">${icon('layers')}<span>Bộ <span class="zh" lang="zh-CN">${r.char}</span> ${r.name}</span></button>`).join('')}</p>
      ${words.length ? `<div><h4>Từ khác có chữ này</h4><ul class="same">${words.map(x =>
        `<li><button data-detail="${x.hanzi}"><span class="zh" lang="zh-CN">${x.hanzi}</span><span>${x.pinyin}<span class="muted">${x.senses[0] || x.meaning}</span></span></button></li>`).join('')}</ul></div>` : ''}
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
  const state = [w.level === 9 ? 'Từ của chuẩn cũ' : `HSK ${w.level}`, w.topic, c ? (c.level >= KNOWN ? 'Đã thuộc' : `Đang học, ôn lại ${c.due <= today() ? 'hôm nay' : dateText(c.due, { day: 'numeric', month: 'numeric' })}`) : 'Chưa học', isHard(w) && 'Hay sai'].filter(Boolean).join(' · ');
  $('detailBody').innerHTML = `
    <div class="detail-top">${cellsOf(w)}</div>
    <div class="detail-main"><h2 id="detailWord" tabindex="-1">${w.pinyin}</h2>
    <p class="meaning">${w.meaning}</p>
    <p>Hán Việt: <b>${hanVietOf(w)}</b></p>
    <p class="muted">${state.replace('&', '&amp;')}</p>
    <div class="tools trio"><button class="say" data-word="${w.hanzi}">${icon('sound')}Nghe từ</button><button class="say" data-write="${w.hanzi}">${icon('pen')}Cách viết</button><button class="say star" data-star="${w.hanzi}" aria-pressed="${isStar(w)}"><b aria-hidden="true">${isStar(w) ? '★' : '☆'}</b>Đánh dấu</button></div></div>
    ${use ? `<h3>Cách dùng</h3><p>${use.use}</p><p class="pattern">${use.pattern}</p>${example(use.ex, use.exPinyin, use.exMeaning, 'use')}${use.tip ? `<p><b>Lưu ý:</b> ${use.tip}</p>` : ''}` : ''}
    <h3>Ví dụ</h3>${example(w.ex, w.exPinyin, w.exMeaning, 'ex')}
    <h3>${[...w.hanzi].length > 1 ? 'Từng chữ trong từ' : 'Về chữ này'}</h3>
    <p class="muted">Bấm vào chữ để xem cấu tạo, mẹo nhớ và từ liên quan.</p>
    ${[...new Set(w.hanzi)].map(x => charBlock(w, x)).join('')}
    <button class="link" data-report="${w.hanzi}">${icon('flag')}Báo lỗi từ này</button>`;
  $('detailClose').innerHTML = trail.length > 1 ? `${icon('back')}Quay lại` : `${icon('close')}Đóng`;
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
    else if (d.star) { toggleStar(b); if (view === 'list') renderList(); }
    else if (d.write) openStrokes(d.write, d.write === w.hanzi ? '' : `${d.write}: ${CHAR.get(d.write).hv}`);
    else if (d.detail) openDetail(d.detail);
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
