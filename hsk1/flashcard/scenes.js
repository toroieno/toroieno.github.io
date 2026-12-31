// Nội dung cho Tình huống thật (scene.js) và Phản xạ 8 giây (quick.js). Các từ cách nhau bằng dấu cách.
// Từ không có trong words*.js thì khai ở TALK_WORDS trong rescue.js.
// SCENES: steps là các lượt của hội thoại, bắt đầu từ lượt "a".
//   say:     câu của người đối diện: chữ Hán | tiếng Việt | tiếng Anh
//   ask:     việc người học cần làm: [tiếng Việt, tiếng Anh]. Lượt cuối không có ask và replies.
//   replies: mỗi dòng một câu trả lời: chữ Hán | tiếng Việt | tiếng Anh | lượt tiếp theo
//            Câu không hợp thì cột 4 là dấu x, cột 5 và 6 giải thích vì sao, tiếng Việt rồi tiếng Anh.
// QUICK: id | câu hỏi | tiếng Việt | tiếng Anh | trả lời mẫu, mỗi mẫu "chữ Hán ; tiếng Việt ; tiếng Anh", cách nhau bằng " / "
//   id trùng với một mục của Câu của tôi (name, age, from...) thì hiện thêm câu của chính người học.
// id là khóa lưu tiến độ, đừng đổi. Sửa xong gõ sceneErrors() trong Console, kết quả rỗng là đúng.
const SCENES = [
  { id: 'meet', char: '友', zh: '认识 新 朋友', name: ['Làm quen bạn mới', 'Meeting someone new'], who: ['Tiểu Hồng', 'Xiaohong'],
    set: ['Ngày đầu ở trường, một bạn đến bắt chuyện. Ở đây bạn tên là 小明.', 'It is your first day at school and someone comes to talk to you. Here your name is 小明.'],
    steps: {
      a: { say: '你好！ 你 是 新 同学 吗？|Chào bạn! Bạn là học sinh mới à?|Hi! Are you a new student?', ask: ['Chào lại và trả lời.', 'Say hello and answer.'], replies: `你好！ 是 的， 我 是 新 同学。|Chào bạn! Đúng vậy, mình là học sinh mới.|Hi! Yes, I am a new student.|b
你好！ 不 是， 我 是 老师。|Chào em! Không phải, tôi là giáo viên.|Hello! No, I am a teacher.|t
再见！ 我 是 新 同学。|Tạm biệt! Mình là học sinh mới.|Goodbye! I am a new student.|x|再见 là lời tạm biệt. Mới gặp thì nói 你好.|再见 means goodbye. When you meet, say 你好.` },
      b: { say: '我 叫 小红。 你 叫 什么 名字？|Mình tên là Tiểu Hồng. Bạn tên là gì?|I am Xiaohong. What is your name?', ask: ['Nói tên của bạn.', 'Say your name.'], replies: `我 叫 小明。|Mình tên là Tiểu Minh.|My name is Xiaoming.|c
你好， 小红！ 我 叫 小明。|Chào Tiểu Hồng! Mình tên là Tiểu Minh.|Hi Xiaohong! I am Xiaoming.|c
我 很 好， 谢谢。|Mình khỏe, cảm ơn.|I am fine, thanks.|x|Câu này trả lời 你好吗 (bạn khỏe không). Bạn ấy đang hỏi tên.|This answers 你好吗 (how are you). They asked for your name.` },
      c: { say: '很 高兴 认识 你！ 你 是 哪 国 人？|Rất vui được quen bạn! Bạn là người nước nào?|Nice to meet you! Where are you from?', ask: ['Nói bạn là người Việt Nam.', 'Say you are from Vietnam.'], replies: `我 是 越南 人。|Mình là người Việt Nam.|I am from Vietnam.|d
认识 你 我 也 很 高兴！ 我 是 越南 人。|Mình cũng rất vui được quen bạn! Mình là người Việt Nam.|Nice to meet you too! I am from Vietnam.|d
我 在 学校。|Mình đang ở trường.|I am at school.|x|Câu này trả lời 你在哪儿 (bạn ở đâu). Hỏi nước nào thì dùng 我是…人.|This answers 你在哪儿 (where are you). For nationality, use 我是…人.` },
      d: { say: '你 喜欢 吃 中国 菜 吗？|Bạn có thích món Trung Quốc không?|Do you like Chinese food?', ask: ['Trả lời theo ý bạn.', 'Answer for yourself.'], replies: `很 喜欢！ 你 呢？|Rất thích! Còn bạn?|I love it! And you?|e
不 太 喜欢。 我 喜欢 吃 越南 菜。|Không thích lắm. Mình thích món Việt Nam.|Not really. I like Vietnamese food.|v
我 想 买 菜。|Mình muốn mua rau.|I want to buy vegetables.|x|Bạn ấy hỏi có thích hay không, nên trả lời bằng 喜欢 hoặc 不喜欢.|They asked if you like it, so answer with 喜欢 or 不喜欢.` },
      e: { say: '我 也 很 喜欢！ 中午 我们 一起 去 吃， 好 吗？|Mình cũng rất thích! Trưa nay mình cùng đi ăn nhé?|Me too! Shall we go for some at lunch?', ask: ['Nhận lời hoặc từ chối lịch sự.', 'Accept, or decline politely.'], replies: `好 啊！ 中午 见！|Được chứ! Trưa gặp nhé!|Sure! See you at noon!|y
对不起， 中午 我 没有 时间。|Xin lỗi, trưa nay mình không có thời gian.|Sorry, I do not have time at noon.|n
中午 我 吃 了。|Buổi trưa mình ăn rồi.|I ate at noon.|x|Câu này kể việc đã xong. Bạn ấy đang rủ, hãy nói 好啊 hoặc 对不起.|This tells what you already did. It is an invitation: say 好啊 or 对不起.` },
      v: { say: '我 没 吃 过 越南 菜。 中午 我们 一起 去 吃， 好 吗？|Mình chưa ăn món Việt bao giờ. Trưa nay mình cùng đi ăn nhé?|I have never had Vietnamese food. Shall we go for some at lunch?', ask: ['Nhận lời hoặc từ chối lịch sự.', 'Accept, or decline politely.'], replies: `好 啊！ 中午 见！|Được chứ! Trưa gặp nhé!|Sure! See you at noon!|y
对不起， 中午 我 没有 时间。|Xin lỗi, trưa nay mình không có thời gian.|Sorry, I do not have time at noon.|n
我 也 没 吃 过 越南 菜。|Mình cũng chưa ăn món Việt bao giờ.|I have never had Vietnamese food either.|x|Bạn vừa nói mình thích món Việt, nên câu này không hợp.|You just said you like Vietnamese food, so this does not fit.` },
      y: { say: '太 好 了！ 中午 见！|Tuyệt quá! Trưa gặp nhé!|Great! See you at noon!' },
      n: { say: '没关系， 下 次 吧。 再见！|Không sao, để lần sau nhé. Tạm biệt!|No problem, next time then. Bye!' },
      t: { say: '老师 好！ 对不起， 我 不 知道。 您 是 中国 人 吗？|Em chào thầy cô! Xin lỗi, em không biết. Thầy cô là người Trung Quốc ạ?|Hello, teacher! Sorry, I did not know. Are you Chinese?', ask: ['Nói bạn là người Việt Nam.', 'Say you are from Vietnam.'], replies: `没关系。 我 是 越南 人。|Không sao. Tôi là người Việt Nam.|No problem. I am from Vietnam.|u
不 是， 我 是 越南 人。|Không, tôi là người Việt Nam.|No, I am from Vietnam.|u
不客气， 我 是 学生。|Không có gì, tôi là học sinh.|You are welcome, I am a student.|x|不客气 dùng khi người ta cảm ơn. Đáp lại lời xin lỗi thì nói 没关系.|不客气 answers a thank-you. To answer an apology, say 没关系.` },
      u: { say: '您 的 中文 很 好！|Tiếng Trung của thầy cô tốt quá!|Your Chinese is very good!', ask: ['Đáp lại lời khen.', 'Respond to the compliment.'], replies: `谢谢！ 我 还 在 学习。|Cảm ơn! Tôi vẫn đang học.|Thank you! I am still learning.|w
谢谢 你！ 你 叫 什么 名字？|Cảm ơn em! Em tên là gì?|Thank you! What is your name?|w
对不起， 我 听 不 懂。|Xin lỗi, tôi nghe không hiểu.|Sorry, I do not understand.|x|Người ta đang khen bạn. Hãy cảm ơn.|They are praising you. Say thank you.` },
      w: { say: '我 叫 小红。 老师 再见！|Em tên là Tiểu Hồng. Em chào thầy cô ạ!|I am Xiaohong. Goodbye, teacher!' }
    } },
  { id: 'shop', char: '买', zh: '买 水果', name: ['Mua hoa quả', 'Buying fruit'], who: ['Người bán', 'Seller'],
    set: ['Bạn ra chợ mua táo. Ở Trung Quốc, 一斤 là nửa ký.', 'You are buying apples at a market. In China, 一斤 is half a kilogram.'],
    steps: {
      a: { say: '你好！ 你 想 买 什么？|Chào bạn! Bạn muốn mua gì?|Hello! What would you like?', ask: ['Nói bạn muốn mua táo, hoặc hỏi giá luôn.', 'Say you want apples, or ask the price right away.'], replies: `我 想 买 苹果。|Tôi muốn mua táo.|I would like to buy apples.|b
苹果 怎么 卖？|Táo bán thế nào?|How much are the apples?|c
我 想 卖 苹果。|Tôi muốn bán táo.|I want to sell apples.|x|卖 (mài) là bán, 买 (mǎi) là mua. Hai từ chỉ khác thanh điệu.|卖 (mài) is sell, 买 (mǎi) is buy. Only the tone differs.` },
      b: { say: '这些 苹果 都 很 好吃。 你 要 多少？|Mấy quả táo này đều ngon lắm. Bạn lấy bao nhiêu?|These apples are all very good. How many do you want?', ask: ['Hỏi giá trước đã.', 'Ask the price first.'], replies: `多少 钱 一 斤？|Bao nhiêu tiền nửa ký?|How much for half a kilo?|c
苹果 怎么 卖？|Táo bán thế nào?|How much are the apples?|c
现在 几 点？|Bây giờ mấy giờ?|What time is it?|x|Câu này hỏi giờ. Hỏi giá dùng 多少钱 hoặc 怎么卖.|This asks the time. For the price, use 多少钱 or 怎么卖.` },
      c: { say: '八 块 钱 一 斤。|Tám tệ nửa ký.|Eight yuan for half a kilo.', ask: ['Trả giá, hoặc mua luôn một ký (hai 斤).', 'Bargain, or just buy one kilo (两斤).'], replies: `太 贵 了！ 便宜 一点儿， 好 吗？|Đắt quá! Bớt một chút được không?|Too expensive! Can you go a bit lower?|d
好， 我 要 两 斤。|Được, tôi lấy một ký.|OK, I will take one kilo.|h
太 大 了！ 小 一点儿， 好 吗？|To quá! Nhỏ hơn một chút được không?|Too big! A bit smaller, please?|x|大 là to. Nói giá cao thì dùng 贵.|大 means big. For a high price, use 贵.` },
      d: { say: '好 吧， 七 块。 你 要 几 斤？|Thôi được, bảy tệ. Bạn lấy mấy ký?|All right, seven yuan. How many do you want?', ask: ['Nói bạn lấy một ký (hai 斤).', 'Say you want one kilo (两斤).'], replies: `我 要 两 斤。|Tôi lấy một ký.|I will take one kilo.|g
两 斤， 谢谢。|Một ký, cảm ơn.|One kilo, thank you.|g
两 点， 谢谢。|Hai giờ, cảm ơn.|Two o'clock, thank you.|x|两点 là hai giờ. Cân nặng dùng 斤.|两点 is two o'clock. For weight, use 斤.` },
      g: { say: '一共 十 四 块。|Tất cả mười bốn tệ.|That is fourteen yuan.', ask: ['Trả tiền: đưa tiền mặt hoặc hỏi trả bằng điện thoại.', 'Pay in cash, or ask to pay by phone.'], replies: `给 你 二 十 块。|Gửi bạn hai mươi tệ.|Here is twenty yuan.|i
可以 用 手机 付款 吗？|Trả bằng điện thoại được không?|Can I pay by phone?|k
给 我 二 十 块。|Đưa tôi hai mươi tệ.|Give me twenty yuan.|x|给我 là đưa cho tôi. Bạn trả tiền thì nói 给你.|给我 means give me. When you pay, say 给你.` },
      h: { say: '一共 十 六 块。|Tất cả mười sáu tệ.|That is sixteen yuan.', ask: ['Trả tiền: đưa tiền mặt hoặc hỏi trả bằng điện thoại.', 'Pay in cash, or ask to pay by phone.'], replies: `给 你 二 十 块。|Gửi bạn hai mươi tệ.|Here is twenty yuan.|j
可以 用 手机 付款 吗？|Trả bằng điện thoại được không?|Can I pay by phone?|k
给 我 二 十 块。|Đưa tôi hai mươi tệ.|Give me twenty yuan.|x|给我 là đưa cho tôi. Bạn trả tiền thì nói 给你.|给我 means give me. When you pay, say 给你.` },
      i: { say: '好， 找 你 六 块。 谢谢， 再见！|Được, trả lại bạn sáu tệ. Cảm ơn, tạm biệt!|OK, six yuan change. Thanks, bye!' },
      j: { say: '好， 找 你 四 块。 谢谢， 再见！|Được, trả lại bạn bốn tệ. Cảm ơn, tạm biệt!|OK, four yuan change. Thanks, bye!' },
      k: { say: '可以， 没 问题。 谢谢， 再见！|Được, không vấn đề gì. Cảm ơn, tạm biệt!|Sure, no problem. Thanks, bye!' }
    } },
  { id: 'way', char: '路', zh: '问 路', name: ['Hỏi đường', 'Asking the way'], who: ['Người đi đường', 'Passer-by'],
    set: ['Bạn cần đến ga tàu hỏa nhưng không biết đường. Bạn dừng một người lại để hỏi.', 'You need the railway station but do not know the way. You stop someone to ask.'],
    steps: {
      a: { say: '你好， 有 什么 事 吗？|Chào bạn, có việc gì không?|Hello, can I help you?', ask: ['Hỏi đường đến ga tàu hỏa.', 'Ask the way to the railway station.'], replies: `请问， 去 火车站 怎么 走？|Xin hỏi, đến ga tàu hỏa đi thế nào?|Excuse me, how do I get to the railway station?|b
请问， 火车站 在 哪儿？|Xin hỏi, ga tàu hỏa ở đâu?|Excuse me, where is the railway station?|b
请问， 火车 几 点 到？|Xin hỏi, tàu hỏa mấy giờ đến?|Excuse me, what time does the train arrive?|x|Câu này hỏi giờ tàu đến. Hỏi đường dùng 怎么走 hoặc 在哪儿.|This asks about the arrival time. For directions, use 怎么走 or 在哪儿.` },
      b: { say: '你 往 前 走， 到 银行 往 右 走， 就 到 了。|Bạn đi thẳng, đến ngân hàng thì rẽ phải là tới.|Go straight, turn right at the bank, and you are there.', ask: ['Họ nói nhanh quá. Nhờ họ nói lại.', 'They spoke too fast. Ask them to say it again.'], replies: `对不起， 请 说 慢 一点儿。|Xin lỗi, xin nói chậm một chút.|Sorry, please speak more slowly.|c
我 没 听 懂， 请 再 说 一 遍。|Tôi nghe chưa hiểu, xin nói lại một lần nữa.|I did not catch that. Please say it again.|c
对不起， 我 不 认识 你。|Xin lỗi, tôi không quen bạn.|Sorry, I do not know you.|x|不认识 là không quen. Nghe chưa hiểu thì nói 没听懂.|不认识 means you do not know someone. If you did not understand, say 没听懂.` },
      c: { say: '没关系。 往 前 走， 看 到 银行， 往 右 走。|Không sao. Đi thẳng, thấy ngân hàng thì rẽ phải.|No problem. Go straight. When you see the bank, turn right.', ask: ['Hỏi có xa không, hoặc đi bộ mất bao lâu.', 'Ask if it is far, or how long it takes on foot.'], replies: `火车站 远 吗？|Ga tàu hỏa có xa không?|Is the station far?|d
走路 要 多 长 时间？|Đi bộ mất bao lâu?|How long does it take on foot?|f
火车站 贵 吗？|Ga tàu hỏa có đắt không?|Is the station expensive?|x|贵 là đắt. Hỏi khoảng cách dùng 远.|贵 means expensive. For distance, use 远.` },
      d: { say: '不 远， 走路 十 分钟。|Không xa, đi bộ mười phút.|Not far, ten minutes on foot.', ask: ['Cảm ơn họ.', 'Thank them.'], replies: `谢谢 你！|Cảm ơn bạn!|Thank you!|e
太 好 了， 谢谢！|Tốt quá, cảm ơn!|Great, thanks!|e
不客气！|Không có gì!|You are welcome!|x|不客气 là lời đáp của người được cảm ơn. Bạn là người nói 谢谢.|不客气 is said by the person being thanked. You should say 谢谢.` },
      f: { say: '十 分钟 就 到 了。|Mười phút là tới.|You will be there in ten minutes.', ask: ['Cảm ơn họ.', 'Thank them.'], replies: `谢谢 你！|Cảm ơn bạn!|Thank you!|e
太 好 了， 谢谢！|Tốt quá, cảm ơn!|Great, thanks!|e
没关系！|Không sao!|No problem!|x|没关系 đáp lại lời xin lỗi. Ở đây bạn cần cảm ơn.|没关系 answers an apology. Here you should say thank you.` },
      e: { say: '不客气！ 再见！|Không có gì! Tạm biệt!|You are welcome! Bye!' }
    } },
  { id: 'taxi', char: '车', zh: '坐 出租车', name: ['Đi taxi', 'Taking a taxi'], who: ['Tài xế', 'Driver'],
    set: ['Bạn lên taxi ra sân bay. Chuyến bay của bạn lúc ba giờ chiều.', 'You take a taxi to the airport. Your flight is at three in the afternoon.'],
    steps: {
      a: { say: '你好！ 你 去 哪儿？|Chào bạn! Bạn đi đâu?|Hello! Where to?', ask: ['Nói bạn ra sân bay.', 'Say you are going to the airport.'], replies: `我 去 机场。|Tôi ra sân bay.|I am going to the airport.|b
你好， 我 要 去 机场。|Chào bác, tôi muốn ra sân bay.|Hello, I need to go to the airport.|b
我 在 机场。|Tôi đang ở sân bay.|I am at the airport.|x|在 là đang ở. Nơi muốn đến thì dùng 去.|在 means you are there now. For where you are going, use 去.` },
      b: { say: '好 的。 你 的 飞机 是 几 点 的？|Được. Chuyến bay của bạn lúc mấy giờ?|OK. What time is your flight?', ask: ['Nói giờ bay. Nếu vội, nhờ đi nhanh một chút.', 'Say the time. If you are in a hurry, ask to go faster.'], replies: `下午 三 点 的。|Ba giờ chiều.|Three in the afternoon.|c
三 点 的， 请 快 一点儿。|Ba giờ, xin đi nhanh một chút.|Three o'clock. Please go a bit faster.|q
三 个 小时。|Ba tiếng đồng hồ.|Three hours.|x|三个小时 là khoảng thời gian. Giờ trên đồng hồ là 三点.|三个小时 is a length of time. The time on a clock is 三点.` },
      c: { say: '时间 还 早， 没 问题。|Còn sớm, không vấn đề gì.|There is plenty of time, no problem.', ask: ['Hỏi mất bao lâu, hoặc mấy giờ đến nơi.', 'Ask how long it takes, or when you will arrive.'], replies: `到 机场 要 多 长 时间？|Đến sân bay mất bao lâu?|How long does it take to the airport?|d
我们 几 点 能 到？|Mấy giờ chúng ta đến được?|What time will we get there?|g
你 今年 多 大？|Năm nay bạn bao nhiêu tuổi?|How old are you?|x|多大 hỏi tuổi. Hỏi mất bao lâu dùng 多长时间.|多大 asks for age. For how long, use 多长时间.` },
      q: { say: '好， 没 问题。 这 条 路 很 快。|Được, không vấn đề gì. Đường này nhanh lắm.|Sure, no problem. This road is fast.', ask: ['Hỏi mất bao lâu, hoặc mấy giờ đến nơi.', 'Ask how long it takes, or when you will arrive.'], replies: `到 机场 要 多 长 时间？|Đến sân bay mất bao lâu?|How long does it take to the airport?|d
我们 几 点 能 到？|Mấy giờ chúng ta đến được?|What time will we get there?|g
你 今年 多 大？|Năm nay bạn bao nhiêu tuổi?|How old are you?|x|多大 hỏi tuổi. Hỏi mất bao lâu dùng 多长时间.|多大 asks for age. For how long, use 多长时间.` },
      d: { say: '三 十 分钟。 你 是 来 旅游 的 吗？|Ba mươi phút. Bạn đến du lịch à?|Thirty minutes. Are you here on holiday?', ask: ['Trả lời theo ý bạn.', 'Answer for yourself.'], replies: `是 的， 我 是 来 旅游 的。|Vâng, tôi đến du lịch.|Yes, I am here on holiday.|e
不 是， 我 是 来 工作 的。|Không, tôi đến làm việc.|No, I am here for work.|e
我 是 坐 飞机 来 的。|Tôi đến bằng máy bay.|I came by plane.|x|Câu này trả lời đến bằng gì (怎么来的). Bác ấy hỏi đến để làm gì.|This says how you came (怎么来的). They asked why you came.` },
      g: { say: '一 点 就 能 到。 你 是 来 旅游 的 吗？|Một giờ là đến được. Bạn đến du lịch à?|We will be there by one. Are you here on holiday?', ask: ['Trả lời theo ý bạn.', 'Answer for yourself.'], replies: `是 的， 我 是 来 旅游 的。|Vâng, tôi đến du lịch.|Yes, I am here on holiday.|e
不 是， 我 是 来 工作 的。|Không, tôi đến làm việc.|No, I am here for work.|e
我 是 坐 飞机 来 的。|Tôi đến bằng máy bay.|I came by plane.|x|Câu này trả lời đến bằng gì (怎么来的). Bác ấy hỏi đến để làm gì.|This says how you came (怎么来的). They asked why you came.` },
      e: { say: '欢迎 下 次 再 来！ 机场 到 了， 一共 六 十 块。|Mong bạn lại đến! Tới sân bay rồi, tất cả sáu mươi tệ.|Come again! Here we are at the airport. Sixty yuan.', ask: ['Trả tiền và cảm ơn.', 'Pay and say thank you.'], replies: `给 你 六 十 块， 谢谢！|Gửi bác sáu mươi tệ, cảm ơn!|Here is sixty yuan, thank you!|f
可以 用 手机 付款 吗？|Trả bằng điện thoại được không?|Can I pay by phone?|p
我 六 十 岁。|Tôi sáu mươi tuổi.|I am sixty years old.|x|岁 là tuổi. Tiền dùng 块.|岁 is for age. For money, use 块.` },
      p: { say: '可以。 谢谢， 再见！|Được. Cảm ơn, tạm biệt!|Yes. Thank you, bye!' },
      f: { say: '不客气， 再见！|Không có gì, tạm biệt!|You are welcome, bye!' }
    } },
  { id: 'date', char: '约', zh: '和 朋友 见面', name: ['Hẹn bạn đi chơi', 'Making plans'], who: ['Bạn của bạn', 'Your friend'],
    set: ['Hôm nay là thứ sáu. Bạn của bạn muốn rủ bạn đi chơi cuối tuần.', 'It is Friday. Your friend wants to meet up at the weekend.'],
    steps: {
      a: { say: '明天 你 有 时间 吗？|Ngày mai bạn có thời gian không?|Are you free tomorrow?', ask: ['Nói có, hoặc nói bạn bận.', 'Say yes, or say you are busy.'], replies: `有 啊！ 什么 事？|Có! Có chuyện gì thế?|Yes! What is up?|b
对不起， 明天 我 要 工作。|Xin lỗi, ngày mai mình phải đi làm.|Sorry, I have to work tomorrow.|s
现在 五 点。|Bây giờ năm giờ.|It is five o'clock.|x|有时间吗 hỏi có rảnh không, không hỏi mấy giờ.|有时间吗 asks if you are free, not what time it is.` },
      b: { say: '我们 去 看 电影， 好 吗？|Mình đi xem phim nhé?|Shall we go to the cinema?', ask: ['Nhận lời, hoặc rủ đi uống cà phê.', 'Accept, or suggest coffee instead.'], replies: `好 啊！ 几 点 见？|Được chứ! Mấy giờ gặp?|Sure! What time?|c
我 不 想 看 电影， 我们 去 喝 咖啡 吧。|Mình không muốn xem phim, mình đi uống cà phê đi.|I do not feel like a film. Let us get coffee.|k
我 昨天 看 了 电影。|Hôm qua mình đã xem phim.|I watched a film yesterday.|x|Câu này chưa cho biết bạn có đi hay không. Hãy nói 好啊 hoặc đề nghị việc khác.|This does not say if you will go. Say 好啊 or suggest something else.` },
      s: { say: '那 星期天 呢？ 我们 去 看 电影， 好 吗？|Thế chủ nhật thì sao? Mình đi xem phim nhé?|How about Sunday? Shall we go to the cinema?', ask: ['Nhận lời, hoặc rủ đi uống cà phê.', 'Accept, or suggest coffee instead.'], replies: `好 啊！ 几 点 见？|Được chứ! Mấy giờ gặp?|Sure! What time?|c
星期天 可以。 我们 去 喝 咖啡 吧。|Chủ nhật thì được. Mình đi uống cà phê đi.|Sunday works. Let us get coffee.|k
今天 是 星期天。|Hôm nay là chủ nhật.|Today is Sunday.|x|Hôm nay là thứ sáu. Bạn ấy hỏi chủ nhật bạn có đi được không.|Today is Friday. They asked if Sunday works for you.` },
      c: { say: '下午 三 点， 怎么样？|Ba giờ chiều, được không?|How about three in the afternoon?', ask: ['Đồng ý, hoặc xin đổi sang bốn giờ.', 'Agree, or ask to make it four.'], replies: `可以！ 在 哪儿 见？|Được! Gặp ở đâu?|OK! Where shall we meet?|d
三 点 我 有 事， 四 点 可以 吗？|Ba giờ mình có việc, bốn giờ được không?|I am busy at three. Is four OK?|f
三 点 太 贵 了。|Ba giờ đắt quá.|Three is too expensive.|x|贵 nói về giá tiền. Nói giờ không hợp thì dùng 我有事.|贵 is about price. If the time does not suit you, say 我有事.` },
      k: { say: '好 啊！ 下午 三 点， 怎么样？|Được chứ! Ba giờ chiều, được không?|Sure! How about three in the afternoon?', ask: ['Đồng ý, hoặc xin đổi sang bốn giờ.', 'Agree, or ask to make it four.'], replies: `可以！ 在 哪儿 见？|Được! Gặp ở đâu?|OK! Where shall we meet?|d
三 点 我 有 事， 四 点 可以 吗？|Ba giờ mình có việc, bốn giờ được không?|I am busy at three. Is four OK?|f
三 点 太 贵 了。|Ba giờ đắt quá.|Three is too expensive.|x|贵 nói về giá tiền. Nói giờ không hợp thì dùng 我有事.|贵 is about price. If the time does not suit you, say 我有事.` },
      d: { say: '在 学校 门口 见 吧。|Gặp ở cổng trường nhé.|Let us meet at the school gate.', ask: ['Đồng ý, hoặc đề nghị ga tàu điện ngầm vì trường xa.', 'Agree, or suggest the metro because the school is far.'], replies: `好 的， 学校 门口 见！|Được, gặp ở cổng trường!|OK, see you at the school gate!|y
学校 太 远 了， 在 地铁 站 见， 好 吗？|Trường xa quá, gặp ở ga tàu điện ngầm được không?|The school is too far. Can we meet at the metro station?|z
我 在 学校 学习。|Mình học ở trường.|I study at school.|x|Bạn ấy đang chọn chỗ hẹn. Hãy nói 好的, hoặc đề nghị chỗ khác bằng 在…见.|They are choosing a place. Say 好的, or suggest another with 在…见.` },
      f: { say: '可以！ 我们 在 学校 门口 见 吧。|Được! Mình gặp ở cổng trường nhé.|OK! Let us meet at the school gate.', ask: ['Đồng ý, hoặc đề nghị ga tàu điện ngầm vì trường xa.', 'Agree, or suggest the metro because the school is far.'], replies: `好 的， 学校 门口 见！|Được, gặp ở cổng trường!|OK, see you at the school gate!|y
学校 太 远 了， 在 地铁 站 见， 好 吗？|Trường xa quá, gặp ở ga tàu điện ngầm được không?|The school is too far. Can we meet at the metro station?|z
我 在 学校 学习。|Mình học ở trường.|I study at school.|x|Bạn ấy đang chọn chỗ hẹn. Hãy nói 好的, hoặc đề nghị chỗ khác bằng 在…见.|They are choosing a place. Say 好的, or suggest another with 在…见.` },
      y: { say: '好， 再见！|Được, tạm biệt!|Great, bye!' },
      z: { say: '没 问题， 地铁 站 见！|Không vấn đề gì, gặp ở ga tàu điện ngầm!|No problem, see you at the metro!' }
    } },
  { id: 'call', char: '喂', zh: '打 电话', name: ['Gọi điện thoại', 'Making a phone call'], who: ['Mẹ của Tiểu Hồng', "Xiaohong's mother"],
    set: ['Bạn là 小明, gọi điện đến nhà Tiểu Hồng. Mẹ của bạn ấy nghe máy.', "You are 小明 and call Xiaohong's home. Her mother answers."],
    steps: {
      a: { say: '喂， 你好！ 你 找 谁？|A lô, chào bạn! Bạn tìm ai?|Hello! Who are you calling for?', ask: ['Nói bạn tìm Tiểu Hồng.', 'Say you want to speak to Xiaohong.'], replies: `您 好， 请问 小红 在 吗？|Cháu chào cô, cho cháu hỏi Tiểu Hồng có nhà không ạ?|Hello, is Xiaohong there, please?|b
您 好， 我 找 小红。|Cháu chào cô, cháu tìm Tiểu Hồng ạ.|Hello, I would like to speak to Xiaohong.|b
您 好， 小红 是 谁？|Cháu chào cô, Tiểu Hồng là ai ạ?|Hello, who is Xiaohong?|x|Bạn gọi để gặp Tiểu Hồng, nên nói 我找小红.|You are calling to speak to Xiaohong, so say 我找小红.` },
      b: { say: '她 不 在 家。 你 是 哪 位？|Nó không có nhà. Cháu là ai thế?|She is not at home. Who is this?', ask: ['Nói bạn là ai.', 'Say who you are.'], replies: `我 是 她 的 同学 小明。|Cháu là Tiểu Minh, bạn học của bạn ấy ạ.|I am Xiaoming, her classmate.|c
我 叫 小明， 是 她 的 朋友。|Cháu tên là Tiểu Minh, bạn của bạn ấy ạ.|My name is Xiaoming. I am a friend of hers.|c
她 是 我 的 同学。|Bạn ấy là bạn học của cháu.|She is my classmate.|x|Câu này nói về Tiểu Hồng. Cô ấy hỏi bạn là ai, hãy bắt đầu bằng 我是.|This is about Xiaohong. She asked who you are, so start with 我是.` },
      c: { say: '她 去 买 东西 了。 你 有 什么 事 吗？|Nó đi mua đồ rồi. Cháu có việc gì không?|She has gone shopping. Is there something you need?', ask: ['Hỏi khi nào bạn ấy về, hoặc nhờ bạn ấy gọi lại.', 'Ask when she will be back, or ask for a call back.'], replies: `她 什么 时候 回来？|Khi nào bạn ấy về ạ?|When will she be back?|d
请 让 她 给 我 打 电话， 好 吗？|Cô nhắn bạn ấy gọi điện cho cháu được không ạ?|Could you ask her to call me, please?|f
她 什么 时候 去 了？|Bạn ấy đi lúc nào rồi ạ?|When did she go?|x|Câu này hỏi lúc đi. Bạn cần biết lúc về, dùng 回来.|This asks when she left. You need when she returns: 回来.` },
      d: { say: '她 六 点 回来。 你 晚上 再 打， 好 吗？|Sáu giờ nó về. Tối cháu gọi lại nhé?|She will be back at six. Can you call again tonight?', ask: ['Đồng ý và cảm ơn.', 'Agree and thank her.'], replies: `好 的， 我 晚上 再 打。 谢谢 您！|Vâng, tối cháu gọi lại. Cháu cảm ơn cô!|OK, I will call again tonight. Thank you!|e
好， 我 七 点 再 打。 谢谢！|Vâng, bảy giờ cháu gọi lại. Cháu cảm ơn!|OK, I will call again at seven. Thanks!|e
好 的， 我 昨天 再 打。|Vâng, hôm qua cháu gọi lại.|OK, I will call again yesterday.|x|昨天 là hôm qua. Hãy nói một lúc sắp tới, như 晚上.|昨天 is yesterday. Use a time to come, such as 晚上.` },
      f: { say: '没 问题。 她 知道 你 的 电话 吗？|Được chứ. Nó có biết số của cháu không?|No problem. Does she know your number?', ask: ['Nói bạn ấy biết rồi, và cảm ơn.', 'Say she does, and thank her.'], replies: `她 知道。 谢谢 您！|Bạn ấy biết ạ. Cháu cảm ơn cô!|She does. Thank you!|e
知道， 她 有 我 的 电话。 谢谢！|Có ạ, bạn ấy có số của cháu. Cháu cảm ơn!|Yes, she has my number. Thanks!|e
我 不 知道 她 的 电话。|Cháu không biết số của bạn ấy.|I do not know her number.|x|Câu này đổi ngược người. Cô ấy hỏi Tiểu Hồng có biết số của bạn không.|This swaps the people. She asked if Xiaohong knows your number.` },
      e: { say: '不客气， 再见！|Không có gì, chào cháu!|You are welcome, goodbye!' }
    } },
  { id: 'eat', char: '菜', zh: '在 饭馆 吃 饭', name: ['Ăn ở nhà hàng', 'At a restaurant'], who: ['Nhân viên phục vụ', 'Waiter'],
    set: ['Buổi trưa, bạn vào một quán ăn. Nhân viên ra đón bạn.', 'It is lunchtime and you walk into a restaurant. The waiter greets you.'],
    steps: {
      a: { say: '你好， 欢迎！ 请问 几 位？|Chào bạn, mời vào! Xin hỏi mấy người?|Hello, welcome! How many people?', ask: ['Nói số người.', 'Say how many people.'], replies: `两 位， 谢谢。|Hai người, cảm ơn.|Two, thank you.|b
就 我 一 个 人。|Chỉ một mình tôi thôi.|Just me.|c
两 点， 谢谢。|Hai giờ, cảm ơn.|Two o'clock, thank you.|x|两点 là hai giờ. Đếm khách thì nói 两位.|两点 means two o'clock. To count guests, say 两位.` },
      b: { say: '好， 两 位 请 坐 这边。 这 是 菜单， 你们 想 吃 什么？|Vâng, mời hai vị ngồi bên này. Đây là thực đơn, hai vị muốn ăn gì?|This way, please. Here is the menu. What would you both like?', ask: ['Gọi món, hoặc hỏi món nào ngon.', 'Order something, or ask which dish is good.'], replies: `我 要 一 碗 牛肉 面。|Cho tôi một bát mì bò.|I would like a bowl of beef noodles.|d
什么 菜 好吃？|Món nào ngon?|Which dish is good?|r
我 吃 了 午饭。|Tôi ăn trưa rồi.|I have had lunch.|x|Câu này nói bạn đã ăn rồi. Gọi món thì dùng 我要.|This says you have already eaten. To order, use 我要.` },
      c: { say: '好， 请 坐 这边。 这 是 菜单， 你 想 吃 什么？|Vâng, mời ngồi bên này. Đây là thực đơn, bạn muốn ăn gì?|This way, please. Here is the menu. What would you like?', ask: ['Gọi món, hoặc hỏi món nào ngon.', 'Order something, or ask which dish is good.'], replies: `我 要 一 碗 牛肉 面。|Cho tôi một bát mì bò.|I would like a bowl of beef noodles.|d
什么 菜 好吃？|Món nào ngon?|Which dish is good?|r
我 吃 了 午饭。|Tôi ăn trưa rồi.|I have had lunch.|x|Câu này nói bạn đã ăn rồi. Gọi món thì dùng 我要.|This says you have already eaten. To order, use 我要.` },
      r: { say: '这个 鱼 非常 好吃， 客人 都 喜欢。|Món cá này rất ngon, khách ai cũng thích.|This fish is very good. All our guests like it.', ask: ['Gọi món cá, hoặc nói bạn không ăn cá và gọi món khác.', 'Order the fish, or say you do not eat fish and order something else.'], replies: `好， 我 要 这个 鱼 和 一 碗 米饭。|Được, cho tôi món cá này và một bát cơm.|OK, I will have the fish and a bowl of rice.|g
我 不 吃 鱼， 来 一 碗 牛肉 面 吧。|Tôi không ăn cá, cho tôi một bát mì bò.|I do not eat fish. A bowl of beef noodles, please.|d
这个 鱼 很 漂亮。|Con cá này đẹp quá.|This fish is beautiful.|x|Câu này chỉ khen con cá đẹp. Gọi món thì dùng 我要 hoặc 来一碗.|This only says the fish is beautiful. To order, use 我要 or 来一碗.` },
      d: { say: '牛肉 面 有点儿 辣， 可以 吗？|Mì bò hơi cay, được không?|The beef noodles are a bit spicy. Is that OK?', ask: ['Nói được, hoặc nói bạn không ăn được cay.', 'Say it is fine, or say you cannot eat spicy food.'], replies: `可以， 我 喜欢 吃 辣 的。|Được, tôi thích ăn cay.|Fine, I like spicy food.|g
我 不 能 吃 辣 的， 请 不要 放 辣椒。|Tôi không ăn được cay, xin đừng cho ớt.|I cannot eat spicy food. No chilli, please.|i
可以， 我 有点儿 累。|Được, tôi hơi mệt.|Fine, I am a bit tired.|x|累 (lèi) là mệt. Cay là 辣 (là).|累 (lèi) means tired. Spicy is 辣 (là).` },
      g: { say: '好 的。 你 想 喝 什么？|Vâng. Bạn muốn uống gì?|OK. What would you like to drink?', ask: ['Gọi đồ uống, hoặc nói không cần.', 'Order a drink, or say you do not need one.'], replies: `来 一 杯 茶 吧。|Cho tôi một cốc trà.|A cup of tea, please.|j
不用 了， 谢谢。|Không cần đâu, cảm ơn.|No, thank you.|k
我 很 饿。|Tôi đói lắm.|I am very hungry.|x|饿 là đói. Họ đang hỏi bạn uống gì.|饿 means hungry. They asked what you want to drink.` },
      i: { say: '没 问题， 不 放 辣椒。 你 想 喝 什么？|Không vấn đề gì, không cho ớt. Bạn muốn uống gì?|No problem, no chilli. What would you like to drink?', ask: ['Gọi đồ uống, hoặc nói không cần.', 'Order a drink, or say you do not need one.'], replies: `来 一 杯 茶 吧。|Cho tôi một cốc trà.|A cup of tea, please.|j
不用 了， 谢谢。|Không cần đâu, cảm ơn.|No, thank you.|k
我 很 饿。|Tôi đói lắm.|I am very hungry.|x|饿 là đói. Họ đang hỏi bạn uống gì.|饿 means hungry. They asked what you want to drink.` },
      j: { say: '好， 你 的 茶 和 菜 都 来 了。 好吃 吗？|Đây, trà và món ăn của bạn đến rồi. Có ngon không?|Here are your tea and your food. Is it good?', ask: ['Khen món ăn, rồi xin tính tiền.', 'Say the food is good, then ask to pay.'], replies: `很 好吃！ 我 要 买单。|Ngon lắm! Cho tôi tính tiền.|Delicious! The bill, please.|l
好吃。 请问， 一共 多少 钱？|Ngon. Xin hỏi, tất cả bao nhiêu tiền?|It is good. How much is it altogether?|l
很 好看！ 我 要 买单。|Đẹp lắm! Cho tôi tính tiền.|It looks good! The bill, please.|x|好看 là đẹp. Khen món ăn ngon thì nói 好吃.|好看 means good-looking. For tasty food, say 好吃.` },
      k: { say: '好 的。 你 的 菜 来 了。 好吃 吗？|Vâng. Món ăn của bạn đến rồi. Có ngon không?|OK. Here is your food. Is it good?', ask: ['Khen món ăn, rồi xin tính tiền.', 'Say the food is good, then ask to pay.'], replies: `很 好吃！ 我 要 买单。|Ngon lắm! Cho tôi tính tiền.|Delicious! The bill, please.|m
好吃。 请问， 一共 多少 钱？|Ngon. Xin hỏi, tất cả bao nhiêu tiền?|It is good. How much is it altogether?|m
很 好看！ 我 要 买单。|Đẹp lắm! Cho tôi tính tiền.|It looks good! The bill, please.|x|好看 là đẹp. Khen món ăn ngon thì nói 好吃.|好看 means good-looking. For tasty food, say 好吃.` },
      l: { say: '一共 四 十 五 块。 你 怎么 付款？|Tất cả bốn mươi lăm tệ. Bạn trả bằng gì?|That is forty-five yuan. How will you pay?', ask: ['Chọn cách trả tiền.', 'Choose how to pay.'], replies: `我 用 手机 付款。|Tôi trả bằng điện thoại.|I will pay by phone.|e
可以 用 信用卡 吗？|Dùng thẻ tín dụng được không?|Can I use a credit card?|f
我 想 买 手机。|Tôi muốn mua điện thoại.|I want to buy a phone.|x|买手机 là mua điện thoại. Trả bằng điện thoại là 用手机付款.|买手机 means buy a phone. To pay by phone is 用手机付款.` },
      m: { say: '一共 四 十 块。 你 怎么 付款？|Tất cả bốn mươi tệ. Bạn trả bằng gì?|That is forty yuan. How will you pay?', ask: ['Chọn cách trả tiền.', 'Choose how to pay.'], replies: `我 用 手机 付款。|Tôi trả bằng điện thoại.|I will pay by phone.|e
可以 用 信用卡 吗？|Dùng thẻ tín dụng được không?|Can I use a credit card?|f
我 想 买 手机。|Tôi muốn mua điện thoại.|I want to buy a phone.|x|买手机 là mua điện thoại. Trả bằng điện thoại là 用手机付款.|买手机 means buy a phone. To pay by phone is 用手机付款.` },
      e: { say: '好 了， 谢谢！ 欢迎 下 次 再 来！|Xong rồi, cảm ơn! Lần sau lại đến nhé!|All done, thank you! Come again!' },
      f: { say: '可以， 没 问题。 谢谢， 欢迎 下 次 再 来！|Được, không vấn đề gì. Cảm ơn, lần sau lại đến nhé!|Sure, no problem. Thank you, come again!' }
    } },
  { id: 'hotel', char: '房', zh: '住 酒店', name: ['Nhận phòng khách sạn', 'Checking in at a hotel'], who: ['Lễ tân', 'Receptionist'],
    set: ['Buổi tối, bạn đến khách sạn. Bạn tên là 小明 và đã đặt một phòng trên mạng, ở hai ngày.', 'You arrive at a hotel in the evening. Your name is 小明 and you booked a room online for two days.'],
    steps: {
      a: { say: '您 好， 欢迎！ 您 订 房间 了 吗？|Xin chào quý khách! Anh chị đã đặt phòng chưa?|Hello, welcome! Have you booked a room?', ask: ['Nói bạn đã đặt phòng.', 'Say you have booked.'], replies: `订 了， 我 叫 小明。|Đặt rồi, tôi tên là Tiểu Minh.|Yes, my name is Xiaoming.|b
我 在 网上 订 了 一 个 房间。|Tôi đã đặt một phòng trên mạng.|I booked a room online.|n
我 想 买 一 个 房间。|Tôi muốn mua một phòng.|I want to buy a room.|x|买 là mua hẳn. Đặt phòng là 订房间.|买 means buy. To book a room is 订房间.` },
      n: { say: '好 的。 请问， 您 叫 什么 名字？|Vâng. Xin hỏi, anh chị tên là gì?|OK. May I have your name?', ask: ['Nói tên của bạn.', 'Say your name.'], replies: `我 叫 小明。|Tôi tên là Tiểu Minh.|My name is Xiaoming.|b
我 的 名字 是 小明。|Tên tôi là Tiểu Minh.|My name is Xiaoming.|b
我 姓 小明。|Tôi họ Tiểu Minh.|My surname is Xiaoming.|x|姓 chỉ đi với họ. Nói tên thì dùng 叫.|姓 is only for surnames. To say your name, use 叫.` },
      b: { say: '找 到 了。 一 个 房间， 住 两 天， 对 吗？|Tìm thấy rồi. Một phòng, ở hai ngày, đúng không ạ?|Found it. One room for two days, is that right?', ask: ['Nói đúng, hoặc xin ở ba ngày.', 'Say it is right, or ask to stay three days.'], replies: `对， 住 两 天。|Đúng, ở hai ngày.|Yes, two days.|c
对不起， 我 想 住 三 天， 可以 吗？|Xin lỗi, tôi muốn ở ba ngày, được không?|Sorry, I would like to stay three days. Is that OK?|t
对， 我 住 在 河内。|Đúng, tôi sống ở Hà Nội.|Yes, I live in Hanoi.|x|Câu này nói nhà bạn ở đâu. Họ hỏi bạn ở khách sạn mấy ngày.|This says where your home is. They asked how many days you will stay.` },
      c: { say: '好 的。 请 给 我 看 一下 您 的 护照。|Vâng. Cho tôi xem hộ chiếu ạ.|OK. May I see your passport, please?', ask: ['Đưa hộ chiếu, hoặc xin đợi một chút.', 'Hand over your passport, or ask them to wait.'], replies: `给 您， 这 是 我 的 护照。|Gửi chị, đây là hộ chiếu của tôi.|Here you are, this is my passport.|d
请 等 一下， 护照 在 箱子 里。|Xin đợi một chút, hộ chiếu ở trong va li.|Just a moment, it is in my suitcase.|w
谢谢， 我 不 看。|Cảm ơn, tôi không xem.|Thanks, I will not look.|x|Họ xin xem hộ chiếu của bạn, không phải mời bạn xem. Hãy nói 给您.|They want to see your passport. They are not offering you something to look at. Say 给您.` },
      t: { say: '没 问题， 住 三 天。 请 给 我 看 一下 您 的 护照。|Không vấn đề gì, ở ba ngày. Cho tôi xem hộ chiếu ạ.|No problem, three days. May I see your passport, please?', ask: ['Đưa hộ chiếu, hoặc xin đợi một chút.', 'Hand over your passport, or ask them to wait.'], replies: `给 您， 这 是 我 的 护照。|Gửi chị, đây là hộ chiếu của tôi.|Here you are, this is my passport.|d
请 等 一下， 护照 在 箱子 里。|Xin đợi một chút, hộ chiếu ở trong va li.|Just a moment, it is in my suitcase.|w
谢谢， 我 不 看。|Cảm ơn, tôi không xem.|Thanks, I will not look.|x|Họ xin xem hộ chiếu của bạn, không phải mời bạn xem. Hãy nói 给您.|They want to see your passport. They are not offering you something to look at. Say 给您.` },
      d: { say: '谢谢。 您 的 房间 是 八 零 三， 在 八 楼。|Cảm ơn. Phòng của anh chị là 803, ở tầng tám.|Thank you. Your room is 803, on the eighth floor.', ask: ['Hỏi giờ ăn sáng, hoặc hỏi thang máy ở đâu.', 'Ask about breakfast time, or where the lift is.'], replies: `请问， 早饭 几 点 开始？|Xin hỏi, bữa sáng mấy giờ bắt đầu?|Excuse me, what time does breakfast start?|f
请问， 电梯 在 哪儿？|Xin hỏi, thang máy ở đâu?|Excuse me, where is the lift?|g
请问， 现在 是 早上 吗？|Xin hỏi, bây giờ là buổi sáng à?|Excuse me, is it morning now?|x|Câu này hỏi bây giờ có phải buổi sáng không. Bữa sáng là 早饭.|This asks if it is morning now. Breakfast is 早饭.` },
      w: { say: '没关系， 不 急。 好， 您 的 房间 是 八 零 三， 在 八 楼。|Không sao, không vội ạ. Xong rồi, phòng của anh chị là 803, ở tầng tám.|No problem, no hurry. All set, your room is 803, on the eighth floor.', ask: ['Hỏi giờ ăn sáng, hoặc hỏi thang máy ở đâu.', 'Ask about breakfast time, or where the lift is.'], replies: `请问， 早饭 几 点 开始？|Xin hỏi, bữa sáng mấy giờ bắt đầu?|Excuse me, what time does breakfast start?|f
请问， 电梯 在 哪儿？|Xin hỏi, thang máy ở đâu?|Excuse me, where is the lift?|g
请问， 现在 是 早上 吗？|Xin hỏi, bây giờ là buổi sáng à?|Excuse me, is it morning now?|x|Câu này hỏi bây giờ có phải buổi sáng không. Bữa sáng là 早饭.|This asks if it is morning now. Breakfast is 早饭.` },
      f: { say: '早上 七 点 开始， 在 二 楼 吃。|Bảy giờ sáng bắt đầu, ăn ở tầng hai.|It starts at seven in the morning, on the second floor.', ask: ['Cảm ơn, hoặc nhờ xách giúp hành lý.', 'Say thank you, or ask for help with your bags.'], replies: `好 的， 谢谢 您！|Vâng, cảm ơn chị!|OK, thank you!|e
我 的 行李 很 多， 可以 帮 我 拿 一下 吗？|Hành lý của tôi nhiều quá, xách giúp tôi được không?|I have a lot of luggage. Could you help me carry it?|h
不客气！|Không có gì!|You are welcome!|x|不客气 là lời đáp của người được cảm ơn. Bạn là người nói 谢谢.|不客气 is said by the person being thanked. You should say 谢谢.` },
      g: { say: '往 前 走， 电梯 在 左边。|Đi thẳng, thang máy ở bên trái.|Go straight. The lift is on the left.', ask: ['Cảm ơn, hoặc nhờ xách giúp hành lý.', 'Say thank you, or ask for help with your bags.'], replies: `好 的， 谢谢 您！|Vâng, cảm ơn chị!|OK, thank you!|e
我 的 行李 很 多， 可以 帮 我 拿 一下 吗？|Hành lý của tôi nhiều quá, xách giúp tôi được không?|I have a lot of luggage. Could you help me carry it?|h
不客气！|Không có gì!|You are welcome!|x|不客气 là lời đáp của người được cảm ơn. Bạn là người nói 谢谢.|不客气 is said by the person being thanked. You should say 谢谢.` },
      e: { say: '不客气， 您 早点儿 休息！|Không có gì, chúc anh chị nghỉ ngơi sớm!|You are welcome. Have a good rest!' },
      h: { say: '当然 可以， 我 帮 您 拿。 请 跟 我 来。|Tất nhiên là được, để tôi xách giúp. Mời đi theo tôi.|Of course, I will help you. Please follow me.' }
    } },
  { id: 'sick', char: '病', zh: '去 医院 看病', name: ['Đi khám bệnh', 'Seeing a doctor'], who: ['Bác sĩ', 'Doctor'],
    set: ['Bạn thấy không khỏe nên đến bệnh viện khám.', 'You do not feel well, so you go to the hospital.'],
    steps: {
      a: { say: '你好， 请 坐。 你 哪儿 不 舒服？|Chào bạn, mời ngồi. Bạn khó chịu ở đâu?|Hello, please sit down. What is the matter?', ask: ['Nói bạn bị đau đầu và sốt, hoặc đau bụng.', 'Say you have a headache and a fever, or a stomach ache.'], replies: `我 头 疼， 还 发烧。|Tôi đau đầu, còn bị sốt nữa.|I have a headache and a fever.|b
医生， 我 肚子 疼。|Bác sĩ ơi, tôi đau bụng.|Doctor, my stomach hurts.|s
我 今天 很 舒服。|Hôm nay tôi rất dễ chịu.|I feel very well today.|x|舒服 là dễ chịu. Bị đau chỗ nào thì nói chỗ đó rồi thêm 疼.|舒服 means feeling well. To say something hurts, name it and add 疼.` },
      b: { say: '你 发烧 几 天 了？|Bạn sốt mấy ngày rồi?|How many days have you had the fever?', ask: ['Nói bạn sốt từ bao giờ.', 'Say since when.'], replies: `已经 两 天 了。|Đã hai ngày rồi.|Two days already.|c
昨天 晚上 开始 的。|Bắt đầu từ tối qua.|It started last night.|c
两 点 了。|Hai giờ rồi.|It is two o'clock.|x|两点 là hai giờ. Hai ngày là 两天.|两点 means two o'clock. Two days is 两天.` },
      s: { say: '你 今天 吃 了 什么？|Hôm nay bạn đã ăn gì?|What have you eaten today?', ask: ['Nói hôm nay bạn đã ăn gì.', 'Say what you have eaten today.'], replies: `我 吃 了 很 多 冰激凌。|Tôi ăn rất nhiều kem.|I ate a lot of ice cream.|d
我 今天 没 吃 东西。|Hôm nay tôi chưa ăn gì.|I have not eaten anything today.|g
我 想 吃 饺子。|Tôi muốn ăn sủi cảo.|I want to eat dumplings.|x|想吃 là muốn ăn. Bác sĩ hỏi bạn đã ăn gì, hãy dùng 吃了.|想吃 means want to eat. The doctor asked what you ate, so use 吃了.` },
      c: { say: '你 感冒 了。 你 对 什么 药 过敏 吗？|Bạn bị cảm rồi. Bạn có dị ứng thuốc nào không?|You have a cold. Are you allergic to any medicine?', ask: ['Trả lời có dị ứng thuốc không.', 'Say whether you are allergic to any medicine.'], replies: `没有， 我 不 过敏。|Không ạ, tôi không dị ứng.|No, I have no allergies.|p
我 不 知道， 我 没 吃 过 中国 的 药。|Tôi không biết, tôi chưa uống thuốc Trung Quốc bao giờ.|I do not know. I have never taken Chinese medicine.|q
我 不 喜欢 吃 药。|Tôi không thích uống thuốc.|I do not like taking medicine.|x|Bác sĩ hỏi dị ứng, không hỏi sở thích. Không dị ứng là 不过敏.|The doctor asked about allergies, not what you like. No allergy is 不过敏.` },
      d: { say: '这 两 天 别 吃 冰激凌 了。 你 对 什么 药 过敏 吗？|Mấy hôm nay đừng ăn kem nữa. Bạn có dị ứng thuốc nào không?|No more ice cream for a couple of days. Are you allergic to any medicine?', ask: ['Trả lời có dị ứng thuốc không.', 'Say whether you are allergic to any medicine.'], replies: `没有， 我 不 过敏。|Không ạ, tôi không dị ứng.|No, I have no allergies.|p
我 不 知道， 我 没 吃 过 中国 的 药。|Tôi không biết, tôi chưa uống thuốc Trung Quốc bao giờ.|I do not know. I have never taken Chinese medicine.|q
我 不 喜欢 吃 药。|Tôi không thích uống thuốc.|I do not like taking medicine.|x|Bác sĩ hỏi dị ứng, không hỏi sở thích. Không dị ứng là 不过敏.|The doctor asked about allergies, not what you like. No allergy is 不过敏.` },
      g: { say: '不 吃 东西 不 行。 你 对 什么 药 过敏 吗？|Không ăn gì là không được. Bạn có dị ứng thuốc nào không?|You need to eat something. Are you allergic to any medicine?', ask: ['Trả lời có dị ứng thuốc không.', 'Say whether you are allergic to any medicine.'], replies: `没有， 我 不 过敏。|Không ạ, tôi không dị ứng.|No, I have no allergies.|p
我 不 知道， 我 没 吃 过 中国 的 药。|Tôi không biết, tôi chưa uống thuốc Trung Quốc bao giờ.|I do not know. I have never taken Chinese medicine.|q
我 不 喜欢 吃 药。|Tôi không thích uống thuốc.|I do not like taking medicine.|x|Bác sĩ hỏi dị ứng, không hỏi sở thích. Không dị ứng là 不过敏.|The doctor asked about allergies, not what you like. No allergy is 不过敏.` },
      p: { say: '好， 我 给 你 开 一些 药。|Được, tôi kê cho bạn ít thuốc.|Good, I will prescribe some medicine.', ask: ['Hỏi cách uống thuốc, hoặc mấy ngày thì khỏi.', 'Ask how to take it, or how soon you will be well.'], replies: `这个 药 怎么 吃？|Thuốc này uống thế nào?|How do I take this medicine?|r
我 几 天 能 好？|Mấy ngày thì tôi khỏi?|How many days until I am well?|u
这个 药 好吃 吗？|Thuốc này ngon không?|Does this medicine taste good?|x|好吃 là ngon. Hỏi cách uống thuốc thì nói 怎么吃.|好吃 means tasty. To ask how to take it, say 怎么吃.` },
      q: { say: '没关系， 我 先 给 你 检查 一下。 好， 没 问题， 吃 这个 药 吧。|Không sao, để tôi kiểm tra trước đã. Được rồi, không vấn đề gì, bạn uống thuốc này nhé.|That is fine, let me check first. OK, no problem. Take this medicine.', ask: ['Hỏi cách uống thuốc, hoặc mấy ngày thì khỏi.', 'Ask how to take it, or how soon you will be well.'], replies: `这个 药 怎么 吃？|Thuốc này uống thế nào?|How do I take this medicine?|r
我 几 天 能 好？|Mấy ngày thì tôi khỏi?|How many days until I am well?|u
这个 药 好吃 吗？|Thuốc này ngon không?|Does this medicine taste good?|x|好吃 là ngon. Hỏi cách uống thuốc thì nói 怎么吃.|好吃 means tasty. To ask how to take it, say 怎么吃.` },
      r: { say: '一 天 三 次， 吃 完 饭 以后 吃。|Một ngày ba lần, uống sau khi ăn cơm.|Three times a day, after meals.', ask: ['Cảm ơn, hoặc nhờ bác sĩ viết ra.', 'Say thank you, or ask the doctor to write it down.'], replies: `我 知道 了， 谢谢 医生！|Tôi biết rồi, cảm ơn bác sĩ!|I understand, thank you, doctor!|e
对不起， 您 可以 写 一下 吗？|Xin lỗi, bác sĩ viết ra giúp tôi được không?|Sorry, could you write it down?|f
好 的， 一 天 三 个 小时。|Vâng, một ngày ba tiếng.|OK, three hours a day.|x|小时 là tiếng đồng hồ. Số lần uống dùng 次: 一天三次.|小时 means hour. For how many times, use 次: 一天三次.` },
      u: { say: '两 三 天 就 好 了。 这个 药 一 天 吃 三 次。|Hai ba ngày là khỏi. Thuốc này một ngày uống ba lần.|You will be well in two or three days. Take this three times a day.', ask: ['Cảm ơn, hoặc nhờ bác sĩ viết ra.', 'Say thank you, or ask the doctor to write it down.'], replies: `我 知道 了， 谢谢 医生！|Tôi biết rồi, cảm ơn bác sĩ!|I understand, thank you, doctor!|e
对不起， 您 可以 写 一下 吗？|Xin lỗi, bác sĩ viết ra giúp tôi được không?|Sorry, could you write it down?|f
好 的， 一 天 三 个 小时。|Vâng, một ngày ba tiếng.|OK, three hours a day.|x|小时 là tiếng đồng hồ. Số lần uống dùng 次: 一天三次.|小时 means hour. For how many times, use 次: 一天三次.` },
      e: { say: '不客气。 多 喝 水， 多 休息！|Không có gì. Uống nhiều nước, nghỉ ngơi nhiều nhé!|You are welcome. Drink plenty of water and rest!' },
      f: { say: '可以， 我 写 在 这儿 了。 多 喝 水， 多 休息！|Được, tôi viết ở đây rồi. Uống nhiều nước, nghỉ ngơi nhiều nhé!|Sure, I have written it here. Drink plenty of water and rest!' }
    } },
  { id: 'fly', char: '飞', zh: '在 机场', name: ['Ở sân bay', 'At the airport'], who: ['Nhân viên sân bay', 'Airport staff'],
    set: ['Bạn bay đi Bắc Kinh và đang làm thủ tục ở quầy.', 'You are flying to Beijing and are at the check-in desk.'],
    steps: {
      a: { say: '您 好， 请问 您 去 哪儿？|Xin chào, xin hỏi quý khách đi đâu?|Hello, where are you flying to?', ask: ['Nói bạn đi Bắc Kinh.', 'Say you are going to Beijing.'], replies: `我 去 北京。|Tôi đi Bắc Kinh.|I am going to Beijing.|b
您 好， 我 要 坐 飞机 去 北京。|Chào chị, tôi bay đi Bắc Kinh.|Hello, I am flying to Beijing.|b
我 是 从 北京 来 的。|Tôi đến từ Bắc Kinh.|I came from Beijing.|x|从北京来 là từ Bắc Kinh đến. Nơi muốn đến thì dùng 去.|从北京来 means coming from Beijing. For where you are going, use 去.` },
      b: { say: '请 给 我 您 的 护照。 您 有 行李 吗？|Cho tôi xin hộ chiếu. Quý khách có hành lý không?|Your passport, please. Do you have any luggage?', ask: ['Nói bạn có một va li, hoặc chỉ có một cái túi.', 'Say you have a suitcase, or just a bag.'], replies: `给 您。 我 有 一 个 箱子。|Gửi chị. Tôi có một cái va li.|Here you are. I have one suitcase.|c
给 您。 没有， 我 就 有 一 个 小 包。|Gửi chị. Không, tôi chỉ có một cái túi nhỏ.|Here you are. No, I just have a small bag.|d
给 您。 我 有 一 个 礼物。|Gửi chị. Tôi có một món quà.|Here you are. I have a present.|x|礼物 (lǐwù) là quà. Hành lý là 行李 (xíngli).|礼物 (lǐwù) means present. Luggage is 行李 (xíngli).` },
      c: { say: '请 把 箱子 放 在 这儿。 里面 有 电脑 吗？|Xin đặt va li ở đây. Bên trong có máy tính không?|Please put the suitcase here. Is there a computer inside?', ask: ['Nói không có, hoặc có và bạn sẽ lấy ra.', 'Say no, or say yes and that you will take it out.'], replies: `没有， 里面 都 是 衣服。|Không, bên trong toàn là quần áo.|No, it is all clothes.|d
有， 我 现在 拿 出来。|Có, tôi lấy ra ngay.|Yes, I will take it out now.|g
没有， 里面 很 大。|Không, bên trong rộng lắm.|No, it is very big inside.|x|很大 nói về độ rộng. Họ hỏi bên trong có gì, hãy dùng 有 hoặc 都是.|很大 is about size. They asked what is inside, so use 有 or 都是.` },
      d: { say: '好 的。 您 想 坐 靠窗 的 还是 过道 的？|Vâng. Quý khách muốn ngồi cạnh cửa sổ hay cạnh lối đi?|OK. Would you like a window seat or an aisle seat?', ask: ['Chọn chỗ ngồi.', 'Choose a seat.'], replies: `我 想 坐 靠窗 的。|Tôi muốn ngồi cạnh cửa sổ.|I would like a window seat.|h
过道 的， 谢谢。|Chỗ cạnh lối đi, cảm ơn.|The aisle, please.|h
我 想 坐 出租车。|Tôi muốn đi taxi.|I want to take a taxi.|x|坐出租车 là đi taxi. Họ hỏi bạn muốn ngồi chỗ nào trên máy bay.|坐出租车 means take a taxi. They asked which seat you want.` },
      g: { say: '谢谢！ 您 想 坐 靠窗 的 还是 过道 的？|Cảm ơn! Quý khách muốn ngồi cạnh cửa sổ hay cạnh lối đi?|Thank you! Would you like a window seat or an aisle seat?', ask: ['Chọn chỗ ngồi.', 'Choose a seat.'], replies: `我 想 坐 靠窗 的。|Tôi muốn ngồi cạnh cửa sổ.|I would like a window seat.|h
过道 的， 谢谢。|Chỗ cạnh lối đi, cảm ơn.|The aisle, please.|h
我 想 坐 出租车。|Tôi muốn đi taxi.|I want to take a taxi.|x|坐出租车 là đi taxi. Họ hỏi bạn muốn ngồi chỗ nào trên máy bay.|坐出租车 means take a taxi. They asked which seat you want.` },
      h: { say: '好， 这 是 您 的 登机牌。 九 点 在 十 二 号 登机口 上 飞机。|Vâng, đây là thẻ lên máy bay. Chín giờ lên máy bay ở cửa số mười hai.|Here is your boarding pass. Boarding is at nine, at gate twelve.', ask: ['Hỏi cửa ở đâu, hoặc nhờ nói lại số cửa.', 'Ask where the gate is, or ask for the gate number again.'], replies: `请问， 登机口 在 哪儿？|Xin hỏi, cửa lên máy bay ở đâu?|Excuse me, where is the gate?|i
对不起， 是 几 号 登机口？|Xin lỗi, là cửa số mấy ạ?|Sorry, which gate is it?|j
请问， 今天 几 号？|Xin hỏi, hôm nay ngày mấy?|Excuse me, what is the date today?|x|今天几号 hỏi ngày. Hỏi số cửa thì nói 几号登机口.|今天几号 asks for the date. For the gate number, say 几号登机口.` },
      i: { say: '往 前 走， 就 在 右边。|Đi thẳng, ở ngay bên phải.|Go straight. It is on the right.', ask: ['Cảm ơn, hoặc hỏi máy bay có trễ không.', 'Say thank you, or ask if the flight will be late.'], replies: `好 的， 谢谢 您！|Vâng, cảm ơn chị!|OK, thank you!|e
请问， 飞机 会 晚点 吗？|Xin hỏi, máy bay có bị trễ không?|Excuse me, will the flight be delayed?|k
对不起， 我 来 晚 了。|Xin lỗi, tôi đến muộn.|Sorry, I am late.|x|Câu này xin lỗi vì bạn đến muộn. Máy bay bị trễ là 晚点.|This says sorry for being late yourself. A delayed flight is 晚点.` },
      j: { say: '十 二 号。 往 前 走， 就 在 右边。|Số mười hai. Đi thẳng, ở ngay bên phải.|Number twelve. Go straight. It is on the right.', ask: ['Cảm ơn, hoặc hỏi máy bay có trễ không.', 'Say thank you, or ask if the flight will be late.'], replies: `好 的， 谢谢 您！|Vâng, cảm ơn chị!|OK, thank you!|e
请问， 飞机 会 晚点 吗？|Xin hỏi, máy bay có bị trễ không?|Excuse me, will the flight be delayed?|k
对不起， 我 来 晚 了。|Xin lỗi, tôi đến muộn.|Sorry, I am late.|x|Câu này xin lỗi vì bạn đến muộn. Máy bay bị trễ là 晚点.|This says sorry for being late yourself. A delayed flight is 晚点.` },
      e: { say: '不客气， 一路平安！|Không có gì, chúc quý khách lên đường bình an!|You are welcome. Have a safe trip!' },
      k: { say: '不 会， 飞机 十 点 起飞。 一路平安！|Không đâu, mười giờ máy bay cất cánh. Chúc quý khách lên đường bình an!|No, it takes off at ten. Have a safe trip!' }
    } }
];
const QUICK = `name|你 叫 什么 名字？|Bạn tên là gì?|What is your name?|我 叫 小明。 ; Tôi tên là Tiểu Minh. ; My name is Xiaoming.
age|你 今年 多 大？|Năm nay bạn bao nhiêu tuổi?|How old are you?|我 今年 二 十 岁。 ; Năm nay tôi hai mươi tuổi. ; I am twenty.
from|你 是 哪 国 人？|Bạn là người nước nào?|Where are you from?|我 是 越南 人。 ; Tôi là người Việt Nam. ; I am from Vietnam.
city|你 住 在 哪儿？|Bạn sống ở đâu?|Where do you live?|我 住 在 河内。 ; Tôi sống ở Hà Nội. ; I live in Hanoi.
job|你 做 什么 工作？|Bạn làm nghề gì?|What do you do?|我 是 老师。 ; Tôi là giáo viên. ; I am a teacher. / 我 是 学生。 ; Tôi là học sinh. ; I am a student.
people|你 家 有 几 口 人？|Nhà bạn có mấy người?|How many people are in your family?|我 家 有 四 口 人。 ; Nhà tôi có bốn người. ; There are four people in my family.
like|你 喜欢 做 什么？|Bạn thích làm gì?|What do you like doing?|我 喜欢 看 书。 ; Tôi thích đọc sách. ; I like reading.
why|你 为什么 学习 中文？|Vì sao bạn học tiếng Trung?|Why are you learning Chinese?|我 想 去 中国 旅游。 ; Tôi muốn đi Trung Quốc du lịch. ; I want to travel to China.
hello|你 好 吗？|Bạn khỏe không?|How are you?|我 很 好， 你 呢？ ; Tôi khỏe, còn bạn? ; I am fine, and you? / 还 可以。 ; Cũng tạm ổn. ; Not bad.
clock|现在 几 点？|Bây giờ mấy giờ?|What time is it?|现在 八 点。 ; Bây giờ tám giờ. ; It is eight o'clock.
week|今天 星期 几？|Hôm nay là thứ mấy?|What day is it today?|今天 星期 五。 ; Hôm nay thứ sáu. ; Today is Friday.
free|明天 你 有 时间 吗？|Ngày mai bạn có thời gian không?|Are you free tomorrow?|有， 什么 事？ ; Có, có chuyện gì thế? ; Yes, what is up? / 对不起， 明天 我 很 忙。 ; Xin lỗi, ngày mai tôi rất bận. ; Sorry, I am very busy tomorrow.
eaten|你 吃 饭 了 吗？|Bạn ăn cơm chưa?|Have you eaten?|吃 了， 你 呢？ ; Ăn rồi, còn bạn? ; Yes, and you? / 还 没 吃。 ; Vẫn chưa ăn. ; Not yet.
drink|你 想 喝 什么？|Bạn muốn uống gì?|What would you like to drink?|我 想 喝 茶。 ; Tôi muốn uống trà. ; I would like tea. / 水， 谢谢。 ; Nước, cảm ơn. ; Water, thank you.
weather|今天 天气 怎么样？|Hôm nay thời tiết thế nào?|What is the weather like today?|今天 天气 很 好。 ; Hôm nay thời tiết rất đẹp. ; The weather is nice today. / 今天 很 热。 ; Hôm nay rất nóng. ; It is very hot today.
came|你 是 怎么 来 的？|Bạn đến bằng gì?|How did you get here?|我 是 坐 车 来 的。 ; Tôi đi xe đến. ; I came by car. / 我 是 走路 来 的。 ; Tôi đi bộ đến. ; I walked.
speak|你 会 说 中文 吗？|Bạn biết nói tiếng Trung không?|Do you speak Chinese?|我 会 说 一点儿。 ; Tôi biết nói một chút. ; I speak a little.
food|你 喜欢 吃 中国 菜 吗？|Bạn thích món Trung Quốc không?|Do you like Chinese food?|很 喜欢！ ; Rất thích! ; I love it! / 不 太 喜欢。 ; Không thích lắm. ; Not really.
wake|你 每 天 几 点 起床？|Mỗi ngày bạn dậy lúc mấy giờ?|What time do you get up every day?|我 六 点 起床。 ; Tôi dậy lúc sáu giờ. ; I get up at six.
sleep|你 几 点 睡觉？|Bạn đi ngủ lúc mấy giờ?|What time do you go to bed?|我 十 点 睡觉。 ; Tôi đi ngủ lúc mười giờ. ; I go to bed at ten.
before|昨天 你 做 什么 了？|Hôm qua bạn đã làm gì?|What did you do yesterday?|昨天 我 去 看 电影 了。 ; Hôm qua tôi đi xem phim. ; I went to the cinema yesterday. / 昨天 我 在 家。 ; Hôm qua tôi ở nhà. ; I was at home yesterday.
doing|你 在 做 什么？|Bạn đang làm gì?|What are you doing?|我 在 学习 中文。 ; Tôi đang học tiếng Trung. ; I am learning Chinese.
china|你 去 过 中国 吗？|Bạn đã đi Trung Quốc chưa?|Have you been to China?|去 过。 ; Đã từng đi. ; Yes, I have. / 没 去 过， 我 很 想 去。 ; Chưa, tôi rất muốn đi. ; No, but I would love to go.
invite|我们 一起 去 吃 饭， 好 吗？|Mình cùng đi ăn nhé?|Shall we go and eat together?|好 啊！ 去 哪儿 吃？ ; Được chứ! Đi ăn ở đâu? ; Sure! Where shall we go? / 对不起， 我 没有 时间。 ; Xin lỗi, tôi không có thời gian. ; Sorry, I do not have time.
seat|我 可以 坐 这儿 吗？|Tôi ngồi đây được không?|May I sit here?|可以， 请 坐。 ; Được, mời ngồi. ; Yes, please sit down. / 对不起， 这儿 有 人。 ; Xin lỗi, ở đây có người rồi. ; Sorry, someone is sitting here.
wrong|你 怎么 了？|Bạn sao thế?|What is the matter?|我 没 事。 ; Tôi không sao. ; I am fine. / 我 有点儿 累。 ; Tôi hơi mệt. ; I am a bit tired.
thanks|谢谢 你！|Cảm ơn bạn!|Thank you!|不客气！ ; Không có gì! ; You are welcome!
sorry|对不起， 我 来 晚 了。|Xin lỗi, tôi đến muộn.|Sorry I am late.|没关系。 ; Không sao. ; No problem.
where|你 现在 在 哪儿？|Bây giờ bạn đang ở đâu?|Where are you now?|我 在 家。 ; Tôi ở nhà. ; I am at home. / 我 在 学校。 ; Tôi ở trường. ; I am at school.
order|你 想 吃 什么？|Bạn muốn ăn gì?|What would you like to eat?|我 想 吃 面条。 ; Tôi muốn ăn mì. ; I would like noodles. / 我 要 一 碗 米饭。 ; Cho tôi một bát cơm. ; A bowl of rice, please.`;
