// 300 từ vựng HSK 1 theo đề cương HSK 3.0 (phát hành 11/2025), chia theo chủ đề.
// Mỗi dòng: chữ Hán | pinyin | nghĩa | câu ví dụ | pinyin câu | nghĩa câu
// Thêm từ mới: chép một dòng cùng định dạng vào chủ đề phù hợp.
// Chữ Hán là khóa lưu tiến độ, nên không được trùng nhau giữa các cấp.
const TOPICS_1 = {
  'Chào hỏi': `
你好|nǐ hǎo|xin chào|你好，我叫小明。|Nǐ hǎo, wǒ jiào Xiǎomíng.|Xin chào, tôi tên là Tiểu Minh.
谢谢|xièxie|cảm ơn|谢谢你！|Xièxie nǐ!|Cảm ơn bạn!
不客气|bú kèqi|không có gì, đừng khách sáo|不客气，再见！|Bú kèqi, zàijiàn!|Không có gì, tạm biệt!
对不起|duìbuqǐ|xin lỗi|对不起，我不会说汉语。|Duìbuqǐ, wǒ bú huì shuō Hànyǔ.|Xin lỗi, tôi không biết nói tiếng Trung.
没关系|méi guānxi|không sao|没关系，请坐。|Méi guānxi, qǐng zuò.|Không sao, mời ngồi.
没事|méishì|không sao; không có việc gì|没事，我不忙。|Méishì, wǒ bù máng.|Không sao, tôi không bận.
再见|zàijiàn|tạm biệt|老师，再见！|Lǎoshī, zàijiàn!|Tạm biệt thầy/cô!
请|qǐng|mời, xin (hãy)|请喝茶。|Qǐng hē chá.|Mời uống trà.
请问|qǐngwèn|xin hỏi|请问，超市在哪儿？|Qǐngwèn, chāoshì zài nǎr?|Xin hỏi, siêu thị ở đâu?
喂|wéi|a lô|喂，你是谁？|Wéi, nǐ shì shéi?|A lô, bạn là ai?
`,
  'Con người': `
我|wǒ|tôi|我是学生。|Wǒ shì xuésheng.|Tôi là học sinh.
我们|wǒmen|chúng tôi, chúng ta|我们是同学。|Wǒmen shì tóngxué.|Chúng tôi là bạn học.
你|nǐ|bạn|你好吗？|Nǐ hǎo ma?|Bạn khỏe không?
你们|nǐmen|các bạn|你们去哪儿？|Nǐmen qù nǎr?|Các bạn đi đâu?
您|nín|ngài, ông, bà (kính trọng)|您贵姓？|Nín guì xìng?|Xin hỏi ngài họ gì?
他|tā|anh ấy, ông ấy|他是我爸爸。|Tā shì wǒ bàba.|Ông ấy là bố tôi.
他们|tāmen|họ (nam, hoặc cả nam lẫn nữ)|他们是我的朋友。|Tāmen shì wǒ de péngyou.|Họ là bạn của tôi.
她|tā|cô ấy, bà ấy|她很漂亮。|Tā hěn piàoliang.|Cô ấy rất đẹp.
她们|tāmen|họ (toàn nữ)|她们都是女学生。|Tāmen dōu shì nǚ xuésheng.|Họ đều là nữ sinh.
它|tā|nó (con vật, đồ vật)|我的狗很小，它两岁。|Wǒ de gǒu hěn xiǎo, tā liǎng suì.|Con chó của tôi rất nhỏ, nó hai tuổi.
它们|tāmen|chúng (con vật, đồ vật)|我有两只猫，它们很小。|Wǒ yǒu liǎng zhī māo, tāmen hěn xiǎo.|Tôi có hai con mèo, chúng rất nhỏ.
大家|dàjiā|mọi người|大家好！|Dàjiā hǎo!|Chào mọi người!
们|men|các, những (đứng sau từ chỉ người)|老师们都很忙。|Lǎoshīmen dōu hěn máng.|Các thầy cô đều rất bận.
人|rén|người|他是中国人。|Tā shì Zhōngguó rén.|Anh ấy là người Trung Quốc.
男|nán|nam|那个男人是谁？|Nàge nán rén shì shéi?|Người đàn ông kia là ai?
女|nǚ|nữ|我们的老师是女的。|Wǒmen de lǎoshī shì nǚ de.|Giáo viên của chúng tôi là nữ.
爸爸|bàba|bố|我爸爸是医生。|Wǒ bàba shì yīshēng.|Bố tôi là bác sĩ.
妈妈|māma|mẹ|妈妈在家。|Māma zài jiā.|Mẹ ở nhà.
哥哥|gēge|anh trai|我哥哥比我高。|Wǒ gēge bǐ wǒ gāo.|Anh trai tôi cao hơn tôi.
姐姐|jiějie|chị gái|姐姐在公司上班。|Jiějie zài gōngsī shàngbān.|Chị gái đi làm ở công ty.
弟弟|dìdi|em trai|弟弟喜欢踢足球。|Dìdi xǐhuan tī zúqiú.|Em trai thích đá bóng.
妹妹|mèimei|em gái|我妹妹七岁。|Wǒ mèimei qī suì.|Em gái tôi 7 tuổi.
儿子|érzi|con trai|他儿子五岁。|Tā érzi wǔ suì.|Con trai anh ấy 5 tuổi.
女儿|nǚ'ér|con gái|她有一个女儿。|Tā yǒu yí ge nǚ'ér.|Cô ấy có một con gái.
孩子|háizi|trẻ con, con cái|孩子们在玩。|Háizimen zài wán.|Bọn trẻ đang chơi.
家人|jiārén|người nhà|我很想家人。|Wǒ hěn xiǎng jiārén.|Tôi rất nhớ người nhà.
朋友|péngyou|bạn bè|他是我的朋友。|Tā shì wǒ de péngyou.|Anh ấy là bạn của tôi.
男朋友|nánpéngyou|bạn trai|她没有男朋友。|Tā méiyǒu nánpéngyou.|Cô ấy không có bạn trai.
女朋友|nǚpéngyou|bạn gái|他女朋友是医生。|Tā nǚpéngyou shì yīshēng.|Bạn gái anh ấy là bác sĩ.
小朋友|xiǎopéngyǒu|bạn nhỏ, trẻ em|小朋友，你几岁？|Xiǎopéngyǒu, nǐ jǐ suì?|Bạn nhỏ, cháu mấy tuổi?
同学|tóngxué|bạn học|她是我同学。|Tā shì wǒ tóngxué.|Cô ấy là bạn học của tôi.
老师|lǎoshī|giáo viên|我们的老师很好。|Wǒmen de lǎoshī hěn hǎo.|Giáo viên của chúng tôi rất tốt.
学生|xuésheng|học sinh, sinh viên|你是学生吗？|Nǐ shì xuésheng ma?|Bạn là học sinh phải không?
小学生|xiǎoxuéshēng|học sinh tiểu học|我弟弟是小学生。|Wǒ dìdi shì xiǎoxuéshēng.|Em trai tôi là học sinh tiểu học.
中学生|zhōngxuéshēng|học sinh trung học|姐姐是中学生。|Jiějie shì zhōngxuéshēng.|Chị gái là học sinh trung học.
大学生|dàxuéshēng|sinh viên đại học|她是大学生。|Tā shì dàxuéshēng.|Cô ấy là sinh viên đại học.
医生|yīshēng|bác sĩ|我想看医生。|Wǒ xiǎng kàn yīshēng.|Tôi muốn đi khám bác sĩ.
先生|xiānsheng|ông, ngài; chồng|王先生在吗？|Wáng xiānsheng zài ma?|Ông Vương có ở đây không?
女士|nǚshì|bà, cô (cách gọi lịch sự)|王女士，您好！|Wáng nǚshì, nín hǎo!|Chào cô Vương!
名字|míngzi|tên|你叫什么名字？|Nǐ jiào shénme míngzi?|Bạn tên là gì?
`,
  'Số & lượng': `
零|líng|số không|今天零下五度。|Jīntiān língxià wǔ dù.|Hôm nay âm 5 độ.
一|yī|một|我有一本书。|Wǒ yǒu yì běn shū.|Tôi có một quyển sách.
二|èr|hai (số đếm)|今天二月二号。|Jīntiān èr yuè èr hào.|Hôm nay là ngày 2 tháng 2.
三|sān|ba|我家有三个人。|Wǒ jiā yǒu sān ge rén.|Nhà tôi có ba người.
四|sì|bốn|现在四点。|Xiànzài sì diǎn.|Bây giờ là 4 giờ.
五|wǔ|năm (số 5)|我买五个苹果。|Wǒ mǎi wǔ ge píngguǒ.|Tôi mua năm quả táo.
六|liù|sáu|今天星期六。|Jīntiān xīngqīliù.|Hôm nay là thứ Bảy.
七|qī|bảy|七个学生|qī ge xuésheng|bảy học sinh
八|bā|tám|他八岁。|Tā bā suì.|Cậu ấy 8 tuổi.
九|jiǔ|chín|我九点睡觉。|Wǒ jiǔ diǎn shuìjiào.|Tôi đi ngủ lúc 9 giờ.
十|shí|mười|一个杯子十块钱。|Yí ge bēizi shí kuài qián.|Một cái cốc giá 10 tệ.
百|bǎi|trăm|这件衣服三百块。|Zhè jiàn yīfu sān bǎi kuài.|Bộ quần áo này 300 tệ.
千|qiān|nghìn|这个手机两千块。|Zhège shǒujī liǎng qiān kuài.|Điện thoại này 2000 tệ.
两|liǎng|hai (đứng trước lượng từ)|我有两个妹妹。|Wǒ yǒu liǎng ge mèimei.|Tôi có hai em gái.
半|bàn|nửa, rưỡi|现在九点半。|Xiànzài jiǔ diǎn bàn.|Bây giờ là 9 giờ rưỡi.
一半|yíbàn|một nửa|苹果我吃了一半。|Píngguǒ wǒ chī le yíbàn.|Quả táo tôi đã ăn một nửa.
第|dì|thứ (đứng trước số thứ tự)|我是第一个到的。|Wǒ shì dì yī ge dào de.|Tôi là người đến đầu tiên.
个|gè|cái, người… (lượng từ chung)|三个杯子|sān ge bēizi|ba cái cốc
本|běn|quyển (lượng từ cho sách)|这本书很好。|Zhè běn shū hěn hǎo.|Quyển sách này rất hay.
件|jiàn|chiếc, việc (lượng từ)|我买了一件衣服。|Wǒ mǎi le yí jiàn yīfu.|Tôi đã mua một chiếc áo.
只|zhī|con, chiếc (lượng từ cho con vật; đọc zhǐ là "chỉ")|我家有两只狗。|Wǒ jiā yǒu liǎng zhī gǒu.|Nhà tôi có hai con chó.
口|kǒu|miệng; người (đếm người trong nhà)|我家有四口人。|Wǒ jiā yǒu sì kǒu rén.|Nhà tôi có bốn người.
块|kuài|đồng, tệ; miếng|这个五块钱。|Zhège wǔ kuài qián.|Cái này 5 tệ.
元|yuán|đồng, tệ (đơn vị tiền)|这本书二十元。|Zhè běn shū èrshí yuán.|Quyển sách này 20 tệ.
岁|suì|tuổi|我二十岁。|Wǒ èrshí suì.|Tôi 20 tuổi.
些|xiē|một vài, những|我想买些水果。|Wǒ xiǎng mǎi xiē shuǐguǒ.|Tôi muốn mua ít hoa quả.
一些|yìxiē|một vài, một ít|我买了一些水果。|Wǒ mǎi le yìxiē shuǐguǒ.|Tôi đã mua một ít hoa quả.
一点儿|yìdiǎnr|một chút|我会说一点儿汉语。|Wǒ huì shuō yìdiǎnr Hànyǔ.|Tôi biết nói một chút tiếng Trung.
一下|yíxià|một chút, một lát|请等一下。|Qǐng děng yíxià.|Xin đợi một chút.
多|duō|nhiều; bao nhiêu (như 多大: bao nhiêu tuổi)|人很多。|Rén hěn duō.|Người rất đông.
少|shǎo|ít|今天人很少。|Jīntiān rén hěn shǎo.|Hôm nay ít người.
`,
  'Thời gian': `
今天|jīntiān|hôm nay|今天很热。|Jīntiān hěn rè.|Hôm nay rất nóng.
明天|míngtiān|ngày mai|明天见！|Míngtiān jiàn!|Mai gặp nhé!
昨天|zuótiān|hôm qua|昨天下雨了。|Zuótiān xià yǔ le.|Hôm qua trời mưa.
天|tiān|ngày; trời|我学习了三天。|Wǒ xuéxí le sān tiān.|Tôi đã học ba ngày.
日|rì|ngày (văn viết)|今天是十月一日。|Jīntiān shì shí yuè yī rì.|Hôm nay là ngày 1 tháng 10.
号|hào|ngày (trong tháng); số|今天几号？|Jīntiān jǐ hào?|Hôm nay ngày mấy?
月|yuè|tháng|现在是八月。|Xiànzài shì bā yuè.|Bây giờ là tháng 8.
年|nián|năm (12 tháng)|一年有十二个月。|Yì nián yǒu shí'èr ge yuè.|Một năm có 12 tháng.
今年|jīnnián|năm nay|我今年二十岁。|Wǒ jīnnián èrshí suì.|Năm nay tôi 20 tuổi.
明年|míngnián|năm sau|我明年去中国。|Wǒ míngnián qù Zhōngguó.|Năm sau tôi đi Trung Quốc.
去年|qùnián|năm ngoái|他去年来中国。|Tā qùnián lái Zhōngguó.|Năm ngoái anh ấy đến Trung Quốc.
星期|xīngqī|tuần; thứ|今天星期几？|Jīntiān xīngqī jǐ?|Hôm nay thứ mấy?
星期日|xīngqīrì|Chủ nhật|我星期日休息。|Wǒ xīngqīrì xiūxi.|Chủ nhật tôi nghỉ.
星期天|xīngqītiān|Chủ nhật (khẩu ngữ)|你星期天做什么？|Nǐ xīngqītiān zuò shénme?|Chủ nhật bạn làm gì?
早上|zǎoshang|sáng sớm|早上我喝咖啡。|Zǎoshang wǒ hē kāfēi.|Sáng sớm tôi uống cà phê.
上午|shàngwǔ|buổi sáng|我上午学习。|Wǒ shàngwǔ xuéxí.|Buổi sáng tôi học bài.
中午|zhōngwǔ|buổi trưa|中午我吃米饭。|Zhōngwǔ wǒ chī mǐfàn.|Buổi trưa tôi ăn cơm.
下午|xiàwǔ|buổi chiều|下午我去商店。|Xiàwǔ wǒ qù shāngdiàn.|Buổi chiều tôi đi cửa hàng.
晚上|wǎnshang|buổi tối|晚上我们看电影。|Wǎnshang wǒmen kàn diànyǐng.|Buổi tối chúng tôi xem phim.
白天|báitiān|ban ngày|他白天睡觉，晚上工作。|Tā báitiān shuìjiào, wǎnshang gōngzuò.|Anh ấy ngủ ban ngày, làm việc buổi tối.
点|diǎn|giờ (trên đồng hồ); gọi (món)|现在几点？|Xiànzài jǐ diǎn?|Bây giờ mấy giờ?
分|fēn|phút (trên đồng hồ); điểm|现在八点十分。|Xiànzài bā diǎn shí fēn.|Bây giờ là 8 giờ 10 phút.
分钟|fēnzhōng|phút (khoảng thời gian)|我坐了十分钟。|Wǒ zuò le shí fēnzhōng.|Tôi đã ngồi 10 phút.
小时|xiǎoshí|tiếng, giờ (khoảng thời gian)|我睡了八个小时。|Wǒ shuì le bā ge xiǎoshí.|Tôi đã ngủ 8 tiếng.
时间|shíjiān|thời gian|我没有时间。|Wǒ méiyǒu shíjiān.|Tôi không có thời gian.
现在|xiànzài|bây giờ|他现在在学校。|Tā xiànzài zài xuéxiào.|Bây giờ anh ấy ở trường.
时候|shíhou|lúc, khi|你什么时候来？|Nǐ shénme shíhou lái?|Khi nào bạn đến?
早|zǎo|sớm; chào buổi sáng|你来得很早。|Nǐ lái de hěn zǎo.|Bạn đến rất sớm.
晚|wǎn|muộn; buổi tối|太晚了，我们回家吧。|Tài wǎn le, wǒmen huí jiā ba.|Muộn quá rồi, chúng ta về nhà thôi.
`,
  'Địa điểm & hướng': `
家|jiā|nhà, gia đình; (lượng từ cho cửa hàng, công ty)|我想回家。|Wǒ xiǎng huí jiā.|Tôi muốn về nhà.
学校|xuéxiào|trường học|学校很大。|Xuéxiào hěn dà.|Trường học rất lớn.
小学|xiǎoxué|trường tiểu học|我家旁边有一个小学。|Wǒ jiā pángbiān yǒu yí ge xiǎoxué.|Bên cạnh nhà tôi có một trường tiểu học.
中学|zhōngxué|trường trung học|他在中学工作。|Tā zài zhōngxué gōngzuò.|Anh ấy làm việc ở trường trung học.
大学|dàxué|trường đại học|这个大学很有名。|Zhège dàxué hěn yǒumíng.|Trường đại học này rất nổi tiếng.
商店|shāngdiàn|cửa hàng|商店在前面。|Shāngdiàn zài qiánmiàn.|Cửa hàng ở phía trước.
店|diàn|cửa hàng, tiệm|这个店很小。|Zhège diàn hěn xiǎo.|Cửa hàng này rất nhỏ.
书店|shūdiàn|hiệu sách|书店里有很多书。|Shūdiàn li yǒu hěn duō shū.|Trong hiệu sách có rất nhiều sách.
超市|chāoshì|siêu thị|妈妈去超市买菜。|Māma qù chāoshì mǎi cài.|Mẹ đi siêu thị mua thức ăn.
饭店|fàndiàn|nhà hàng, khách sạn|我们去饭店吃饭。|Wǒmen qù fàndiàn chī fàn.|Chúng tôi đi nhà hàng ăn cơm.
医院|yīyuàn|bệnh viện|她在医院工作。|Tā zài yīyuàn gōngzuò.|Cô ấy làm việc ở bệnh viện.
电影院|diànyǐngyuàn|rạp chiếu phim|电影院里人很多。|Diànyǐngyuàn li rén hěn duō.|Trong rạp chiếu phim rất đông người.
公司|gōngsī|công ty|我的公司在北京。|Wǒ de gōngsī zài Běijīng.|Công ty của tôi ở Bắc Kinh.
房间|fángjiān|phòng|你的房间很大。|Nǐ de fángjiān hěn dà.|Phòng của bạn rất to.
国|guó|đất nước, quốc gia|中国是一个大国。|Zhōngguó shì yí ge dà guó.|Trung Quốc là một nước lớn.
中国|Zhōngguó|Trung Quốc|我想去中国。|Wǒ xiǎng qù Zhōngguó.|Tôi muốn đi Trung Quốc.
上|shàng|trên, bên trên; lên; đi học, đi làm (như 上学, 上班)|书在桌子上。|Shū zài zhuōzi shang.|Sách ở trên bàn.
下|xià|dưới, bên dưới; xuống; rơi (mưa, tuyết)|猫在椅子下面。|Māo zài yǐzi xiàmiàn.|Con mèo ở dưới ghế.
里|lǐ|trong, bên trong|杯子里有水。|Bēizi li yǒu shuǐ.|Trong cốc có nước.
外|wài|ngoài, bên ngoài|他在门外等你。|Tā zài mén wài děng nǐ.|Anh ấy đợi bạn ngoài cửa.
外边|wàibian|bên ngoài|外边很冷。|Wàibian hěn lěng.|Bên ngoài rất lạnh.
前|qián|trước, phía trước|请往前走。|Qǐng wǎng qián zǒu.|Hãy đi về phía trước.
后|hòu|sau, phía sau|我们三天后见。|Wǒmen sān tiān hòu jiàn.|Ba ngày sau chúng ta gặp nhau.
边|biān|bên, cạnh|车在路边。|Chē zài lùbiān.|Xe ở bên đường.
这边|zhèbiān|bên này|请来这边。|Qǐng lái zhèbiān.|Mời sang bên này.
那边|nàbiān|bên kia, đằng kia|他坐在那边。|Tā zuò zài nàbiān.|Anh ấy ngồi ở đằng kia.
`,
  'Ăn uống': `
水|shuǐ|nước|我想喝水。|Wǒ xiǎng hē shuǐ.|Tôi muốn uống nước.
茶|chá|trà|爸爸喜欢喝茶。|Bàba xǐhuan hē chá.|Bố thích uống trà.
牛奶|niúnǎi|sữa bò|我每天喝牛奶。|Wǒ měi tiān hē niúnǎi.|Tôi uống sữa mỗi ngày.
饭|fàn|cơm, bữa ăn|你吃饭了吗？|Nǐ chī fàn le ma?|Bạn ăn cơm chưa?
米饭|mǐfàn|cơm|我不吃米饭。|Wǒ bù chī mǐfàn.|Tôi không ăn cơm.
菜|cài|món ăn; rau|这个菜很好吃。|Zhège cài hěn hǎochī.|Món này rất ngon.
面包|miànbāo|bánh mì|我早饭吃面包。|Wǒ zǎofàn chī miànbāo.|Bữa sáng tôi ăn bánh mì.
面条儿|miàntiáor|mì sợi|我喜欢吃面条儿。|Wǒ xǐhuan chī miàntiáor.|Tôi thích ăn mì sợi.
包子|bāozi|bánh bao|我早上吃包子。|Wǒ zǎoshang chī bāozi.|Buổi sáng tôi ăn bánh bao.
饺子|jiǎozi|sủi cảo|我们一起吃饺子吧。|Wǒmen yìqǐ chī jiǎozi ba.|Chúng ta cùng ăn sủi cảo đi.
鸡蛋|jīdàn|trứng gà|早上我吃两个鸡蛋。|Zǎoshang wǒ chī liǎng ge jīdàn.|Buổi sáng tôi ăn hai quả trứng.
水果|shuǐguǒ|hoa quả|你喜欢吃什么水果？|Nǐ xǐhuan chī shénme shuǐguǒ?|Bạn thích ăn quả gì?
苹果|píngguǒ|quả táo|苹果多少钱？|Píngguǒ duōshao qián?|Táo bao nhiêu tiền?
早饭|zǎofàn|bữa sáng|你吃早饭了吗？|Nǐ chī zǎofàn le ma?|Bạn ăn sáng chưa?
午饭|wǔfàn|bữa trưa|你午饭吃什么？|Nǐ wǔfàn chī shénme?|Bữa trưa bạn ăn gì?
晚饭|wǎnfàn|bữa tối|我们六点吃晚饭。|Wǒmen liù diǎn chī wǎnfàn.|Chúng tôi ăn tối lúc 6 giờ.
`,
  'Đồ vật & xe cộ': `
东西|dōngxi|đồ, thứ|我去买东西。|Wǒ qù mǎi dōngxi.|Tôi đi mua đồ.
书|shū|sách|他在看书。|Tā zài kàn shū.|Anh ấy đang đọc sách.
桌子|zhuōzi|cái bàn|桌子上有电脑。|Zhuōzi shang yǒu diànnǎo.|Trên bàn có máy tính.
椅子|yǐzi|cái ghế|我买了两把椅子。|Wǒ mǎi le liǎng bǎ yǐzi.|Tôi đã mua hai cái ghế.
杯子|bēizi|cái cốc, ly|这是我的杯子。|Zhè shì wǒ de bēizi.|Đây là cốc của tôi.
衣服|yīfu|quần áo|这件衣服很漂亮。|Zhè jiàn yīfu hěn piàoliang.|Bộ quần áo này rất đẹp.
钱|qián|tiền|我没有钱。|Wǒ méiyǒu qián.|Tôi không có tiền.
手机|shǒujī|điện thoại di động|我的手机是新的。|Wǒ de shǒujī shì xīn de.|Điện thoại của tôi là đồ mới.
电话|diànhuà|điện thoại|你的电话是多少？|Nǐ de diànhuà shì duōshao?|Số điện thoại của bạn là bao nhiêu?
电脑|diànnǎo|máy tính|他的电脑很小。|Tā de diànnǎo hěn xiǎo.|Máy tính của anh ấy rất nhỏ.
电视|diànshì|ti vi|妈妈在看电视。|Māma zài kàn diànshì.|Mẹ đang xem ti vi.
电影|diànyǐng|phim|我们去看电影吧。|Wǒmen qù kàn diànyǐng ba.|Chúng ta đi xem phim đi.
歌|gē|bài hát|这首歌很好听。|Zhè shǒu gē hěn hǎotīng.|Bài hát này rất hay.
车|chē|xe|这是我爸爸的车。|Zhè shì wǒ bàba de chē.|Đây là xe của bố tôi.
出租车|chūzūchē|xe taxi|我们坐出租车去。|Wǒmen zuò chūzūchē qù.|Chúng ta đi bằng taxi.
火车|huǒchē|tàu hỏa|我坐火车去上海。|Wǒ zuò huǒchē qù Shànghǎi.|Tôi đi tàu hỏa đến Thượng Hải.
飞机|fēijī|máy bay|我坐飞机去北京。|Wǒ zuò fēijī qù Běijīng.|Tôi đi máy bay đến Bắc Kinh.
猫|māo|con mèo|我家有一只猫。|Wǒ jiā yǒu yì zhī māo.|Nhà tôi có một con mèo.
狗|gǒu|con chó|这只狗很大。|Zhè zhī gǒu hěn dà.|Con chó này rất to.
天气|tiānqì|thời tiết|今天天气很好。|Jīntiān tiānqì hěn hǎo.|Hôm nay thời tiết rất đẹp.
雨|yǔ|mưa|今天的雨很大。|Jīntiān de yǔ hěn dà.|Hôm nay mưa rất to.
雪|xuě|tuyết|昨天下雪了。|Zuótiān xià xuě le.|Hôm qua có tuyết rơi.
`,
  'Học tập & công việc': `
学习|xuéxí|học, học tập|他喜欢学习。|Tā xǐhuan xuéxí.|Anh ấy thích học.
学|xué|học|我想学中文。|Wǒ xiǎng xué Zhōngwén.|Tôi muốn học tiếng Trung.
读书|dúshū|đọc sách; đi học|他在大学读书。|Tā zài dàxué dúshū.|Anh ấy học ở trường đại học.
上学|shàngxué|đi học|妹妹坐车去上学。|Mèimei zuò chē qù shàngxué.|Em gái đi học bằng xe.
上课|shàngkè|lên lớp, vào học|我们八点上课。|Wǒmen bā diǎn shàngkè.|Chúng tôi vào học lúc 8 giờ.
下课|xiàkè|tan học|我们下课了。|Wǒmen xiàkè le.|Chúng tôi tan học rồi.
课|kè|bài học, tiết học|今天有汉语课。|Jīntiān yǒu Hànyǔ kè.|Hôm nay có tiết tiếng Trung.
汉语|Hànyǔ|tiếng Trung|我在学习汉语。|Wǒ zài xuéxí Hànyǔ.|Tôi đang học tiếng Trung.
中文|Zhōngwén|tiếng Trung|你会说中文吗？|Nǐ huì shuō Zhōngwén ma?|Bạn biết nói tiếng Trung không?
汉字|Hànzì|chữ Hán|这个汉字很难。|Zhège Hànzì hěn nán.|Chữ Hán này rất khó.
字|zì|chữ|这个字怎么读？|Zhège zì zěnme dú?|Chữ này đọc thế nào?
问题|wèntí|vấn đề, câu hỏi|我有一个问题。|Wǒ yǒu yí ge wèntí.|Tôi có một câu hỏi.
问|wèn|hỏi|我想问老师。|Wǒ xiǎng wèn lǎoshī.|Tôi muốn hỏi thầy/cô.
工作|gōngzuò|làm việc; công việc|你在哪儿工作？|Nǐ zài nǎr gōngzuò?|Bạn làm việc ở đâu?
上班|shàngbān|đi làm|爸爸八点上班。|Bàba bā diǎn shàngbān.|Bố đi làm lúc 8 giờ.
下班|xiàbān|tan làm|爸爸六点下班。|Bàba liù diǎn xiàbān.|Bố tan làm lúc 6 giờ.
事|shì|việc, chuyện|我今天有事。|Wǒ jīntiān yǒu shì.|Hôm nay tôi có việc.
`,
  'Động từ': `
是|shì|là|我是越南人。|Wǒ shì Yuènán rén.|Tôi là người Việt Nam.
有|yǒu|có|你有时间吗？|Nǐ yǒu shíjiān ma?|Bạn có thời gian không?
没有|méiyǒu|không có; chưa|我没有哥哥。|Wǒ méiyǒu gēge.|Tôi không có anh trai.
在|zài|ở; đang|你在哪儿？|Nǐ zài nǎr?|Bạn ở đâu?
爱|ài|yêu|我爱你。|Wǒ ài nǐ.|Anh yêu em / Em yêu anh.
喜欢|xǐhuan|thích|我喜欢猫。|Wǒ xǐhuan māo.|Tôi thích mèo.
想|xiǎng|muốn; nhớ|我想妈妈。|Wǒ xiǎng māma.|Tôi nhớ mẹ.
要|yào|muốn, cần|我要一杯水。|Wǒ yào yì bēi shuǐ.|Tôi muốn một cốc nước.
不要|búyào|đừng; không muốn|上课不要说话。|Shàngkè búyào shuōhuà.|Trong giờ học đừng nói chuyện.
会|huì|biết (qua học tập); sẽ; cuộc họp|你会开车吗？|Nǐ huì kāi chē ma?|Bạn biết lái xe không?
能|néng|có thể|你能来吗？|Nǐ néng lái ma?|Bạn có thể đến không?
可以|kěyǐ|có thể, được phép|我可以坐这儿吗？|Wǒ kěyǐ zuò zhèr ma?|Tôi ngồi đây được không?
看|kàn|nhìn, xem, đọc|我喜欢看书。|Wǒ xǐhuan kàn shū.|Tôi thích đọc sách.
看见|kànjiàn|nhìn thấy|我看见他了。|Wǒ kànjiàn tā le.|Tôi nhìn thấy anh ấy rồi.
见|jiàn|gặp; thấy|我想见你。|Wǒ xiǎng jiàn nǐ.|Tôi muốn gặp bạn.
听|tīng|nghe|请听老师说。|Qǐng tīng lǎoshī shuō.|Hãy nghe thầy/cô nói.
听见|tīngjiàn|nghe thấy|你听见了吗？|Nǐ tīngjiàn le ma?|Bạn nghe thấy chưa?
说|shuō|nói|他说什么？|Tā shuō shénme?|Anh ấy nói gì?
说话|shuōhuà|nói, nói chuyện|她喜欢说话。|Tā xǐhuan shuōhuà.|Cô ấy thích nói chuyện.
读|dú|đọc|请读这个字。|Qǐng dú zhège zì.|Hãy đọc chữ này.
写|xiě|viết|我会写汉字。|Wǒ huì xiě Hànzì.|Tôi biết viết chữ Hán.
叫|jiào|gọi, tên là|我叫小明。|Wǒ jiào Xiǎomíng.|Tôi tên là Tiểu Minh.
认识|rènshi|quen biết|我认识他。|Wǒ rènshi tā.|Tôi quen anh ấy.
知道|zhīdào|biết (thông tin)|我知道他的名字。|Wǒ zhīdào tā de míngzi.|Tôi biết tên anh ấy.
觉得|juéde|cảm thấy, cho rằng|我觉得很好。|Wǒ juéde hěn hǎo.|Tôi thấy rất tốt.
来|lái|đến|他明天来。|Tā míngtiān lái.|Ngày mai anh ấy đến.
去|qù|đi|你去哪儿？|Nǐ qù nǎr?|Bạn đi đâu?
到|dào|đến, tới nơi|我到家了。|Wǒ dào jiā le.|Tôi về đến nhà rồi.
回|huí|về, quay lại|我六点回家。|Wǒ liù diǎn huí jiā.|Tôi về nhà lúc 6 giờ.
吃|chī|ăn|你想吃什么？|Nǐ xiǎng chī shénme?|Bạn muốn ăn gì?
喝|hē|uống|你喝茶吗？|Nǐ hē chá ma?|Bạn uống trà không?
做|zuò|làm|你在做什么？|Nǐ zài zuò shénme?|Bạn đang làm gì?
做饭|zuò fàn|nấu cơm|爸爸在做饭。|Bàba zài zuò fàn.|Bố đang nấu cơm.
买|mǎi|mua|她买了很多东西。|Tā mǎi le hěn duō dōngxi.|Cô ấy đã mua rất nhiều đồ.
卖|mài|bán|这个商店卖水果。|Zhège shāngdiàn mài shuǐguǒ.|Cửa hàng này bán hoa quả.
给|gěi|cho, đưa cho|妈妈给我一百块钱。|Māma gěi wǒ yì bǎi kuài qián.|Mẹ cho tôi 100 tệ.
找|zhǎo|tìm|你在找什么？|Nǐ zài zhǎo shénme?|Bạn đang tìm gì?
开|kāi|mở; lái (xe); khởi hành (tàu, xe)|请开门。|Qǐng kāi mén.|Hãy mở cửa.
开车|kāichē|lái xe|他不会开车。|Tā bú huì kāichē.|Anh ấy không biết lái xe.
坐|zuò|ngồi; đi (phương tiện)|请坐这儿。|Qǐng zuò zhèr.|Mời ngồi đây.
住|zhù|ở, sống|你住在哪儿？|Nǐ zhù zài nǎr?|Bạn sống ở đâu?
穿|chuān|mặc|她今天穿红衣服。|Tā jīntiān chuān hóng yīfu.|Hôm nay cô ấy mặc áo đỏ.
玩|wán|chơi|我们去公园玩吧。|Wǒmen qù gōngyuán wán ba.|Chúng ta đi công viên chơi đi.
唱|chàng|hát|我会唱中文歌。|Wǒ huì chàng Zhōngwén gē.|Tôi biết hát bài hát tiếng Trung.
打电话|dǎ diànhuà|gọi điện thoại|她在打电话。|Tā zài dǎ diànhuà.|Cô ấy đang gọi điện thoại.
起床|qǐchuáng|thức dậy|我六点起床。|Wǒ liù diǎn qǐchuáng.|Tôi dậy lúc 6 giờ.
睡觉|shuìjiào|ngủ|他在睡觉。|Tā zài shuìjiào.|Anh ấy đang ngủ.
睡|shuì|ngủ|我昨天睡得很好。|Wǒ zuótiān shuì de hěn hǎo.|Hôm qua tôi ngủ rất ngon.
休息|xiūxi|nghỉ ngơi|你要多休息。|Nǐ yào duō xiūxi.|Bạn nên nghỉ ngơi nhiều.
病|bìng|bệnh; bị ốm|他的病好了。|Tā de bìng hǎo le.|Bệnh của anh ấy khỏi rồi.
生病|shēngbìng|bị ốm|他生病了。|Tā shēngbìng le.|Anh ấy bị ốm rồi.
看病|kànbìng|khám bệnh|我去医院看病。|Wǒ qù yīyuàn kànbìng.|Tôi đi bệnh viện khám bệnh.
下雨|xià yǔ|mưa, trời mưa|明天会下雨吗？|Míngtiān huì xià yǔ ma?|Ngày mai có mưa không?
`,
  'Tính từ': `
好|hǎo|tốt, hay, khỏe|他是好人。|Tā shì hǎorén.|Anh ấy là người tốt.
大|dà|to, lớn|这个苹果很大。|Zhège píngguǒ hěn dà.|Quả táo này rất to.
小|xiǎo|nhỏ, bé|我的家很小。|Wǒ de jiā hěn xiǎo.|Nhà tôi rất nhỏ.
新|xīn|mới|这是我的新书。|Zhè shì wǒ de xīn shū.|Đây là sách mới của tôi.
冷|lěng|lạnh|北京很冷。|Běijīng hěn lěng.|Bắc Kinh rất lạnh.
热|rè|nóng|我想喝热水。|Wǒ xiǎng hē rè shuǐ.|Tôi muốn uống nước nóng.
高兴|gāoxìng|vui mừng|认识你很高兴。|Rènshi nǐ hěn gāoxìng.|Rất vui được quen bạn.
忙|máng|bận|你忙吗？|Nǐ máng ma?|Bạn có bận không?
漂亮|piàoliang|đẹp, xinh|你女儿很漂亮。|Nǐ nǚ'ér hěn piàoliang.|Con gái bạn rất xinh.
好看|hǎokàn|đẹp; hay (phim, sách)|这件衣服很好看。|Zhè jiàn yīfu hěn hǎokàn.|Bộ quần áo này rất đẹp.
好听|hǎotīng|hay, dễ nghe|她的名字很好听。|Tā de míngzi hěn hǎotīng.|Tên của cô ấy rất hay.
好吃|hǎochī|ngon|苹果很好吃。|Píngguǒ hěn hǎochī.|Táo rất ngon.
好玩儿|hǎowánr|vui, thú vị|这个游戏很好玩儿。|Zhège yóuxì hěn hǎowánr.|Trò chơi này rất vui.
贵|guì|đắt; quý|太贵了！|Tài guì le!|Đắt quá!
便宜|piányi|rẻ|这个很便宜。|Zhège hěn piányi.|Cái này rất rẻ.
对|duì|đúng; đối với|你说得对。|Nǐ shuō de duì.|Bạn nói đúng.
`,
  'Từ hỏi & hư từ': `
什么|shénme|cái gì|这是什么？|Zhè shì shénme?|Đây là cái gì?
谁|shéi|ai|他是谁？|Tā shì shéi?|Anh ấy là ai?
哪|nǎ|nào|你是哪国人？|Nǐ shì nǎ guó rén?|Bạn là người nước nào?
哪个|nǎge|cái nào|你喜欢哪个？|Nǐ xǐhuan nǎge?|Bạn thích cái nào?
哪些|nǎxiē|những cái nào|你认识哪些字？|Nǐ rènshi nǎxiē zì?|Bạn biết những chữ nào?
哪儿|nǎr|ở đâu|商店在哪儿？|Shāngdiàn zài nǎr?|Cửa hàng ở đâu?
哪里|nǎlǐ|ở đâu, chỗ nào|你家在哪里？|Nǐ jiā zài nǎlǐ?|Nhà bạn ở đâu?
几|jǐ|mấy|你家有几个人？|Nǐ jiā yǒu jǐ ge rén?|Nhà bạn có mấy người?
多少|duōshao|bao nhiêu|这个多少钱？|Zhège duōshao qián?|Cái này bao nhiêu tiền?
怎么|zěnme|như thế nào, làm sao|你怎么去学校？|Nǐ zěnme qù xuéxiào?|Bạn đến trường bằng cách nào?
怎么样|zěnmeyàng|thế nào, ra sao|天气怎么样？|Tiānqì zěnmeyàng?|Thời tiết thế nào?
这|zhè|này, đây|这是我妈妈。|Zhè shì wǒ māma.|Đây là mẹ tôi.
这个|zhège|cái này|我想买这个。|Wǒ xiǎng mǎi zhège.|Tôi muốn mua cái này.
这些|zhèxiē|những cái này|这些苹果很大。|Zhèxiē píngguǒ hěn dà.|Những quả táo này rất to.
这儿|zhèr|chỗ này, ở đây (khẩu ngữ)|我住在这儿。|Wǒ zhù zài zhèr.|Tôi sống ở đây.
这里|zhèlǐ|chỗ này, ở đây|这里很漂亮。|Zhèlǐ hěn piàoliang.|Chỗ này rất đẹp.
那|nà|kia, đó; vậy thì|那是谁的书？|Nà shì shéi de shū?|Kia là sách của ai?
那个|nàge|cái kia, cái đó|那个人是谁？|Nàge rén shì shéi?|Người kia là ai?
那些|nàxiē|những cái kia|那些书都是我的。|Nàxiē shū dōu shì wǒ de.|Những quyển sách kia đều là của tôi.
那儿|nàr|chỗ kia, ở đó (khẩu ngữ)|你的书在那儿。|Nǐ de shū zài nàr.|Sách của bạn ở đằng kia.
那里|nàlǐ|chỗ kia, ở đó|那里有很多人。|Nàlǐ yǒu hěn duō rén.|Ở đó có rất nhiều người.
有的|yǒude|một số, có (người, cái)|有的人不喜欢猫。|Yǒude rén bù xǐhuan māo.|Có người không thích mèo.
有些|yǒuxiē|một số, có những|有些字我不认识。|Yǒuxiē zì wǒ bú rènshi.|Có một số chữ tôi không biết.
不|bù|không|我不喝茶。|Wǒ bù hē chá.|Tôi không uống trà.
很|hěn|rất|我很好。|Wǒ hěn hǎo.|Tôi rất khỏe.
太|tài|quá|太好了！|Tài hǎo le!|Tốt quá!
真|zhēn|thật, thật là|你真好！|Nǐ zhēn hǎo!|Bạn thật tốt!
非常|fēicháng|vô cùng|我非常高兴。|Wǒ fēicháng gāoxìng.|Tôi vô cùng vui.
有点儿|yǒudiǎnr|hơi, có chút|今天有点儿冷。|Jīntiān yǒudiǎnr lěng.|Hôm nay hơi lạnh.
都|dōu|đều|我们都是学生。|Wǒmen dōu shì xuésheng.|Chúng tôi đều là học sinh.
也|yě|cũng|我也是学生。|Wǒ yě shì xuésheng.|Tôi cũng là học sinh.
还|hái|vẫn, còn (đọc huán là "trả lại")|他还在睡觉。|Tā hái zài shuìjiào.|Anh ấy vẫn đang ngủ.
再|zài|lại, nữa|请再说一次。|Qǐng zài shuō yí cì.|Hãy nói lại một lần nữa.
正在|zhèngzài|đang (nhấn mạnh)|我正在写字。|Wǒ zhèngzài xiě zì.|Tôi đang viết chữ.
和|hé|và; với, cùng|我和你|wǒ hé nǐ|tôi và bạn
的|de|của (trợ từ sở hữu)|这是我的书。|Zhè shì wǒ de shū.|Đây là sách của tôi.
了|le|rồi (trợ từ hoàn thành, thay đổi)|他去学校了。|Tā qù xuéxiào le.|Anh ấy đi học rồi.
吗|ma|không? (trợ từ nghi vấn)|你是老师吗？|Nǐ shì lǎoshī ma?|Bạn là giáo viên phải không?
呢|ne|còn… thì sao? (trợ từ)|我很好，你呢？|Wǒ hěn hǎo, nǐ ne?|Tôi khỏe, còn bạn?
吧|ba|đi, nhé, nhỉ (trợ từ)|我们吃饭吧。|Wǒmen chī fàn ba.|Chúng ta ăn cơm đi.
`
};
