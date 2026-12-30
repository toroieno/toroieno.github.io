// Đề thi thử HSK 1, tự viết cho app theo dạng câu hỏi của đề HSK 1 mới. Không phải đề thật.
// Chỉ dùng từ HSK 1. Các từ cách nhau bằng dấu cách, dấu câu viết liền với từ, giống stories.js.
// Mỗi phần có 5 câu, mỗi dòng: chữ Hán | bản dịch | đáp án | từ được kiểm tra (vào "Ôn từ hay sai" khi làm sai).
// Câu có nhiều lượt nói thì ngăn bằng " // ".
//   l1 nghe câu, chọn tranh: đáp án đúng / sai / sai        l2 nghe câu hỏi, chọn câu trả lời: đúng / sai / sai
//   l3 nghe hội thoại, chọn tranh: một tranh đúng           l4 nghe đoạn và câu hỏi: đúng / sai / sai
//   r1 đọc câu, chọn tranh: một tranh đúng                  r2 nối câu hỏi với câu trả lời: một câu đúng
//   r3 điền từ: từ cần điền viết trong [ ], bỏ trống đáp án   r4 đọc đoạn và câu hỏi: đúng / sai / sai
// l3, r1, r2, r3 dùng chung 6 đáp án cho cả phần: 5 đáp án đúng và một đáp án thừa ở dòng bắt đầu bằng "+".
// id là khóa lưu kết quả nên không được đổi. Sau khi sửa, gõ examErrors() trong Console, kết quả rỗng là đúng.
const EXAM_NAMES = '小明|Xiǎomíng|Tiểu Minh\n小红|Xiǎohóng|Tiểu Hồng\n王|Wáng|Vương (họ)\n李|Lǐ|Lý (họ)\n北京|Běijīng|Bắc Kinh';
const EXAMS = [
  { id: 'm1',
    l1: `
她 在 喝 牛奶。|Cô ấy đang uống sữa.|🥛 / 🍵 / 🥚|牛奶
我 家 有 一 只 小 猫。|Nhà tôi có một chú mèo con.|🐱 / 🐶 / 🐔|猫
爸爸 坐 飞机 去 中国。|Bố đi máy bay sang Trung Quốc.|✈️ / 🚄 / 🚕|飞机
桌子 上 有 三 个 苹果。|Trên bàn có ba quả táo.|🍎🍎🍎 / 🍎 / 🥚🥚🥚|苹果
现在 八 点。|Bây giờ là tám giờ.|🕗 / 🕕 / 🕙|八`,
    l2: `
你 叫 什么 名字？|Bạn tên là gì?|我 叫 小明。 / 我 是 学生。 / 我 八 岁。|名字
今天 星期 几？|Hôm nay thứ mấy?|星期 三。 / 三 点。 / 三 月。|星期
你 妈妈 在 哪儿 工作？|Mẹ bạn làm việc ở đâu?|在 医院。 / 她 很 忙。 / 她 是 我 妈妈。|哪儿
这 本 书 多少 钱？|Quyển sách này bao nhiêu tiền?|二 十 块。 / 两 本。 / 我 的 书。|多少
对不起， 我 来 晚 了。|Xin lỗi, tôi đến muộn.|没关系。 / 谢谢 你。 / 再见。|没关系`,
    l3: `
你 想 吃 什么？ // 我 想 吃 面条儿。|Bạn muốn ăn gì? // Tôi muốn ăn mì.|🍜|面条儿
外边 天气 怎么样？ // 下 雪 了， 很 冷。|Thời tiết bên ngoài thế nào? // Tuyết rơi rồi, lạnh lắm.|❄️|雪
你 晚上 做 什么？ // 我 在 家 看 电视。|Buổi tối bạn làm gì? // Tôi ở nhà xem tivi.|📺|电视
你 怎么 去 公司？ // 我 坐 出租车 去。|Bạn đến công ty bằng gì? // Tôi đi taxi.|🚕|出租车
这 是 你 的 狗 吗？ // 是， 它 两 岁 了。|Đây là chó của bạn à? // Đúng, nó hai tuổi rồi.|🐶|狗
+🥛`,
    l4: `
小明 今年 二 十 岁， 他 姐姐 二 十 五 岁。 // 姐姐 多少 岁？|Tiểu Minh năm nay 20 tuổi, chị gái 25 tuổi. // Chị gái bao nhiêu tuổi?|二 十 五 岁 / 二 十 岁 / 十 五 岁|岁
昨天 小红 去 书店 买 了 两 本 书。 // 小红 昨天 去 哪儿 了？|Hôm qua Tiểu Hồng đến hiệu sách mua hai quyển sách. // Hôm qua Tiểu Hồng đi đâu?|书店 / 学校 / 超市|书店
妈妈 不 喜欢 喝 茶， 她 喜欢 喝 水。 // 妈妈 喜欢 喝 什么？|Mẹ không thích uống trà, mẹ thích uống nước. // Mẹ thích uống gì?|水 / 茶 / 牛奶|水
王 老师 上午 有 课， 下午 没有 课。 // 王 老师 什么 时候 有 课？|Thầy Vương buổi sáng có tiết, buổi chiều không có. // Thầy Vương có tiết lúc nào?|上午 / 下午 / 晚上|上午
这个 手机 很 好看， 也 很 便宜， 我 想 买。 // 这个 手机 怎么样？|Điện thoại này rất đẹp, cũng rất rẻ, tôi muốn mua. // Điện thoại này thế nào?|很 便宜 / 很 贵 / 不 好看|便宜`,
    r1: `
她 在 打电话。|Cô ấy đang gọi điện thoại.|📞|打电话
弟弟 在 睡觉。|Em trai đang ngủ.|😴|睡觉
我们 去 看 电影 吧。|Chúng ta đi xem phim đi.|🎬|电影
请 坐， 这 是 你 的 椅子。|Mời ngồi, đây là ghế của bạn.|🪑|椅子
我 生病 了， 想 去 医院。|Tôi ốm rồi, muốn đi bệnh viện.|🏥|医院
+✈️`,
    r2: `
你 几 点 起床？|Bạn dậy lúc mấy giờ?|早上 七 点。|起床
谁 是 你们 的 老师？|Ai là giáo viên của các bạn?|王 先生。|谁
你 家 有 几 口 人？|Nhà bạn có mấy người?|四 口 人。|口
你 会 说 汉语 吗？|Bạn biết nói tiếng Trung không?|会 说 一点儿。|一点儿
苹果 怎么 卖？|Táo bán thế nào?|五 块 钱 三 个。|卖
+在 桌子 上。`,
    r3: `
我 [认识] 他， 他 是 我 同学。|Tôi quen anh ấy, anh ấy là bạn học của tôi.||认识
太 [贵] 了， 有 便宜 的 吗？|Đắt quá, có cái nào rẻ không?||贵
今天 很 [冷]， 你 多 穿 一点儿 衣服。|Hôm nay rất lạnh, bạn mặc thêm áo vào.||冷
这 [本] 书 是 谁 的？|Quyển sách này của ai?||本
我 [会] 开车， 你 呢？|Tôi biết lái xe, còn bạn?||会
+星期`,
    r4: `
今天 是 星期 六， 我 不 上班。 上午 我 在 家 看 书， 下午 和 朋友 去 看 电影。 // “我” 下午 做 什么？|Hôm nay là thứ Bảy, tôi không đi làm. Buổi sáng tôi ở nhà đọc sách, buổi chiều đi xem phim với bạn. // Buổi chiều "tôi" làm gì?|看 电影 / 看 书 / 上班|下午
我 妹妹 是 大学生， 她 在 北京 学习 汉语。 她 说 写 汉字 很 好玩儿。 // 妹妹 在 北京 做 什么？|Em gái tôi là sinh viên, em học tiếng Trung ở Bắc Kinh. Em nói viết chữ Hán rất vui. // Em gái làm gì ở Bắc Kinh?|学习 汉语 / 上班 / 看病|学习
这个 饭店 的 饺子 很 好吃， 也 不 贵。 中午 人 很 多， 我们 早 一点儿 去 吧。 // 这个 饭店 怎么样？|Sủi cảo của nhà hàng này rất ngon, cũng không đắt. Buổi trưa rất đông, chúng ta đi sớm một chút nhé. // Nhà hàng này thế nào?|饺子 很 好吃 / 饺子 很 贵 / 中午 人 很 少|好吃
小明， 妈妈 去 超市 买 东西， 六 点 回 家。 桌子 上 有 面包， 你 可以 吃。 // 妈妈 去 哪儿 了？|Tiểu Minh, mẹ đi siêu thị mua đồ, sáu giờ về nhà. Trên bàn có bánh mì, con ăn nhé. // Mẹ đi đâu?|超市 / 学校 / 饭店|超市
我 有 一 个 哥哥 和 一 个 妹妹。 哥哥 是 医生， 妹妹 是 中学生。 他们 都 喜欢 唱 歌。 // 哥哥 做 什么 工作？|Tôi có một anh trai và một em gái. Anh trai là bác sĩ, em gái là học sinh trung học. Cả hai đều thích hát. // Anh trai làm nghề gì?|医生 / 老师 / 学生|医生` },

  { id: 'm2',
    l1: `
他 在 写 字。|Anh ấy đang viết chữ.|✍️ / 📺 / 🎤|写
我 想 买 一 个 新 手机。|Tôi muốn mua một chiếc điện thoại mới.|📱 / 💻 / 📺|手机
今天 下雨 了。|Hôm nay trời mưa rồi.|🌧️ / ☀️ / ❄️|下雨
妹妹 喜欢 吃 鸡蛋。|Em gái thích ăn trứng gà.|🥚 / 🍞 / 🍎|鸡蛋
我 有 两 只 狗。|Tôi có hai con chó.|🐶🐶 / 🐶 / 🐱🐱|两`,
    l2: `
谢谢 你！|Cảm ơn bạn!|不客气。 / 对不起。 / 你好。|不客气
现在 几 点？|Bây giờ mấy giờ?|十 点 半。 / 十 个。 / 十 月 十 号。|半
你 和 谁 去 看 电影？|Bạn đi xem phim với ai?|和 我 朋友。 / 明天 晚上。 / 坐 车 去。|和
你 喜欢 喝 茶 吗？|Bạn có thích uống trà không?|很 喜欢。 / 是 茶。 / 在 杯子 里。|喜欢
你 的 衣服 在 哪儿？|Quần áo của bạn ở đâu?|在 椅子 上。 / 是 新 的。 / 三 件。|衣服`,
    l3: `
你 去 哪儿？ // 我 去 医院 看 医生。|Bạn đi đâu đấy? // Tôi đi bệnh viện khám bác sĩ.|🏥|医院
你 吃 水果 吗？ // 好， 我 吃 一 个 苹果。|Bạn ăn hoa quả không? // Được, tôi ăn một quả táo.|🍎|水果
你 弟弟 在 做 什么？ // 他 在 玩 电脑。|Em trai bạn đang làm gì? // Em ấy đang chơi máy tính.|💻|电脑
你 怎么 去 北京？ // 我 坐 火车 去。|Bạn đi Bắc Kinh bằng gì? // Tôi đi tàu hỏa.|🚄|火车
现在 几 点 了？ // 九 点 了， 我们 上课 吧。|Mấy giờ rồi? // Chín giờ rồi, chúng ta vào học thôi.|🕘|九
+🐱`,
    l4: `
小红 早上 七 点 起床， 八 点 去 学校。 // 小红 几 点 去 学校？|Tiểu Hồng bảy giờ sáng dậy, tám giờ đến trường. // Tiểu Hồng đến trường lúc mấy giờ?|八 点 / 七 点 / 九 点|学校
小明 的 爸爸 是 医生， 妈妈 是 老师。 // 小明 的 妈妈 做 什么 工作？|Bố của Tiểu Minh là bác sĩ, mẹ là giáo viên. // Mẹ của Tiểu Minh làm nghề gì?|老师 / 医生 / 学生|老师
桌子 上 有 一 个 手机 和 两 本 书。 // 桌子 上 有 几 本 书？|Trên bàn có một chiếc điện thoại và hai quyển sách. // Trên bàn có mấy quyển sách?|两 本 / 一 本 / 三 本|本
今天 很 热， 昨天 不 热。 // 今天 天气 怎么样？|Hôm nay rất nóng, hôm qua không nóng. // Hôm nay thời tiết thế nào?|很 热 / 很 冷 / 下雨 了|热
小明 明年 想 去 中国 学习 中文。 // 小明 想 什么 时候 去 中国？|Sang năm Tiểu Minh muốn sang Trung Quốc học tiếng Trung. // Tiểu Minh muốn đi Trung Quốc khi nào?|明年 / 今年 / 明天|明年`,
    r1: `
她们 在 唱 歌。|Họ đang hát.|🎤|唱
我 喜欢 吃 米饭。|Tôi thích ăn cơm.|🍚|米饭
我 家 的 猫 很 漂亮。|Con mèo nhà tôi rất đẹp.|🐱|漂亮
妈妈 开车 去 上班。|Mẹ lái xe đi làm.|🚗|开车
这 是 我 新 买 的 衣服。|Đây là chiếc áo tôi mới mua.|👕|新
+📺`,
    r2: `
你 在 找 什么？|Bạn đang tìm gì thế?|我 的 手机。|找
今天 几 月 几 号？|Hôm nay là ngày mấy tháng mấy?|十 月 二 号。|号
你 儿子 几 岁 了？|Con trai bạn mấy tuổi rồi?|他 六 岁 了。|儿子
这 是 谁 的 车？|Đây là xe của ai?|我 爸爸 的。|车
我们 怎么 去 饭店？|Chúng ta đến nhà hàng bằng gì?|坐 出租车 去 吧。|怎么
+很 好吃。`,
    r3: `
认识 你 很 [高兴]。|Rất vui được quen bạn.||高兴
我 生病 了， 要 去 看 [医生]。|Tôi ốm rồi, phải đi khám bác sĩ.||生病
这个 杯子 十 五 [块] 钱。|Cái cốc này mười lăm tệ.||块
我 喜欢 [听] 歌。|Tôi thích nghe nhạc.||听
你 的 书 [在] 桌子 上。|Sách của bạn ở trên bàn.||在
+分钟`,
    r4: `
我 家 有 三 口 人： 爸爸、 妈妈 和 我。 爸爸 在 公司 工作， 妈妈 在 商店 工作。 // “我” 家 有 几 口 人？|Nhà tôi có ba người: bố, mẹ và tôi. Bố làm ở công ty, mẹ làm ở cửa hàng. // Nhà "tôi" có mấy người?|三 口 人 / 四 口 人 / 两 口 人|口
昨天 晚上 我 没有 睡 好， 今天 早上 九 点 起床， 上课 去 晚 了。 老师 说 没关系。 // “我” 今天 几 点 起床？|Tối qua tôi ngủ không ngon, sáng nay chín giờ mới dậy nên đi học muộn. Thầy giáo nói không sao. // Hôm nay "tôi" dậy lúc mấy giờ?|九 点 / 八 点 / 十 点|起床
小红 会 做 很 多 中国 菜。 今天 我们 去 她 家 吃 饺子， 大家 都 说 很 好吃。 // 他们 今天 吃 什么？|Tiểu Hồng biết nấu nhiều món Trung Quốc. Hôm nay chúng tôi đến nhà bạn ấy ăn sủi cảo, mọi người đều khen ngon. // Hôm nay họ ăn gì?|饺子 / 面条儿 / 米饭|饺子
我 想 买 一 个 电脑。 这个 五 千 块， 太 贵 了。 那个 三 千 块， 我 觉得 可以。 // 那个 电脑 多少 钱？|Tôi muốn mua một chiếc máy tính. Chiếc này năm nghìn tệ, đắt quá. Chiếc kia ba nghìn tệ, tôi thấy được. // Chiếc máy tính kia bao nhiêu tiền?|三 千 块 / 五 千 块 / 三 百 块|千
老师， 对不起， 明天 我 不 能 去 上课。 我 妈妈 生病 了， 我 要 和 她 去 医院。 // 谁 生病 了？|Thưa thầy, em xin lỗi, mai em không đi học được. Mẹ em bị ốm, em phải đi bệnh viện cùng mẹ. // Ai bị ốm?|妈妈 / 老师 / 爸爸|生病` },

  { id: 'm3',
    l1: `
我 早上 吃 面包。|Buổi sáng tôi ăn bánh mì.|🍞 / 🍚 / 🍜|面包
她 坐 火车 回 家。|Cô ấy đi tàu hỏa về nhà.|🚄 / ✈️ / 🚗|火车
桌子 上 有 一 个 电脑。|Trên bàn có một chiếc máy tính.|💻 / 📱 / 📖|电脑
他 在 看 书。|Anh ấy đang đọc sách.|📖 / 📺 / 🎤|书
下 雪 了， 外边 很 冷。|Tuyết rơi rồi, bên ngoài rất lạnh.|❄️ / 🌧️ / ☀️|雪`,
    l2: `
你 是 哪 国 人？|Bạn là người nước nào?|我 是 中国 人。 / 我 在 中国。 / 我 会 说 中文。|国
你 怎么 去 上班？|Bạn đi làm bằng gì?|坐 车 去。 / 八 点 去。 / 去 公司。|怎么
你 想 喝 茶 吗？|Bạn muốn uống trà không?|想， 谢谢。 / 是 我 的 茶。 / 在 杯子 里。|想
你 昨天 做 什么 了？|Hôm qua bạn làm gì?|在 家 休息。 / 明天 休息。 / 昨天 很 冷。|休息
你 的 房间 大 吗？|Phòng của bạn có to không?|不 大， 很 小。 / 在 那儿。 / 有 两 个。|房间`,
    l3: `
你 要 喝 什么？ // 给 我 牛奶 吧。|Bạn muốn uống gì? // Cho tôi sữa nhé.|🥛|给
那个 人 是 谁？ // 她 是 我们 的 医生。|Người kia là ai? // Cô ấy là bác sĩ của chúng tôi.|👩‍⚕️|医生
你 在 听 什么？ // 我 在 听 中文 歌。|Bạn đang nghe gì thế? // Tôi đang nghe nhạc tiếng Trung.|🎧|歌
你 的 猫 呢？ // 它 在 椅子 下 睡觉。|Con mèo của bạn đâu? // Nó đang ngủ dưới ghế.|🐱|睡觉
你 女儿 在 哪儿？ // 她 在 学校 上课。|Con gái bạn ở đâu? // Cháu đang học ở trường.|🏫|女儿
+🍎`,
    l4: `
苹果 三 块 钱 一 个， 小红 买 了 五 个。 // 小红 买 了 几 个 苹果？|Táo ba tệ một quả, Tiểu Hồng mua năm quả. // Tiểu Hồng mua mấy quả táo?|五 个 / 三 个 / 八 个|买
小明 的 姐姐 在 商店 工作， 她 很 忙。 // 小明 的 姐姐 在 哪儿 工作？|Chị gái Tiểu Minh làm ở cửa hàng, chị rất bận. // Chị gái Tiểu Minh làm việc ở đâu?|商店 / 学校 / 医院|商店
小红 下午 不 上课， 她 去 电影院 看 电影。 // 小红 下午 做 什么？|Buổi chiều Tiểu Hồng không có tiết, bạn ấy đến rạp xem phim. // Buổi chiều Tiểu Hồng làm gì?|看 电影 / 上课 / 看 电视|电影院
今天 是 八 月 十 号， 明天 我们 去 北京。 // 明天 是 几 号？|Hôm nay là ngày 10 tháng 8, ngày mai chúng tôi đi Bắc Kinh. // Ngày mai là ngày mấy?|八 月 十 一 号 / 八 月 十 号 / 八 月 九 号|明天
李 先生 不 会 开车， 他 女儿 会 开车。 // 谁 会 开车？|Ông Lý không biết lái xe, con gái ông ấy biết. // Ai biết lái xe?|他 女儿 / 李 先生 / 他 儿子|女儿`,
    r1: `
现在 六 点 了， 我们 下班 吧。|Sáu giờ rồi, chúng ta tan làm thôi.|🕕|下班
你 看， 这些 水果 真 便宜！|Bạn xem, chỗ hoa quả này rẻ thật!|🍎🍇|水果
他 坐 在 电脑 前 工作。|Anh ấy ngồi trước máy tính làm việc.|🧑‍💻|工作
我们 坐 飞机 去 中国。|Chúng tôi đi máy bay sang Trung Quốc.|✈️|飞机
这个 手机 是 我 姐姐 的。|Chiếc điện thoại này là của chị gái tôi.|📱|姐姐
+🐶`,
    r2: `
你 认识 那个 人 吗？|Bạn có quen người kia không?|不 认识， 他 是 谁？|认识
你 什么 时候 回 家？|Khi nào bạn về nhà?|下午 五 点。|时候
你 家 有 猫 吗？|Nhà bạn có mèo không?|没有， 有 一 只 狗。|没有
中午 你 想 吃 什么？|Trưa nay bạn muốn ăn gì?|我 想 吃 米饭。|中午
今天 天气 怎么样？|Hôm nay thời tiết thế nào?|有点儿 热。|怎么样
+在 学校 里。`,
    r3: `
你 想 [喝] 牛奶 吗？|Bạn muốn uống sữa không?||喝
这 [件] 衣服 真 漂亮。|Chiếc áo này đẹp thật.||件
我 不 [知道] 他 住 在 哪儿。|Tôi không biết anh ấy sống ở đâu.||知道
今天 我 [有点儿] 忙， 不 能 去 玩。|Hôm nay tôi hơi bận, không đi chơi được.||有点儿
我 [没有] 时间 看 电视。|Tôi không có thời gian xem tivi.||没有
+下雨`,
    r4: `
我 和 小红 是 同学， 我们 是 在 中学 认识 的。 现在 我们 都 是 大学生。 // “我” 和 小红 是 在 哪儿 认识 的？|Tôi và Tiểu Hồng là bạn học, chúng tôi quen nhau ở trường trung học. Bây giờ cả hai đều là sinh viên. // "Tôi" và Tiểu Hồng quen nhau ở đâu?|中学 / 大学 / 小学|中学
这 件 衣服 很 好看， 也 不 贵。 我 想 买 两 件， 一 件 给 姐姐， 一 件 给 妹妹。 // “我” 想 给 谁 买 衣服？|Chiếc áo này rất đẹp, cũng không đắt. Tôi muốn mua hai chiếc, một chiếc cho chị gái, một chiếc cho em gái. // "Tôi" muốn mua áo cho ai?|姐姐 和 妹妹 / 爸爸 和 妈妈 / 哥哥 和 弟弟|妹妹
李 老师 现在 不 在 学校。 她 上午 有 课， 下午 去 医院 看 朋友 了。 // 李 老师 现在 在 哪儿？|Cô Lý bây giờ không ở trường. Buổi sáng cô có tiết, buổi chiều cô đến bệnh viện thăm bạn rồi. // Bây giờ cô Lý ở đâu?|医院 / 学校 / 商店|医院
我 的 房间 里 有 桌子 和 椅子。 桌子 上 有 电脑， 椅子 上 有 衣服。 // 衣服 在 哪儿？|Trong phòng tôi có bàn và ghế. Trên bàn có máy tính, trên ghế có quần áo. // Quần áo ở đâu?|椅子 上 / 桌子 上 / 桌子 下|椅子
我 喜欢 吃 中国 菜， 也 喜欢 做饭。 星期天 朋友 来 我 家， 我 想 给 他们 做 饺子。 // 星期天 “我” 想 做 什么？|Tôi thích ăn món Trung Quốc, cũng thích nấu ăn. Chủ nhật bạn đến nhà tôi, tôi muốn làm sủi cảo cho họ. // Chủ nhật "tôi" muốn làm gì?|做 饺子 / 去 饭店 / 去 朋友 家|做饭` }
];
