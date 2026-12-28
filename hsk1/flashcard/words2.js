// Từ vựng HSK 2 (chuẩn HSK 2.0), chỉ gồm từ chưa có ở HSK 1. Định dạng giống words.js.
// Hai cặp 虽然…但是… và 因为…所以… được tách thành từng từ.
const TOPICS_2 = {
  'Con người': `
大家|dàjiā|mọi người|大家好！|Dàjiā hǎo!|Chào mọi người!
您|nín|ngài, ông, bà (kính trọng)|您贵姓？|Nín guì xìng?|Xin hỏi ngài họ gì?
它|tā|nó (con vật, đồ vật)|我的狗很小，它两岁。|Wǒ de gǒu hěn xiǎo, tā liǎng suì.|Con chó của tôi rất nhỏ, nó hai tuổi.
哥哥|gēge|anh trai|我哥哥比我高。|Wǒ gēge bǐ wǒ gāo.|Anh trai tôi cao hơn tôi.
姐姐|jiějie|chị gái|姐姐在公司上班。|Jiějie zài gōngsī shàngbān.|Chị gái đi làm ở công ty.
弟弟|dìdi|em trai|弟弟喜欢踢足球。|Dìdi xǐhuan tī zúqiú.|Em trai thích đá bóng.
妹妹|mèimei|em gái|我妹妹七岁。|Wǒ mèimei qī suì.|Em gái tôi 7 tuổi.
丈夫|zhàngfu|chồng|她丈夫是老师。|Tā zhàngfu shì lǎoshī.|Chồng cô ấy là giáo viên.
妻子|qīzi|vợ|他妻子很漂亮。|Tā qīzi hěn piàoliang.|Vợ anh ấy rất đẹp.
孩子|háizi|trẻ con, con cái|孩子们在玩。|Háizimen zài wán.|Bọn trẻ đang chơi.
男|nán|nam|那个男人是谁？|Nàge nán rén shì shéi?|Người đàn ông kia là ai?
女|nǚ|nữ|我们的老师是女的。|Wǒmen de lǎoshī shì nǚ de.|Giáo viên của chúng tôi là nữ.
服务员|fúwùyuán|nhân viên phục vụ|服务员，我要点菜。|Fúwùyuán, wǒ yào diǎn cài.|Phục vụ ơi, tôi muốn gọi món.
姓|xìng|họ; mang họ|我姓李。|Wǒ xìng Lǐ.|Tôi họ Lý.
身体|shēntǐ|cơ thể, sức khỏe|你爸爸身体好吗？|Nǐ bàba shēntǐ hǎo ma?|Bố bạn có khỏe không?
眼睛|yǎnjing|mắt|她的眼睛很大。|Tā de yǎnjing hěn dà.|Mắt cô ấy rất to.
`,
  'Số & lượng': `
零|líng|số không|今天零下五度。|Jīntiān língxià wǔ dù.|Hôm nay âm 5 độ.
两|liǎng|hai (đứng trước lượng từ)|我有两个妹妹。|Wǒ yǒu liǎng ge mèimei.|Tôi có hai em gái.
百|bǎi|trăm|这件衣服三百块。|Zhè jiàn yīfu sān bǎi kuài.|Bộ quần áo này 300 tệ.
千|qiān|nghìn|这个手机两千块。|Zhège shǒujī liǎng qiān kuài.|Điện thoại này 2000 tệ.
第一|dì yī|thứ nhất, đầu tiên|我第一次来中国。|Wǒ dì yī cì lái Zhōngguó.|Lần đầu tiên tôi đến Trung Quốc.
次|cì|lần|我去过一次北京。|Wǒ qùguo yí cì Běijīng.|Tôi đã đến Bắc Kinh một lần.
件|jiàn|chiếc, việc (lượng từ)|我买了一件衣服。|Wǒ mǎi le yí jiàn yīfu.|Tôi đã mua một chiếc áo.
每|měi|mỗi|我每天跑步。|Wǒ měi tiān pǎobù.|Tôi chạy bộ mỗi ngày.
一下|yíxià|một chút, một lát|请等一下。|Qǐng děng yíxià.|Xin đợi một chút.
`,
  'Thời gian': `
早上|zǎoshang|sáng sớm|早上我喝咖啡。|Zǎoshang wǒ hē kāfēi.|Sáng sớm tôi uống cà phê.
晚上|wǎnshang|buổi tối|晚上我们看电影。|Wǎnshang wǒmen kàn diànyǐng.|Buổi tối chúng tôi xem phim.
日|rì|ngày (văn viết)|今天是十月一日。|Jīntiān shì shí yuè yī rì.|Hôm nay là ngày 1 tháng 10.
去年|qùnián|năm ngoái|他去年来中国。|Tā qùnián lái Zhōngguó.|Năm ngoái anh ấy đến Trung Quốc.
生日|shēngrì|sinh nhật|今天是我的生日。|Jīntiān shì wǒ de shēngrì.|Hôm nay là sinh nhật tôi.
时间|shíjiān|thời gian|我没有时间。|Wǒ méiyǒu shíjiān.|Tôi không có thời gian.
小时|xiǎoshí|tiếng, giờ (khoảng thời gian)|我睡了八个小时。|Wǒ shuì le bā ge xiǎoshí.|Tôi đã ngủ 8 tiếng.
已经|yǐjīng|đã|他已经走了。|Tā yǐjīng zǒu le.|Anh ấy đã đi rồi.
正在|zhèngzài|đang (nhấn mạnh)|我正在写字。|Wǒ zhèngzài xiě zì.|Tôi đang viết chữ.
就|jiù|liền, ngay; chính là|我现在就去。|Wǒ xiànzài jiù qù.|Tôi đi ngay bây giờ.
`,
  'Địa điểm & hướng': `
机场|jīchǎng|sân bay|机场离这儿很远。|Jīchǎng lí zhèr hěn yuǎn.|Sân bay cách đây rất xa.
火车站|huǒchēzhàn|ga tàu hỏa|火车站在哪儿？|Huǒchēzhàn zài nǎr?|Ga tàu ở đâu?
宾馆|bīnguǎn|nhà khách, khách sạn|我住在宾馆。|Wǒ zhù zài bīnguǎn.|Tôi ở khách sạn.
房间|fángjiān|phòng|你的房间很大。|Nǐ de fángjiān hěn dà.|Phòng của bạn rất to.
教室|jiàoshì|lớp học, phòng học|教室里有二十个学生。|Jiàoshì li yǒu èrshí ge xuésheng.|Trong lớp có 20 học sinh.
公司|gōngsī|công ty|我的公司在北京。|Wǒ de gōngsī zài Běijīng.|Công ty của tôi ở Bắc Kinh.
路|lù|đường|这条路很长。|Zhè tiáo lù hěn cháng.|Con đường này rất dài.
门|mén|cửa|请开门。|Qǐng kāi mén.|Hãy mở cửa.
外|wài|ngoài|他在门外等你。|Tā zài mén wài děng nǐ.|Anh ấy đợi bạn ngoài cửa.
左边|zuǒbian|bên trái|医院在学校左边。|Yīyuàn zài xuéxiào zuǒbian.|Bệnh viện ở bên trái trường học.
右边|yòubian|bên phải|我坐在他右边。|Wǒ zuò zài tā yòubian.|Tôi ngồi bên phải anh ấy.
旁边|pángbiān|bên cạnh|商店旁边有饭店。|Shāngdiàn pángbiān yǒu fàndiàn.|Bên cạnh cửa hàng có nhà hàng.
从|cóng|từ (nơi nào, lúc nào)|我从越南来。|Wǒ cóng Yuènán lái.|Tôi đến từ Việt Nam.
离|lí|cách (khoảng cách)|我家离学校很近。|Wǒ jiā lí xuéxiào hěn jìn.|Nhà tôi cách trường rất gần.
往|wǎng|về phía|往前走。|Wǎng qián zǒu.|Đi về phía trước.
`,
  'Đồ vật & ăn uống': `
牛奶|niúnǎi|sữa bò|我每天喝牛奶。|Wǒ měi tiān hē niúnǎi.|Tôi uống sữa mỗi ngày.
咖啡|kāfēi|cà phê|你想喝咖啡吗？|Nǐ xiǎng hē kāfēi ma?|Bạn muốn uống cà phê không?
鸡蛋|jīdàn|trứng gà|早上我吃两个鸡蛋。|Zǎoshang wǒ chī liǎng ge jīdàn.|Buổi sáng tôi ăn hai quả trứng.
面条|miàntiáo|mì sợi|妈妈做的面条很好吃。|Māma zuò de miàntiáo hěn hǎochī.|Mì mẹ nấu rất ngon.
羊肉|yángròu|thịt cừu, thịt dê|我不吃羊肉。|Wǒ bù chī yángròu.|Tôi không ăn thịt cừu.
鱼|yú|cá|这条鱼很大。|Zhè tiáo yú hěn dà.|Con cá này rất to.
西瓜|xīguā|dưa hấu|西瓜很好吃。|Xīguā hěn hǎochī.|Dưa hấu rất ngon.
手机|shǒujī|điện thoại di động|我的手机是新的。|Wǒ de shǒujī shì xīn de.|Điện thoại của tôi là đồ mới.
手表|shǒubiǎo|đồng hồ đeo tay|这个手表很贵。|Zhège shǒubiǎo hěn guì.|Chiếc đồng hồ này rất đắt.
铅笔|qiānbǐ|bút chì|桌子上有一支铅笔。|Zhuōzi shang yǒu yì zhī qiānbǐ.|Trên bàn có một cây bút chì.
报纸|bàozhǐ|báo giấy|爸爸在看报纸。|Bàba zài kàn bàozhǐ.|Bố đang đọc báo.
票|piào|vé|我买了两张电影票。|Wǒ mǎi le liǎng zhāng diànyǐng piào.|Tôi đã mua hai vé xem phim.
药|yào|thuốc|你吃药了吗？|Nǐ chī yào le ma?|Bạn uống thuốc chưa?
公共汽车|gōnggòng qìchē|xe buýt|我坐公共汽车去学校。|Wǒ zuò gōnggòng qìchē qù xuéxiào.|Tôi đi xe buýt đến trường.
雪|xuě|tuyết|昨天下雪了。|Zuótiān xià xuě le.|Hôm qua có tuyết rơi.
颜色|yánsè|màu sắc|你喜欢什么颜色？|Nǐ xǐhuan shénme yánsè?|Bạn thích màu gì?
`,
  'Học tập & công việc': `
课|kè|bài học, tiết học|今天有汉语课。|Jīntiān yǒu Hànyǔ kè.|Hôm nay có tiết tiếng Trung.
题|tí|câu hỏi, đề bài|这个题我会做。|Zhège tí wǒ huì zuò.|Bài này tôi biết làm.
考试|kǎoshì|thi, kỳ thi|明天有考试。|Míngtiān yǒu kǎoshì.|Ngày mai có bài thi.
问题|wèntí|vấn đề, câu hỏi|我有一个问题。|Wǒ yǒu yí ge wèntí.|Tôi có một câu hỏi.
问|wèn|hỏi|我想问老师。|Wǒ xiǎng wèn lǎoshī.|Tôi muốn hỏi thầy/cô.
意思|yìsi|ý nghĩa|这个字是什么意思？|Zhège zì shì shénme yìsi?|Chữ này nghĩa là gì?
懂|dǒng|hiểu|我听不懂。|Wǒ tīng bu dǒng.|Tôi nghe không hiểu.
知道|zhīdào|biết (thông tin)|我知道他的名字。|Wǒ zhīdào tā de míngzi.|Tôi biết tên anh ấy.
上班|shàngbān|đi làm|爸爸八点上班。|Bàba bā diǎn shàngbān.|Bố đi làm lúc 8 giờ.
事情|shìqing|việc, chuyện|这件事情很重要。|Zhè jiàn shìqing hěn zhòngyào.|Việc này rất quan trọng.
准备|zhǔnbèi|chuẩn bị|我在准备考试。|Wǒ zài zhǔnbèi kǎoshì.|Tôi đang chuẩn bị thi.
开始|kāishǐ|bắt đầu|电影七点开始。|Diànyǐng qī diǎn kāishǐ.|Phim bắt đầu lúc 7 giờ.
完|wán|xong, hết|我吃完了。|Wǒ chī wán le.|Tôi ăn xong rồi.
`,
  'Động từ': `
帮助|bāngzhù|giúp đỡ|谢谢你帮助我。|Xièxie nǐ bāngzhù wǒ.|Cảm ơn bạn đã giúp tôi.
告诉|gàosu|nói cho biết|请告诉我。|Qǐng gàosu wǒ.|Hãy nói cho tôi biết.
说话|shuōhuà|nói chuyện|她喜欢说话。|Tā xǐhuan shuōhuà.|Cô ấy thích nói chuyện.
介绍|jièshào|giới thiệu|我来介绍一下。|Wǒ lái jièshào yíxià.|Để tôi giới thiệu một chút.
等|děng|đợi|我在等朋友。|Wǒ zài děng péngyou.|Tôi đang đợi bạn.
找|zhǎo|tìm|你在找什么？|Nǐ zài zhǎo shénme?|Bạn đang tìm gì?
给|gěi|cho, đưa cho|妈妈给我一百块钱。|Māma gěi wǒ yì bǎi kuài qián.|Mẹ cho tôi 100 tệ.
送|sòng|tặng; tiễn|朋友送我一本书。|Péngyou sòng wǒ yì běn shū.|Bạn tặng tôi một quyển sách.
卖|mài|bán|这个商店卖水果。|Zhège shāngdiàn mài shuǐguǒ.|Cửa hàng này bán hoa quả.
穿|chuān|mặc|她今天穿红衣服。|Tā jīntiān chuān hóng yīfu.|Hôm nay cô ấy mặc áo đỏ.
洗|xǐ|rửa, giặt|我在洗衣服。|Wǒ zài xǐ yīfu.|Tôi đang giặt quần áo.
走|zǒu|đi bộ; rời đi|我们走吧。|Wǒmen zǒu ba.|Chúng ta đi thôi.
进|jìn|vào|请进！|Qǐng jìn!|Mời vào!
出|chū|ra|他出门了。|Tā chū mén le.|Anh ấy ra ngoài rồi.
到|dào|đến, tới nơi|我到家了。|Wǒ dào jiā le.|Tôi về đến nhà rồi.
让|ràng|để, bảo (ai làm gì)|妈妈让我学习。|Māma ràng wǒ xuéxí.|Mẹ bảo tôi học bài.
觉得|juéde|cảm thấy, cho rằng|我觉得很好。|Wǒ juéde hěn hǎo.|Tôi thấy rất tốt.
希望|xīwàng|hy vọng|我希望你来。|Wǒ xīwàng nǐ lái.|Tôi hy vọng bạn đến.
笑|xiào|cười|孩子笑了。|Háizi xiào le.|Đứa trẻ cười rồi.
玩|wán|chơi|我们去公园玩吧。|Wǒmen qù gōngyuán wán ba.|Chúng ta đi công viên chơi đi.
起床|qǐchuáng|thức dậy|我六点起床。|Wǒ liù diǎn qǐchuáng.|Tôi dậy lúc 6 giờ.
休息|xiūxi|nghỉ ngơi|你要多休息。|Nǐ yào duō xiūxi.|Bạn nên nghỉ ngơi nhiều.
生病|shēngbìng|bị ốm|他生病了。|Tā shēngbìng le.|Anh ấy bị ốm rồi.
旅游|lǚyóu|du lịch|我想去中国旅游。|Wǒ xiǎng qù Zhōngguó lǚyóu.|Tôi muốn đi du lịch Trung Quốc.
运动|yùndòng|thể thao; vận động|他喜欢运动。|Tā xǐhuan yùndòng.|Anh ấy thích thể thao.
跑步|pǎobù|chạy bộ|早上他去跑步。|Zǎoshang tā qù pǎobù.|Buổi sáng anh ấy đi chạy bộ.
游泳|yóuyǒng|bơi|你会游泳吗？|Nǐ huì yóuyǒng ma?|Bạn biết bơi không?
唱歌|chànggē|hát|她唱歌很好听。|Tā chànggē hěn hǎotīng.|Cô ấy hát rất hay.
跳舞|tiàowǔ|nhảy múa|姐姐会跳舞。|Jiějie huì tiàowǔ.|Chị gái biết nhảy múa.
打篮球|dǎ lánqiú|chơi bóng rổ|我们去打篮球吧。|Wǒmen qù dǎ lánqiú ba.|Chúng ta đi chơi bóng rổ đi.
踢足球|tī zúqiú|đá bóng|他们在踢足球。|Tāmen zài tī zúqiú.|Họ đang đá bóng.
可以|kěyǐ|có thể, được phép|我可以坐这儿吗？|Wǒ kěyǐ zuò zhèr ma?|Tôi ngồi đây được không?
要|yào|muốn, cần|我要一杯水。|Wǒ yào yì bēi shuǐ.|Tôi muốn một cốc nước.
`,
  'Tính từ': `
高|gāo|cao|他很高。|Tā hěn gāo.|Anh ấy rất cao.
长|cháng|dài|她的头发很长。|Tā de tóufa hěn cháng.|Tóc cô ấy rất dài.
远|yuǎn|xa|学校不远。|Xuéxiào bù yuǎn.|Trường không xa.
近|jìn|gần|我家很近。|Wǒ jiā hěn jìn.|Nhà tôi rất gần.
快|kuài|nhanh|他跑得很快。|Tā pǎo de hěn kuài.|Anh ấy chạy rất nhanh.
慢|màn|chậm|请慢一点儿说。|Qǐng màn yìdiǎnr shuō.|Hãy nói chậm một chút.
新|xīn|mới|这是我的新书。|Zhè shì wǒ de xīn shū.|Đây là sách mới của tôi.
贵|guì|đắt; quý|太贵了！|Tài guì le!|Đắt quá!
便宜|piányi|rẻ|这个很便宜。|Zhège hěn piányi.|Cái này rất rẻ.
好吃|hǎochī|ngon|苹果很好吃。|Píngguǒ hěn hǎochī.|Táo rất ngon.
忙|máng|bận|你忙吗？|Nǐ máng ma?|Bạn có bận không?
累|lèi|mệt|我今天很累。|Wǒ jīntiān hěn lèi.|Hôm nay tôi rất mệt.
快乐|kuàilè|vui vẻ|生日快乐！|Shēngrì kuàilè!|Chúc mừng sinh nhật!
对|duì|đúng; đối với|你说得对。|Nǐ shuō de duì.|Bạn nói đúng.
错|cuò|sai|我写错了。|Wǒ xiě cuò le.|Tôi viết sai rồi.
白|bái|trắng|我喜欢白色。|Wǒ xǐhuan báisè.|Tôi thích màu trắng.
黑|hēi|đen|他有一只黑猫。|Tā yǒu yì zhī hēi māo.|Anh ấy có một con mèo đen.
红|hóng|đỏ|这个苹果很红。|Zhège píngguǒ hěn hóng.|Quả táo này rất đỏ.
晴|qíng|trời nắng, quang mây|今天是晴天。|Jīntiān shì qíngtiān.|Hôm nay trời nắng.
阴|yīn|trời âm u|明天是阴天。|Míngtiān shì yīntiān.|Ngày mai trời âm u.
`,
  'Từ hỏi & hư từ': `
为什么|wèi shénme|tại sao|你为什么不来？|Nǐ wèi shénme bù lái?|Tại sao bạn không đến?
因为|yīnwèi|bởi vì|因为下雨，我没去。|Yīnwèi xià yǔ, wǒ méi qù.|Vì trời mưa nên tôi không đi.
所以|suǒyǐ|cho nên|我很累，所以想睡觉。|Wǒ hěn lèi, suǒyǐ xiǎng shuìjiào.|Tôi rất mệt nên muốn ngủ.
虽然|suīrán|mặc dù|虽然很贵，我也想买。|Suīrán hěn guì, wǒ yě xiǎng mǎi.|Dù rất đắt, tôi vẫn muốn mua.
但是|dànshì|nhưng|我想去，但是没有时间。|Wǒ xiǎng qù, dànshì méiyǒu shíjiān.|Tôi muốn đi nhưng không có thời gian.
也|yě|cũng|我也是学生。|Wǒ yě shì xuésheng.|Tôi cũng là học sinh.
还|hái|vẫn, còn|他还在睡觉。|Tā hái zài shuìjiào.|Anh ấy vẫn đang ngủ.
再|zài|lại, nữa|请再说一次。|Qǐng zài shuō yí cì.|Hãy nói lại một lần nữa.
最|zuì|nhất|我最喜欢夏天。|Wǒ zuì xǐhuan xiàtiān.|Tôi thích mùa hè nhất.
真|zhēn|thật, thật là|你真好！|Nǐ zhēn hǎo!|Bạn thật tốt!
非常|fēicháng|vô cùng|我非常高兴。|Wǒ fēicháng gāoxìng.|Tôi vô cùng vui.
比|bǐ|so với, hơn|今天比昨天热。|Jīntiān bǐ zuótiān rè.|Hôm nay nóng hơn hôm qua.
别|bié|đừng|别说话！|Bié shuōhuà!|Đừng nói chuyện!
可能|kěnéng|có lẽ, có khả năng|他可能不来了。|Tā kěnéng bù lái le.|Có lẽ anh ấy không đến nữa.
一起|yìqǐ|cùng nhau|我们一起去吧。|Wǒmen yìqǐ qù ba.|Chúng ta cùng đi đi.
吧|ba|đi, nhé, nhỉ (trợ từ)|我们吃饭吧。|Wǒmen chī fàn ba.|Chúng ta ăn cơm đi.
得|de|trợ từ nối động từ với mức độ|他说得很好。|Tā shuō de hěn hǎo.|Anh ấy nói rất tốt.
着|zhe|đang giữ trạng thái (trợ từ)|门开着。|Mén kāi zhe.|Cửa đang mở.
过|guo|đã từng (trợ từ)|我去过中国。|Wǒ qùguo Zhōngguó.|Tôi đã từng đến Trung Quốc.
`
};
