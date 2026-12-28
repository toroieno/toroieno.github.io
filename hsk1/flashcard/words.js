// 150 từ vựng HSK 1 (chuẩn HSK 2.0), chia theo chủ đề.
// Mỗi dòng: chữ Hán | pinyin | nghĩa | câu ví dụ | pinyin câu | nghĩa câu
// Thêm từ mới: chép một dòng cùng định dạng vào chủ đề phù hợp.
// Chữ Hán là khóa lưu tiến độ, nên không được trùng nhau.
const TOPICS = {
  'Chào hỏi': `
谢谢|xièxie|cảm ơn|谢谢你！|Xièxie nǐ!|Cảm ơn bạn!
不客气|bú kèqi|không có gì, đừng khách sáo|不客气，再见！|Bú kèqi, zàijiàn!|Không có gì, tạm biệt!
对不起|duìbuqǐ|xin lỗi|对不起，我不会说汉语。|Duìbuqǐ, wǒ bú huì shuō Hànyǔ.|Xin lỗi, tôi không biết nói tiếng Trung.
没关系|méi guānxi|không sao|没关系，请坐。|Méi guānxi, qǐng zuò.|Không sao, mời ngồi.
再见|zàijiàn|tạm biệt|老师，再见！|Lǎoshī, zàijiàn!|Tạm biệt thầy/cô!
请|qǐng|mời, xin (hãy)|请喝茶。|Qǐng hē chá.|Mời uống trà.
喂|wéi|a lô|喂，你是谁？|Wéi, nǐ shì shéi?|A lô, bạn là ai?
`,
  'Con người': `
我|wǒ|tôi|我是学生。|Wǒ shì xuésheng.|Tôi là học sinh.
我们|wǒmen|chúng tôi, chúng ta|我们是同学。|Wǒmen shì tóngxué.|Chúng tôi là bạn học.
你|nǐ|bạn|你好吗？|Nǐ hǎo ma?|Bạn khỏe không?
他|tā|anh ấy, ông ấy|他是我爸爸。|Tā shì wǒ bàba.|Ông ấy là bố tôi.
她|tā|cô ấy, bà ấy|她很漂亮。|Tā hěn piàoliang.|Cô ấy rất đẹp.
人|rén|người|他是中国人。|Tā shì Zhōngguó rén.|Anh ấy là người Trung Quốc.
爸爸|bàba|bố|我爸爸是医生。|Wǒ bàba shì yīshēng.|Bố tôi là bác sĩ.
妈妈|māma|mẹ|妈妈在家。|Māma zài jiā.|Mẹ ở nhà.
儿子|érzi|con trai|他儿子五岁。|Tā érzi wǔ suì.|Con trai anh ấy 5 tuổi.
女儿|nǚ'ér|con gái|她有一个女儿。|Tā yǒu yí ge nǚ'ér.|Cô ấy có một con gái.
朋友|péngyou|bạn bè|他是我的朋友。|Tā shì wǒ de péngyou.|Anh ấy là bạn của tôi.
同学|tóngxué|bạn học|她是我同学。|Tā shì wǒ tóngxué.|Cô ấy là bạn học của tôi.
老师|lǎoshī|giáo viên|我们的老师很好。|Wǒmen de lǎoshī hěn hǎo.|Giáo viên của chúng tôi rất tốt.
学生|xuésheng|học sinh, sinh viên|你是学生吗？|Nǐ shì xuésheng ma?|Bạn là học sinh phải không?
医生|yīshēng|bác sĩ|我想看医生。|Wǒ xiǎng kàn yīshēng.|Tôi muốn đi khám bác sĩ.
先生|xiānsheng|ông, ngài; chồng|王先生在吗？|Wáng xiānsheng zài ma?|Ông Vương có ở đây không?
小姐|xiǎojiě|cô (cách xưng hô)|李小姐，请坐。|Lǐ xiǎojiě, qǐng zuò.|Cô Lý, mời ngồi.
名字|míngzi|tên|你叫什么名字？|Nǐ jiào shénme míngzi?|Bạn tên là gì?
`,
  'Số & lượng': `
一|yī|một|我有一本书。|Wǒ yǒu yì běn shū.|Tôi có một quyển sách.
二|èr|hai (số đếm)|今天二月二号。|Jīntiān èr yuè èr hào.|Hôm nay là ngày 2 tháng 2.
三|sān|ba|我家有三个人。|Wǒ jiā yǒu sān ge rén.|Nhà tôi có ba người.
四|sì|bốn|现在四点。|Xiànzài sì diǎn.|Bây giờ là 4 giờ.
五|wǔ|năm|我买五个苹果。|Wǒ mǎi wǔ ge píngguǒ.|Tôi mua năm quả táo.
六|liù|sáu|今天星期六。|Jīntiān xīngqīliù.|Hôm nay là thứ Bảy.
七|qī|bảy|七个学生|qī ge xuésheng|bảy học sinh
八|bā|tám|他八岁。|Tā bā suì.|Cậu ấy 8 tuổi.
九|jiǔ|chín|我九点睡觉。|Wǒ jiǔ diǎn shuìjiào.|Tôi đi ngủ lúc 9 giờ.
十|shí|mười|一个杯子十块钱。|Yí ge bēizi shí kuài qián.|Một cái cốc giá 10 tệ.
个|gè|cái, người… (lượng từ chung)|三个杯子|sān ge bēizi|ba cái cốc
本|běn|quyển (lượng từ cho sách)|这本书很好。|Zhè běn shū hěn hǎo.|Quyển sách này rất hay.
块|kuài|đồng, tệ; miếng|这个五块钱。|Zhège wǔ kuài qián.|Cái này 5 tệ.
岁|suì|tuổi|我二十岁。|Wǒ èrshí suì.|Tôi 20 tuổi.
些|xiē|một vài, những|我想买些水果。|Wǒ xiǎng mǎi xiē shuǐguǒ.|Tôi muốn mua ít hoa quả.
一点儿|yìdiǎnr|một chút|我会说一点儿汉语。|Wǒ huì shuō yìdiǎnr Hànyǔ.|Tôi biết nói một chút tiếng Trung.
多|duō|nhiều|人很多。|Rén hěn duō.|Người rất đông.
少|shǎo|ít|今天人很少。|Jīntiān rén hěn shǎo.|Hôm nay ít người.
`,
  'Thời gian': `
今天|jīntiān|hôm nay|今天很热。|Jīntiān hěn rè.|Hôm nay rất nóng.
明天|míngtiān|ngày mai|明天见！|Míngtiān jiàn!|Mai gặp nhé!
昨天|zuótiān|hôm qua|昨天下雨了。|Zuótiān xià yǔ le.|Hôm qua trời mưa.
上午|shàngwǔ|buổi sáng|我上午学习。|Wǒ shàngwǔ xuéxí.|Buổi sáng tôi học bài.
中午|zhōngwǔ|buổi trưa|中午我吃米饭。|Zhōngwǔ wǒ chī mǐfàn.|Buổi trưa tôi ăn cơm.
下午|xiàwǔ|buổi chiều|下午我去商店。|Xiàwǔ wǒ qù shāngdiàn.|Buổi chiều tôi đi cửa hàng.
年|nián|năm|一年有十二个月。|Yì nián yǒu shí'èr ge yuè.|Một năm có 12 tháng.
月|yuè|tháng|现在是八月。|Xiànzài shì bā yuè.|Bây giờ là tháng 8.
号|hào|ngày (trong tháng); số|今天几号？|Jīntiān jǐ hào?|Hôm nay ngày mấy?
星期|xīngqī|tuần; thứ|今天星期几？|Jīntiān xīngqī jǐ?|Hôm nay thứ mấy?
点|diǎn|giờ (trên đồng hồ)|现在几点？|Xiànzài jǐ diǎn?|Bây giờ mấy giờ?
分钟|fēnzhōng|phút (khoảng thời gian)|我坐了十分钟。|Wǒ zuò le shí fēnzhōng.|Tôi đã ngồi 10 phút.
现在|xiànzài|bây giờ|他现在在学校。|Tā xiànzài zài xuéxiào.|Bây giờ anh ấy ở trường.
时候|shíhou|lúc, khi|你什么时候来？|Nǐ shénme shíhou lái?|Khi nào bạn đến?
`,
  'Địa điểm': `
家|jiā|nhà, gia đình|我想回家。|Wǒ xiǎng huí jiā.|Tôi muốn về nhà.
学校|xuéxiào|trường học|学校很大。|Xuéxiào hěn dà.|Trường học rất lớn.
饭店|fàndiàn|nhà hàng; khách sạn|我们去饭店吃饭。|Wǒmen qù fàndiàn chī fàn.|Chúng tôi đi nhà hàng ăn cơm.
商店|shāngdiàn|cửa hàng|商店在前面。|Shāngdiàn zài qiánmiàn.|Cửa hàng ở phía trước.
医院|yīyuàn|bệnh viện|她在医院工作。|Tā zài yīyuàn gōngzuò.|Cô ấy làm việc ở bệnh viện.
中国|Zhōngguó|Trung Quốc|我想去中国。|Wǒ xiǎng qù Zhōngguó.|Tôi muốn đi Trung Quốc.
北京|Běijīng|Bắc Kinh|他住在北京。|Tā zhù zài Běijīng.|Anh ấy sống ở Bắc Kinh.
上|shàng|trên; lên|书在桌子上。|Shū zài zhuōzi shang.|Sách ở trên bàn.
下|xià|dưới; xuống|猫在椅子下面。|Māo zài yǐzi xiàmiàn.|Con mèo ở dưới ghế.
前面|qiánmiàn|phía trước|医院在学校前面。|Yīyuàn zài xuéxiào qiánmiàn.|Bệnh viện ở phía trước trường học.
后面|hòumiàn|phía sau|他坐在我后面。|Tā zuò zài wǒ hòumiàn.|Anh ấy ngồi phía sau tôi.
里|lǐ|trong|杯子里有水。|Bēizi li yǒu shuǐ.|Trong cốc có nước.
`,
  'Đồ vật & ăn uống': `
水|shuǐ|nước|我想喝水。|Wǒ xiǎng hē shuǐ.|Tôi muốn uống nước.
茶|chá|trà|爸爸喜欢喝茶。|Bàba xǐhuan hē chá.|Bố thích uống trà.
菜|cài|món ăn; rau|这个菜很好吃。|Zhège cài hěn hǎochī.|Món này rất ngon.
米饭|mǐfàn|cơm|我不吃米饭。|Wǒ bù chī mǐfàn.|Tôi không ăn cơm.
水果|shuǐguǒ|hoa quả|你喜欢吃什么水果？|Nǐ xǐhuan chī shénme shuǐguǒ?|Bạn thích ăn quả gì?
苹果|píngguǒ|quả táo|苹果多少钱？|Píngguǒ duōshao qián?|Táo bao nhiêu tiền?
衣服|yīfu|quần áo|这件衣服很漂亮。|Zhè jiàn yīfu hěn piàoliang.|Bộ quần áo này rất đẹp.
杯子|bēizi|cái cốc|这是我的杯子。|Zhè shì wǒ de bēizi.|Đây là cốc của tôi.
钱|qián|tiền|我没有钱。|Wǒ méiyǒu qián.|Tôi không có tiền.
书|shū|sách|他在看书。|Tā zài kàn shū.|Anh ấy đang đọc sách.
字|zì|chữ|这个字怎么读？|Zhège zì zěnme dú?|Chữ này đọc thế nào?
桌子|zhuōzi|cái bàn|桌子上有电脑。|Zhuōzi shang yǒu diànnǎo.|Trên bàn có máy tính.
椅子|yǐzi|cái ghế|我买了两把椅子。|Wǒ mǎi le liǎng bǎ yǐzi.|Tôi đã mua hai cái ghế.
东西|dōngxi|đồ, thứ|我去买东西。|Wǒ qù mǎi dōngxi.|Tôi đi mua đồ.
电脑|diànnǎo|máy tính|他的电脑很小。|Tā de diànnǎo hěn xiǎo.|Máy tính của anh ấy rất nhỏ.
电视|diànshì|ti vi|妈妈在看电视。|Māma zài kàn diànshì.|Mẹ đang xem ti vi.
电影|diànyǐng|phim|我们去看电影吧。|Wǒmen qù kàn diànyǐng ba.|Chúng ta đi xem phim đi.
飞机|fēijī|máy bay|我坐飞机去北京。|Wǒ zuò fēijī qù Běijīng.|Tôi đi máy bay đến Bắc Kinh.
出租车|chūzūchē|xe taxi|我们坐出租车去。|Wǒmen zuò chūzūchē qù.|Chúng ta đi bằng taxi.
猫|māo|con mèo|我家有一只猫。|Wǒ jiā yǒu yì zhī māo.|Nhà tôi có một con mèo.
狗|gǒu|con chó|这只狗很大。|Zhè zhī gǒu hěn dà.|Con chó này rất to.
天气|tiānqì|thời tiết|今天天气很好。|Jīntiān tiānqì hěn hǎo.|Hôm nay thời tiết rất đẹp.
汉语|Hànyǔ|tiếng Trung|我在学习汉语。|Wǒ zài xuéxí Hànyǔ.|Tôi đang học tiếng Trung.
`,
  'Động từ': `
是|shì|là|我是越南人。|Wǒ shì Yuènán rén.|Tôi là người Việt Nam.
有|yǒu|có|你有时间吗？|Nǐ yǒu shíjiān ma?|Bạn có thời gian không?
没有|méiyǒu|không có; chưa|我没有哥哥。|Wǒ méiyǒu gēge.|Tôi không có anh trai.
在|zài|ở; đang|你在哪儿？|Nǐ zài nǎr?|Bạn ở đâu?
爱|ài|yêu|我爱你。|Wǒ ài nǐ.|Anh yêu em / Em yêu anh.
喜欢|xǐhuan|thích|我喜欢猫。|Wǒ xǐhuan māo.|Tôi thích mèo.
想|xiǎng|muốn; nhớ|我想妈妈。|Wǒ xiǎng māma.|Tôi nhớ mẹ.
会|huì|biết (qua học tập); sẽ|你会开车吗？|Nǐ huì kāi chē ma?|Bạn biết lái xe không?
能|néng|có thể|你能来吗？|Nǐ néng lái ma?|Bạn có thể đến không?
看|kàn|nhìn, xem, đọc|我喜欢看书。|Wǒ xǐhuan kàn shū.|Tôi thích đọc sách.
看见|kànjiàn|nhìn thấy|我看见他了。|Wǒ kànjiàn tā le.|Tôi nhìn thấy anh ấy rồi.
听|tīng|nghe|请听老师说。|Qǐng tīng lǎoshī shuō.|Hãy nghe thầy/cô nói.
说|shuō|nói|他说什么？|Tā shuō shénme?|Anh ấy nói gì?
读|dú|đọc|请读这个字。|Qǐng dú zhège zì.|Hãy đọc chữ này.
写|xiě|viết|我会写汉字。|Wǒ huì xiě Hànzì.|Tôi biết viết chữ Hán.
叫|jiào|gọi, tên là|我叫小明。|Wǒ jiào Xiǎomíng.|Tôi tên là Tiểu Minh.
来|lái|đến|他明天来。|Tā míngtiān lái.|Ngày mai anh ấy đến.
去|qù|đi|你去哪儿？|Nǐ qù nǎr?|Bạn đi đâu?
回|huí|về, quay lại|我六点回家。|Wǒ liù diǎn huí jiā.|Tôi về nhà lúc 6 giờ.
吃|chī|ăn|你想吃什么？|Nǐ xiǎng chī shénme?|Bạn muốn ăn gì?
喝|hē|uống|你喝茶吗？|Nǐ hē chá ma?|Bạn uống trà không?
买|mǎi|mua|她买了很多东西。|Tā mǎi le hěn duō dōngxi.|Cô ấy đã mua rất nhiều đồ.
开|kāi|mở; lái (xe)|请开门。|Qǐng kāi mén.|Hãy mở cửa.
坐|zuò|ngồi; đi (phương tiện)|请坐这儿。|Qǐng zuò zhèr.|Mời ngồi đây.
住|zhù|ở, sống|你住在哪儿？|Nǐ zhù zài nǎr?|Bạn sống ở đâu?
做|zuò|làm|你在做什么？|Nǐ zài zuò shénme?|Bạn đang làm gì?
学习|xuéxí|học tập|他喜欢学习。|Tā xǐhuan xuéxí.|Anh ấy thích học.
工作|gōngzuò|làm việc; công việc|你在哪儿工作？|Nǐ zài nǎr gōngzuò?|Bạn làm việc ở đâu?
睡觉|shuìjiào|ngủ|他在睡觉。|Tā zài shuìjiào.|Anh ấy đang ngủ.
打电话|dǎ diànhuà|gọi điện thoại|她在打电话。|Tā zài dǎ diànhuà.|Cô ấy đang gọi điện thoại.
认识|rènshi|quen biết|我认识他。|Wǒ rènshi tā.|Tôi quen anh ấy.
下雨|xià yǔ|mưa|明天会下雨吗？|Míngtiān huì xià yǔ ma?|Ngày mai có mưa không?
`,
  'Tính từ': `
好|hǎo|tốt, hay, khỏe|他是好人。|Tā shì hǎorén.|Anh ấy là người tốt.
大|dà|to, lớn|这个苹果很大。|Zhège píngguǒ hěn dà.|Quả táo này rất to.
小|xiǎo|nhỏ, bé|我的家很小。|Wǒ de jiā hěn xiǎo.|Nhà tôi rất nhỏ.
冷|lěng|lạnh|北京很冷。|Běijīng hěn lěng.|Bắc Kinh rất lạnh.
热|rè|nóng|我想喝热水。|Wǒ xiǎng hē rè shuǐ.|Tôi muốn uống nước nóng.
高兴|gāoxìng|vui mừng|认识你很高兴。|Rènshi nǐ hěn gāoxìng.|Rất vui được quen bạn.
漂亮|piàoliang|đẹp, xinh|你女儿很漂亮。|Nǐ nǚ'ér hěn piàoliang.|Con gái bạn rất xinh.
`,
  'Từ hỏi & hư từ': `
什么|shénme|cái gì|这是什么？|Zhè shì shénme?|Đây là cái gì?
谁|shéi|ai|他是谁？|Tā shì shéi?|Anh ấy là ai?
哪|nǎ|nào|你是哪国人？|Nǐ shì nǎ guó rén?|Bạn là người nước nào?
哪儿|nǎr|ở đâu|商店在哪儿？|Shāngdiàn zài nǎr?|Cửa hàng ở đâu?
几|jǐ|mấy|你家有几个人？|Nǐ jiā yǒu jǐ ge rén?|Nhà bạn có mấy người?
多少|duōshao|bao nhiêu|这个多少钱？|Zhège duōshao qián?|Cái này bao nhiêu tiền?
怎么|zěnme|như thế nào, làm sao|你怎么去学校？|Nǐ zěnme qù xuéxiào?|Bạn đến trường bằng cách nào?
怎么样|zěnmeyàng|thế nào, ra sao|天气怎么样？|Tiānqì zěnmeyàng?|Thời tiết thế nào?
这|zhè|này, đây|这是我妈妈。|Zhè shì wǒ māma.|Đây là mẹ tôi.
那|nà|kia, đó|那是谁的书？|Nà shì shéi de shū?|Kia là sách của ai?
不|bù|không|我不喝茶。|Wǒ bù hē chá.|Tôi không uống trà.
很|hěn|rất|我很好。|Wǒ hěn hǎo.|Tôi rất khỏe.
太|tài|quá|太好了！|Tài hǎo le!|Tốt quá!
都|dōu|đều|我们都是学生。|Wǒmen dōu shì xuésheng.|Chúng tôi đều là học sinh.
和|hé|và|我和你|wǒ hé nǐ|tôi và bạn
的|de|của (trợ từ sở hữu)|这是我的书。|Zhè shì wǒ de shū.|Đây là sách của tôi.
了|le|rồi (trợ từ hoàn thành, thay đổi)|他去学校了。|Tā qù xuéxiào le.|Anh ấy đi học rồi.
吗|ma|không? (trợ từ nghi vấn)|你是老师吗？|Nǐ shì lǎoshī ma?|Bạn là giáo viên phải không?
呢|ne|còn… thì sao? (trợ từ)|我很好，你呢？|Wǒ hěn hǎo, nǐ ne?|Tôi khỏe, còn bạn?
`
};

const WORDS = Object.entries(TOPICS).flatMap(([topic, text]) =>
  text.trim().split('\n').map(line => {
    const [hanzi, pinyin, meaning, ex, exPinyin, exMeaning] = line.trim().split('|');
    return { hanzi, pinyin, meaning, ex, exPinyin, exMeaning, topic };
  })
);
