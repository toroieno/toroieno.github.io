// Từ vựng HSK 2 theo đề cương HSK 3.0, chỉ gồm từ chưa có ở HSK 1. Định dạng giống words.js.
// Đề cương ghi 200 mục, ở đây là 197 từ: 花 và 过 mỗi từ có hai mục được gộp làm một, 点 đã có ở HSK 1.
const TOPICS_2 = {
  'Con người': `
爷爷|yéye|ông nội|我爷爷八十岁了。|Wǒ yéye bāshí suì le.|Ông nội tôi 80 tuổi rồi.
奶奶|nǎinai|bà nội|我奶奶身体很好。|Wǒ nǎinai shēntǐ hěn hǎo.|Bà nội tôi rất khỏe.
丈夫|zhàngfu|chồng|她丈夫是老师。|Tā zhàngfu shì lǎoshī.|Chồng cô ấy là giáo viên.
妻子|qīzi|vợ|他妻子很漂亮。|Tā qīzi hěn piàoliang.|Vợ anh ấy rất đẹp.
男孩儿|nánháir|cậu bé|那个男孩儿是谁？|Nàge nánháir shì shéi?|Cậu bé kia là ai?
女孩儿|nǚháir|cô bé|那个女孩儿很高。|Nàge nǚháir hěn gāo.|Cô bé kia rất cao.
小孩儿|xiǎoháir|trẻ con, đứa bé|这个小孩儿很高。|Zhège xiǎoháir hěn gāo.|Đứa bé này rất cao.
自己|zìjǐ|tự mình, bản thân|我喜欢自己做饭。|Wǒ xǐhuan zìjǐ zuò fàn.|Tôi thích tự nấu cơm.
姓|xìng|họ; mang họ|我姓李。|Wǒ xìng Lǐ.|Tôi họ Lý.
姓名|xìngmíng|họ tên|请写你的姓名。|Qǐng xiě nǐ de xìngmíng.|Hãy viết họ tên của bạn.
个子|gèzi|chiều cao, vóc người|他个子很高。|Tā gèzi hěn gāo.|Anh ấy dáng rất cao.
身体|shēntǐ|cơ thể, sức khỏe|你爸爸身体好吗？|Nǐ bàba shēntǐ hǎo ma?|Bố bạn có khỏe không?
头|tóu|đầu|那只狗的头很大。|Nà zhī gǒu de tóu hěn dà.|Đầu con chó kia rất to.
手|shǒu|tay, bàn tay|吃饭前要洗手。|Chī fàn qián yào xǐ shǒu.|Trước khi ăn phải rửa tay.
眼睛|yǎnjing|mắt|她的眼睛很大。|Tā de yǎnjing hěn dà.|Mắt cô ấy rất to.
`,
  'Số & lượng': `
万|wàn|mười nghìn, vạn|这个电脑一万块。|Zhège diànnǎo yí wàn kuài.|Máy tính này 10.000 tệ.
次|cì|lần|我去过一次北京。|Wǒ qùguo yí cì Běijīng.|Tôi đã đến Bắc Kinh một lần.
每|měi|mỗi|我每天跑步。|Wǒ měi tiān pǎobù.|Tôi chạy bộ mỗi ngày.
位|wèi|vị (lượng từ lịch sự cho người)|这位是我的老师。|Zhè wèi shì wǒ de lǎoshī.|Vị này là thầy giáo của tôi.
名|míng|người (lượng từ trang trọng); tên|他是一名医生。|Tā shì yì míng yīshēng.|Anh ấy là một bác sĩ.
条|tiáo|con, cái (lượng từ cho vật dài)|我买了一条裤子。|Wǒ mǎi le yì tiáo kùzi.|Tôi đã mua một cái quần.
间|jiān|gian, căn (lượng từ cho phòng)|我们有三间教室。|Wǒmen yǒu sān jiān jiàoshì.|Chúng tôi có ba phòng học.
`,
  'Thời gian': `
生日|shēngrì|sinh nhật|今天是我的生日。|Jīntiān shì wǒ de shēngrì.|Hôm nay là sinh nhật tôi.
小时候|xiǎoshíhou|hồi nhỏ|我小时候住在北京。|Wǒ xiǎoshíhou zhù zài Běijīng.|Hồi nhỏ tôi sống ở Bắc Kinh.
从小|cóngxiǎo|từ nhỏ|她从小喜欢跳舞。|Tā cóngxiǎo xǐhuan tiàowǔ.|Từ nhỏ cô ấy đã thích nhảy múa.
周|zhōu|tuần|下周有考试。|Xià zhōu yǒu kǎoshì.|Tuần sau có bài thi.
时|shí|lúc, khi|吃饭时别说话。|Chī fàn shí bié shuōhuà.|Khi ăn cơm đừng nói chuyện.
一会儿|yíhuìr|một lát, một lúc|我们休息一会儿吧。|Wǒmen xiūxi yíhuìr ba.|Chúng ta nghỉ một lát đi.
有时|yǒushí|có lúc, đôi khi|我有时在家做饭。|Wǒ yǒushí zài jiā zuò fàn.|Đôi khi tôi nấu cơm ở nhà.
经常|jīngcháng|thường xuyên|他经常去跑步。|Tā jīngcháng qù pǎobù.|Anh ấy thường xuyên đi chạy bộ.
已经|yǐjīng|đã|他已经走了。|Tā yǐjīng zǒu le.|Anh ấy đã đi rồi.
正|zhèng|đang, đúng lúc|我正想找你。|Wǒ zhèng xiǎng zhǎo nǐ.|Tôi đang muốn tìm bạn.
就|jiù|liền, ngay; chính là|我现在就去。|Wǒ xiànzài jiù qù.|Tôi đi ngay bây giờ.
快要|kuàiyào|sắp, sắp sửa|快要下雨了。|Kuàiyào xià yǔ le.|Trời sắp mưa rồi.
过年|guònián|ăn Tết|你回家过年吗？|Nǐ huí jiā guònián ma?|Bạn có về nhà ăn Tết không?
`,
  'Địa điểm & hướng': `
机场|jīchǎng|sân bay|机场离这儿很远。|Jīchǎng lí zhèr hěn yuǎn.|Sân bay cách đây rất xa.
车站|chēzhàn|bến xe, nhà ga|车站离这儿不远。|Chēzhàn lí zhèr bù yuǎn.|Bến xe cách đây không xa.
站|zhàn|bến, ga; đứng|他站在门口。|Tā zhàn zài ménkǒu.|Anh ấy đứng trước cửa.
酒店|jiǔdiàn|khách sạn|我们住在这个酒店。|Wǒmen zhù zài zhège jiǔdiàn.|Chúng tôi ở khách sạn này.
饭馆|fànguǎn|quán ăn, nhà hàng|学校旁边有很多饭馆。|Xuéxiào pángbiān yǒu hěn duō fànguǎn.|Bên cạnh trường có nhiều quán ăn.
商场|shāngchǎng|trung tâm thương mại|我们去商场买衣服。|Wǒmen qù shāngchǎng mǎi yīfu.|Chúng tôi đi trung tâm thương mại mua quần áo.
药店|yàodiàn|hiệu thuốc|药店在医院旁边。|Yàodiàn zài yīyuàn pángbiān.|Hiệu thuốc ở bên cạnh bệnh viện.
教室|jiàoshì|lớp học, phòng học|教室里有二十个学生。|Jiàoshì li yǒu èrshí ge xuésheng.|Trong lớp có 20 học sinh.
洗手间|xǐshǒujiān|nhà vệ sinh|请问，洗手间在哪儿？|Qǐngwèn, xǐshǒujiān zài nǎr?|Xin hỏi, nhà vệ sinh ở đâu?
高中|gāozhōng|trường cấp ba|我妹妹在上高中。|Wǒ mèimei zài shàng gāozhōng.|Em gái tôi đang học cấp ba.
外国|wàiguó|nước ngoài|他有很多外国朋友。|Tā yǒu hěn duō wàiguó péngyou.|Anh ấy có nhiều bạn nước ngoài.
路|lù|đường|这条路很长。|Zhè tiáo lù hěn cháng.|Con đường này rất dài.
路上|lùshang|trên đường|路上有很多车。|Lùshang yǒu hěn duō chē.|Trên đường có rất nhiều xe.
门|mén|cửa|请开门。|Qǐng kāi mén.|Hãy mở cửa.
门口|ménkǒu|cửa ra vào, trước cửa|我在学校门口等你。|Wǒ zài xuéxiào ménkǒu děng nǐ.|Tôi đợi bạn trước cổng trường.
楼|lóu|tòa nhà; tầng|我住在三楼。|Wǒ zhù zài sān lóu.|Tôi sống ở tầng 3.
上面|shàngmiàn|bên trên|手机在书上面。|Shǒujī zài shū shàngmiàn.|Điện thoại ở bên trên quyển sách.
下面|xiàmiàn|bên dưới|狗在桌子下面。|Gǒu zài zhuōzi xiàmiàn.|Con chó ở dưới bàn.
里面|lǐmiàn|bên trong|房间里面没有人。|Fángjiān lǐmiàn méiyǒu rén.|Bên trong phòng không có ai.
外面|wàimiàn|bên ngoài|外面在下雨。|Wàimiàn zài xià yǔ.|Bên ngoài đang mưa.
前面|qiánmiàn|phía trước|医院在学校前面。|Yīyuàn zài xuéxiào qiánmiàn.|Bệnh viện ở phía trước trường học.
后面|hòumiàn|phía sau|他坐在我后面。|Tā zuò zài wǒ hòumiàn.|Anh ấy ngồi phía sau tôi.
左|zuǒ|trái, bên trái|请往左走。|Qǐng wǎng zuǒ zǒu.|Hãy đi về bên trái.
左边|zuǒbian|bên trái|医院在学校左边。|Yīyuàn zài xuéxiào zuǒbian.|Bệnh viện ở bên trái trường học.
右|yòu|phải, bên phải|请往右走。|Qǐng wǎng yòu zǒu.|Hãy đi về bên phải.
右边|yòubian|bên phải|我坐在他右边。|Wǒ zuò zài tā yòubian.|Tôi ngồi bên phải anh ấy.
旁边|pángbiān|bên cạnh|商店旁边有饭店。|Shāngdiàn pángbiān yǒu fàndiàn.|Bên cạnh cửa hàng có nhà hàng.
从|cóng|từ (nơi nào, lúc nào)|我从越南来。|Wǒ cóng Yuènán lái.|Tôi đến từ Việt Nam.
离|lí|cách (khoảng cách)|我家离学校很近。|Wǒ jiā lí xuéxiào hěn jìn.|Nhà tôi cách trường rất gần.
往|wǎng|về phía|往前走。|Wǎng qián zǒu.|Đi về phía trước.
`,
  'Ăn uống': `
咖啡|kāfēi|cà phê|你想喝咖啡吗？|Nǐ xiǎng hē kāfēi ma?|Bạn muốn uống cà phê không?
奶茶|nǎichá|trà sữa|这杯奶茶很好喝。|Zhè bēi nǎichá hěn hǎohē.|Cốc trà sữa này rất ngon.
红茶|hóngchá|hồng trà|我要一杯红茶。|Wǒ yào yì bēi hóngchá.|Tôi muốn một cốc hồng trà.
绿茶|lǜchá|trà xanh|爷爷喜欢喝绿茶。|Yéye xǐhuan hē lǜchá.|Ông nội thích uống trà xanh.
肉|ròu|thịt|我不喜欢吃肉。|Wǒ bù xǐhuan chī ròu.|Tôi không thích ăn thịt.
鱼|yú|cá|这条鱼很大。|Zhè tiáo yú hěn dà.|Con cá này rất to.
面|miàn|mì, mì sợi; mặt|我想吃面。|Wǒ xiǎng chī miàn.|Tôi muốn ăn mì.
`,
  'Đồ vật & đi lại': `
笔|bǐ|bút|这是谁的笔？|Zhè shì shéi de bǐ?|Đây là bút của ai?
本子|běnzi|quyển vở|我买了两个本子。|Wǒ mǎi le liǎng ge běnzi.|Tôi đã mua hai quyển vở.
书包|shūbāo|cặp sách|她的书包是红色的。|Tā de shūbāo shì hóngsè de.|Cặp sách của cô ấy màu đỏ.
包|bāo|túi; gói, bọc|我的包在椅子上。|Wǒ de bāo zài yǐzi shang.|Túi của tôi ở trên ghế.
裤子|kùzi|cái quần|这条裤子很长。|Zhè tiáo kùzi hěn cháng.|Cái quần này rất dài.
手表|shǒubiǎo|đồng hồ đeo tay|这个手表很贵。|Zhège shǒubiǎo hěn guì.|Chiếc đồng hồ này rất đắt.
床|chuáng|cái giường|猫在床上睡觉。|Māo zài chuáng shang shuìjiào.|Con mèo ngủ trên giường.
票|piào|vé|我买了两张电影票。|Wǒ mǎi le liǎng zhāng diànyǐng piào.|Tôi đã mua hai vé xem phim.
机票|jīpiào|vé máy bay|机票太贵了。|Jīpiào tài guì le.|Vé máy bay đắt quá.
门票|ménpiào|vé vào cửa|门票多少钱？|Ménpiào duōshao qián?|Vé vào cửa bao nhiêu tiền?
药|yào|thuốc|你吃药了吗？|Nǐ chī yào le ma?|Bạn uống thuốc chưa?
花|huā|hoa; tiêu (tiền)|这些花很漂亮。|Zhèxiē huā hěn piàoliang.|Những bông hoa này rất đẹp.
鸟|niǎo|con chim|那只鸟很漂亮。|Nà zhī niǎo hěn piàoliang.|Con chim kia rất đẹp.
球|qiú|quả bóng|球在桌子下面。|Qiú zài zhuōzi xiàmiàn.|Quả bóng ở dưới bàn.
公交车|gōngjiāochē|xe buýt|我坐公交车上学。|Wǒ zuò gōngjiāochē shàngxué.|Tôi đi học bằng xe buýt.
地铁|dìtiě|tàu điện ngầm|我坐地铁上班。|Wǒ zuò dìtiě shàngbān.|Tôi đi làm bằng tàu điện ngầm.
打车|dǎchē|bắt taxi|我们打车去吧。|Wǒmen dǎchē qù ba.|Chúng ta bắt taxi đi nhé.
颜色|yánsè|màu sắc|你喜欢什么颜色？|Nǐ xǐhuan shénme yánsè?|Bạn thích màu gì?
红色|hóngsè|màu đỏ|那个红色的杯子是我的。|Nàge hóngsè de bēizi shì wǒ de.|Cái cốc màu đỏ kia là của tôi.
白色|báisè|màu trắng|我的手机是白色的。|Wǒ de shǒujī shì báisè de.|Điện thoại của tôi màu trắng.
黑色|hēisè|màu đen|我买了黑色的衣服。|Wǒ mǎi le hēisè de yīfu.|Tôi đã mua quần áo màu đen.
绿色|lǜsè|màu xanh lá|我喜欢绿色。|Wǒ xǐhuan lǜsè.|Tôi thích màu xanh lá.
`,
  'Học tập & công việc': `
班|bān|lớp; ca làm|我们班有三十个学生。|Wǒmen bān yǒu sānshí ge xuésheng.|Lớp chúng tôi có 30 học sinh.
开学|kāixué|khai giảng, vào năm học|我们九月开学。|Wǒmen jiǔ yuè kāixué.|Chúng tôi khai giảng vào tháng 9.
教|jiāo|dạy|王老师教我们汉语。|Wáng lǎoshī jiāo wǒmen Hànyǔ.|Thầy Vương dạy chúng tôi tiếng Trung.
词|cí|từ, từ ngữ|这个词是什么意思？|Zhège cí shì shénme yìsi?|Từ này nghĩa là gì?
题|tí|câu hỏi, đề bài|这个题我会做。|Zhège tí wǒ huì zuò.|Bài này tôi biết làm.
考|kǎo|thi|你考得怎么样？|Nǐ kǎo de zěnmeyàng?|Bạn thi thế nào?
考试|kǎoshì|thi, kỳ thi|明天有考试。|Míngtiān yǒu kǎoshì.|Ngày mai có bài thi.
懂|dǒng|hiểu|我听不懂。|Wǒ tīng bu dǒng.|Tôi nghe không hiểu.
记得|jìde|nhớ, còn nhớ|你还记得我吗？|Nǐ hái jìde wǒ ma?|Bạn còn nhớ tôi không?
忘|wàng|quên|我忘了他的名字。|Wǒ wàng le tā de míngzi.|Tôi quên tên anh ấy rồi.
意思|yìsi|ý nghĩa|这个字是什么意思？|Zhège zì shì shénme yìsi?|Chữ này nghĩa là gì?
准备|zhǔnbèi|chuẩn bị|我在准备考试。|Wǒ zài zhǔnbèi kǎoshì.|Tôi đang chuẩn bị thi.
开始|kāishǐ|bắt đầu|电影七点开始。|Diànyǐng qī diǎn kāishǐ.|Phim bắt đầu lúc 7 giờ.
完|wán|xong, hết|我吃完了。|Wǒ chī wán le.|Tôi ăn xong rồi.
事情|shìqing|việc, chuyện|这件事情很重要。|Zhè jiàn shìqing hěn zhòngyào.|Việc này rất quan trọng.
上网|shàngwǎng|lên mạng|他在家上网。|Tā zài jiā shàngwǎng.|Anh ấy lên mạng ở nhà.
网上|wǎngshang|trên mạng|我在网上买书。|Wǒ zài wǎngshang mǎi shū.|Tôi mua sách trên mạng.
`,
  'Động từ': `
帮|bāng|giúp, giúp đỡ|你能帮我吗？|Nǐ néng bāng wǒ ma?|Bạn giúp tôi được không?
帮忙|bāngmáng|giúp đỡ, giúp một tay|谢谢你来帮忙。|Xièxie nǐ lái bāngmáng.|Cảm ơn bạn đến giúp.
告诉|gàosu|nói cho biết|请告诉我。|Qǐng gàosu wǒ.|Hãy nói cho tôi biết.
介绍|jièshào|giới thiệu|我来介绍一下。|Wǒ lái jièshào yíxià.|Để tôi giới thiệu một chút.
等|děng|đợi|我在等朋友。|Wǒ zài děng péngyou.|Tôi đang đợi bạn.
送|sòng|tặng; tiễn|朋友送我一本书。|Péngyou sòng wǒ yì běn shū.|Bạn tặng tôi một quyển sách.
拿|ná|cầm, lấy|他拿着一本书。|Tā ná zhe yì běn shū.|Anh ấy đang cầm một quyển sách.
洗|xǐ|rửa, giặt|我在洗衣服。|Wǒ zài xǐ yīfu.|Tôi đang giặt quần áo.
打|dǎ|đánh; chơi (bóng); gọi (điện thoại)|你会打球吗？|Nǐ huì dǎ qiú ma?|Bạn biết chơi bóng không?
打开|dǎkāi|mở ra, bật lên|请打开电脑。|Qǐng dǎkāi diànnǎo.|Hãy bật máy tính lên.
画|huà|vẽ; bức tranh|弟弟在画一只猫。|Dìdi zài huà yì zhī māo.|Em trai đang vẽ một con mèo.
让|ràng|để, bảo (ai làm gì)|妈妈让我学习。|Māma ràng wǒ xuéxí.|Mẹ bảo tôi học bài.
希望|xīwàng|hy vọng|我希望你来。|Wǒ xīwàng nǐ lái.|Tôi hy vọng bạn đến.
笑|xiào|cười|孩子笑了。|Háizi xiào le.|Đứa trẻ cười rồi.
动|dòng|động, cử động|你别动！|Nǐ bié dòng!|Bạn đừng cử động!
走|zǒu|đi bộ; rời đi|我们走吧。|Wǒmen zǒu ba.|Chúng ta đi thôi.
走路|zǒulù|đi bộ|我走路去公司。|Wǒ zǒulù qù gōngsī.|Tôi đi bộ đến công ty.
跑|pǎo|chạy|他跑得真快。|Tā pǎo de zhēn kuài.|Anh ấy chạy nhanh thật.
跑步|pǎobù|chạy, chạy bộ|早上他去跑步。|Zǎoshang tā qù pǎobù.|Buổi sáng anh ấy đi chạy bộ.
飞|fēi|bay|鸟飞走了。|Niǎo fēi zǒu le.|Con chim bay đi rồi.
进|jìn|vào|请进！|Qǐng jìn!|Mời vào!
进来|jìnlái|vào đây|请进来坐。|Qǐng jìnlái zuò.|Mời vào đây ngồi.
进去|jìnqù|đi vào trong|老师进去了。|Lǎoshī jìnqù le.|Thầy giáo đi vào trong rồi.
出|chū|ra|他出门了。|Tā chū mén le.|Anh ấy ra ngoài rồi.
出来|chūlái|ra đây|他从教室出来了。|Tā cóng jiàoshì chūlái le.|Anh ấy từ lớp học đi ra rồi.
出去|chūqù|đi ra ngoài|我们出去玩吧。|Wǒmen chūqù wán ba.|Chúng ta ra ngoài chơi đi.
出门|chūmén|ra khỏi nhà|我每天八点出门。|Wǒ měi tiān bā diǎn chūmén.|Mỗi ngày tôi ra khỏi nhà lúc 8 giờ.
出国|chūguó|ra nước ngoài|他想出国学习。|Tā xiǎng chūguó xuéxí.|Anh ấy muốn ra nước ngoài học.
回来|huílái|trở về, về đây|妈妈回来了。|Māma huílái le.|Mẹ về rồi.
回去|huíqù|trở về, đi về|你什么时候回去？|Nǐ shénme shíhou huíqù?|Khi nào bạn về?
过来|guòlái|lại đây, qua đây|请你过来一下。|Qǐng nǐ guòlái yíxià.|Bạn qua đây một chút nhé.
过去|guòqù|đi qua đó; quá khứ|我们过去看看吧。|Wǒmen guòqù kànkan ba.|Chúng ta qua đó xem đi.
上来|shànglái|lên đây|你们上来吧。|Nǐmen shànglái ba.|Các bạn lên đây đi.
上去|shàngqù|đi lên|我们上去看看吧。|Wǒmen shàngqù kànkan ba.|Chúng ta đi lên xem đi.
下来|xiàlái|xuống đây|你快下来！|Nǐ kuài xiàlái!|Bạn mau xuống đây!
下去|xiàqù|đi xuống; tiếp tục|我们下去吧。|Wǒmen xiàqù ba.|Chúng ta đi xuống thôi.
起来|qǐlái|đứng dậy, ngồi dậy|你快起来！|Nǐ kuài qǐlái!|Bạn mau dậy đi!
`,
  'Sở thích': `
爱好|àihào|sở thích|你的爱好是什么？|Nǐ de àihào shì shénme?|Sở thích của bạn là gì?
运动|yùndòng|thể thao; vận động|他喜欢运动。|Tā xǐhuan yùndòng.|Anh ấy thích thể thao.
篮球|lánqiú|bóng rổ|他喜欢看篮球。|Tā xǐhuan kàn lánqiú.|Anh ấy thích xem bóng rổ.
足球|zúqiú|bóng đá|你喜欢看足球吗？|Nǐ xǐhuan kàn zúqiú ma?|Bạn thích xem bóng đá không?
踢|tī|đá|他踢球踢得很好。|Tā tī qiú tī de hěn hǎo.|Anh ấy đá bóng rất giỏi.
游|yóu|bơi|他游得很快。|Tā yóu de hěn kuài.|Anh ấy bơi rất nhanh.
游泳|yóuyǒng|bơi|你会游泳吗？|Nǐ huì yóuyǒng ma?|Bạn biết bơi không?
跳舞|tiàowǔ|nhảy múa|姐姐会跳舞。|Jiějie huì tiàowǔ.|Chị gái biết nhảy múa.
旅游|lǚyóu|du lịch|我想去中国旅游。|Wǒ xiǎng qù Zhōngguó lǚyóu.|Tôi muốn đi du lịch Trung Quốc.
`,
  'Tính từ': `
高|gāo|cao|他很高。|Tā hěn gāo.|Anh ấy rất cao.
长|cháng|dài (đọc zhǎng là "lớn lên")|她的头发很长。|Tā de tóufa hěn cháng.|Tóc cô ấy rất dài.
远|yuǎn|xa|学校不远。|Xuéxiào bù yuǎn.|Trường không xa.
近|jìn|gần|我家很近。|Wǒ jiā hěn jìn.|Nhà tôi rất gần.
快|kuài|nhanh|他跑得很快。|Tā pǎo de hěn kuài.|Anh ấy chạy rất nhanh.
慢|màn|chậm|请慢一点儿说。|Qǐng màn yìdiǎnr shuō.|Hãy nói chậm một chút.
累|lèi|mệt|我今天很累。|Wǒ jīntiān hěn lèi.|Hôm nay tôi rất mệt.
快乐|kuàilè|vui vẻ|生日快乐！|Shēngrì kuàilè!|Chúc mừng sinh nhật!
舒服|shūfu|thoải mái, dễ chịu|这个椅子很舒服。|Zhège yǐzi hěn shūfu.|Cái ghế này rất thoải mái.
疼|téng|đau|我的头很疼。|Wǒ de tóu hěn téng.|Đầu tôi rất đau.
不错|búcuò|khá tốt, không tệ|这个饭馆很不错。|Zhège fànguǎn hěn búcuò.|Quán ăn này khá ngon.
坏|huài|hỏng; xấu|我的手机坏了。|Wǒ de shǒujī huài le.|Điện thoại của tôi hỏng rồi.
错|cuò|sai|我写错了。|Wǒ xiě cuò le.|Tôi viết sai rồi.
有意思|yǒu yìsi|thú vị, hay|这本书很有意思。|Zhè běn shū hěn yǒu yìsi.|Quyển sách này rất thú vị.
没意思|méi yìsi|chán, không thú vị|这个电影没意思。|Zhège diànyǐng méi yìsi.|Phim này chán.
晴|qíng|trời nắng, quang mây|今天是晴天。|Jīntiān shì qíngtiān.|Hôm nay trời nắng.
阴|yīn|trời âm u|明天是阴天。|Míngtiān shì yīntiān.|Ngày mai trời âm u.
`,
  'Từ hỏi & hư từ': `
为什么|wèi shénme|tại sao|你为什么不来？|Nǐ wèi shénme bù lái?|Tại sao bạn không đến?
因为|yīnwèi|bởi vì|因为下雨，我没去。|Yīnwèi xià yǔ, wǒ méi qù.|Vì trời mưa nên tôi không đi.
所以|suǒyǐ|cho nên|我很累，所以想睡觉。|Wǒ hěn lèi, suǒyǐ xiǎng shuìjiào.|Tôi rất mệt nên muốn ngủ.
虽然|suīrán|mặc dù|虽然很贵，我也想买。|Suīrán hěn guì, wǒ yě xiǎng mǎi.|Dù rất đắt, tôi vẫn muốn mua.
但是|dànshì|nhưng|我想去，但是没有时间。|Wǒ xiǎng qù, dànshì méiyǒu shíjiān.|Tôi muốn đi nhưng không có thời gian.
但|dàn|nhưng (dạng ngắn)|他很累，但很高兴。|Tā hěn lèi, dàn hěn gāoxìng.|Anh ấy rất mệt nhưng rất vui.
还是|háishi|hay là; vẫn|你喝茶还是喝水？|Nǐ hē chá háishi hē shuǐ?|Bạn uống trà hay uống nước?
这么|zhème|thế này, đến thế|你怎么这么晚？|Nǐ zěnme zhème wǎn?|Sao bạn muộn thế?
那么|nàme|như thế, đến thế; vậy thì|北京没有那么冷。|Běijīng méiyǒu nàme lěng.|Bắc Kinh không lạnh đến thế.
这样|zhèyàng|thế này, kiểu này|这样写对吗？|Zhèyàng xiě duì ma?|Viết thế này đúng không?
那样|nàyàng|như thế, kiểu đó|你别那样说。|Nǐ bié nàyàng shuō.|Bạn đừng nói như thế.
最|zuì|nhất|我最喜欢夏天。|Wǒ zuì xǐhuan xiàtiān.|Tôi thích mùa hè nhất.
比|bǐ|so với, hơn|今天比昨天热。|Jīntiān bǐ zuótiān rè.|Hôm nay nóng hơn hôm qua.
跟|gēn|với, cùng|我想跟你一起去。|Wǒ xiǎng gēn nǐ yìqǐ qù.|Tôi muốn đi cùng bạn.
一起|yìqǐ|cùng nhau|我们一起去吧。|Wǒmen yìqǐ qù ba.|Chúng ta cùng đi đi.
别|bié|đừng|别说话！|Bié shuōhuà!|Đừng nói chuyện!
可能|kěnéng|có lẽ, có khả năng|他可能不来了。|Tā kěnéng bù lái le.|Có lẽ anh ấy không đến nữa.
不好意思|bù hǎoyìsi|ngại quá, xin lỗi|不好意思，我来晚了。|Bù hǎoyìsi, wǒ lái wǎn le.|Xin lỗi, tôi đến muộn.
得|de|trợ từ nối động từ với mức độ (đọc děi là "phải", đọc dé là "được")|他说得很好。|Tā shuō de hěn hǎo.|Anh ấy nói rất tốt.
地|de|một cách (trợ từ đứng trước động từ; đọc dì là "đất")|她高兴地笑了。|Tā gāoxìng de xiào le.|Cô ấy cười vui vẻ.
着|zhe|đang giữ trạng thái (trợ từ)|门开着。|Mén kāi zhe.|Cửa đang mở.
过|guo|đã từng (trợ từ; đọc guò là đi qua)|我去过中国。|Wǒ qùguo Zhōngguó.|Tôi đã từng đến Trung Quốc.
啊|a|à, quá (trợ từ cảm thán)|这里真漂亮啊！|Zhèlǐ zhēn piàoliang a!|Chỗ này đẹp quá!
`
};

// Từ có trong HSK 1, 2 chuẩn cũ nhưng không còn trong HSK 1, 2, 3 của chuẩn mới. Giữ lại để không mất tiến độ của người đã học.
const TOPICS_OLD = {
  'Từ thêm': `
小姐|xiǎojiě|cô (cách xưng hô)|李小姐，请坐。|Lǐ xiǎojiě, qǐng zuò.|Cô Lý, mời ngồi.
服务员|fúwùyuán|nhân viên phục vụ|服务员，我要点菜。|Fúwùyuán, wǒ yào diǎn cài.|Phục vụ ơi, tôi muốn gọi món.
北京|Běijīng|Bắc Kinh|他住在北京。|Tā zhù zài Běijīng.|Anh ấy sống ở Bắc Kinh.
火车站|huǒchēzhàn|ga tàu hỏa|火车站在哪儿？|Huǒchēzhàn zài nǎr?|Ga tàu ở đâu?
公共汽车|gōnggòng qìchē|xe buýt|我坐公共汽车去学校。|Wǒ zuò gōnggòng qìchē qù xuéxiào.|Tôi đi xe buýt đến trường.
第一|dì yī|thứ nhất, đầu tiên|我第一次来中国。|Wǒ dì yī cì lái Zhōngguó.|Lần đầu tiên tôi đến Trung Quốc.
面条|miàntiáo|mì sợi|妈妈做的面条很好吃。|Māma zuò de miàntiáo hěn hǎochī.|Mì mẹ nấu rất ngon.
羊肉|yángròu|thịt cừu, thịt dê|我不吃羊肉。|Wǒ bù chī yángròu.|Tôi không ăn thịt cừu.
唱歌|chànggē|hát|她唱歌很好听。|Tā chànggē hěn hǎotīng.|Cô ấy hát rất hay.
打篮球|dǎ lánqiú|chơi bóng rổ|我们去打篮球吧。|Wǒmen qù dǎ lánqiú ba.|Chúng ta đi chơi bóng rổ đi.
踢足球|tī zúqiú|đá bóng|他们在踢足球。|Tāmen zài tī zúqiú.|Họ đang đá bóng.
白|bái|trắng|我喜欢白色。|Wǒ xǐhuan báisè.|Tôi thích màu trắng.
黑|hēi|đen|他有一只黑猫。|Tā yǒu yì zhī hēi māo.|Anh ấy có một con mèo đen.
红|hóng|đỏ|这个苹果很红。|Zhège píngguǒ hěn hóng.|Quả táo này rất đỏ.
`
};

// Từ mở rộng: hay dùng nhưng không có trong HSK 1, 2, 3, như tên nước và từ trong 15 bài ở ../exam/tiengtrungnhatanh. Hiện nhãn "Mở rộng", không tính vào trình độ và mục tiêu HSK.
const TOPICS_EXTRA = {
  'Chúc Tết': `
祝|zhù|chúc|祝你生日快乐！|Zhù nǐ shēngrì kuàilè!|Chúc bạn sinh nhật vui vẻ!
春节|Chūnjié|Tết Nguyên đán|春节你回家吗？|Chūnjié nǐ huí jiā ma?|Tết Nguyên đán bạn có về nhà không?
除夕|chúxī|đêm giao thừa|除夕我们都在家。|Chúxī wǒmen dōu zài jiā.|Đêm giao thừa chúng tôi đều ở nhà.
年夜饭|niányèfàn|bữa cơm tất niên|妈妈做的年夜饭很好吃。|Māma zuò de niányèfàn hěn hǎochī.|Bữa cơm tất niên mẹ nấu rất ngon.
红包|hóngbāo|bao lì xì, tiền lì xì|奶奶给我一个红包。|Nǎinai gěi wǒ yí ge hóngbāo.|Bà nội cho tôi một bao lì xì.
春联|chūnlián|câu đối Tết|门上有红色的春联。|Mén shàng yǒu hóngsè de chūnlián.|Trên cửa có câu đối Tết màu đỏ.
烟花|yānhuā|pháo hoa|我们晚上去看烟花。|Wǒmen wǎnshang qù kàn yānhuā.|Buổi tối chúng tôi đi xem pháo hoa.
拜年|bàinián|chúc Tết, đi chúc Tết|我们去老师家拜年。|Wǒmen qù lǎoshī jiā bàinián.|Chúng tôi đến nhà thầy cô chúc Tết.
新年快乐|xīnnián kuàilè|chúc mừng năm mới|爷爷，新年快乐！|Yéye, xīnnián kuàilè!|Ông ơi, chúc mừng năm mới!
春节快乐|Chūnjié kuàilè|chúc Tết vui vẻ|祝你春节快乐！|Zhù nǐ Chūnjié kuàilè!|Chúc bạn Tết vui vẻ!
恭喜发财|gōngxǐ fācái|chúc phát tài|恭喜发财，红包拿来！|Gōngxǐ fācái, hóngbāo nálái!|Chúc phát tài, lì xì đây nào!
万事如意|wànshì rúyì|vạn sự như ý|祝您万事如意！|Zhù nín wànshì rúyì!|Chúc ông bà, cô chú vạn sự như ý!
身体健康|shēntǐ jiànkāng|dồi dào sức khỏe|祝爷爷奶奶身体健康！|Zhù yéye nǎinai shēntǐ jiànkāng!|Chúc ông bà dồi dào sức khỏe!
年年有余|niánnián yǒuyú|quanh năm dư dả|祝你们家年年有余！|Zhù nǐmen jiā niánnián yǒuyú!|Chúc gia đình bạn quanh năm dư dả!
岁岁平安|suìsuì píng'ān|năm nào cũng bình an|祝大家岁岁平安！|Zhù dàjiā suìsuì píng'ān!|Chúc mọi người năm nào cũng bình an!
大吉大利|dàjí dàlì|đại cát đại lợi|新的一年，大吉大利！|Xīn de yì nián, dàjí dàlì!|Năm mới đại cát đại lợi!
心想事成|xīnxiǎng shìchéng|cầu được ước thấy|祝你新的一年心想事成！|Zhù nǐ xīn de yì nián xīnxiǎng shìchéng!|Chúc bạn năm mới cầu được ước thấy!
工作顺利|gōngzuò shùnlì|công việc thuận lợi|祝哥哥工作顺利！|Zhù gēge gōngzuò shùnlì!|Chúc anh công việc thuận lợi!
学习进步|xuéxí jìnbù|học tập tiến bộ|祝你学习进步！|Zhù nǐ xuéxí jìnbù!|Chúc bạn học tập tiến bộ!
全家幸福|quánjiā xìngfú|cả nhà hạnh phúc|祝你们全家幸福！|Zhù nǐmen quánjiā xìngfú!|Chúc cả nhà bạn hạnh phúc!
`,
  'Tên nước': `
越南|Yuènán|Việt Nam|我家在越南。|Wǒ jiā zài Yuènán.|Nhà tôi ở Việt Nam.
泰国|Tàiguó|Thái Lan|她是泰国人。|Tā shì Tàiguó rén.|Cô ấy là người Thái Lan.
日本|Rìběn|Nhật Bản|他在日本工作。|Tā zài Rìběn gōngzuò.|Anh ấy làm việc ở Nhật Bản.
韩国|Hánguó|Hàn Quốc|她喜欢看韩国电影。|Tā xǐhuan kàn Hánguó diànyǐng.|Cô ấy thích xem phim Hàn Quốc.
美国|Měiguó|Mỹ, Hoa Kỳ|我哥哥住在美国。|Wǒ gēge zhù zài Měiguó.|Anh trai tôi sống ở Mỹ.
英国|Yīngguó|nước Anh|我的老师是英国人。|Wǒ de lǎoshī shì Yīngguó rén.|Giáo viên của tôi là người Anh.
法国|Fǎguó|Pháp|我有一个法国朋友。|Wǒ yǒu yí ge Fǎguó péngyou.|Tôi có một người bạn Pháp.
德国|Déguó|Đức|我爸爸去过德国。|Wǒ bàba qùguo Déguó.|Bố tôi đã từng đến Đức.
俄罗斯|Éluósī|Nga|俄罗斯的冬天很冷。|Éluósī de dōngtiān hěn lěng.|Mùa đông ở Nga rất lạnh.
新加坡|Xīnjiāpō|Singapore|我坐飞机去新加坡。|Wǒ zuò fēijī qù Xīnjiāpō.|Tôi đi máy bay sang Singapore.
马来西亚|Mǎláixīyà|Malaysia|我们想去马来西亚旅游。|Wǒmen xiǎng qù Mǎláixīyà lǚyóu.|Chúng tôi muốn đi du lịch Malaysia.
澳大利亚|Àodàlìyà|Úc|澳大利亚有很多羊。|Àodàlìyà yǒu hěn duō yáng.|Ở Úc có rất nhiều cừu.
`,
  'Từ trong bài học': `
没|méi|không, chưa (đứng trước động từ)|我没看见你的手机。|Wǒ méi kànjiàn nǐ de shǒujī.|Tôi không nhìn thấy điện thoại của bạn.
前边|qiánbian|phía trước|超市在学校前边。|Chāoshì zài xuéxiào qiánbian.|Siêu thị ở phía trước trường học.
后边|hòubian|phía sau|猫在椅子后边。|Māo zài yǐzi hòubian.|Con mèo ở phía sau cái ghế.
售货员|shòuhuòyuán|nhân viên bán hàng|她是商店的售货员。|Tā shì shāngdiàn de shòuhuòyuán.|Cô ấy là nhân viên bán hàng của cửa hàng.
医|yī|y, ngành y|我弟弟在大学学医。|Wǒ dìdi zài dàxué xué yī.|Em trai tôi học ngành y ở đại học.
杯|bēi|cốc, ly (lượng từ)|请给我一杯茶。|Qǐng gěi wǒ yì bēi chá.|Cho tôi xin một cốc trà.
西安|Xī'ān|Tây An (thành phố ở Trung Quốc)|我们坐火车去西安。|Wǒmen zuò huǒchē qù Xī'ān.|Chúng tôi đi tàu hỏa đến Tây An.
`
};
