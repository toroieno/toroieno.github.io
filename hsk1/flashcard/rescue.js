// Câu cứu nguy: các câu cần khi không hiểu, cần giúp hoặc gặp việc gấp. Bấm vào câu để hiện chữ to cho người khác xem và nghe đọc.
// Mỗi dòng: chữ Hán (các từ cách nhau bằng dấu cách) | tiếng Việt | tiếng Anh. Từ không có trong words*.js thì khai ở TALK_WORDS, dùng chung với mine.js và scenes.js.
// Sửa xong gõ rescueErrors() trong Console, kết quả rỗng là đúng. File này chỉ khai báo, app.js gọi initRescue().
const TALK_WORDS = `小明|Xiǎomíng|Tiểu Minh
小红|Xiǎohóng|Tiểu Hồng
没|méi|không, chưa
师傅|shīfu|bác tài
付款|fùkuǎn|trả tiền
英语|Yīngyǔ|tiếng Anh
警察|jǐngchá|cảnh sát
迷路|mílù|lạc đường
救命|jiùmìng|cứu tôi với
不见|bújiàn|mất, không thấy
越南|Yuènán|Việt Nam
美国|Měiguó|Mỹ
英国|Yīngguó|Anh
日本|Rìběn|Nhật Bản
韩国|Hánguó|Hàn Quốc
河内|Hénèi|Hà Nội
胡志明市|Húzhìmíng Shì|TP. Hồ Chí Minh
岘港|Xiàngǎng|Đà Nẵng
海防|Hǎifáng|Hải Phòng
芹苴|Qínjū|Cần Thơ
顺化|Shùnhuà|Huế
上海|Shànghǎi|Thượng Hải
北京|Běijīng|Bắc Kinh
工程师|gōngchéngshī|kỹ sư
牛肉|niúròu|thịt bò
辣|là|cay
辣椒|làjiāo|ớt
杯|bēi|cốc, ly
买单|mǎidān|tính tiền
订|dìng|đặt trước
早点儿|zǎodiǎnr|sớm một chút
肚子|dùzi|bụng
过敏|guòmǐn|dị ứng
靠窗|kàochuāng|cạnh cửa sổ
过道|guòdào|lối đi
登机牌|dēngjīpái|thẻ lên máy bay
登机口|dēngjīkǒu|cửa lên máy bay
一路平安|yílù píng'ān|lên đường bình an`;
const RESCUE = [
  { name: ['Khi không hiểu', 'When you do not understand'], lines: `我 听 不 懂。|Tôi nghe không hiểu.|I do not understand.
请 再 说 一 遍。|Xin nói lại một lần nữa.|Please say it again.
请 说 慢 一点儿。|Xin nói chậm một chút.|Please speak more slowly.
请 写 一下。|Xin viết ra giúp tôi.|Please write it down.
我 会 说 一点儿 中文。|Tôi biết nói một chút tiếng Trung.|I speak a little Chinese.
你 会 说 英语 吗？|Bạn có biết nói tiếng Anh không?|Do you speak English?` },
  { name: ['Hỏi về từ', 'Asking about words'], lines: `这个 用 中文 怎么 说？|Cái này tiếng Trung nói thế nào?|How do you say this in Chinese?
这个 字 怎么 读？|Chữ này đọc thế nào?|How do you read this character?
这 是 什么 意思？|Cái này nghĩa là gì?|What does this mean?` },
  { name: ['Nhờ giúp', 'Asking for help'], lines: `你 可以 帮 我 吗？|Bạn giúp tôi được không?|Can you help me?
请问， 洗手间 在 哪儿？|Xin hỏi, nhà vệ sinh ở đâu?|Excuse me, where is the toilet?
我 想 去 这个 地方。|Tôi muốn đến chỗ này.|I want to go to this place.
我 迷路 了。|Tôi bị lạc đường rồi.|I am lost.
请 等 一下。|Xin đợi một chút.|Please wait a moment.
太 贵 了， 便宜 一点儿 吧。|Đắt quá, bớt một chút đi.|Too expensive. A bit cheaper, please.` },
  { name: ['Việc gấp', 'Emergencies'], urgent: true, lines: `救命！|Cứu tôi với!|Help!
我 不 舒服。|Tôi thấy không khỏe.|I do not feel well.
我 要 去 医院。|Tôi cần đi bệnh viện.|I need to go to the hospital.
请 帮 我 叫 警察。|Xin gọi cảnh sát giúp tôi.|Please call the police for me.
我 的 手机 不见 了。|Điện thoại của tôi bị mất rồi.|My phone is missing.` },
  { name: ['Lịch sự', 'Being polite'], lines: `不好意思。|Xin lỗi, làm phiền bạn.|Excuse me. Sorry.
谢谢 你 帮 我。|Cảm ơn bạn đã giúp tôi.|Thank you for helping me.
不 用 了， 谢谢。|Không cần đâu, cảm ơn.|No, thank you.` }
];
const talkTokens = text => tokens({ id: 'talk', extra: TALK_WORDS }, text);
// Một câu để nghe và nói theo: {text, pinyin, meaning, clips}. clips: bản thu dự phòng khi máy không có giọng tiếng Trung
function talkItem(list, meaning) {
  return { text: textOf(list), pinyin: sentence(list.map(t => t.pinyin + ({ '，': ',', '、': ',', '。': '.', '！': '!', '？': '?' }[t.after] || '')).join(' ').replace(/[.!?]$/, '').replace(/([.!?] )(.)/g, (_, end, c) => end + c.toUpperCase())), meaning, clips: clipsFor(list) };
}
const rescueItems = RESCUE.map(g => g.lines.split('\n').map(line => { const [zh, vi, en] = line.split('|'); return talkItem(talkTokens(zh), EN ? en : vi); }));
const rescueErrors = () => RESCUE.flatMap(g => g.lines.split('\n').flatMap(line => line.split('|').length === 3 ? talkTokens(line.split('|')[0]).filter(t => !t.word).map(t => t.hanzi) : [line]));

function renderRescue() {
  $('rescueList').innerHTML = RESCUE.map((g, k) => `<h3>${local(g.name)}</h3>${g.urgent ? `<p class="muted">${tr('Ở Trung Quốc đại lục: gọi 110 gặp cảnh sát, 120 gọi cấp cứu, 119 báo cháy.')}</p>` : ''}
    <ul class="phrases">${rescueItems[k].map((x, i) => `<li><button data-big="${k}-${i}"><span class="zh" lang="zh-CN">${x.text}</span><span>${x.meaning}</span></button>
      <button class="icon" data-hear="${k}-${i}" aria-label="${tr`Nghe: ${x.meaning}`}">${SPEAKER}</button></li>`).join('')}</ul>`).join('');
}
function initRescue() {
  const at = key => { const [k, i] = key.split('-'); return rescueItems[k][i]; };
  let shown = null;
  $('rescueTalk').onclick = () => startTalk(rescueItems.flat(), 'rescue', tr('Câu cứu nguy'));
  $('rescueList').onclick = e => {
    const d = e.target.closest('button')?.dataset;
    if (d?.hear) sayItem(at(d.hear));
    if (!d?.big) return;
    shown = at(d.big);
    $('bigZh').textContent = shown.text;
    $('bigPinyin').textContent = shown.pinyin;
    $('bigVi').textContent = shown.meaning;
    $('big').showModal();
    sayItem(shown);
  };
  $('bigSay').onclick = () => sayItem(shown);
  $('bigSlow').onclick = () => sayItem(shown, true);
  $('bigClose').onclick = () => $('big').close();
  $('big').addEventListener('close', stopSound);
}
