// Đoạn văn ngắn để đọc, tự viết cho app. Chỉ dùng từ của cấp đó và các cấp dưới, nên pinyin và nghĩa lấy từ words*.js.
// Các từ cách nhau bằng dấu cách, dấu câu viết liền với từ. Dòng trống là sang đoạn mới.
// text: chữ Hán | bản dịch. ask: câu hỏi | bản dịch | đáp án đúng / sai / sai | câu thứ mấy trong bài có đáp án.
// extra: từ ngoài danh sách hoặc có cách đọc khác, mỗi dòng: chữ | pinyin | nghĩa.
// id là khóa lưu kết quả nên không được đổi. Từ viết sai hoặc vượt cấp thì storyErrors() trong read.js báo ra.
const STORIES = [
  { id: 'family', level: 1, char: '家', title: '我 的 家', vi: 'Gia đình tôi',
    extra: '小明|Xiǎomíng|Tiểu Minh (tên người)',
    text: `
你好， 我 叫 小明， 今年 九 岁。|Xin chào, mình tên là Tiểu Minh, năm nay chín tuổi.
我 家 有 四 个 人： 爸爸、 妈妈、 姐姐 和 我。|Nhà mình có bốn người: bố, mẹ, chị gái và mình.
爸爸 是 医生， 在 医院 工作。|Bố là bác sĩ, làm việc ở bệnh viện.
妈妈 是 老师， 她 的 学生 都 很 喜欢 她。|Mẹ là giáo viên, học sinh của mẹ đều rất quý mẹ.
姐姐 是 中学生， 她 喜欢 唱 歌。|Chị gái là học sinh trung học, chị thích hát.

我们 家 还 有 一 只 小 猫。|Nhà mình còn có một chú mèo nhỏ.
它 不 喜欢 玩， 喜欢 睡觉。|Nó không thích chơi mà thích ngủ.
我 爱 我 的 家。|Mình yêu gia đình mình.`,
    ask: `
小明 的 爸爸 在 哪儿 工作？|Bố của Tiểu Minh làm việc ở đâu?|医院 / 学校 / 商店|3
谁 喜欢 唱 歌？|Ai thích hát?|姐姐 / 妈妈 / 小明|5
小 猫 喜欢 做 什么？|Mèo con thích làm gì?|睡觉 / 玩 / 看 电视|7` },

  { id: 'fruit', level: 1, char: '买', title: '买 水果', vi: 'Mua hoa quả',
    extra: '小红|Xiǎohóng|Tiểu Hồng (tên người)',
    text: `
今天 是 星期 六， 天气 很 好。|Hôm nay là thứ Bảy, thời tiết rất đẹp.
小红 和 妈妈 去 超市 买 水果。|Tiểu Hồng và mẹ đi siêu thị mua hoa quả.
小红 问： “苹果 怎么 卖？”|Tiểu Hồng hỏi: "Táo bán thế nào ạ?"
店 里 的 人 说： “五 块 钱 三 个。”|Người trong cửa hàng nói: "Năm tệ ba quả."
妈妈 说： “很 便宜， 我们 买 六 个。”|Mẹ nói: "Rẻ quá, chúng ta mua sáu quả."
小红 还 想 喝 牛奶。|Tiểu Hồng còn muốn uống sữa.
妈妈 说： “好， 牛奶 也 买。”|Mẹ nói: "Được, mua cả sữa nữa."

回 家 的 时候， 小红 很 高兴。|Trên đường về nhà, Tiểu Hồng rất vui.
她 说： “妈妈， 这个 苹果 真 好吃！”|Em nói: "Mẹ ơi, quả táo này ngon thật!"`,
    ask: `
小红 和 妈妈 去 哪儿？|Tiểu Hồng và mẹ đi đâu?|超市 / 书店 / 饭店|2
她们 买 了 几 个 苹果？|Hai mẹ con mua mấy quả táo?|六 个 / 三 个 / 五 个|5
小红 还 想 喝 什么？|Tiểu Hồng còn muốn uống gì?|牛奶 / 茶 / 水|6` },

  { id: 'rain', level: 1, char: '雨', title: '下雨 了', vi: 'Trời mưa rồi',
    extra: '小明|Xiǎomíng|Tiểu Minh (tên người)',
    text: `
早上 天气 很 好， 小明 去 上学。|Buổi sáng trời đẹp, Tiểu Minh đi học.
下午 下课 的 时候， 下雨 了。|Buổi chiều lúc tan học thì trời mưa.
雨 很 大， 小明 不 能 回 家。|Mưa rất to, Tiểu Minh không về nhà được.
他 给 妈妈 打电话： “妈妈， 我 还 在 学校。”|Em gọi điện cho mẹ: "Mẹ ơi, con vẫn ở trường."
妈妈 说： “没关系， 爸爸 开车 去 学校。”|Mẹ nói: "Không sao, bố đang lái xe đến trường."

二 十 分钟 后， 小明 看见 了 爸爸 的 车。|Hai mươi phút sau, Tiểu Minh nhìn thấy xe của bố.
爸爸 说： “外边 很 冷， 我们 回 家 吃 饺子 吧！”|Bố nói: "Bên ngoài lạnh lắm, chúng ta về nhà ăn sủi cảo thôi!"`,
    ask: `
什么 时候 下雨 了？|Trời mưa lúc nào?|下午 / 早上 / 晚上|2
小明 给 谁 打电话？|Tiểu Minh gọi điện cho ai?|妈妈 / 爸爸 / 老师|4
他们 回 家 吃 什么？|Họ về nhà ăn gì?|饺子 / 面包 / 面条儿|7` },

  { id: 'friend', level: 1, char: '友', title: '我 的 中国 朋友', vi: 'Người bạn Trung Quốc của tôi',
    extra: '小红|Xiǎohóng|Tiểu Hồng (tên người)',
    text: `
我 是 大学生， 我 在 学习 中文。|Tôi là sinh viên, tôi đang học tiếng Trung.
我 有 一 个 中国 朋友， 她 叫 小红。|Tôi có một người bạn Trung Quốc, bạn ấy tên là Tiểu Hồng.
她 也 是 大学生， 我们 是 去年 认识 的。|Bạn ấy cũng là sinh viên, chúng tôi quen nhau từ năm ngoái.
星期 三 下午， 我们 去 书店 看 书。|Chiều thứ Tư, chúng tôi đến hiệu sách đọc sách.
我 不 认识 的 字， 都 问 小红。|Những chữ tôi không biết, tôi đều hỏi Tiểu Hồng.
她 说： “你 的 汉语 很 好！”|Bạn ấy nói: "Tiếng Trung của bạn rất tốt!"
明年， 我 想 和 她 去 中国。|Năm sau, tôi muốn cùng bạn ấy đi Trung Quốc.`,
    ask: `
他们 是 什么 时候 认识 的？|Họ quen nhau khi nào?|去年 / 今年 / 昨天|3
星期 三 下午 他们 去 哪儿？|Chiều thứ Tư họ đi đâu?|书店 / 电影院 / 饭店|4
明年 “我” 想 去 哪儿？|Năm sau "tôi" muốn đi đâu?|中国 / 大学 / 商店|7` },

  { id: 'dog', level: 1, char: '狗', title: '小 狗 在 哪儿？', vi: 'Chó con ở đâu?',
    extra: '小红|Xiǎohóng|Tiểu Hồng (tên người)\n豆豆|Dòudou|Đậu Đậu (tên chú chó)',
    text: `
小红 家 有 一 只 小 狗， 它 叫 豆豆。|Nhà Tiểu Hồng có một chú chó con, nó tên là Đậu Đậu.
今天 早上， 小红 没有 看见 豆豆。|Sáng nay, Tiểu Hồng không thấy Đậu Đậu.
她 问 妈妈： “豆豆 在 哪儿？”|Em hỏi mẹ: "Đậu Đậu ở đâu ạ?"
妈妈 说： “我 也 不 知道。”|Mẹ nói: "Mẹ cũng không biết."
桌子 下 没有， 椅子 下 也 没有。|Dưới bàn không có, dưới ghế cũng không có.
她们 去 外边 找， 问 了 很 多 人。|Hai mẹ con ra ngoài tìm, hỏi rất nhiều người.

中午， 小红 回 到 房间， 想 休息 一下。|Buổi trưa, Tiểu Hồng về phòng, muốn nghỉ một chút.
豆豆 在 她 的 衣服 里 睡觉 呢！|Đậu Đậu đang ngủ trong đống quần áo của em!`,
    ask: `
豆豆 是 什么？|Đậu Đậu là gì?|小 狗 / 小 猫 / 小朋友|1
她们 去 哪儿 找 豆豆？|Hai mẹ con đi đâu tìm Đậu Đậu?|外边 / 学校 / 超市|6
豆豆 在 哪儿 睡觉？|Đậu Đậu ngủ ở đâu?|衣服 里 / 桌子 下 / 椅子 下|8` },

  { id: 'birthday', level: 2, char: '花', title: '奶奶 的 生日', vi: 'Sinh nhật bà nội',
    text: `
昨天 是 奶奶 的 生日， 她 七 十 岁 了。|Hôm qua là sinh nhật bà nội, bà đã bảy mươi tuổi.
早上 六 点， 妈妈 就 起床 了， 因为 她 要 准备 很 多 菜。|Sáu giờ sáng mẹ đã dậy, vì mẹ phải chuẩn bị nhiều món ăn.
爸爸 去 商场 给 奶奶 买 了 一 块 手表。|Bố đến trung tâm thương mại mua cho bà một chiếc đồng hồ đeo tay.
我 没有 很 多 钱， 所以 给 奶奶 画 了 一些 花。|Mình không có nhiều tiền, nên đã vẽ tặng bà vài bông hoa.

中午， 我们 一起 吃 饭、 唱 歌， 非常 快乐。|Buổi trưa, cả nhà cùng ăn cơm, hát hò, rất vui.
奶奶 看 了 我 的 画， 笑 了。|Bà xem bức tranh của mình rồi cười.
她 说： “手表 很 漂亮， 但是 我 最 喜欢 你 画 的 花。”|Bà nói: "Đồng hồ rất đẹp, nhưng bà thích nhất là những bông hoa cháu vẽ."`,
    ask: `
奶奶 今年 多少 岁？|Bà nội năm nay bao nhiêu tuổi?|七 十 岁 / 六 十 岁 / 八 十 岁|1
爸爸 给 奶奶 买 了 什么？|Bố mua gì cho bà?|手表 / 衣服 / 手机|3
奶奶 最 喜欢 什么？|Bà thích nhất cái gì?|“我” 画 的 花 / 爸爸 买 的 手表 / 妈妈 做 的 菜|7` },

  { id: 'bus', level: 2, char: '车', title: '坐 错 车 了', vi: 'Lên nhầm xe',
    extra: '小明|Xiǎomíng|Tiểu Minh (tên người)',
    text: `
星期天， 小明 要 和 朋友 一起 看 电影。|Chủ nhật, Tiểu Minh định cùng bạn đi xem phim.
电影院 离 他 家 很 远， 要 坐 公交车 去。|Rạp chiếu phim cách nhà cậu rất xa, phải đi xe buýt.
车 来 的 时候， 小明 正在 看 手机。|Lúc xe đến, Tiểu Minh đang xem điện thoại.
他 没有 看 是 几 号 车， 就 上去 了。|Cậu không xem là xe số mấy mà lên luôn.

十 分钟 后， 他 觉得 路 不 对。|Mười phút sau, cậu thấy đường không đúng.
他 问 旁边 的 人： “请问， 这 车 去 电影院 吗？”|Cậu hỏi người bên cạnh: "Xin hỏi, xe này có đến rạp chiếu phim không ạ?"
那个 人 笑 着 说： “不 去， 这 是 去 机场 的 车。”|Người đó cười nói: "Không, đây là xe ra sân bay."
小明 下 了 车， 打车 去 电影院。|Tiểu Minh xuống xe, gọi xe đến rạp.
他 到 的 时候， 电影 已经 开始 了。|Lúc cậu đến, phim đã bắt đầu rồi.
朋友 说： “下 次 坐 车 的 时候， 别 看 手机 了！”|Bạn cậu nói: "Lần sau đi xe thì đừng xem điện thoại nữa nhé!"`,
    ask: `
小明 要 去 哪儿？|Tiểu Minh định đi đâu?|电影院 / 机场 / 商场|1
他 为什么 坐 错 车 了？|Vì sao cậu lên nhầm xe?|他 在 看 手机 / 外面 下雨 了 / 他 生病 了|3
小明 到 的 时候， 电影 怎么样 了？|Lúc Tiểu Minh đến, phim thế nào rồi?|已经 开始 了 / 还 没有 开始 / 已经 完 了|9` },

  { id: 'swim', level: 2, char: '游', title: '学 游泳', vi: 'Học bơi',
    text: `
小时候， 我 不 喜欢 水， 也 不 会 游泳。|Hồi nhỏ, tôi không thích nước, cũng không biết bơi.
今年 七 月， 妹妹 说： “姐姐， 我们 一起 学 游泳 吧！”|Tháng Bảy năm nay, em gái nói: "Chị ơi, chúng mình cùng học bơi đi!"
第 一 天， 我 不 想 下 水。|Ngày đầu tiên, tôi không muốn xuống nước.
老师 告诉 我： “别 想 太 多， 慢 慢 来。”|Thầy bảo tôi: "Đừng nghĩ nhiều quá, cứ từ từ thôi."

妹妹 学 得 很 快， 两 天 就 会 游 了。|Em gái học rất nhanh, hai ngày đã biết bơi.
我 学 得 很 慢， 但是 每 天 都 去。|Tôi học rất chậm, nhưng ngày nào cũng đi.
两 个 星期 后， 我 也 会 游 了。|Hai tuần sau, tôi cũng biết bơi.
现在， 游泳 是 我 最 喜欢 的 运动。|Bây giờ, bơi là môn thể thao tôi thích nhất.`,
    ask: `
谁 学 得 很 快？|Ai học rất nhanh?|妹妹 / 姐姐 / 老师|5
“我” 学 了 多少 时间？|"Tôi" học mất bao lâu?|两 个 星期 / 两 天 / 两 个 月|7
“我” 现在 觉得 游泳 怎么样？|Bây giờ "tôi" thấy bơi thế nào?|非常 喜欢 / 没意思 / 太 累 了|8` },

  { id: 'coffee', level: 2, char: '茶', title: '第 一 天 上班', vi: 'Ngày đầu đi làm',
    extra: '小红|Xiǎohóng|Tiểu Hồng (tên người)',
    text: `
今天 是 小红 第 一 天 上班， 她 在 一 个 咖啡 店 工作。|Hôm nay là ngày đầu Tiểu Hồng đi làm, cô làm ở một quán cà phê.
早上 七 点， 店 里 已经 有 很 多 人 了。|Bảy giờ sáng, trong quán đã có rất đông người.
一 位 先生 说： “请 给 我 红茶， 不要 太 热。”|Một vị khách nam nói: "Cho tôi hồng trà, đừng nóng quá."
小红 太 忙 了， 给 了 他 咖啡。|Tiểu Hồng bận quá nên đưa cho anh ấy cà phê.
先生 笑 着 说： “咖啡 也 不错， 我 喝 吧。”|Anh ấy cười nói: "Cà phê cũng được, để tôi uống."
小红 觉得 很 不好意思， 所以 送 了 他 一 个 面包。|Tiểu Hồng thấy rất ngại, nên tặng anh ấy một cái bánh mì.

下班 的 时候， 小红 很 累， 但是 很 快乐。|Lúc tan làm, Tiểu Hồng rất mệt nhưng rất vui.
她 想： “明天 不 能 再 拿 错 了！”|Cô nghĩ: "Ngày mai không được lấy nhầm nữa!"`,
    ask: `
小红 在 哪儿 工作？|Tiểu Hồng làm việc ở đâu?|咖啡 店 / 饭馆 / 药店|1
那 位 先生 想 喝 什么？|Vị khách đó muốn uống gì?|红茶 / 咖啡 / 牛奶|3
小红 送 了 他 什么？|Tiểu Hồng tặng anh ấy cái gì?|面包 / 鸡蛋 / 水果|6` },

  { id: 'neighbor', level: 3, char: '邻', title: '我 的 新 邻居', vi: 'Hàng xóm mới của tôi',
    text: `
上 个 月， 我 搬家 了。|Tháng trước, tôi chuyển nhà.
以前 的 房子 在 公司 附近， 虽然 上班 很 方便， 但是 又 小 又 旧。|Nhà trước ở gần công ty, tuy đi làm rất tiện nhưng vừa nhỏ vừa cũ.
现在 的 小区 环境 很 好， 里面 还 有 一 个 小 公园。|Khu nhà bây giờ môi trường rất tốt, bên trong còn có một công viên nhỏ.
可是， 我 一 个 人 也 不 认识， 有点儿 难过。|Nhưng tôi không quen một ai, nên hơi buồn.

一 天 晚上， 我 听见 门口 有 声音。|Một buổi tối, tôi nghe thấy có tiếng ở cửa.
我 打开 门， 看见 一 位 老 奶奶， 手 里 拿 着 一 碗 饺子。|Tôi mở cửa, thấy một bà cụ, tay cầm một bát sủi cảo.
她 说： “我 是 你 的 邻居， 这 是 我 刚 做 的， 你 尝 一下。”|Bà nói: "Bà là hàng xóm của cháu, cái này bà vừa làm xong, cháu nếm thử đi."
饺子 很 好吃， 我 心里 特别 高兴。|Sủi cảo rất ngon, trong lòng tôi vui vô cùng.
周末， 我 做 了 一 个 蛋糕 送 给 她。|Cuối tuần, tôi làm một chiếc bánh ngọt tặng bà.

现在， 我们 经常 一起 去 公园 聊天儿。|Bây giờ, chúng tôi thường cùng nhau ra công viên trò chuyện.
我 终于 觉得， 这里 也 是 我 的 家 了。|Cuối cùng tôi cũng cảm thấy nơi đây cũng là nhà của mình.`,
    ask: `
以前 的 房子 怎么样？|Ngôi nhà trước đây thế nào?|又 小 又 旧 / 环境 很 好 / 离 公司 很 远|2
老 奶奶 送 给 “我” 什么？|Bà cụ tặng "tôi" cái gì?|饺子 / 蛋糕 / 水果|6
老 奶奶 是 “我” 的 什么 人？|Bà cụ là gì của "tôi"?|邻居 / 同事 / 阿姨|7` },

  { id: 'phone', level: 3, char: '丢', title: '手机 丢 了', vi: 'Mất điện thoại',
    extra: '李|Lǐ|Lý (họ)',
    text: `
昨天 下班 以后， 李 经理 坐 地铁 回 家。|Hôm qua sau khi tan làm, giám đốc Lý đi tàu điện ngầm về nhà.
到 家 的 时候， 他 发现 手机 不见 了。|Về đến nhà, anh phát hiện điện thoại không thấy đâu.
他 非常 着急， 因为 手机 里 有 很 多 重要 的 照片。|Anh rất sốt ruột, vì trong điện thoại có nhiều ảnh quan trọng.
他 用 妻子 的 手机 给 自己 打电话。|Anh dùng điện thoại của vợ gọi vào số của mình.
一 个 年轻 的 声音 说： “你好， 我 在 地铁 上 看 到 了 这个 手机， 正在 等 你 的 电话。”|Một giọng nói trẻ trả lời: "Chào anh, em thấy chiếc điện thoại này trên tàu điện ngầm, đang đợi anh gọi."

他们 决定 在 地铁 站 门口 见面。|Họ quyết định gặp nhau ở cửa ga tàu điện ngầm.
李 经理 到 的 时候， 一 个 中学生 已经 等 了 半 个 小时。|Lúc giám đốc Lý đến, một học sinh trung học đã đợi nửa tiếng.
他 想 给 学生 一些 钱， 可是 学生 不 要。|Anh muốn đưa cho em học sinh ít tiền, nhưng em không nhận.
学生 说： “我 也 丢 过 手机， 我 知道 你 一定 很 担心。”|Em học sinh nói: "Em cũng từng mất điện thoại, em biết chắc anh lo lắm."
李 经理 拿 着 手机， 说 了 很 多 遍 “谢谢”。|Giám đốc Lý cầm điện thoại, nói cảm ơn rất nhiều lần.`,
    ask: `
手机 是 在 哪儿 丢 的？|Điện thoại bị mất ở đâu?|地铁 上 / 出租车 上 / 办公室 里|5
李 经理 为什么 很 着急？|Vì sao giám đốc Lý rất sốt ruột?|手机 里 有 重要 的 照片 / 手机 是 新 买 的 / 他 要 去 开会|3
学生 为什么 帮 他？|Vì sao em học sinh giúp anh ấy?|他 也 丢 过 手机 / 他 想 要 钱 / 他 认识 李 经理|9` },

  { id: 'photo', level: 3, char: '照', title: '爷爷 学 照相', vi: 'Ông nội học chụp ảnh',
    extra: '只|zhǐ|chỉ\n越来越|yuè lái yuè|càng ngày càng',
    text: `
爷爷 今年 七 十 五 岁， 以前 只 会 用 手机 打电话。|Ông nội năm nay bảy mươi lăm tuổi, trước đây chỉ biết dùng điện thoại để gọi.
今年 春天， 他 突然 对 照相 感兴趣 了。|Mùa xuân năm nay, ông bỗng thấy hứng thú với việc chụp ảnh.
他 问 我： “你 能 教 我 用 手机 拍照 吗？”|Ông hỏi tôi: "Cháu dạy ông dùng điện thoại chụp ảnh được không?"
刚 开始 的 时候， 他 总是 忘记， 一 个 问题 要 问 很 多 遍。|Lúc mới bắt đầu, ông luôn quên, một câu phải hỏi rất nhiều lần.
可是 爷爷 不 着急， 他 把 方法 都 记 在 笔记本 上。|Nhưng ông không sốt ruột, ông ghi hết cách làm vào sổ tay.

每 天 早上， 他 都 去 公园 练习， 照 花、 照 鸟， 也 照 河 边 的 树。|Sáng nào ông cũng ra công viên luyện tập, chụp hoa, chụp chim, chụp cả cây bên sông.
两 个 月 以后， 他 的 照片 越来越 好看。|Hai tháng sau, ảnh của ông ngày càng đẹp.
上 个 周末， 爷爷 参加 了 一 个 照片 比赛， 得到 了 第 二 名。|Cuối tuần trước, ông tham gia một cuộc thi ảnh và được giải nhì.
他 笑 着 对 我 说： “学 得 慢 没关系， 只要 坚持， 就 一定 能 学 好。”|Ông cười nói với tôi: "Học chậm không sao, chỉ cần kiên trì thì nhất định sẽ học được."`,
    ask: `
爷爷 以前 用 手机 做 什么？|Trước đây ông dùng điện thoại làm gì?|打电话 / 照相 / 看 新闻|1
爷爷 把 方法 记 在 哪儿？|Ông ghi cách làm vào đâu?|笔记本 上 / 手机 里 / 黑板 上|5
爷爷 在 比赛 中 得到 了 第 几 名？|Ông được giải mấy trong cuộc thi?|第 二 名 / 第 一 名 / 第 三 名|8` },

  { id: 'snow', level: 3, char: '雪', title: '第 一 次 看见 雪', vi: 'Lần đầu thấy tuyết',
    extra: '越南|Yuènán|Việt Nam\n北京|Běijīng|Bắc Kinh\n只|zhǐ|chỉ',
    text: `
我 来自 越南， 现在 在 北京 留学。|Tôi đến từ Việt Nam, hiện đang du học ở Bắc Kinh.
我 的 城市 一 年 四季 都 很 热， 所以 我 以前 没有 看 过 雪。|Thành phố của tôi nóng quanh năm, nên trước đây tôi chưa từng thấy tuyết.
刚 到 的 时候 是 秋天， 天气 很 凉快， 我 只 带 了 一 件 大衣。|Lúc mới đến là mùa thu, trời mát mẻ, tôi chỉ mang theo một chiếc áo khoác.

十 二 月 的 一 天 早上， 同学 突然 叫 我： “快 看 外面！”|Một buổi sáng tháng Mười hai, bạn cùng lớp bỗng gọi tôi: "Mau nhìn ra ngoài kìa!"
我 打开 门， 树 上、 路 上、 车 上 都 是 雪。|Tôi mở cửa, trên cây, trên đường, trên xe đều là tuyết.
我 高兴 极 了， 马上 跑 出去 拍照。|Tôi vui quá, lập tức chạy ra ngoài chụp ảnh.
可是 我 没有 穿 大衣， 第 二 天 就 感冒 了。|Nhưng tôi không mặc áo khoác, nên hôm sau bị cảm.
同学 们 给 我 送 来 了 药 和 水果。|Các bạn cùng lớp mang thuốc và hoa quả đến cho tôi.
老师 笑 着 说： “看 雪 以前， 要 先 穿 好 衣服！”|Cô giáo cười nói: "Trước khi ngắm tuyết phải mặc quần áo cho ấm đã!"

虽然 冬天 很 冷， 但是 有 这些 朋友， 我 心里 一点儿 也 不 冷。|Tuy mùa đông rất lạnh, nhưng có những người bạn này, trong lòng tôi không lạnh chút nào.`,
    ask: `
“我” 以前 为什么 没有 看 过 雪？|Vì sao trước đây "tôi" chưa từng thấy tuyết?|“我” 的 城市 很 热 / “我” 太 忙 了 / “我” 不 喜欢 冬天|2
“我” 为什么 感冒 了？|Vì sao "tôi" bị cảm?|没有 穿 大衣 / 没有 吃 饭 / 没有 睡觉|7
同学 们 给 “我” 送 来 了 什么？|Các bạn mang gì đến cho "tôi"?|药 和 水果 / 大衣 和 伞 / 蛋糕 和 茶|8` }
];
