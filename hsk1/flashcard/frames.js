// Khung câu cho phần Tập đặt câu (compose.js). Chỉ dùng từ HSK 1 và vài từ thêm ở FRAME_NAMES.
// Bản tiếng Anh nằm ngay cạnh bản tiếng Việt: name, use, miss là [tiếng Việt, tiếng Anh].
// form: mẫu câu, các từ cách nhau bằng dấu cách, {s} là chỗ thay từ. Từ dòng thứ hai trở đi là các cách xếp khác cũng đúng.
// slots: từ để thay, mỗi dòng: chữ Hán | tiếng Việt | tiếng Anh. Mọi cách ghép giữa các ô đều phải có nghĩa.
// Trong tiếng Anh, [want|wants|want] là dạng đi với I / he, she / we, you, they.
// asks: tình huống | tiếng Anh | câu cần nói | tiếng Anh | các đáp án, cách nhau bằng " / ". Đáp án đầu là đáp án chính.
// trap: một từ thừa hay bị dùng nhầm, trộn vào các ô chữ. Không được tạo ra một câu đúng khác với nghĩa đã cho.
// id và thứ tự các dòng asks là khóa lưu tiến độ: thêm câu mới thì thêm vào cuối.
// Sửa xong gõ frameErrors() trong Console, kết quả rỗng là đúng.
const FRAME_NAMES = `小明|Xiǎomíng|Tiểu Minh
小红|Xiǎohóng|Tiểu Hồng
二十|èrshí|hai mươi
没|méi|không, chưa`;
const FRAME_GROUPS = { me: ['Giới thiệu', 'About you'], buy: ['Mua bán, ăn uống', 'Shopping and food'], go: ['Đi lại, nơi chốn', 'Places and travel'], time: ['Thời gian', 'Time'], ask: ['Khả năng, nhờ và xin phép', 'Ability, requests, permission'], chat: ['Nhận xét, trò chuyện', 'Opinions and small talk'] };
const FRAME_SLOTS = { s: ['Ai', 'Who'], n: ['Cái gì', 'What'], a: ['Làm gì', 'Do what'], p: ['Nơi chốn', 'Place'], t: ['Khi nào', 'When'], v: ['Đi bằng gì', 'By what'], o: ['Người kia', 'Other person'], x: ['Thế nào', 'How'], c: ['Ý kiến', 'Opinion'], d: ['Ngày', 'Day'], w: ['Ngày nào', 'Which day'], y: ['Số tuổi', 'Age'], j: ['Nghề, nước', 'Job, country'], m: ['Tên', 'Name'] };
const WHO = `我|tôi|I
他|anh ấy|he
她|cô ấy|she
我们|chúng tôi|we
我 妈妈|mẹ tôi|my mother
我 朋友|bạn tôi|my friend`;
const ONE = `我|tôi|I
他|anh ấy|he
她|cô ấy|she
我 朋友|bạn tôi|my friend`;
const FRAMES = [
  // ---------- Giới thiệu ----------
  { id: 'be', group: 'me', char: '是', name: ['Là ai, làm nghề gì', 'Who someone is'], form: ['{s} 是 {j}'], vi: '{s} là {j}', en: '{s} [am|is|are] {j}', trap: '很',
    slots: { s: ONE, j: '老师|giáo viên|a teacher\n医生|bác sĩ|a doctor\n大学生|sinh viên|a university student\n中国 人|người Trung Quốc|Chinese' },
    use: ['是 nối hai danh từ: người này là ai, làm nghề gì, là người nước nào.', '是 links two nouns: who someone is, their job or nationality.'],
    miss: ['Trước tính từ không dùng 是. "Tôi rất bận" là 我很忙, không phải 我是忙.', 'Do not use 是 before an adjective. "I am busy" is 我很忙, not 我是忙.'],
    asks: `Bạn mới gặp một người. Hãy nói mình là sinh viên.|You have just met someone. Say you are a university student.|Tôi là sinh viên.|I am a university student.|我 是 大学生
Bạn nghĩ người ngồi cạnh là bác sĩ. Hãy hỏi cho chắc.|You think the person next to you is a doctor. Ask to make sure.|Bạn là bác sĩ à?|Are you a doctor?|你 是 医生 吗 / 你 是 不 是 医生
Có người hỏi về anh bạn đi cùng bạn. Hãy nói anh ấy là người Trung Quốc.|Someone asks about the man with you. Say he is Chinese.|Anh ấy là người Trung Quốc.|He is Chinese.|他 是 中国 人` },
  { id: 'name', group: 'me', char: '叫', name: ['Tên là gì', 'Names'], form: ['{s} 叫 {m}'], vi: '{s} tên là {m}', en: '{s} [am|is|are] called {m}', trap: '是',
    slots: { s: ONE, m: '小明|Tiểu Minh|Xiaoming\n小红|Tiểu Hồng|Xiaohong' },
    use: ['Nói tên thì dùng 叫, ngay sau đó là tên.', 'Use 叫 followed directly by the name.'],
    miss: ['Hỏi tên là 你叫什么名字？ Đã có 什么 thì không thêm 吗.', 'To ask a name, say 你叫什么名字？ With 什么 you do not add 吗.'],
    asks: `Bạn vừa quen một người bạn mới. Hãy hỏi tên.|You have just met a new friend. Ask their name.|Bạn tên là gì?|What is your name?|你 叫 什么 名字 / 你 叫 什么
Bạn muốn biết tên của cô gái đằng kia. Hãy hỏi bạn mình.|You want to know the name of the girl over there. Ask your friend.|Cô ấy tên là gì?|What is her name?|她 叫 什么 名字 / 她 叫 什么 / 她 的 名字 叫 什么 / 她 的 名字 是 什么
Hãy giới thiệu em trai của bạn, tên là Tiểu Minh.|Introduce your younger brother, called Xiaoming.|Em trai tôi tên là Tiểu Minh.|My younger brother is called Xiaoming.|我 弟弟 叫 小明 / 我 的 弟弟 叫 小明` },
  { id: 'age', group: 'me', char: '岁', name: ['Bao nhiêu tuổi', 'Age'], form: ['{s} 今年 {y} 岁', '今年 {s} {y} 岁'], vi: 'năm nay {s} {y} tuổi', en: '{s} [am|is|are] {y} years old this year', trap: '很',
    slots: { s: '我|tôi|I\n他|anh ấy|he\n她|cô ấy|she\n我 弟弟|em trai tôi|my younger brother\n我 妹妹|em gái tôi|my younger sister', y: '九|chín|nine\n十|mười|ten\n二十|hai mươi|twenty' },
    use: ['Nói tuổi: người + (今年) + số + 岁, không cần động từ.', 'To say an age: person + (今年) + number + 岁, with no verb.'],
    miss: ['几岁 dùng để hỏi trẻ em. Hỏi người lớn thì dùng 多大.', 'Use 几岁 for children. For adults, ask 多大.'],
    asks: `Bạn gặp một em bé. Hãy hỏi em mấy tuổi.|You meet a small child. Ask how old they are.|Em mấy tuổi?|How old are you?|你 几 岁 / 你 今年 几 岁 / 今年 你 几 岁 / 你 几 岁 了 / 你 今年 几 岁 了
Bạn muốn biết tuổi của một người bạn mới, là người lớn. Hãy hỏi.|You want to know the age of a new friend, an adult. Ask.|Năm nay bạn bao nhiêu tuổi?|How old are you this year?|你 今年 多 大 / 今年 你 多 大 / 你 多 大 / 你 今年 多 大 了 / 你 多 大 了
Có người hỏi về con gái bạn. Hãy nói bé năm tuổi.|Someone asks about your daughter. Say she is five.|Con gái tôi năm tuổi.|My daughter is five.|我 女儿 五 岁 / 我 女儿 今年 五 岁 / 我 的 女儿 五 岁 / 我 的 女儿 今年 五 岁 / 我 女儿 五 岁 了` },
  { id: 'own', group: 'me', char: '的', name: ['Của ai', 'Whose it is'], form: ['这 是 {s} 的 {n}'], vi: 'đây là {n} của {s}', en: 'this is {s} {n}', trap: '在',
    slots: { s: '我|tôi|my\n他|anh ấy|his\n老师|giáo viên|the teacher\'s\n我 朋友|bạn tôi|my friend\'s', n: '手机|điện thoại|phone\n书|quyển sách|book\n杯子|cái cốc|cup\n电脑|máy tính|computer' },
    use: ['Người sở hữu + 的 + đồ vật. Thứ tự ngược với tiếng Việt.', 'Owner + 的 + thing, like "my friend\'s book".'],
    miss: ['"Sách của tôi" là 我的书, không phải 书的我. Với người thân có thể bỏ 的: 我妈妈.', '"My book" is 我的书. With close family you can drop 的: 我妈妈.'],
    asks: `Bạn thấy một chiếc điện thoại trên ghế. Hãy hỏi người bên cạnh có phải của họ không.|You see a phone on a chair. Ask the person next to you if it is theirs.|Đây là điện thoại của bạn à?|Is this your phone?|这 是 你 的 手机 吗 / 这个 手机 是 你 的 吗 / 这 是 不 是 你 的 手机
Có một cái cốc trên bàn. Hãy hỏi đây là cốc của ai.|There is a cup on the table. Ask whose cup this is.|Đây là cốc của ai?|Whose cup is this?|这 是 谁 的 杯子 / 这个 杯子 是 谁 的
Bạn cho bạn bè xem ảnh. Hãy chỉ và nói đây là mẹ mình.|You show friends a photo. Point and say this is your mother.|Đây là mẹ tôi.|This is my mother.|这 是 我 妈妈 / 这 是 我 的 妈妈` },
  { id: 'have', group: 'me', char: '有', name: ['Có và không có', 'Having something'], form: ['{s} 有 {n}'], vi: '{s} có {n}', en: '{s} [have|has|have] {n}', trap: '不',
    slots: { s: ONE, n: '一 个 姐姐|một chị gái|an older sister\n两 个 弟弟|hai em trai|two younger brothers\n一 只 猫|một con mèo|a cat\n很 多 书|rất nhiều sách|a lot of books' },
    use: ['有 là "có". Đếm người hoặc vật thì cần lượng từ: 一个姐姐, 一只猫.', '有 means "to have". Counting needs a measure word: 一个姐姐, 一只猫.'],
    miss: ['"Không có" là 没有, không bao giờ nói 不有.', '"Do not have" is 没有, never 不有.'],
    asks: `Hãy hỏi người bạn mới có chị gái không.|Ask your new friend if they have an older sister.|Bạn có chị gái không?|Do you have an older sister?|你 有 姐姐 吗 / 你 有 没有 姐姐
Bạn được hỏi về gia đình. Hãy nói nhà mình có bốn người.|You are asked about your family. Say there are four people.|Nhà tôi có bốn người.|There are four people in my family.|我 家 有 四 口 人 / 我 家 有 四 个 人 / 我们 家 有 四 口 人 / 我们 家 有 四 个 人
Bạn được rủ đi chơi nhưng quá bận. Hãy nói mình không có thời gian.|You are invited out but too busy. Say you have no time.|Tôi không có thời gian.|I do not have time.|我 没有 时间 / 我 没 有 时间` },
  // ---------- Mua bán, ăn uống ----------
  { id: 'want', group: 'buy', char: '想', name: ['Muốn làm gì', 'Wanting to do something'], form: ['{s} 想 {a}'], vi: '{s} muốn {a}', en: '{s} [want|wants|want] to {a}', trap: '是',
    slots: { s: WHO, a: '喝 茶|uống trà|drink tea\n喝 水|uống nước|drink water\n吃 饺子|ăn sủi cảo|eat dumplings\n买 衣服|mua quần áo|buy clothes\n看 电影|xem phim|watch a film\n回 家|về nhà|go home' },
    use: ['想 + động từ: muốn làm việc gì. Lời nói nhẹ nhàng, lịch sự hơn 要.', '想 + verb: would like to do something. It sounds softer than 要.'],
    miss: ['Phủ định đặt 不 trước 想: 我不想去. Đã có 什么 thì bỏ 吗: 你想吃什么？', 'Put 不 before 想: 我不想去. With 什么, drop 吗: 你想吃什么？'],
    asks: `Bạn và một người bạn vào quán. Hãy hỏi bạn ấy muốn ăn gì.|You and a friend go to a restaurant. Ask what they want to eat.|Bạn muốn ăn gì?|What do you want to eat?|你 想 吃 什么 / 你 要 吃 什么
Trời nóng và bạn khát. Hãy nói mình muốn uống nước.|It is hot and you are thirsty. Say you want to drink water.|Tôi muốn uống nước.|I want to drink water.|我 想 喝 水 / 我 要 喝 水
Bạn được rủ xem phim nhưng không muốn. Hãy từ chối.|You are invited to watch a film but do not want to. Say no.|Tôi không muốn xem phim.|I do not want to watch a film.|我 不 想 看 电影 / 我 不 想 去 看 电影` },
  { id: 'order', group: 'buy', char: '要', name: ['Gọi món, chọn đồ', 'Ordering and choosing'], form: ['{s} 要 {n}'], vi: '{s} lấy {n}', en: '{s} would like {n}', trap: '二',
    slots: { s: '我|tôi|I\n我们|chúng tôi|we', n: '两 个 包子|hai cái bánh bao|two steamed buns\n三 个 苹果|ba quả táo|three apples\n一 个 面包|một cái bánh mì|one bread roll\n两 个 菜|hai món|two dishes\n这个|cái này|this one' },
    use: ['要 + số + lượng từ + món. Dùng khi gọi món hoặc mua hàng.', '要 + number + measure word + item. Use it to order food or buy things.'],
    miss: ['Đếm đồ vật thì "hai" là 两, không phải 二: 两个包子.', 'When counting things, "two" is 两, not 二: 两个包子.'],
    asks: `Bạn ở quán ăn sáng. Hãy gọi hai cái bánh bao.|You are at a breakfast shop. Order two steamed buns.|Tôi lấy hai cái bánh bao.|I would like two steamed buns.|我 要 两 个 包子 / 两 个 包子 / 请 给 我 两 个 包子 / 给 我 两 个 包子 / 我 想 要 两 个 包子 / 我 要 买 两 个 包子 / 我 想 买 两 个 包子
Bạn chỉ vào một món đồ trong cửa hàng. Hãy nói mình lấy cái này.|You point at something in a shop. Say you will take this one.|Tôi lấy cái này.|I will take this one.|我 要 这个 / 我 想 要 这个 / 我 要 买 这个 / 我 买 这个 / 我 想 买 这个
Người bán mời mua hoa quả. Hãy nói bạn không lấy hoa quả.|The seller offers you fruit. Say you do not want any.|Tôi không lấy hoa quả.|I do not want fruit.|我 不要 水果 / 不要 水果 / 我 不 想 要 水果 / 我 不 买 水果 / 我 不 想 买 水果` },
  { id: 'price', group: 'buy', char: '钱', name: ['Hỏi giá', 'Asking the price'], form: ['{n} 多少 钱'], vi: '{n} bao nhiêu tiền', en: 'how much for {n}', trap: '几',
    slots: { n: '这个|cái này|this one\n那个|cái kia|that one\n这 本 书|quyển sách này|this book\n这 件 衣服|cái áo này|this piece of clothing\n这个 手机|cái điện thoại này|this phone\n这些 苹果|chỗ táo này|these apples' },
    use: ['Đồ vật + 多少钱. Không cần động từ ở giữa.', 'Thing + 多少钱. No verb is needed.'],
    miss: ['几 hỏi số nhỏ và cần lượng từ. Hỏi giá thì dùng 多少钱.', '几 is for small numbers and needs a measure word. For prices use 多少钱.'],
    asks: `Bạn thích một chiếc điện thoại trong cửa hàng. Hãy hỏi giá cái này.|You like a phone in a shop. Ask how much this one is.|Cái điện thoại này bao nhiêu tiền?|How much is this phone?|这个 手机 多少 钱
Bạn đang bán hàng. Khách hỏi giá, hãy nói cái này hai mươi tệ.|You are selling things. Tell the customer this one is twenty yuan.|Cái này hai mươi tệ.|This one is twenty yuan.|这个 二十 块 / 这个 二十 块 钱 / 二十 块 / 二十 块 钱 / 这个 是 二十 块 钱
Bạn ở hàng hoa quả. Hãy hỏi táo bao nhiêu tiền.|You are at a fruit stall. Ask how much the apples are.|Táo bao nhiêu tiền?|How much are the apples?|苹果 多少 钱 / 苹果 怎么 卖 / 苹果 多少 钱 一 个 / 苹果 一 个 多少 钱 / 这些 苹果 多少 钱 / 这个 苹果 多少 钱` },
  { id: 'too', group: 'buy', char: '太', name: ['Quá, lắm', 'Too much'], form: ['{n} 太 {x} 了'], vi: '{n} {x} quá', en: '{n} is too {x}', trap: '很',
    slots: { n: '这个|cái này|this one\n那个|cái kia|that one\n这个 杯子|cái cốc này|this cup\n那个 手机|cái điện thoại kia|that phone', x: '贵|đắt|expensive\n大|to|big\n小|nhỏ|small' },
    use: ['太 + tính từ + 了: chê "quá…", hoặc khen với giọng cảm thán.', '太 + adjective + 了: "too…", or strong praise.'],
    miss: ['Không dùng 太 cùng với 很. Cuối câu khẳng định thường có 了.', 'Do not combine 太 with 很. A positive sentence usually ends with 了.'],
    asks: `Người bán nói giá cao. Hãy nói đắt quá.|The seller names a high price. Say it is too expensive.|Đắt quá!|Too expensive!|太 贵 了 / 这个 太 贵 了
Bạn vừa nếm món bạn mình nấu. Hãy khen ngon quá.|You have just tasted your friend's cooking. Say it is so tasty.|Ngon quá!|So tasty!|太 好吃 了 / 这个 太 好吃 了 / 这个 菜 太 好吃 了
Trời nắng to. Hãy nói hôm nay nóng quá.|The sun is strong. Say it is too hot today.|Hôm nay nóng quá!|It is too hot today!|今天 太 热 了 / 今天 天气 太 热 了 / 天气 太 热 了 / 天气 今天 太 热 了` },
  { id: 'any', group: 'buy', char: '吗', name: ['Hỏi có bán không', 'Asking if they have it'], form: ['你们 有 {n} 吗', '有 {n} 吗'], vi: 'các bạn có {n} không', en: 'do you have {n}', trap: '是',
    slots: { n: '茶|trà|tea\n牛奶|sữa|milk\n米饭|cơm|rice\n饺子|sủi cảo|dumplings\n水果|hoa quả|fruit\n中文 书|sách tiếng Trung|Chinese books' },
    use: ['Câu trần thuật + 吗 là thành câu hỏi có hay không. Không đổi thứ tự từ.', 'Add 吗 to a statement to make a yes/no question. The word order stays the same.'],
    miss: ['Đã hỏi 有没有 thì không thêm 吗: 你们有没有茶？', 'With 有没有 you do not add 吗: 你们有没有茶？'],
    asks: `Bạn vào quán và thèm sủi cảo. Hãy hỏi quán có không.|You want dumplings. Ask if the restaurant has them.|Quán có sủi cảo không?|Do you have dumplings?|你们 有 饺子 吗 / 有 饺子 吗 / 你们 有 没有 饺子 / 有 没有 饺子 / 你们 这儿 有 饺子 吗 / 这儿 有 饺子 吗
Món đồ bạn cầm đã cũ. Hãy hỏi có cái mới không.|The item you are holding is old. Ask if they have a new one.|Có cái mới không?|Do you have a new one?|有 新 的 吗 / 你们 有 新 的 吗 / 有 没有 新 的 / 你们 有 没有 新 的
Bạn làm ở quán ăn và cơm đã hết. Hãy báo khách không có cơm.|You work at a restaurant and the rice has run out. Tell the customer.|Chúng tôi không có cơm.|We do not have rice.|我们 没有 米饭 / 没有 米饭 / 我们 没有 米饭 了 / 没有 米饭 了` },
  // ---------- Đi lại, nơi chốn ----------
  { id: 'at', group: 'go', char: '在', name: ['Ở đâu', 'Where something is'], form: ['{s} 在 {p}'], vi: '{s} ở {p}', en: '{s} [am|is|are] {p}', trap: '是',
    slots: { s: WHO, p: '家|nhà|at home\n学校|trường|at school\n公司|công ty|at the company\n医院|bệnh viện|at the hospital\n书店|hiệu sách|at the bookshop' },
    use: ['Người hoặc vật + 在 + nơi chốn.', 'Person or thing + 在 + place.'],
    miss: ['Nói ai ở đâu thì dùng 在, không dùng 是. Từ chỉ vị trí đứng sau danh từ: 桌子上 là "trên bàn".', 'Use 在, not 是, for location. Position words come after the noun: 桌子上 is "on the table".'],
    asks: `Bạn cần đến bệnh viện. Hãy hỏi người đi đường bệnh viện ở đâu.|You need to get to the hospital. Ask a passer-by where it is.|Bệnh viện ở đâu?|Where is the hospital?|医院 在 哪儿 / 请问 医院 在 哪儿
Bạn gọi điện cho một người bạn. Hãy hỏi bạn ấy đang ở đâu.|You phone a friend. Ask where they are now.|Bây giờ bạn ở đâu?|Where are you now?|你 现在 在 哪儿 / 你 在 哪儿 / 现在 你 在 哪儿
Em gái đang tìm sách. Hãy nói sách ở trên bàn.|Your sister is looking for her book. Say it is on the table.|Sách ở trên bàn.|The book is on the table.|书 在 桌子 上 / 你 的 书 在 桌子 上` },
  { id: 'doat', group: 'go', char: '家', name: ['Làm gì ở đâu', 'Doing something somewhere'], form: ['{s} 在 {p} {a}'], vi: '{s} {a} ở {p}', en: '{s} {a} {p}', trap: '是',
    slots: { s: WHO, p: '家|nhà|at home\n学校|trường|at school\n公司|công ty|at the company', a: '吃 饭|ăn cơm|[eat|eats|eat]\n工作|làm việc|[work|works|work]\n学习|học|[study|studies|study]\n休息|nghỉ ngơi|[rest|rests|rest]\n喝 茶|uống trà|[drink|drinks|drink] tea' },
    use: ['在 + nơi chốn đứng trước động từ: nói nơi trước, việc sau.', '在 + place goes before the verb: place first, action second.'],
    miss: ['Tiếng Việt nói "ăn cơm ở nhà", tiếng Trung là 在家吃饭, không phải 吃饭在家.', 'English says "eat at home", Chinese says 在家吃饭, not 吃饭在家.'],
    asks: `Có người hỏi về bố bạn. Hãy nói bố làm việc ở bệnh viện.|Someone asks about your father. Say he works at a hospital.|Bố tôi làm việc ở bệnh viện.|My father works at a hospital.|我 爸爸 在 医院 工作 / 爸爸 在 医院 工作 / 我 的 爸爸 在 医院 工作
Bạn thấy một người nói tiếng Trung rất tốt. Hãy hỏi họ học tiếng Trung ở đâu.|You meet someone who speaks great Chinese. Ask where they study it.|Bạn học tiếng Trung ở đâu?|Where do you study Chinese?|你 在 哪儿 学习 中文 / 你 在 哪儿 学 中文
Bạn bè rủ đi quán. Hãy nói hôm nay mình ăn cơm ở nhà.|Friends invite you to a restaurant. Say you are eating at home today.|Hôm nay tôi ăn cơm ở nhà.|I am eating at home today.|我 今天 在 家 吃 饭 / 今天 我 在 家 吃 饭` },
  { id: 'goto', group: 'go', char: '去', name: ['Đi đâu, khi nào', 'Going somewhere'], form: ['{s} {t} 去 {p}', '{t} {s} 去 {p}'], vi: '{t} {s} đến {p}', en: '{s} [am|is|are] going to {p} {t}', trap: '在',
    slots: { s: WHO, t: '今天|hôm nay|today\n明天|ngày mai|tomorrow\n星期天|Chủ nhật|on Sunday', p: '学校|trường|school\n超市|siêu thị|the supermarket\n医院|bệnh viện|the hospital\n书店|hiệu sách|the bookshop' },
    use: ['去 + nơi chốn, không cần giới từ. Thời gian đứng trước động từ, trước hoặc sau chủ ngữ đều được.', '去 + place, with no preposition. Time goes before the verb, either before or after the subject.'],
    miss: ['Không để thời gian ở cuối câu: 我明天去学校, không phải 我去学校明天.', 'Do not put time at the end: 我明天去学校, not 我去学校明天.'],
    asks: `Bạn muốn biết kế hoạch ngày mai của bạn mình. Hãy hỏi bạn ấy đi đâu.|You want to know your friend's plans. Ask where they are going tomorrow.|Ngày mai bạn đi đâu?|Where are you going tomorrow?|你 明天 去 哪儿 / 明天 你 去 哪儿
Hãy kể năm sau bạn đi Trung Quốc.|Tell someone you are going to China next year.|Năm sau tôi đi Trung Quốc.|I am going to China next year.|我 明年 去 中国 / 明年 我 去 中国 / 我 明年 要 去 中国 / 明年 我 要 去 中国
Bạn cùng phòng sắp ra ngoài. Hãy hỏi bạn ấy có đi siêu thị không.|Your roommate is about to go out. Ask if they are going to the supermarket.|Bạn có đi siêu thị không?|Are you going to the supermarket?|你 去 超市 吗 / 你 去 不 去 超市` },
  { id: 'godo', group: 'go', char: '来', name: ['Đi đâu để làm gì', 'Going somewhere to do something'], form: ['{s} 去 {a}'], vi: '{s} đi {a}', en: '{s} [am|is|are] going to {a}', trap: '的',
    slots: { s: WHO, a: '超市 买 水果|siêu thị mua hoa quả|the supermarket to buy fruit\n电影院 看 电影|rạp xem phim|the cinema to watch a film\n饭店 吃 饭|nhà hàng ăn cơm|a restaurant to eat\n朋友 家 玩|nhà bạn chơi|a friend\'s home to have fun\n书店 买 书|hiệu sách mua sách|the bookshop to buy books' },
    use: ['Nói theo thứ tự xảy ra: đi đến nơi trước, làm việc sau. Không cần từ "để".', 'Say things in the order they happen: go to the place, then do the action. No word for "to" is needed.'],
    miss: ['我去超市买水果, không phải 我买水果去超市.', 'Say 我去超市买水果, not 我买水果去超市.'],
    asks: `Bạn bị ốm. Hãy nói mình đi bệnh viện khám bệnh.|You are ill. Say you are going to the hospital to see a doctor.|Tôi đi bệnh viện khám bệnh.|I am going to the hospital to see a doctor.|我 去 医院 看病 / 我 要 去 医院 看病 / 我 想 去 医院 看病
Mẹ hỏi bạn đi đâu. Hãy nói mình đi siêu thị mua sữa.|Your mother asks where you are going. Say you are going to the supermarket to buy milk.|Con đi siêu thị mua sữa.|I am going to the supermarket to buy milk.|我 去 超市 买 牛奶 / 我 要 去 超市 买 牛奶 / 我 想 去 超市 买 牛奶
Hãy mời bạn Chủ nhật đến nhà mình chơi.|Invite a friend to come to your home on Sunday.|Chủ nhật đến nhà tôi chơi nhé.|Come to my home on Sunday.|星期天 来 我 家 玩 吧 / 你 星期天 来 我 家 玩 吧 / 星期天 你 来 我 家 玩 吧 / 星期天 来 我 家 玩 / 星期天 请 来 我 家 玩` },
  { id: 'by', group: 'go', char: '坐', name: ['Đi bằng gì', 'Getting around'], form: ['{s} {v} 去 {p}'], vi: '{s} {v} đến {p}', en: '{s} [go|goes|go] to {p} {v}', trap: '是',
    slots: { s: WHO, v: '坐 车|đi xe|by car\n坐 出租车|đi taxi|by taxi\n坐 火车|đi tàu hỏa|by train', p: '学校|trường|school\n公司|công ty|the company\n医院|bệnh viện|the hospital' },
    use: ['坐 + phương tiện + 去 + nơi chốn: cách đi nói trước, nơi đến nói sau.', '坐 + vehicle + 去 + place: how you go comes first, where you go comes second.'],
    miss: ['Tự lái xe thì dùng 开车, không dùng 坐车.', 'If you drive yourself, use 开车, not 坐车.'],
    asks: `Bạn muốn biết bạn học đến trường bằng gì. Hãy hỏi.|You want to know how your classmate gets to school. Ask.|Bạn đến trường bằng gì?|How do you get to school?|你 怎么 去 学校 / 你 怎么 去 上学 / 你 怎么 来 学校
Hãy kể bạn đi máy bay sang Trung Quốc.|Say you are going to China by plane.|Tôi đi máy bay sang Trung Quốc.|I am going to China by plane.|我 坐 飞机 去 中国 / 我 要 坐 飞机 去 中国
Đồng nghiệp hỏi bạn đi làm thế nào. Hãy nói mình lái xe đi làm.|A colleague asks how you get to work. Say you drive.|Tôi lái xe đi làm.|I drive to work.|我 开车 去 上班 / 我 开车 上班 / 我 开车 去 公司 / 我 开车 来 上班 / 我 开车 来 公司` },
  // ---------- Thời gian ----------
  { id: 'clock', group: 'time', char: '点', name: ['Mấy giờ làm gì', 'Clock time'], form: ['{s} {t} {a}', '{t} {s} {a}'], vi: '{s} {a} lúc {t}', en: '{s} {a} at {t}', trap: '的',
    slots: { s: WHO, t: '六 点|sáu giờ|six\n七 点|bảy giờ|seven\n八 点|tám giờ|eight', a: '起床|dậy|[get|gets|get] up\n吃 饭|ăn cơm|[eat|eats|eat]\n上班|đi làm|[go|goes|go] to work\n回 家|về nhà|[go|goes|go] home' },
    use: ['Giờ đứng trước động từ. Thời gian lớn nói trước, nhỏ nói sau: 晚上十点.', 'The time goes before the verb. Larger units come first: 晚上十点.'],
    miss: ['Tiếng Việt nói "dậy lúc sáu giờ", tiếng Trung là 六点起床, không phải 起床六点.', 'English says "get up at six", Chinese says 六点起床, not 起床六点.'],
    asks: `Bạn quên đồng hồ. Hãy hỏi bây giờ mấy giờ.|You forgot your watch. Ask what time it is.|Bây giờ mấy giờ?|What time is it now?|现在 几 点 / 几 点 了 / 现在 几 点 了 / 请问 现在 几 点
Bạn muốn hẹn bạn sau giờ làm. Hãy hỏi mấy giờ bạn ấy tan làm.|You want to meet a friend after work. Ask what time they finish.|Mấy giờ bạn tan làm?|What time do you finish work?|你 几 点 下班 / 几 点 下班 / 你 今天 几 点 下班 / 今天 你 几 点 下班
Bác sĩ hỏi giờ ngủ. Hãy nói buổi tối bạn ngủ lúc mười giờ.|The doctor asks when you sleep. Say you go to sleep at ten in the evening.|Buổi tối tôi ngủ lúc mười giờ.|I go to sleep at ten in the evening.|我 晚上 十 点 睡觉 / 晚上 我 十 点 睡觉 / 晚上 十 点 我 睡觉 / 我 晚上 十 点 睡` },
  { id: 'date', group: 'time', char: '号', name: ['Ngày, tháng, thứ', 'Dates and days'], form: ['{d} 是 {w}', '{d} {w}'], vi: '{d} là {w}', en: '{d} is {w}', trap: '多少',
    slots: { d: '今天|hôm nay|today\n明天|ngày mai|tomorrow', w: '星期 一|thứ Hai|Monday\n星期 三|thứ Tư|Wednesday\n星期 六|thứ Bảy|Saturday\n五 月 一 号|ngày 1 tháng 5|the 1st of May\n九 月 十 号|ngày 10 tháng 9|the 10th of September' },
    use: ['Tháng nói trước, ngày nói sau: 五月一号. Có thể bỏ 是 khi nói ngày và thứ.', 'Month first, then day: 五月一号. You can drop 是 with dates and days.'],
    miss: ['Thứ trong tuần lệch một số so với tiếng Việt: thứ Hai là 星期一, thứ Ba là 星期二.', 'Weekdays are numbered from Monday: 星期一 is Monday, 星期二 is Tuesday.'],
    asks: `Bạn quên mất thứ trong tuần. Hãy hỏi hôm nay thứ mấy.|You forgot the day of the week. Ask what day it is.|Hôm nay là thứ mấy?|What day of the week is it?|今天 星期 几 / 今天 是 星期 几
Bạn cần ghi ngày vào giấy. Hãy hỏi hôm nay ngày bao nhiêu.|You need to write the date. Ask what the date is.|Hôm nay là ngày bao nhiêu?|What is the date today?|今天 几 号 / 今天 是 几 号 / 今天 几 月 几 号 / 今天 是 几 月 几 号
Con muốn dậy sớm đi học. Hãy nói ngày mai là Chủ nhật.|Your child wants to get up early for school. Say tomorrow is Sunday.|Ngày mai là Chủ nhật.|Tomorrow is Sunday.|明天 是 星期天 / 明天 星期天` },
  { id: 'did', group: 'time', char: '了', name: ['Đã làm rồi', 'Finished actions'], form: ['{s} 买 了 {n}'], vi: '{s} đã mua {n}', en: '{s} bought {n}', trap: '不',
    slots: { s: WHO, n: '一 本 书|một quyển sách|a book\n两 个 杯子|hai cái cốc|two cups\n三 个 苹果|ba quả táo|three apples\n一 个 手机|một cái điện thoại|a phone\n很 多 水果|rất nhiều hoa quả|a lot of fruit' },
    use: ['Động từ + 了 + số lượng + đồ vật: việc đã xong.', 'Verb + 了 + amount + thing: the action is finished.'],
    miss: ['Nói "chưa, không làm" thì dùng 没 hoặc 没有 và bỏ 了: 我没买.', 'For "did not", use 没 or 没有 and drop 了: 我没买.'],
    asks: `Đến giờ trưa, bạn gặp đồng nghiệp. Hãy hỏi họ đã ăn cơm chưa.|It is lunchtime and you meet a colleague. Ask if they have eaten.|Bạn ăn cơm chưa?|Have you eaten?|你 吃 饭 了 吗 / 你 吃 了 吗 / 吃 饭 了 吗 / 吃 了 吗 / 你 吃 饭 了 没有
Bạn mặc áo mới. Hãy kể hôm qua mình mua một cái áo mới.|You are wearing something new. Say you bought a new piece of clothing yesterday.|Hôm qua tôi mua một cái áo mới.|I bought a new piece of clothing yesterday.|我 昨天 买 了 一 件 新 衣服 / 昨天 我 买 了 一 件 新 衣服
Bạn đi siêu thị về tay không. Hãy nói mình không mua đồ.|You come back from the supermarket with nothing. Say you did not buy anything.|Tôi không mua đồ.|I did not buy anything.|我 没有 买 东西 / 我 没 买 东西` },
  { id: 'doing', group: 'time', char: '正', name: ['Đang làm gì', 'Doing it right now'], form: ['{s} 正在 {a}', '{s} 在 {a}'], vi: '{s} đang {a}', en: '{s} [am|is|are] {a}', trap: '了',
    slots: { s: WHO, a: '看 电视|xem ti vi|watching TV\n做饭|nấu cơm|cooking\n打电话|gọi điện thoại|making a phone call\n写 汉字|viết chữ Hán|writing Chinese characters\n睡觉|ngủ|sleeping' },
    use: ['正在 hoặc 在 + động từ: việc đang xảy ra. Cuối câu có thể thêm 呢.', '正在 or 在 + verb: happening now. You can add 呢 at the end.'],
    miss: ['Việc đang làm thì không thêm 了.', 'Do not add 了 to an action still in progress.'],
    asks: `Bạn gọi điện cho bạn mình. Hãy hỏi bạn ấy đang làm gì.|You phone a friend. Ask what they are doing.|Bạn đang làm gì?|What are you doing?|你 在 做 什么 / 你 正在 做 什么 / 你 在 做 什么 呢 / 你 正在 做 什么 呢 / 你 现在 在 做 什么
Có người tìm mẹ bạn. Hãy nói mẹ đang nấu cơm.|Someone is looking for your mother. Say she is cooking.|Mẹ tôi đang nấu cơm.|My mother is cooking.|我 妈妈 在 做饭 / 我 妈妈 正在 做饭 / 妈妈 在 做饭 / 妈妈 正在 做饭 / 我 妈妈 在 做饭 呢 / 我 妈妈 正在 做饭 呢 / 妈妈 在 做饭 呢 / 妈妈 正在 做饭 呢
Có người gọi khi bạn ở trong lớp. Hãy nhắn mình đang học trên lớp.|Someone calls while you are in class. Tell them you are in class.|Tôi đang học trên lớp.|I am in class.|我 在 上课 / 我 正在 上课 / 我 在 上课 呢 / 我 正在 上课 呢 / 我 现在 在 上课` },
  { id: 'when', group: 'time', char: '时', name: ['Hỏi khi nào', 'Asking when'], form: ['{s} 什么 时候 {a}', '什么 时候 {s} {a}'], vi: 'khi nào {s} {a}', en: 'when [do|does|do] {s} {a}', trap: '吗',
    slots: { s: '你|bạn|you\n你们|các bạn|you all\n他|anh ấy|he\n老师|giáo viên|the teacher', a: '来|đến|come\n回 家|về nhà|go home\n去 中国|đi Trung Quốc|go to China\n上课|lên lớp|have class\n休息|nghỉ ngơi|rest' },
    use: ['什么时候 đứng ở chỗ của thời gian, tức là trước động từ.', '什么时候 goes where the time goes: before the verb.'],
    miss: ['Đã có 什么时候 thì không thêm 吗 ở cuối câu.', 'With 什么时候 you do not add 吗 at the end.'],
    asks: `Bạn muốn hẹn gặp một người bạn. Hãy hỏi khi nào bạn ấy có thời gian.|You want to meet a friend. Ask when they have time.|Khi nào bạn có thời gian?|When do you have time?|你 什么 时候 有 时间 / 什么 时候 你 有 时间
Bạn đợi em gái ở cổng trường. Hãy hỏi khi nào em tan học.|You are waiting for your sister at school. Ask when she finishes class.|Khi nào em tan học?|When do you finish class?|你 什么 时候 下课 / 什么 时候 下课 / 什么 时候 你 下课 / 你 几 点 下课 / 几 点 下课
Bạn bè sắp đến nhà bạn. Hãy hỏi khi nào họ đến.|Friends are coming to your home. Ask when they will come.|Khi nào các bạn đến?|When are you coming?|你们 什么 时候 来 / 什么 时候 你们 来 / 你们 什么 时候 到` },
  // ---------- Khả năng, nhờ và xin phép ----------
  { id: 'can', group: 'ask', char: '会', name: ['Biết làm gì', 'Skills'], form: ['{s} 会 {a}'], vi: '{s} biết {a}', en: '{s} can {a}', trap: '的',
    slots: { s: WHO, a: '说 中文|nói tiếng Trung|speak Chinese\n写 汉字|viết chữ Hán|write Chinese characters\n做饭|nấu cơm|cook\n开车|lái xe|drive\n唱 中文 歌|hát bài hát tiếng Trung|sing Chinese songs' },
    use: ['会 + động từ: biết làm nhờ đã học, như ngoại ngữ, lái xe, nấu ăn.', '会 + verb: a skill you have learned, like a language, driving or cooking.'],
    miss: ['会 là biết làm, 可以 là được phép, 能 là có đủ điều kiện để làm.', '会 is a learned skill, 可以 is permission, 能 is being able to in this situation.'],
    asks: `Có người nói tiếng Trung với bạn. Hãy nói mình không biết nói tiếng Trung.|Someone speaks Chinese to you. Say you cannot speak it.|Tôi không biết nói tiếng Trung.|I cannot speak Chinese.|我 不 会 说 中文 / 我 不 会 中文
Bạn cần người lái xe. Hãy hỏi bạn mình có biết lái xe không.|You need a driver. Ask your friend if they can drive.|Bạn có biết lái xe không?|Can you drive?|你 会 开车 吗 / 你 会 不 会 开车
Có người khen bạn. Hãy nói mình chỉ biết nói một chút tiếng Trung.|Someone praises you. Say you can speak a little Chinese.|Tôi biết nói một chút tiếng Trung.|I can speak a little Chinese.|我 会 说 一点儿 中文 / 我 会 一点儿 中文` },
  { id: 'may', group: 'ask', char: '可', name: ['Xin phép', 'Asking permission'], form: ['我 可以 {a} 吗', '可以 {a} 吗'], vi: 'tôi {a} được không', en: 'may I {a}', trap: '是',
    slots: { a: '坐 这儿|ngồi đây|sit here\n看 一下|xem một chút|have a look\n喝 水|uống nước|drink some water\n休息 一下|nghỉ một chút|rest for a moment\n问 一 个 问题|hỏi một câu|ask a question' },
    use: ['我可以 + động từ + 吗: xin phép một cách lịch sự. Có thể thay 可以 bằng 能.', '我可以 + verb + 吗: a polite way to ask permission. You can also use 能.'],
    miss: ['Không được phép thì nói 不可以 hoặc 不能.', 'To say something is not allowed, use 不可以 or 不能.'],
    asks: `Quán đông, có một ghế trống cạnh người lạ. Hãy xin ngồi đây.|The cafe is full and there is an empty seat by a stranger. Ask to sit here.|Tôi ngồi đây được không?|May I sit here?|我 可以 坐 这儿 吗 / 可以 坐 这儿 吗 / 我 能 坐 这儿 吗 / 能 坐 这儿 吗 / 我 可以 坐 在 这儿 吗 / 我 能 坐 在 这儿 吗 / 请问 我 可以 坐 这儿 吗
Bạn không hiểu bài. Hãy xin hỏi một câu.|You do not understand the lesson. Ask to ask a question.|Tôi hỏi một câu được không?|May I ask a question?|我 可以 问 一 个 问题 吗 / 可以 问 一 个 问题 吗 / 我 能 问 一 个 问题 吗 / 能 问 一 个 问题 吗 / 老师 我 可以 问 一 个 问题 吗 / 老师 我 能 问 一 个 问题 吗
Có người nói chuyện điện thoại trong bệnh viện. Hãy nói ở đây không được gọi điện thoại.|Someone is on the phone in a hospital. Say calls are not allowed here.|Ở đây không được gọi điện thoại.|You may not make phone calls here.|这儿 不 可以 打电话 / 这儿 不 能 打电话 / 在 这儿 不 可以 打电话 / 在 这儿 不 能 打电话 / 你 不 可以 在 这儿 打电话 / 你 不 能 在 这儿 打电话` },
  { id: 'please', group: 'ask', char: '请', name: ['Mời và nhờ', 'Please'], form: ['请 {a}'], vi: 'xin mời {a}', en: 'please {a}', trap: '吗',
    slots: { a: '坐|ngồi|sit down\n喝 茶|uống trà|have some tea\n看 这儿|nhìn vào đây|look here\n说 中文|nói tiếng Trung|speak Chinese\n写 你 的 名字|viết tên của bạn|write your name' },
    use: ['请 đứng đầu câu, sau đó là việc mời hoặc nhờ người khác làm.', 'Start with 请, then say what you invite or ask the other person to do.'],
    miss: ['Lời mời với 请 không cần 吗 ở cuối.', 'An invitation with 请 does not need 吗.'],
    asks: `Khách đến nhà. Hãy mời khách uống trà.|A guest arrives at your home. Offer them tea.|Mời uống trà.|Please have some tea.|请 喝 茶 / 您 请 喝 茶
Bạn ở quán ăn và cần cốc. Hãy nhờ phục vụ đưa cho mình một cái cốc.|You need a cup at a restaurant. Ask the waiter to give you one.|Xin cho tôi một cái cốc.|Please give me a cup.|请 给 我 一 个 杯子 / 给 我 一 个 杯子 / 我 要 一 个 杯子
Bạn mở cửa mời thầy cô vào phòng ngồi. Hãy mời ngồi ở đây.|You show your teacher to a seat. Ask them to sit here.|Mời ngồi ở đây.|Please sit here.|请 坐 这儿 / 请 坐 在 这儿 / 老师 请 坐 这儿 / 您 请 坐 这儿` },
  { id: 'give', group: 'ask', char: '给', name: ['Làm gì cho ai', 'Doing things for someone'], form: ['{s} {t} 给 {o} 打电话', '{t} {s} 给 {o} 打电话'], vi: '{t} {s} gọi điện cho {o}', en: '{s} will call {o} {t}', trap: '的',
    slots: { s: '我|tôi|I\n他|anh ấy|he\n她|cô ấy|she\n我们|chúng tôi|we', t: '明天|ngày mai|tomorrow\n下午|buổi chiều|in the afternoon\n晚上|buổi tối|in the evening', o: '老师|giáo viên|the teacher\n朋友|một người bạn|a friend\n医生|bác sĩ|the doctor' },
    use: ['给 + người nhận đứng trước động từ: làm gì cho ai.', '给 + receiver goes before the verb: doing something for or to someone.'],
    miss: ['"Gọi điện cho bạn" là 给朋友打电话, người nhận đứng trước 打电话.', '"Call a friend" is 给朋友打电话: the person comes before the verb.'],
    asks: `Bạn chia tay bạn mình. Hãy nói buổi tối gọi điện cho tôi nhé.|You say goodbye to a friend. Ask them to call you in the evening.|Buổi tối gọi điện cho tôi nhé.|Call me in the evening.|晚上 给 我 打电话 吧 / 晚上 给 我 打电话 / 你 晚上 给 我 打电话 吧 / 晚上 你 给 我 打电话 吧 / 晚上 请 给 我 打电话 / 请 晚上 给 我 打电话 / 你 晚上 给 我 打电话
Bạn của bạn đang khát. Hãy nói mình đi mua nước cho bạn ấy.|Your friend is thirsty. Say you will go and buy water for them.|Tôi đi mua nước cho bạn.|I will go and buy you water.|我 去 给 你 买 水 / 我 给 你 买 水
Hãy kể mẹ nấu cơm cho bạn.|Say your mother cooks for you.|Mẹ nấu cơm cho tôi.|My mother cooks for me.|妈妈 给 我 做饭 / 我 妈妈 给 我 做饭` },
  // ---------- Nhận xét, trò chuyện ----------
  { id: 'like', group: 'chat', char: '喜', name: ['Sở thích', 'Likes'], form: ['{s} 喜欢 {a}'], vi: '{s} thích {a}', en: '{s} [like|likes|like] {a}', trap: '是',
    slots: { s: WHO, a: '听 歌|nghe hát|listening to songs\n看 书|đọc sách|reading\n看 电影|xem phim|watching films\n喝 茶|uống trà|drinking tea\n吃 水果|ăn hoa quả|eating fruit\n学习 中文|học tiếng Trung|studying Chinese' },
    use: ['喜欢 + danh từ hoặc động từ. Muốn nhấn mạnh thì thêm 很: 我很喜欢看书.', '喜欢 + noun or verb. Add 很 for emphasis: 我很喜欢看书.'],
    miss: ['都 (đều) đứng sau chủ ngữ và trước động từ: 我们都喜欢猫.', '都 (all) goes after the subject and before the verb: 我们都喜欢猫.'],
    asks: `Bạn đang làm quen. Hãy hỏi người kia thích làm gì.|You are getting to know someone. Ask what they like doing.|Bạn thích làm gì?|What do you like doing?|你 喜欢 做 什么
Bạn được mời uống sữa. Hãy nói mình không thích uống sữa.|You are offered milk. Say you do not like drinking milk.|Tôi không thích uống sữa.|I do not like drinking milk.|我 不 喜欢 喝 牛奶 / 我 不 喜欢 牛奶
Có người hỏi nhà bạn thích con gì. Hãy nói chúng tôi đều thích mèo.|Someone asks what animals your family likes. Say you all like cats.|Chúng tôi đều thích mèo.|We all like cats.|我们 都 喜欢 猫 / 我们 都 很 喜欢 猫` },
  { id: 'very', group: 'chat', char: '很', name: ['Người, vật thế nào', 'Describing'], form: ['{s} 很 {x}'], vi: '{s} rất {x}', en: '{s} [am|is|are] very {x}', trap: '是',
    slots: { s: WHO, x: '忙|bận|busy\n高兴|vui|happy\n好|khỏe|well' },
    use: ['Chủ ngữ + 很 + tính từ, không cần "là". 很 ở đây gần như bắt buộc, có khi chỉ để câu đủ ý.', 'Subject + 很 + adjective, with no "to be". 很 is almost required here, even without the meaning "very".'],
    miss: ['Phủ định thì thay 很 bằng 不: 今天不冷.', 'For the negative, replace 很 with 不: 今天不冷.'],
    asks: `Bạn được mời ăn. Hãy khen món này rất ngon.|You are invited to eat. Say this dish is very tasty.|Món này rất ngon.|This dish is very tasty.|这个 菜 很 好吃 / 这个 菜 真 好吃 / 这个 菜 非常 好吃 / 这个 很 好吃
Bạn cầm áo khoác nhưng trời ấm. Hãy nói hôm nay không lạnh.|You have a coat but it is warm. Say it is not cold today.|Hôm nay không lạnh.|It is not cold today.|今天 不 冷 / 今天 天气 不 冷 / 天气 不 冷 / 今天 不 太 冷
Bạn muốn nhờ đồng nghiệp. Hãy hỏi họ có bận không.|You want to ask a colleague for help. Ask if they are busy.|Bạn có bận không?|Are you busy?|你 忙 吗 / 你 忙 不 忙 / 你 现在 忙 吗` },
  { id: 'think', group: 'chat', char: '觉', name: ['Nêu ý kiến', 'Giving opinions'], form: ['{s} 觉得 {c}'], vi: '{s} thấy {c}', en: '{s} [think|thinks|think] {c}', trap: '是',
    slots: { s: WHO, c: '这 本 书 很 好看|quyển sách này rất hay|this book is very good\n中文 很 好玩儿|tiếng Trung rất thú vị|Chinese is a lot of fun\n这个 手机 很 贵|cái điện thoại này rất đắt|this phone is very expensive\n今天 很 冷|hôm nay rất lạnh|today is very cold\n这个 菜 很 好吃|món này rất ngon|this dish is very tasty' },
    use: ['觉得 + cả một câu: thấy rằng, cho rằng.', '觉得 + a whole sentence: to think or feel that.'],
    miss: ['Nêu ý kiến thì dùng 觉得. 想 trước động từ là "muốn".', 'Use 觉得 for opinions. 想 before a verb means "want to".'],
    asks: `Bạn mặc thử áo mới. Hãy hỏi bạn mình thấy thế nào.|You try on something new. Ask your friend what they think.|Bạn thấy thế nào?|What do you think?|你 觉得 怎么样 / 你 觉得 这 件 衣服 怎么样 / 你 觉得 这个 怎么样 / 你 觉得 好看 吗
Người bán hỏi ý bạn về giá. Hãy nói bạn thấy đắt quá.|The seller asks what you think of the price. Say you think it is too expensive.|Tôi thấy đắt quá.|I think it is too expensive.|我 觉得 太 贵 了 / 我 觉得 这个 太 贵 了 / 我 觉得 很 贵 / 我 觉得 有点儿 贵 / 我 觉得 这个 很 贵
Bạn được hỏi về một chiếc áo. Hãy nói bạn thấy cái này không đẹp.|You are asked about a piece of clothing. Say you think this one does not look good.|Tôi thấy cái này không đẹp.|I think this one does not look good.|我 觉得 这个 不 好看 / 我 觉得 这个 不 漂亮 / 我 觉得 这 件 不 好看 / 我 觉得 这 件 衣服 不 好看` },
  { id: 'also', group: 'chat', char: '也', name: ['Cũng', 'Also'], form: ['{s} 也 {a}'], vi: '{s} cũng {a}', en: '{s} also {a}', trap: '吗',
    slots: { s: WHO, a: '喜欢 喝 茶|thích uống trà|[like|likes|like] drinking tea\n想 去 中国|muốn đi Trung Quốc|[want|wants|want] to go to China\n在 学校 工作|làm việc ở trường|[work|works|work] at a school\n有 一 只 狗|có một con chó|[have|has|have] a dog' },
    use: ['也 đứng sau chủ ngữ và trước động từ.', '也 goes after the subject and before the verb.'],
    miss: ['Không đặt 也 ở đầu hoặc cuối câu. Có cả hai thì nói 也 trước 都: 我们也都喜欢.', 'Do not put 也 at the start or end. With 都, say 也 first: 我们也都喜欢.'],
    asks: `Bạn mình nói thích mèo. Hãy nói mình cũng thích mèo.|Your friend says they like cats. Say you like cats too.|Tôi cũng thích mèo.|I like cats too.|我 也 喜欢 猫 / 我 也 很 喜欢 猫
Bạn mình nói không biết. Hãy nói mình cũng không biết.|Your friend says they do not know. Say you do not know either.|Tôi cũng không biết.|I do not know either.|我 也 不 知道
Người mới quen nói họ là sinh viên. Hãy nói mình cũng là sinh viên.|Someone you have just met says they are a student. Say you are a university student too.|Tôi cũng là sinh viên.|I am a university student too.|我 也 是 大学生` },
  { id: 'lets', group: 'chat', char: '吧', name: ['Rủ nhau', 'Suggesting'], form: ['我们 {a} 吧'], vi: 'chúng ta {a} nhé', en: "let's {a}", trap: '吗',
    slots: { a: '去 吃 饭|đi ăn cơm|go and eat\n去 看 电影|đi xem phim|go and watch a film\n回 家|về nhà|go home\n休息 一下|nghỉ một chút|take a short rest\n坐 出租车|đi taxi|take a taxi' },
    use: ['Câu + 吧: rủ hoặc gợi ý nhẹ nhàng, giống "nhé", "đi" trong tiếng Việt.', 'Sentence + 吧: a soft suggestion, like "let\'s" or "shall we".'],
    miss: ['吧 để rủ, 吗 để hỏi có hay không.', '吧 suggests, 吗 asks a yes/no question.'],
    asks: `Đến giờ trưa. Hãy rủ đồng nghiệp đi ăn cơm.|It is lunchtime. Suggest going to eat to your colleague.|Chúng ta đi ăn cơm nhé.|Let's go and eat.|我们 去 吃 饭 吧 / 去 吃 饭 吧 / 我们 去 吃 午饭 吧 / 我们 吃 饭 吧
Hai người đi chơi và trời bắt đầu mưa. Hãy rủ về nhà.|You are out and it starts to rain. Suggest going home.|Chúng ta về nhà nhé.|Let's go home.|我们 回 家 吧 / 回 家 吧 / 下雨 了 我们 回 家 吧
Hãy rủ bạn ngày mai đi hiệu sách.|Suggest going to the bookshop tomorrow.|Ngày mai chúng ta đi hiệu sách nhé.|Let's go to the bookshop tomorrow.|明天 我们 去 书店 吧 / 我们 明天 去 书店 吧` },
  { id: 'with', group: 'chat', char: '和', name: ['Làm cùng ai', 'Doing things together'], form: ['{s} 和 {o} {a}'], vi: '{s} {a} với {o}', en: '{s} {a} with {o}', trap: '的',
    slots: { s: '我|tôi|I\n他|anh ấy|he\n她|cô ấy|she', o: '朋友|bạn bè|friends\n家人|người nhà|family\n同学|bạn học|classmates', a: '吃 饭|ăn cơm|[eat|eats|eat]\n看 电影|xem phim|[watch|watches|watch] films\n去 超市|đi siêu thị|[go|goes|go] to the supermarket\n学习 中文|học tiếng Trung|[study|studies|study] Chinese' },
    use: ['和 + người đi cùng đứng trước động từ.', '和 + companion goes before the verb.'],
    miss: ['Tiếng Việt nói "ăn cơm với bạn", tiếng Trung là 和朋友吃饭, không phải 吃饭和朋友.', 'English says "eat with friends", Chinese says 和朋友吃饭, not 吃饭和朋友.'],
    asks: `Bạn mình sắp đi chơi. Hãy hỏi bạn ấy đi với ai.|Your friend is about to go out. Ask who they are going with.|Bạn đi với ai?|Who are you going with?|你 和 谁 去
Đồng nghiệp hỏi kế hoạch buổi tối. Hãy nói buổi tối bạn ăn cơm với người nhà.|A colleague asks about your evening. Say you are eating with your family.|Buổi tối tôi ăn cơm với người nhà.|I am eating with my family in the evening.|我 晚上 和 家人 吃 饭 / 晚上 我 和 家人 吃 饭 / 我 今天 晚上 和 家人 吃 饭 / 今天 晚上 我 和 家人 吃 饭 / 我 晚上 和 家人 吃 晚饭 / 晚上 我 和 家人 吃 晚饭
Bạn mình đi siêu thị. Hãy nói bạn muốn đi cùng bạn ấy.|Your friend is going to the supermarket. Say you want to go with them.|Tôi muốn đi với bạn.|I want to go with you.|我 想 和 你 去 / 我 要 和 你 去 / 我 想 和 你 去 超市 / 我 要 和 你 去 超市` }
];
