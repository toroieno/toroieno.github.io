// Từ vựng HSK 3 theo đề cương HSK 3.0, chỉ gồm từ chưa có ở HSK 1, HSK 2. Định dạng giống words.js.
// Đề cương ghi 500 mục, ở đây là 491 từ: 只, 会, 还, 站, 过去, 长, 得 (hai mục), 地 đã có ở HSK 1, HSK 2 nên nghĩa mới được ghi thêm vào từ cũ.
const TOPICS_3 = {
  'Con người': `
阿姨|āyí|cô, dì (gọi phụ nữ lớn tuổi hơn)|阿姨，请问地铁站在哪儿？|Āyí, qǐngwèn dìtiě zhàn zài nǎr?|Cô ơi, cho cháu hỏi ga tàu điện ngầm ở đâu?
叔叔|shūshu|chú|叔叔在银行工作。|Shūshu zài yínháng gōngzuò.|Chú làm việc ở ngân hàng.
爱人|àiren|vợ, chồng (cách gọi bạn đời)|我爱人是医生。|Wǒ àiren shì yīshēng.|Vợ (chồng) tôi là bác sĩ.
夫妻|fūqī|vợ chồng|他们是一对夫妻。|Tāmen shì yí duì fūqī.|Họ là một cặp vợ chồng.
姐妹|jiěmèi|chị em gái|她们不是姐妹，是同学。|Tāmen bú shì jiěmèi, shì tóngxué.|Họ không phải chị em, là bạn học.
大人|dàren|người lớn|孩子要听大人的话。|Háizi yào tīng dàren de huà.|Trẻ con phải nghe lời người lớn.
老人|lǎorén|người già|公园里有很多老人。|Gōngyuán lǐ yǒu hěn duō lǎorén.|Trong công viên có nhiều người già.
男人|nánrén|đàn ông|那个男人是谁？|Nàge nánrén shì shéi?|Người đàn ông kia là ai?
女人|nǚrén|phụ nữ|那个女人很漂亮。|Nàge nǚrén hěn piàoliang.|Người phụ nữ kia rất đẹp.
男生|nánshēng|nam sinh, bạn nam|我们班有十个男生。|Wǒmen bān yǒu shí ge nánshēng.|Lớp chúng tôi có mười bạn nam.
女生|nǚshēng|nữ sinh, bạn nữ|这个女生学习很好。|Zhège nǚshēng xuéxí hěn hǎo.|Bạn nữ này học rất giỏi.
别人|biérén|người khác|别人的东西不能拿。|Biérén de dōngxi bù néng ná.|Đồ của người khác thì không được lấy.
咱们|zánmen|chúng ta (gồm cả người nghe)|咱们走吧！|Zánmen zǒu ba!|Chúng ta đi thôi!
邻居|línjū|hàng xóm|我的邻居是中国人。|Wǒ de línjū shì Zhōngguó rén.|Hàng xóm của tôi là người Trung Quốc.
客人|kèrén|khách|家里来了三个客人。|Jiā lǐ lái le sān ge kèrén.|Nhà có ba người khách đến.
同事|tóngshì|đồng nghiệp|我跟同事一起吃午饭。|Wǒ gēn tóngshì yìqǐ chī wǔfàn.|Tôi ăn trưa cùng đồng nghiệp.
经理|jīnglǐ|giám đốc, quản lý|经理正在开会。|Jīnglǐ zhèngzài kāihuì.|Giám đốc đang họp.
校长|xiàozhǎng|hiệu trưởng|校长在办公室。|Xiàozhǎng zài bàngōngshì.|Hiệu trưởng ở văn phòng.
司机|sījī|tài xế|出租车司机很热情。|Chūzūchē sījī hěn rèqíng.|Tài xế taxi rất nhiệt tình.
画家|huàjiā|họa sĩ|我想当画家。|Wǒ xiǎng dāng huàjiā.|Tôi muốn làm họa sĩ.
名人|míngrén|người nổi tiếng|他是一位名人。|Tā shì yí wèi míngrén.|Ông ấy là một người nổi tiếng.
游客|yóukè|du khách|北京有很多游客。|Běijīng yǒu hěn duō yóukè.|Bắc Kinh có rất nhiều du khách.
运动员|yùndòngyuán|vận động viên|姐姐是篮球运动员。|Jiějie shì lánqiú yùndòngyuán.|Chị gái là vận động viên bóng rổ.
留学生|liúxuéshēng|du học sinh|我们学校有很多留学生。|Wǒmen xuéxiào yǒu hěn duō liúxuéshēng.|Trường chúng tôi có nhiều du học sinh.
病人|bìngrén|bệnh nhân|医生在给病人看病。|Yīshēng zài gěi bìngrén kànbìng.|Bác sĩ đang khám cho bệnh nhân.
身高|shēngāo|chiều cao (của người)|你身高多少？|Nǐ shēngāo duōshao?|Bạn cao bao nhiêu?
头发|tóufa|tóc|她的头发很长。|Tā de tóufa hěn cháng.|Tóc cô ấy rất dài.
脸|liǎn|mặt, khuôn mặt|她的脸红了。|Tā de liǎn hóng le.|Mặt cô ấy đỏ lên rồi.
耳朵|ěrduo|tai|我的耳朵有点儿疼。|Wǒ de ěrduo yǒudiǎnr téng.|Tai tôi hơi đau.
嘴|zuǐ|miệng|孩子的嘴很小。|Háizi de zuǐ hěn xiǎo.|Miệng của đứa bé rất nhỏ.
牙|yá|răng|我的牙很疼。|Wǒ de yá hěn téng.|Răng tôi rất đau.
脚|jiǎo|bàn chân|我的脚很累。|Wǒ de jiǎo hěn lèi.|Chân tôi rất mỏi.
腿|tuǐ|chân (từ đùi đến cổ chân)|他的腿很长。|Tā de tuǐ hěn cháng.|Chân anh ấy rất dài.
`,
  'Số & lượng': `
层|céng|tầng, lớp|我家在三层。|Wǒ jiā zài sān céng.|Nhà tôi ở tầng ba.
公斤|gōngjīn|ki-lô-gam|我买了两公斤苹果。|Wǒ mǎi le liǎng gōngjīn píngguǒ.|Tôi mua hai cân táo.
斤|jīn|cân Trung Quốc (nửa ki-lô-gam)|香蕉多少钱一斤？|Xiāngjiāo duōshao qián yì jīn?|Chuối bao nhiêu tiền nửa cân?
米|mǐ|mét|他身高一米八。|Tā shēngāo yì mǐ bā.|Anh ấy cao một mét tám.
角|jiǎo|hào (một phần mười tệ)|这个五元三角。|Zhège wǔ yuán sān jiǎo.|Cái này năm tệ ba hào.
毛|máo|hào (khẩu ngữ); lông|铅笔八毛钱。|Qiānbǐ bā máo qián.|Bút chì giá tám hào.
刻|kè|khắc, mười lăm phút|现在两点一刻。|Xiànzài liǎng diǎn yí kè.|Bây giờ là hai giờ mười lăm.
遍|biàn|lần, lượt (từ đầu đến cuối)|请再说一遍。|Qǐng zài shuō yí biàn.|Xin nói lại một lần nữa.
段|duàn|đoạn, khúc|这段路很长。|Zhè duàn lù hěn cháng.|Đoạn đường này rất dài.
封|fēng|lá, bức (lượng từ của thư)|我收到一封信。|Wǒ shōudào yì fēng xìn.|Tôi nhận được một lá thư.
节|jié|tiết (lượng từ); ngày lễ|今天有四节课。|Jīntiān yǒu sì jié kè.|Hôm nay có bốn tiết học.
句|jù|câu (lượng từ)|这句话是什么意思？|Zhè jù huà shì shénme yìsi?|Câu này có nghĩa là gì?
辆|liàng|chiếc (lượng từ của xe)|门口有一辆车。|Ménkǒu yǒu yí liàng chē.|Trước cửa có một chiếc xe.
双|shuāng|đôi (lượng từ)|我买了一双鞋。|Wǒ mǎi le yì shuāng xié.|Tôi mua một đôi giày.
页|yè|trang (sách)|请看第十页。|Qǐng kàn dì shí yè.|Hãy xem trang mười.
张|zhāng|tờ, tấm, cái (lượng từ của vật phẳng)|我要两张电影票。|Wǒ yào liǎng zhāng diànyǐng piào.|Tôi muốn hai tấm vé xem phim.
种|zhǒng|loại, kiểu|我喜欢这种水果。|Wǒ xǐhuan zhè zhǒng shuǐguǒ.|Tôi thích loại hoa quả này.
声|shēng|tiếng, thanh điệu|汉语有四声。|Hànyǔ yǒu sì shēng.|Tiếng Trung có bốn thanh.
好多|hǎoduō|rất nhiều (khẩu ngữ)|这儿有好多人。|Zhèr yǒu hǎoduō rén.|Ở đây có rất nhiều người.
大小|dàxiǎo|kích cỡ, độ lớn|这双鞋大小正好。|Zhè shuāng xié dàxiǎo zhènghǎo.|Đôi giày này cỡ vừa đúng.
号码|hàomǎ|số (điện thoại, phòng)|你的电话号码是多少？|Nǐ de diànhuà hàomǎ shì duōshao?|Số điện thoại của bạn là bao nhiêu?
以上|yǐshàng|trở lên, trên mức|六十岁以上的人很多。|Liùshí suì yǐshàng de rén hěn duō.|Người từ sáu mươi tuổi trở lên rất nhiều.
以下|yǐxià|trở xuống, dưới mức|十岁以下的孩子不用买票。|Shí suì yǐxià de háizi búyòng mǎi piào.|Trẻ từ mười tuổi trở xuống không cần mua vé.
`,
  'Thời gian': `
春天|chūntiān|mùa xuân|春天的花很漂亮。|Chūntiān de huā hěn piàoliang.|Hoa mùa xuân rất đẹp.
夏天|xiàtiān|mùa hè|夏天很热。|Xiàtiān hěn rè.|Mùa hè rất nóng.
秋天|qiūtiān|mùa thu|北京的秋天不冷也不热。|Běijīng de qiūtiān bù lěng yě bú rè.|Mùa thu Bắc Kinh không lạnh cũng không nóng.
冬天|dōngtiān|mùa đông|冬天常常下雪。|Dōngtiān chángcháng xià xuě.|Mùa đông thường có tuyết.
四季|sìjì|bốn mùa|这里四季都有花。|Zhèlǐ sìjì dōu yǒu huā.|Ở đây bốn mùa đều có hoa.
季节|jìjié|mùa|你最喜欢哪个季节？|Nǐ zuì xǐhuan nǎge jìjié?|Bạn thích mùa nào nhất?
季|jì|mùa (thường ghép với từ khác)|一年有四季。|Yì nián yǒu sì jì.|Một năm có bốn mùa.
前天|qiántiān|hôm kia|我是前天来的。|Wǒ shì qiántiān lái de.|Tôi đến từ hôm kia.
后天|hòutiān|ngày kia|后天是我的生日。|Hòutiān shì wǒ de shēngrì.|Ngày kia là sinh nhật tôi.
前年|qiánnián|năm kia|我前年去过中国。|Wǒ qiánnián qùguo Zhōngguó.|Năm kia tôi đã đi Trung Quốc.
后年|hòunián|năm sau nữa|他后年上大学。|Tā hòunián shàng dàxué.|Năm sau nữa cậu ấy vào đại học.
新年|xīnnián|năm mới|新年快乐！|Xīnnián kuàilè!|Chúc mừng năm mới!
周末|zhōumò|cuối tuần|周末你做什么？|Zhōumò nǐ zuò shénme?|Cuối tuần bạn làm gì?
工作日|gōngzuòrì|ngày làm việc|今天是工作日。|Jīntiān shì gōngzuòrì.|Hôm nay là ngày làm việc.
节日|jiérì|ngày lễ, ngày hội|中国有很多节日。|Zhōngguó yǒu hěn duō jiérì.|Trung Quốc có nhiều ngày lễ.
假期|jiàqī|kỳ nghỉ|假期我想去旅游。|Jiàqī wǒ xiǎng qù lǚyóu.|Kỳ nghỉ tôi muốn đi du lịch.
学期|xuéqī|học kỳ|这个学期有五门课。|Zhège xuéqī yǒu wǔ mén kè.|Học kỳ này có năm môn học.
半天|bàntiān|nửa ngày; rất lâu|我等了他半天。|Wǒ děng le tā bàntiān.|Tôi đợi anh ấy rất lâu.
平时|píngshí|ngày thường, thường ngày|我平时六点起床。|Wǒ píngshí liù diǎn qǐchuáng.|Ngày thường tôi dậy lúc sáu giờ.
刚才|gāngcái|vừa nãy, lúc nãy|刚才谁来了？|Gāngcái shéi lái le?|Vừa nãy ai đến vậy?
最近|zuìjìn|gần đây, dạo này|你最近忙吗？|Nǐ zuìjìn máng ma?|Dạo này bạn có bận không?
最后|zuìhòu|cuối cùng|这是最后一课。|Zhè shì zuìhòu yí kè.|Đây là bài học cuối cùng.
后来|hòulái|về sau, sau đó (việc đã qua)|后来我们成了朋友。|Hòulái wǒmen chéng le péngyou.|Về sau chúng tôi trở thành bạn.
以前|yǐqián|trước đây, trước khi|我以前不喜欢运动。|Wǒ yǐqián bù xǐhuan yùndòng.|Trước đây tôi không thích vận động.
以后|yǐhòu|sau này, sau khi|下课以后我去图书馆。|Xiàkè yǐhòu wǒ qù túshūguǎn.|Sau khi tan học tôi đến thư viện.
`,
  'Địa điểm & hướng': `
国家|guójiā|quốc gia, đất nước|你去过哪些国家？|Nǐ qùguo nǎxiē guójiā?|Bạn đã đi những nước nào?
世界|shìjiè|thế giới|世界上有很多语言。|Shìjiè shàng yǒu hěn duō yǔyán.|Trên thế giới có rất nhiều ngôn ngữ.
城市|chéngshì|thành phố|这个城市很安静。|Zhège chéngshì hěn ānjìng.|Thành phố này rất yên tĩnh.
市|shì|thành phố (đứng sau tên riêng)|他住在北京市。|Tā zhù zài Běijīng Shì.|Anh ấy sống ở thành phố Bắc Kinh.
外地|wàidì|nơi khác, vùng khác|他去外地工作了。|Tā qù wàidì gōngzuò le.|Anh ấy đi nơi khác làm việc rồi.
地方|dìfang|nơi, chỗ|这个地方很漂亮。|Zhège dìfang hěn piàoliang.|Nơi này rất đẹp.
地点|dìdiǎn|địa điểm|开会地点在三楼。|Kāihuì dìdiǎn zài sān lóu.|Địa điểm họp ở tầng ba.
附近|fùjìn|gần đây, lân cận|附近有超市吗？|Fùjìn yǒu chāoshì ma?|Gần đây có siêu thị không?
小区|xiǎoqū|khu dân cư|我们小区很安全。|Wǒmen xiǎoqū hěn ānquán.|Khu nhà chúng tôi rất an toàn.
房子|fángzi|nhà, căn nhà|他买了一个大房子。|Tā mǎi le yí ge dà fángzi.|Anh ấy mua một căn nhà lớn.
屋子|wūzi|phòng, gian phòng|屋子里没有人。|Wūzi lǐ méiyǒu rén.|Trong phòng không có ai.
室|shì|phòng (thường ghép với từ khác)|他住在三零二室。|Tā zhù zài sān líng èr shì.|Anh ấy ở phòng 302.
办公室|bàngōngshì|văn phòng|老师在办公室。|Lǎoshī zài bàngōngshì.|Thầy giáo ở văn phòng.
卫生间|wèishēngjiān|nhà vệ sinh|请问卫生间在哪儿？|Qǐngwèn wèishēngjiān zài nǎr?|Xin hỏi nhà vệ sinh ở đâu?
图书馆|túshūguǎn|thư viện|我在图书馆看书。|Wǒ zài túshūguǎn kàn shū.|Tôi đọc sách ở thư viện.
体育馆|tǐyùguǎn|nhà thi đấu|我们去体育馆打球。|Wǒmen qù tǐyùguǎn dǎ qiú.|Chúng tôi đến nhà thi đấu chơi bóng.
球场|qiúchǎng|sân bóng|球场上有很多学生。|Qiúchǎng shàng yǒu hěn duō xuésheng.|Trên sân bóng có nhiều học sinh.
校园|xiàoyuán|khuôn viên trường|我们的校园很大。|Wǒmen de xiàoyuán hěn dà.|Khuôn viên trường chúng tôi rất rộng.
初中|chūzhōng|trường cấp hai|弟弟在上初中。|Dìdi zài shàng chūzhōng.|Em trai đang học cấp hai.
宾馆|bīnguǎn|nhà khách, khách sạn|我住在宾馆。|Wǒ zhù zài bīnguǎn.|Tôi ở khách sạn.
银行|yínháng|ngân hàng|银行九点开门。|Yínháng jiǔ diǎn kāi mén.|Ngân hàng mở cửa lúc chín giờ.
公园|gōngyuán|công viên|我们去公园走走吧。|Wǒmen qù gōngyuán zǒuzou ba.|Chúng ta đi dạo công viên nhé.
动物园|dòngwùyuán|vườn thú|动物园里有大熊猫。|Dòngwùyuán lǐ yǒu dàxióngmāo.|Trong vườn thú có gấu trúc.
花园|huāyuán|vườn hoa|她家有一个小花园。|Tā jiā yǒu yí ge xiǎo huāyuán.|Nhà cô ấy có một vườn hoa nhỏ.
园|yuán|vườn, công viên (thường ghép với từ khác)|今天动物园不开园。|Jīntiān dòngwùyuán bù kāi yuán.|Hôm nay vườn thú không mở cửa.
街|jiē|phố|这条街很有名。|Zhè tiáo jiē hěn yǒumíng.|Con phố này rất nổi tiếng.
马路|mǎlù|đường cái, đường lớn|过马路要小心。|Guò mǎlù yào xiǎoxīn.|Qua đường phải cẩn thận.
路口|lùkǒu|ngã rẽ, ngã tư|在前面的路口往左走。|Zài qiánmiàn de lùkǒu wǎng zuǒ zǒu.|Đến ngã rẽ phía trước thì đi về bên trái.
路边|lùbiān|ven đường|路边有一家咖啡店。|Lùbiān yǒu yì jiā kāfēi diàn.|Ven đường có một quán cà phê.
楼梯|lóutī|cầu thang|他走楼梯上楼。|Tā zǒu lóutī shàng lóu.|Anh ấy đi cầu thang bộ lên lầu.
东|dōng|phía đông|太阳从东边出来。|Tàiyáng cóng dōngbian chūlái.|Mặt trời mọc từ phía đông.
西|xī|phía tây|往西走五分钟。|Wǎng xī zǒu wǔ fēnzhōng.|Đi về phía tây năm phút.
南|nán|phía nam|学校在公园的南边。|Xuéxiào zài gōngyuán de nánbian.|Trường học ở phía nam công viên.
北|běi|phía bắc|往北走就到了。|Wǎng běi zǒu jiù dào le.|Đi về phía bắc là đến.
东北|dōngběi|đông bắc|东北的冬天很冷。|Dōngběi de dōngtiān hěn lěng.|Mùa đông ở vùng Đông Bắc rất lạnh.
东南|dōngnán|đông nam|机场在城市的东南。|Jīchǎng zài chéngshì de dōngnán.|Sân bay ở phía đông nam thành phố.
西北|xīběi|tây bắc|我没去过西北。|Wǒ méi qùguo xīběi.|Tôi chưa từng đến vùng Tây Bắc.
西南|xīnán|tây nam|他家在西南边。|Tā jiā zài xīnán bian.|Nhà anh ấy ở phía tây nam.
东方|dōngfāng|phương đông|他喜欢东方文化。|Tā xǐhuan dōngfāng wénhuà.|Anh ấy thích văn hóa phương Đông.
西方|xīfāng|phương tây|西方人也喜欢喝茶。|Xīfāng rén yě xǐhuan hē chá.|Người phương Tây cũng thích uống trà.
南方|nánfāng|miền nam|南方的冬天不太冷。|Nánfāng de dōngtiān bú tài lěng.|Mùa đông miền nam không lạnh lắm.
北方|běifāng|miền bắc|我是北方人。|Wǒ shì běifāng rén.|Tôi là người miền bắc.
方向|fāngxiàng|phương hướng|你走错方向了。|Nǐ zǒu cuò fāngxiàng le.|Bạn đi sai hướng rồi.
中间|zhōngjiān|ở giữa|他坐在我们中间。|Tā zuò zài wǒmen zhōngjiān.|Anh ấy ngồi giữa chúng tôi.
中|zhōng|trong, giữa|他在工作中很认真。|Tā zài gōngzuò zhōng hěn rènzhēn.|Trong công việc anh ấy rất nghiêm túc.
面前|miànqián|trước mặt|他站在我面前。|Tā zhàn zài wǒ miànqián.|Anh ấy đứng trước mặt tôi.
身边|shēnbiān|bên cạnh (người nào đó)|妈妈在我身边。|Māma zài wǒ shēnbiān.|Mẹ ở bên cạnh tôi.
心里|xīnlǐ|trong lòng|我心里很高兴。|Wǒ xīnlǐ hěn gāoxìng.|Trong lòng tôi rất vui.
以外|yǐwài|ngoài, bên ngoài phạm vi|八小时以外我不工作。|Bā xiǎoshí yǐwài wǒ bù gōngzuò.|Ngoài tám tiếng thì tôi không làm việc.
`,
  'Thiên nhiên & động vật': `
山|shān|núi|山上有很多树。|Shān shàng yǒu hěn duō shù.|Trên núi có nhiều cây.
河|hé|sông|河里有鱼。|Hé lǐ yǒu yú.|Trong sông có cá.
海|hǎi|biển|我想去看海。|Wǒ xiǎng qù kàn hǎi.|Tôi muốn đi ngắm biển.
树|shù|cây|公园里的树很高。|Gōngyuán lǐ de shù hěn gāo.|Cây trong công viên rất cao.
草|cǎo|cỏ|羊喜欢吃草。|Yáng xǐhuan chī cǎo.|Dê thích ăn cỏ.
草地|cǎodì|bãi cỏ|孩子们在草地上玩儿。|Háizimen zài cǎodì shàng wánr.|Bọn trẻ chơi trên bãi cỏ.
开花|kāihuā|nở hoa|春天到了，树都开花了。|Chūntiān dào le, shù dōu kāihuā le.|Mùa xuân đến, cây đều nở hoa.
太阳|tàiyáng|mặt trời|今天太阳很大。|Jīntiān tàiyáng hěn dà.|Hôm nay nắng to.
月亮|yuèliang|mặt trăng|今晚的月亮真漂亮。|Jīn wǎn de yuèliang zhēn piàoliang.|Trăng tối nay thật đẹp.
风|fēng|gió|今天的风很大。|Jīntiān de fēng hěn dà.|Hôm nay gió to.
刮|guā|thổi (gió)|外面刮大风了。|Wàimiàn guā dà fēng le.|Bên ngoài nổi gió to rồi.
环境|huánjìng|môi trường|这里的环境很好。|Zhèlǐ de huánjìng hěn hǎo.|Môi trường ở đây rất tốt.
动物|dòngwù|động vật|你喜欢什么动物？|Nǐ xǐhuan shénme dòngwù?|Bạn thích động vật nào?
大熊猫|dàxióngmāo|gấu trúc|大熊猫非常可爱。|Dàxióngmāo fēicháng kě'ài.|Gấu trúc vô cùng đáng yêu.
马|mǎ|con ngựa|他会骑马。|Tā huì qí mǎ.|Anh ấy biết cưỡi ngựa.
牛|niú|con bò, con trâu|草地上有三头牛。|Cǎodì shàng yǒu sān tóu niú.|Trên bãi cỏ có ba con bò.
羊|yáng|con cừu, con dê|他家养了十只羊。|Tā jiā yǎng le shí zhī yáng.|Nhà anh ấy nuôi mười con cừu.
鸡|jī|con gà|奶奶养了几只鸡。|Nǎinai yǎng le jǐ zhī jī.|Bà nuôi mấy con gà.
`,
  'Ăn uống': `
菜单|càidān|thực đơn|请给我看一下菜单。|Qǐng gěi wǒ kàn yíxià càidān.|Cho tôi xem thực đơn.
蛋糕|dàngāo|bánh ngọt, bánh kem|这个蛋糕很好吃。|Zhège dàngāo hěn hǎochī.|Cái bánh này rất ngon.
冰激凌|bīngjīlíng|kem|夏天我爱吃冰激凌。|Xiàtiān wǒ ài chī bīngjīlíng.|Mùa hè tôi thích ăn kem.
冰|bīng|đá, băng|我要一杯冰水。|Wǒ yào yì bēi bīng shuǐ.|Tôi muốn một cốc nước đá.
糖|táng|đường, kẹo|咖啡里没放糖。|Kāfēi lǐ méi fàng táng.|Trong cà phê không cho đường.
饮料|yǐnliào|đồ uống|你想喝什么饮料？|Nǐ xiǎng hē shénme yǐnliào?|Bạn muốn uống gì?
矿泉水|kuàngquánshuǐ|nước khoáng|我买了一瓶矿泉水。|Wǒ mǎi le yì píng kuàngquánshuǐ.|Tôi mua một chai nước khoáng.
啤酒|píjiǔ|bia|他不喝啤酒。|Tā bù hē píjiǔ.|Anh ấy không uống bia.
酒|jiǔ|rượu|开车不能喝酒。|Kāichē bù néng hē jiǔ.|Lái xe thì không được uống rượu.
方便面|fāngbiànmiàn|mì ăn liền|晚上我吃了方便面。|Wǎnshang wǒ chī le fāngbiànmiàn.|Buổi tối tôi ăn mì ăn liền.
西瓜|xīguā|dưa hấu|西瓜很好吃。|Xīguā hěn hǎochī.|Dưa hấu rất ngon.
香蕉|xiāngjiāo|chuối|我每天吃一个香蕉。|Wǒ měi tiān chī yí ge xiāngjiāo.|Mỗi ngày tôi ăn một quả chuối.
外卖|wàimài|đồ ăn giao tận nơi|今天我们叫外卖吧。|Jīntiān wǒmen jiào wàimài ba.|Hôm nay chúng ta gọi đồ ăn về nhé.
碗|wǎn|bát|他吃了两碗米饭。|Tā chī le liǎng wǎn mǐfàn.|Anh ấy ăn hai bát cơm.
盘子|pánzi|đĩa|盘子里有水果。|Pánzi lǐ yǒu shuǐguǒ.|Trong đĩa có hoa quả.
筷子|kuàizi|đũa|你会用筷子吗？|Nǐ huì yòng kuàizi ma?|Bạn biết dùng đũa không?
勺子|sháozi|thìa, muỗng|请给我一个勺子。|Qǐng gěi wǒ yí ge sháozi.|Cho tôi một cái thìa.
瓶子|píngzi|chai, lọ|瓶子里没有水了。|Píngzi lǐ méiyǒu shuǐ le.|Trong chai hết nước rồi.
尝|cháng|nếm thử|你尝尝这个菜。|Nǐ chángchang zhège cài.|Bạn nếm thử món này đi.
饱|bǎo|no|我吃饱了，谢谢。|Wǒ chī bǎo le, xièxie.|Tôi ăn no rồi, cảm ơn.
饿|è|đói|我饿了，想吃饭。|Wǒ è le, xiǎng chī fàn.|Tôi đói rồi, muốn ăn cơm.
渴|kě|khát|我很渴，有水吗？|Wǒ hěn kě, yǒu shuǐ ma?|Tôi rất khát, có nước không?
甜|tián|ngọt|这个西瓜真甜。|Zhège xīguā zhēn tián.|Quả dưa hấu này ngọt thật.
新鲜|xīnxiān|tươi|这些水果很新鲜。|Zhèxiē shuǐguǒ hěn xīnxiān.|Những hoa quả này rất tươi.
请客|qǐngkè|mời khách, bao (ăn uống)|今天我请客。|Jīntiān wǒ qǐngkè.|Hôm nay tôi mời.
`,
  'Đồ vật & đi lại': `
上衣|shàngyī|áo (mặc phần trên)|这件上衣有点儿贵。|Zhè jiàn shàngyī yǒudiǎnr guì.|Chiếc áo này hơi đắt.
大衣|dàyī|áo khoác dài|天冷了，穿上大衣吧。|Tiān lěng le, chuān shàng dàyī ba.|Trời lạnh rồi, mặc áo khoác vào đi.
衬衫|chènshān|áo sơ mi|他穿着白衬衫。|Tā chuān zhe bái chènshān.|Anh ấy mặc áo sơ mi trắng.
裙子|qúnzi|váy|这条裙子很好看。|Zhè tiáo qúnzi hěn hǎokàn.|Chiếc váy này rất đẹp.
短裤|duǎnkù|quần đùi, quần soóc|夏天我喜欢穿短裤。|Xiàtiān wǒ xǐhuan chuān duǎnkù.|Mùa hè tôi thích mặc quần đùi.
雨衣|yǔyī|áo mưa|下雨了，你带雨衣了吗？|Xià yǔ le, nǐ dài yǔyī le ma?|Mưa rồi, bạn có mang áo mưa không?
鞋|xié|giày, dép|这双鞋多少钱？|Zhè shuāng xié duōshao qián?|Đôi giày này bao nhiêu tiền?
伞|sǎn|ô, dù|外面下雨，带上伞吧。|Wàimiàn xià yǔ, dài shàng sǎn ba.|Bên ngoài đang mưa, mang ô theo đi.
箱子|xiāngzi|va li, thùng, hòm|这个箱子太重了。|Zhège xiāngzi tài zhòng le.|Cái va li này nặng quá.
行李|xíngli|hành lý|你的行李多吗？|Nǐ de xíngli duō ma?|Hành lý của bạn có nhiều không?
礼物|lǐwù|quà|谢谢你的礼物。|Xièxie nǐ de lǐwù.|Cảm ơn món quà của bạn.
牙刷|yáshuā|bàn chải đánh răng|我忘了带牙刷。|Wǒ wàng le dài yáshuā.|Tôi quên mang bàn chải đánh răng.
灯|dēng|đèn|请把灯打开。|Qǐng bǎ dēng dǎkāi.|Hãy bật đèn lên.
空调|kōngtiáo|điều hòa|房间里有空调。|Fángjiān lǐ yǒu kōngtiáo.|Trong phòng có điều hòa.
冰箱|bīngxiāng|tủ lạnh|冰箱里有牛奶。|Bīngxiāng lǐ yǒu niúnǎi.|Trong tủ lạnh có sữa.
洗衣机|xǐyījī|máy giặt|洗衣机坏了。|Xǐyījī huài le.|Máy giặt hỏng rồi.
沙发|shāfā|ghế sô pha|猫在沙发上睡觉。|Māo zài shāfā shàng shuìjiào.|Con mèo ngủ trên ghế sô pha.
电梯|diàntī|thang máy|我们坐电梯上去。|Wǒmen zuò diàntī shàngqù.|Chúng ta đi thang máy lên.
电|diàn|điện|手机没电了。|Shǒujī méi diàn le.|Điện thoại hết pin rồi.
耳机|ěrjī|tai nghe|他用耳机听歌。|Tā yòng ěrjī tīng gē.|Anh ấy nghe nhạc bằng tai nghe.
相机|xiàngjī|máy ảnh|这个相机是新的。|Zhège xiàngjī shì xīn de.|Máy ảnh này mới.
照片|zhàopiàn|ảnh|这张照片是谁的？|Zhè zhāng zhàopiàn shì shéi de?|Tấm ảnh này là của ai?
地图|dìtú|bản đồ|手机上有地图。|Shǒujī shàng yǒu dìtú.|Trên điện thoại có bản đồ.
护照|hùzhào|hộ chiếu|请拿好你的护照。|Qǐng ná hǎo nǐ de hùzhào.|Hãy giữ kỹ hộ chiếu của bạn.
卡|kǎ|thẻ|我的卡在哪儿？|Wǒ de kǎ zài nǎr?|Thẻ của tôi ở đâu?
信用卡|xìnyòngkǎ|thẻ tín dụng|可以用信用卡吗？|Kěyǐ yòng xìnyòngkǎ ma?|Dùng thẻ tín dụng được không?
银行卡|yínhángkǎ|thẻ ngân hàng|我的银行卡丢了。|Wǒ de yínhángkǎ diū le.|Tôi mất thẻ ngân hàng rồi.
纸|zhǐ|giấy|请给我一张纸。|Qǐng gěi wǒ yì zhāng zhǐ.|Cho tôi một tờ giấy.
信|xìn|thư|奶奶给我写了一封信。|Nǎinai gěi wǒ xiě le yì fēng xìn.|Bà viết cho tôi một lá thư.
汽车|qìchē|ô tô|路上汽车很多。|Lùshang qìchē hěn duō.|Trên đường có nhiều ô tô.
自行车|zìxíngchē|xe đạp|我骑自行车上学。|Wǒ qí zìxíngchē shàngxué.|Tôi đi xe đạp đến trường.
高铁|gāotiě|tàu cao tốc|我们坐高铁去北京。|Wǒmen zuò gāotiě qù Běijīng.|Chúng tôi đi tàu cao tốc đến Bắc Kinh.
船|chuán|thuyền, tàu thủy|我没坐过船。|Wǒ méi zuòguo chuán.|Tôi chưa từng đi thuyền.
红绿灯|hónglǜdēng|đèn giao thông|前面有红绿灯。|Qiánmiàn yǒu hónglǜdēng.|Phía trước có đèn giao thông.
骑|qí|cưỡi, đi (xe đạp, xe máy)|他每天骑车上班。|Tā měi tiān qí chē shàngbān.|Ngày nào anh ấy cũng đạp xe đi làm.
出发|chūfā|xuất phát|我们明天早上出发。|Wǒmen míngtiān zǎoshang chūfā.|Sáng mai chúng ta xuất phát.
起飞|qǐfēi|cất cánh|飞机十点起飞。|Fēijī shí diǎn qǐfēi.|Máy bay cất cánh lúc mười giờ.
晚点|wǎndiǎn|trễ giờ (tàu, máy bay)|火车晚点了。|Huǒchē wǎndiǎn le.|Tàu hỏa bị trễ giờ rồi.
检票|jiǎnpiào|soát vé|请在这里检票。|Qǐng zài zhèlǐ jiǎnpiào.|Xin soát vé ở đây.
`,
  'Học tập & công việc': `
铅笔|qiānbǐ|bút chì|桌子上有一支铅笔。|Zhuōzi shang yǒu yì zhī qiānbǐ.|Trên bàn có một cây bút chì.
笔记|bǐjì|ghi chép|上课要写笔记。|Shàngkè yào xiě bǐjì.|Đi học phải ghi chép.
笔记本|bǐjìběn|vở ghi; máy tính xách tay|我买了一个笔记本。|Wǒ mǎi le yí ge bǐjìběn.|Tôi mua một quyển vở.
课本|kèběn|sách giáo khoa|请打开课本。|Qǐng dǎkāi kèběn.|Hãy mở sách giáo khoa ra.
课文|kèwén|bài khóa|请大家读课文。|Qǐng dàjiā dú kèwén.|Mời cả lớp đọc bài khóa.
字典|zìdiǎn|tự điển|我用字典查汉字。|Wǒ yòng zìdiǎn chá Hànzì.|Tôi dùng tự điển để tra chữ Hán.
词典|cídiǎn|từ điển|我的手机里有词典。|Wǒ de shǒujī lǐ yǒu cídiǎn.|Trong điện thoại của tôi có từ điển.
电子书|diànzǐshū|sách điện tử|我喜欢看电子书。|Wǒ xǐhuan kàn diànzǐshū.|Tôi thích đọc sách điện tử.
黑板|hēibǎn|bảng đen|老师在黑板上写字。|Lǎoshī zài hēibǎn shàng xiě zì.|Thầy giáo viết chữ trên bảng.
句子|jùzi|câu|这个句子很长。|Zhège jùzi hěn cháng.|Câu này rất dài.
语言|yǔyán|ngôn ngữ|她会说三种语言。|Tā huì shuō sān zhǒng yǔyán.|Cô ấy biết nói ba thứ tiếng.
外语|wàiyǔ|ngoại ngữ|学外语要多练习。|Xué wàiyǔ yào duō liànxí.|Học ngoại ngữ phải luyện tập nhiều.
数学|shùxué|toán học|弟弟喜欢数学。|Dìdi xǐhuan shùxué.|Em trai thích môn toán.
历史|lìshǐ|lịch sử|我对中国历史感兴趣。|Wǒ duì Zhōngguó lìshǐ gǎn xìngqù.|Tôi có hứng thú với lịch sử Trung Quốc.
文化|wénhuà|văn hóa|我想了解中国文化。|Wǒ xiǎng liǎojiě Zhōngguó wénhuà.|Tôi muốn tìm hiểu văn hóa Trung Quốc.
班级|bānjí|lớp học|我们班级有三十个人。|Wǒmen bānjí yǒu sānshí ge rén.|Lớp chúng tôi có ba mươi người.
年级|niánjí|khối lớp, năm học|妹妹上三年级。|Mèimei shàng sān niánjí.|Em gái học lớp ba.
成绩|chéngjì|thành tích, điểm số|他的考试成绩很好。|Tā de kǎoshì chéngjì hěn hǎo.|Kết quả thi của anh ấy rất tốt.
水平|shuǐpíng|trình độ|我的汉语水平不高。|Wǒ de Hànyǔ shuǐpíng bù gāo.|Trình độ tiếng Trung của tôi không cao.
作业|zuòyè|bài tập về nhà|今天的作业很多。|Jīntiān de zuòyè hěn duō.|Bài tập hôm nay rất nhiều.
难题|nántí|vấn đề khó, bài khó|这是一个难题。|Zhè shì yí ge nántí.|Đây là một vấn đề khó.
方法|fāngfǎ|phương pháp|这个学习方法很好。|Zhège xuéxí fāngfǎ hěn hǎo.|Phương pháp học này rất tốt.
办法|bànfǎ|cách, biện pháp|我有一个好办法。|Wǒ yǒu yí ge hǎo bànfǎ.|Tôi có một cách hay.
名单|míngdān|danh sách (tên người)|名单上没有我的名字。|Míngdān shàng méiyǒu wǒ de míngzi.|Trong danh sách không có tên tôi.
机会|jīhuì|cơ hội|这是一个好机会。|Zhè shì yí ge hǎo jīhuì.|Đây là một cơ hội tốt.
关系|guānxì|quan hệ|我跟同事的关系很好。|Wǒ gēn tóngshì de guānxì hěn hǎo.|Quan hệ của tôi với đồng nghiệp rất tốt.
会议|huìyì|cuộc họp, hội nghị|会议几点开始？|Huìyì jǐ diǎn kāishǐ?|Cuộc họp mấy giờ bắt đầu?
网站|wǎngzhàn|trang web|这个网站很有用。|Zhège wǎngzhàn hěn yǒuyòng.|Trang web này rất hữu ích.
邮件|yóujiàn|thư điện tử, bưu kiện|我收到你的邮件了。|Wǒ shōudào nǐ de yóujiàn le.|Tôi nhận được thư của bạn rồi.
邮箱|yóuxiāng|hộp thư|你的邮箱是什么？|Nǐ de yóuxiāng shì shénme?|Địa chỉ hộp thư của bạn là gì?
放学|fàngxué|tan học|我们下午五点放学。|Wǒmen xiàwǔ wǔ diǎn fàngxué.|Chúng tôi tan học lúc năm giờ chiều.
放假|fàngjià|được nghỉ, nghỉ lễ|我们明天放假。|Wǒmen míngtiān fàngjià.|Ngày mai chúng tôi được nghỉ.
请假|qǐngjià|xin nghỉ|我今天想请假。|Wǒ jīntiān xiǎng qǐngjià.|Hôm nay tôi muốn xin nghỉ.
休假|xiūjià|nghỉ phép|经理休假了。|Jīnglǐ xiūjià le.|Giám đốc nghỉ phép rồi.
迟到|chídào|đến muộn|对不起，我迟到了。|Duìbuqǐ, wǒ chídào le.|Xin lỗi, tôi đến muộn.
开会|kāihuì|họp|我们下午三点开会。|Wǒmen xiàwǔ sān diǎn kāihuì.|Chúng tôi họp lúc ba giờ chiều.
留学|liúxué|du học|我想去中国留学。|Wǒ xiǎng qù Zhōngguó liúxué.|Tôi muốn đi du học Trung Quốc.
复习|fùxí|ôn tập|考试以前要复习。|Kǎoshì yǐqián yào fùxí.|Trước khi thi phải ôn tập.
练习|liànxí|luyện tập; bài luyện tập|我每天练习写汉字。|Wǒ měi tiān liànxí xiě Hànzì.|Ngày nào tôi cũng luyện viết chữ Hán.
练|liàn|luyện|我想练口语。|Wǒ xiǎng liàn kǒuyǔ.|Tôi muốn luyện nói.
得分|défēn|ghi điểm; điểm số|他又得分了！|Tā yòu défēn le!|Anh ấy lại ghi điểm rồi!
`,
  'Sức khỏe & sinh hoạt': `
生活|shēnghuó|cuộc sống; sống|我喜欢这里的生活。|Wǒ xǐhuan zhèlǐ de shēnghuó.|Tôi thích cuộc sống ở đây.
健康|jiànkāng|khỏe mạnh; sức khỏe|爷爷的身体很健康。|Yéye de shēntǐ hěn jiànkāng.|Ông nội rất khỏe mạnh.
习惯|xíguàn|thói quen; quen|早睡是好习惯。|Zǎo shuì shì hǎo xíguàn.|Ngủ sớm là thói quen tốt.
感冒|gǎnmào|cảm lạnh, bị cảm|我感冒了，想休息。|Wǒ gǎnmào le, xiǎng xiūxi.|Tôi bị cảm, muốn nghỉ ngơi.
发烧|fāshāo|sốt|孩子发烧了。|Háizi fāshāo le.|Đứa bé bị sốt rồi.
检查|jiǎnchá|kiểm tra, khám|医生给他检查身体。|Yīshēng gěi tā jiǎnchá shēntǐ.|Bác sĩ khám sức khỏe cho anh ấy.
住院|zhùyuàn|nằm viện|奶奶住院了。|Nǎinai zhùyuàn le.|Bà nằm viện rồi.
出院|chūyuàn|ra viện|他明天可以出院。|Tā míngtiān kěyǐ chūyuàn.|Ngày mai anh ấy có thể ra viện.
锻炼|duànliàn|rèn luyện, tập thể dục|爸爸每天早上锻炼。|Bàba měi tiān zǎoshang duànliàn.|Sáng nào bố cũng tập thể dục.
洗澡|xǐzǎo|tắm|他正在洗澡。|Tā zhèngzài xǐzǎo.|Anh ấy đang tắm.
刷|shuā|chải, đánh (răng), quẹt (thẻ)|睡觉以前要刷牙。|Shuìjiào yǐqián yào shuā yá.|Trước khi ngủ phải đánh răng.
打扫|dǎsǎo|dọn dẹp, quét dọn|周末我打扫房间。|Zhōumò wǒ dǎsǎo fángjiān.|Cuối tuần tôi dọn phòng.
扫|sǎo|quét|爸爸在扫地。|Bàba zài sǎo dì.|Bố đang quét nhà.
搬|bān|chuyển, bê|请帮我搬一下桌子。|Qǐng bāng wǒ bān yíxià zhuōzi.|Giúp tôi bê cái bàn một chút.
搬家|bānjiā|chuyển nhà|我们下个月搬家。|Wǒmen xià ge yuè bānjiā.|Tháng sau chúng tôi chuyển nhà.
结婚|jiéhūn|kết hôn|他们明年结婚。|Tāmen míngnián jiéhūn.|Năm sau họ kết hôn.
出生|chūshēng|sinh ra|我是在南方出生的。|Wǒ shì zài nánfāng chūshēng de.|Tôi sinh ra ở miền nam.
过节|guòjié|ăn tết, đón lễ|我们一起过节吧。|Wǒmen yìqǐ guòjié ba.|Chúng ta cùng đón lễ nhé.
做客|zuòkè|làm khách, đến chơi nhà|欢迎你来我家做客。|Huānyíng nǐ lái wǒ jiā zuòkè.|Mời bạn đến nhà tôi chơi.
生气|shēngqì|tức giận|妈妈生气了。|Māma shēngqì le.|Mẹ giận rồi.
着急|zháojí|sốt ruột, lo lắng|别着急，还有时间。|Bié zháojí, hái yǒu shíjiān.|Đừng sốt ruột, vẫn còn thời gian.
担心|dānxīn|lo lắng|别担心，我没事。|Bié dānxīn, wǒ méishì.|Đừng lo, tôi không sao.
放心|fàngxīn|yên tâm|你放心吧。|Nǐ fàngxīn ba.|Bạn yên tâm đi.
害怕|hàipà|sợ hãi|我害怕狗。|Wǒ hàipà gǒu.|Tôi sợ chó.
怕|pà|sợ|她怕冷。|Tā pà lěng.|Cô ấy sợ lạnh.
哭|kū|khóc|孩子为什么哭？|Háizi wèi shénme kū?|Sao đứa bé khóc?
照顾|zhàogù|chăm sóc|她在家照顾孩子。|Tā zài jiā zhàogù háizi.|Cô ấy ở nhà chăm con.
关心|guānxīn|quan tâm|谢谢你的关心。|Xièxie nǐ de guānxīn.|Cảm ơn bạn đã quan tâm.
养|yǎng|nuôi|我想养一只猫。|Wǒ xiǎng yǎng yì zhī māo.|Tôi muốn nuôi một con mèo.
`,
  'Động từ': `
办|bàn|làm, giải quyết|这件事我来办。|Zhè jiàn shì wǒ lái bàn.|Việc này để tôi làm.
变|biàn|thay đổi|天气变冷了。|Tiānqì biàn lěng le.|Trời trở lạnh rồi.
变成|biànchéng|biến thành|水变成了冰。|Shuǐ biànchéng le bīng.|Nước biến thành băng.
变化|biànhuà|thay đổi, sự thay đổi|这里变化很大。|Zhèlǐ biànhuà hěn dà.|Nơi này thay đổi rất nhiều.
比较|bǐjiào|so sánh; tương đối, khá|这个比较便宜。|Zhège bǐjiào piányi.|Cái này khá rẻ.
不见|bújiàn|không thấy, biến mất|我的手机不见了。|Wǒ de shǒujī bújiàn le.|Điện thoại của tôi biến mất rồi.
参加|cānjiā|tham gia|我想参加这个比赛。|Wǒ xiǎng cānjiā zhège bǐsài.|Tôi muốn tham gia cuộc thi này.
查|chá|tra, kiểm tra|我查一下词典。|Wǒ chá yíxià cídiǎn.|Tôi tra từ điển một chút.
打算|dǎsuàn|dự định|你周末打算做什么？|Nǐ zhōumò dǎsuàn zuò shénme?|Cuối tuần bạn định làm gì?
带|dài|mang theo, dẫn|别忘了带护照。|Bié wàng le dài hùzhào.|Đừng quên mang hộ chiếu.
得到|dédào|được, nhận được|他得到了一个好机会。|Tā dédào le yí ge hǎo jīhuì.|Anh ấy có được một cơ hội tốt.
丢|diū|mất, vứt|我的伞丢了。|Wǒ de sǎn diū le.|Tôi mất ô rồi.
懂得|dǒngde|hiểu, biết|他懂得关心别人。|Tā dǒngde guānxīn biérén.|Anh ấy biết quan tâm người khác.
对话|duìhuà|đối thoại, hội thoại|我们用汉语对话。|Wǒmen yòng Hànyǔ duìhuà.|Chúng tôi nói chuyện bằng tiếng Trung.
发|fā|gửi, phát|我给你发邮件。|Wǒ gěi nǐ fā yóujiàn.|Tôi gửi thư điện tử cho bạn.
发生|fāshēng|xảy ra|发生了什么事？|Fāshēng le shénme shì?|Đã xảy ra chuyện gì?
发现|fāxiàn|phát hiện|我发现他没来。|Wǒ fāxiàn tā méi lái.|Tôi phát hiện anh ấy không đến.
发展|fāzhǎn|phát triển|这个城市发展很快。|Zhège chéngshì fāzhǎn hěn kuài.|Thành phố này phát triển rất nhanh.
放|fàng|đặt, để; thả|书放在桌子上。|Shū fàng zài zhuōzi shàng.|Sách để trên bàn.
分开|fēnkāi|tách ra, chia tay|他们分开了。|Tāmen fēnkāi le.|Họ chia tay rồi.
服务|fúwù|phục vụ|这家店的服务很好。|Zhè jiā diàn de fúwù hěn hǎo.|Quán này phục vụ rất tốt.
干|gàn|làm (việc)|你在干什么？|Nǐ zài gàn shénme?|Bạn đang làm gì đấy?
感到|gǎndào|cảm thấy|我感到很高兴。|Wǒ gǎndào hěn gāoxìng.|Tôi cảm thấy rất vui.
感兴趣|gǎn xìngqù|có hứng thú, quan tâm|我对音乐感兴趣。|Wǒ duì yīnyuè gǎn xìngqù.|Tôi có hứng thú với âm nhạc.
关|guān|đóng, tắt|请关门。|Qǐng guān mén.|Hãy đóng cửa lại.
关机|guānjī|tắt máy|他的手机关机了。|Tā de shǒujī guānjī le.|Điện thoại anh ấy tắt máy rồi.
开机|kāijī|bật máy, mở máy|我的电脑不能开机。|Wǒ de diànnǎo bù néng kāijī.|Máy tính của tôi không bật được.
关注|guānzhù|theo dõi, chú ý|很多人关注这个新闻。|Hěn duō rén guānzhù zhège xīnwén.|Nhiều người theo dõi tin này.
欢迎|huānyíng|hoan nghênh, chào mừng|欢迎来北京！|Huānyíng lái Běijīng!|Chào mừng đến Bắc Kinh!
换|huàn|đổi, thay|我想换一个房间。|Wǒ xiǎng huàn yí ge fángjiān.|Tôi muốn đổi phòng.
回答|huídá|trả lời|请回答我的问题。|Qǐng huídá wǒ de wèntí.|Hãy trả lời câu hỏi của tôi.
记|jì|nhớ, ghi lại|这个字很难记。|Zhège zì hěn nán jì.|Chữ này rất khó nhớ.
加|jiā|thêm, cộng|三加五是八。|Sān jiā wǔ shì bā.|Ba cộng năm là tám.
坚持|jiānchí|kiên trì|学汉语要坚持。|Xué Hànyǔ yào jiānchí.|Học tiếng Trung phải kiên trì.
见面|jiànmiàn|gặp mặt|我们明天见面吧。|Wǒmen míngtiān jiànmiàn ba.|Ngày mai chúng ta gặp nhau nhé.
讲|jiǎng|nói, kể, giảng|妈妈给孩子讲故事。|Māma gěi háizi jiǎng gùshi.|Mẹ kể chuyện cho con.
接|jiē|đón, nhận, nghe (điện thoại)|我去机场接朋友。|Wǒ qù jīchǎng jiē péngyou.|Tôi ra sân bay đón bạn.
结束|jiéshù|kết thúc|电影几点结束？|Diànyǐng jǐ diǎn jiéshù?|Phim mấy giờ kết thúc?
解决|jiějué|giải quyết|问题解决了。|Wèntí jiějué le.|Vấn đề đã được giải quyết.
借|jiè|mượn, cho mượn|我想借一本书。|Wǒ xiǎng jiè yì běn shū.|Tôi muốn mượn một quyển sách.
经过|jīngguò|đi qua, trải qua|这路车经过学校。|Zhè lù chē jīngguò xuéxiào.|Tuyến xe này đi qua trường.
决定|juédìng|quyết định|我决定明天去。|Wǒ juédìng míngtiān qù.|Tôi quyết định ngày mai đi.
看来|kànlái|xem ra|看来要下雨了。|Kànlái yào xià yǔ le.|Xem ra sắp mưa rồi.
来自|láizì|đến từ|他来自南方。|Tā láizì nánfāng.|Anh ấy đến từ miền nam.
离开|líkāi|rời khỏi|他昨天离开了北京。|Tā zuótiān líkāi le Běijīng.|Hôm qua anh ấy rời Bắc Kinh.
聊|liáo|trò chuyện, tán gẫu|我们聊了很久。|Wǒmen liáo le hěn jiǔ.|Chúng tôi nói chuyện rất lâu.
聊天儿|liáotiānr|nói chuyện phiếm, tán gẫu|他们在聊天儿。|Tāmen zài liáotiānr.|Họ đang nói chuyện phiếm.
了解|liǎojiě|hiểu rõ, tìm hiểu|我很了解他。|Wǒ hěn liǎojiě tā.|Tôi rất hiểu anh ấy.
努力|nǔlì|cố gắng, chăm chỉ|他学习很努力。|Tā xuéxí hěn nǔlì.|Anh ấy học rất chăm chỉ.
爬|pá|leo, bò|周末我们去爬山。|Zhōumò wǒmen qù pá shān.|Cuối tuần chúng tôi đi leo núi.
拍照|pāizhào|chụp ảnh|这里可以拍照吗？|Zhèlǐ kěyǐ pāizhào ma?|Ở đây được chụp ảnh không?
照相|zhàoxiàng|chụp ảnh, chụp hình|请帮我们照相。|Qǐng bāng wǒmen zhàoxiàng.|Xin chụp ảnh giúp chúng tôi.
照|zhào|soi, chiếu; chụp|太阳照在他的脸上。|Tàiyáng zhào zài tā de liǎn shàng.|Nắng chiếu lên mặt anh ấy.
起|qǐ|dậy, nổi lên|你怎么起得这么早？|Nǐ zěnme qǐ de zhème zǎo?|Sao bạn dậy sớm thế?
认得|rènde|nhận ra, quen biết|你还认得我吗？|Nǐ hái rènde wǒ ma?|Bạn còn nhận ra tôi không?
认为|rènwéi|cho rằng, nhận định|我认为他是对的。|Wǒ rènwéi tā shì duì de.|Tôi cho rằng anh ấy đúng.
以为|yǐwéi|tưởng là|我以为你不来了。|Wǒ yǐwéi nǐ bù lái le.|Tôi tưởng bạn không đến nữa.
试|shì|thử|我可以试试这件衣服吗？|Wǒ kěyǐ shìshi zhè jiàn yīfu ma?|Tôi thử bộ quần áo này được không?
收|shōu|nhận, thu|他没收我的钱。|Tā méi shōu wǒ de qián.|Anh ấy không nhận tiền của tôi.
收到|shōudào|nhận được|我收到了你的礼物。|Wǒ shōudào le nǐ de lǐwù.|Tôi đã nhận được quà của bạn.
受|shòu|chịu, nhận|这个老师很受欢迎。|Zhège lǎoshī hěn shòu huānyíng.|Thầy giáo này rất được yêu thích.
受到|shòudào|nhận được, bị (ảnh hưởng)|他受到了大家的欢迎。|Tā shòudào le dàjiā de huānyíng.|Anh ấy được mọi người chào đón.
提高|tígāo|nâng cao|我想提高汉语水平。|Wǒ xiǎng tígāo Hànyǔ shuǐpíng.|Tôi muốn nâng cao trình độ tiếng Trung.
跳|tiào|nhảy|他跳得很高。|Tā tiào de hěn gāo.|Anh ấy nhảy rất cao.
听说|tīngshuō|nghe nói|听说你要结婚了。|Tīngshuō nǐ yào jiéhūn le.|Nghe nói bạn sắp kết hôn.
同意|tóngyì|đồng ý|爸爸同意了。|Bàba tóngyì le.|Bố đồng ý rồi.
完成|wánchéng|hoàn thành|我完成作业了。|Wǒ wánchéng zuòyè le.|Tôi làm xong bài tập rồi.
忘记|wàngjì|quên|我忘记了他的名字。|Wǒ wàngjì le tā de míngzi.|Tôi quên tên anh ấy rồi.
喜爱|xǐ'ài|yêu thích, mến|大家都喜爱大熊猫。|Dàjiā dōu xǐ'ài dàxióngmāo.|Mọi người đều yêu thích gấu trúc.
相信|xiāngxìn|tin, tin tưởng|我相信你。|Wǒ xiāngxìn nǐ.|Tôi tin bạn.
像|xiàng|giống|她很像妈妈。|Tā hěn xiàng māma.|Cô ấy rất giống mẹ.
好像|hǎoxiàng|hình như, giống như|他好像生病了。|Tā hǎoxiàng shēngbìng le.|Hình như anh ấy bị ốm.
小心|xiǎoxīn|cẩn thận|小心，车来了！|Xiǎoxīn, chē lái le!|Cẩn thận, xe đến kìa!
行|xíng|được, ổn; đi|明天去，行吗？|Míngtiān qù, xíng ma?|Ngày mai đi, được không?
不行|bùxíng|không được|今天不行，我很忙。|Jīntiān bùxíng, wǒ hěn máng.|Hôm nay không được, tôi rất bận.
需要|xūyào|cần|我需要你的帮助。|Wǒ xūyào nǐ de bāngzhù.|Tôi cần sự giúp đỡ của bạn.
帮助|bāngzhù|giúp đỡ|谢谢你帮助我。|Xièxie nǐ bāngzhù wǒ.|Cảm ơn bạn đã giúp tôi.
选|xuǎn|chọn|你选哪个颜色？|Nǐ xuǎn nǎge yánsè?|Bạn chọn màu nào?
选择|xuǎnzé|lựa chọn|这是你的选择。|Zhè shì nǐ de xuǎnzé.|Đây là lựa chọn của bạn.
要求|yāoqiú|yêu cầu|老师要求我们写作业。|Lǎoshī yāoqiú wǒmen xiě zuòyè.|Thầy giáo yêu cầu chúng tôi làm bài tập.
影响|yǐngxiǎng|ảnh hưởng|别影响他学习。|Bié yǐngxiǎng tā xuéxí.|Đừng ảnh hưởng đến việc học của cậu ấy.
用|yòng|dùng|我可以用你的笔吗？|Wǒ kěyǐ yòng nǐ de bǐ ma?|Tôi dùng bút của bạn được không?
有关|yǒuguān|có liên quan|这件事跟我有关。|Zhè jiàn shì gēn wǒ yǒuguān.|Việc này có liên quan đến tôi.
遇到|yùdào|gặp phải, bắt gặp|我遇到了一个问题。|Wǒ yùdào le yí ge wèntí.|Tôi gặp phải một vấn đề.
遇见|yùjiàn|gặp (tình cờ)|我在路上遇见了老师。|Wǒ zài lùshang yùjiàn le lǎoshī.|Tôi tình cờ gặp thầy giáo trên đường.
愿意|yuànyì|bằng lòng, sẵn lòng|你愿意帮我吗？|Nǐ yuànyì bāng wǒ ma?|Bạn có sẵn lòng giúp tôi không?
注意|zhùyì|chú ý|请注意安全。|Qǐng zhùyì ānquán.|Xin chú ý an toàn.
`,
  'Sở thích & giải trí': `
兴趣|xìngqù|hứng thú, sở thích|我的兴趣是画画儿。|Wǒ de xìngqù shì huà huàr.|Sở thích của tôi là vẽ tranh.
音乐|yīnyuè|âm nhạc|我喜欢听音乐。|Wǒ xǐhuan tīng yīnyuè.|Tôi thích nghe nhạc.
声音|shēngyīn|âm thanh, giọng|她的声音很好听。|Tā de shēngyīn hěn hǎotīng.|Giọng cô ấy rất hay.
故事|gùshi|câu chuyện|这个故事很有意思。|Zhège gùshi hěn yǒu yìsi.|Câu chuyện này rất thú vị.
节目|jiémù|chương trình, tiết mục|你喜欢看什么节目？|Nǐ xǐhuan kàn shénme jiémù?|Bạn thích xem chương trình gì?
新闻|xīnwén|tin tức|爸爸每天看新闻。|Bàba měi tiān kàn xīnwén.|Ngày nào bố cũng xem tin tức.
报纸|bàozhǐ|báo giấy|爸爸在看报纸。|Bàba zài kàn bàozhǐ.|Bố đang đọc báo.
表演|biǎoyǎn|biểu diễn|他们表演得很好。|Tāmen biǎoyǎn de hěn hǎo.|Họ biểu diễn rất hay.
晚会|wǎnhuì|dạ hội, liên hoan buổi tối|晚会七点开始。|Wǎnhuì qī diǎn kāishǐ.|Dạ hội bắt đầu lúc bảy giờ.
游戏|yóuxì|trò chơi|弟弟在玩儿游戏。|Dìdi zài wánr yóuxì.|Em trai đang chơi trò chơi.
比赛|bǐsài|cuộc thi, trận đấu|今天有足球比赛。|Jīntiān yǒu zúqiú bǐsài.|Hôm nay có trận bóng đá.
体育|tǐyù|thể thao, thể dục|我最喜欢体育课。|Wǒ zuì xǐhuan tǐyù kè.|Tôi thích giờ thể dục nhất.
网球|wǎngqiú|quần vợt|你会打网球吗？|Nǐ huì dǎ wǎngqiú ma?|Bạn biết chơi quần vợt không?
羽毛球|yǔmáoqiú|cầu lông|我们常常打羽毛球。|Wǒmen chángcháng dǎ yǔmáoqiú.|Chúng tôi thường chơi cầu lông.
运动会|yùndònghuì|đại hội thể thao|学校明天开运动会。|Xuéxiào míngtiān kāi yùndònghuì.|Ngày mai trường tổ chức đại hội thể thao.
`,
  'Tính từ': `
矮|ǎi|thấp, lùn|弟弟比我矮。|Dìdi bǐ wǒ ǎi.|Em trai thấp hơn tôi.
胖|pàng|béo|这只猫很胖。|Zhè zhī māo hěn pàng.|Con mèo này rất béo.
瘦|shòu|gầy|你最近瘦了。|Nǐ zuìjìn shòu le.|Dạo này bạn gầy đi.
短|duǎn|ngắn|她的头发很短。|Tā de tóufa hěn duǎn.|Tóc cô ấy rất ngắn.
老|lǎo|già, cũ|爷爷老了。|Yéye lǎo le.|Ông nội già rồi.
年轻|niánqīng|trẻ|我们的老师很年轻。|Wǒmen de lǎoshī hěn niánqīng.|Giáo viên của chúng tôi rất trẻ.
旧|jiù|cũ (đồ vật)|这辆车很旧。|Zhè liàng chē hěn jiù.|Chiếc xe này rất cũ.
安静|ānjìng|yên tĩnh|图书馆里很安静。|Túshūguǎn lǐ hěn ānjìng.|Trong thư viện rất yên tĩnh.
安全|ānquán|an toàn|坐高铁很安全。|Zuò gāotiě hěn ānquán.|Đi tàu cao tốc rất an toàn.
聪明|cōngmíng|thông minh|这个孩子真聪明。|Zhège háizi zhēn cōngmíng.|Đứa bé này thông minh thật.
可爱|kě'ài|đáng yêu|你的狗真可爱。|Nǐ de gǒu zhēn kě'ài.|Con chó của bạn đáng yêu thật.
热情|rèqíng|nhiệt tình|他对朋友很热情。|Tā duì péngyou hěn rèqíng.|Anh ấy rất nhiệt tình với bạn bè.
认真|rènzhēn|nghiêm túc, chăm chú|她学习很认真。|Tā xuéxí hěn rènzhēn.|Cô ấy học rất nghiêm túc.
开心|kāixīn|vui vẻ|今天我很开心。|Jīntiān wǒ hěn kāixīn.|Hôm nay tôi rất vui.
难过|nánguò|buồn|别难过了。|Bié nánguò le.|Đừng buồn nữa.
满意|mǎnyì|hài lòng|我对这个房间很满意。|Wǒ duì zhège fángjiān hěn mǎnyì.|Tôi rất hài lòng với căn phòng này.
难|nán|khó|汉语难吗？|Hànyǔ nán ma?|Tiếng Trung có khó không?
容易|róngyì|dễ|这个问题很容易。|Zhège wèntí hěn róngyì.|Câu hỏi này rất dễ.
简单|jiǎndān|đơn giản|这个菜做起来很简单。|Zhège cài zuò qǐlái hěn jiǎndān.|Món này làm rất đơn giản.
难看|nánkàn|xấu, khó coi|这件衣服真难看。|Zhè jiàn yīfu zhēn nánkàn.|Bộ quần áo này xấu thật.
难听|nántīng|khó nghe, chối tai|这个声音很难听。|Zhège shēngyīn hěn nántīng.|Âm thanh này rất khó nghe.
干净|gānjìng|sạch sẽ|房间打扫得很干净。|Fángjiān dǎsǎo de hěn gānjìng.|Phòng được dọn rất sạch sẽ.
脏|zāng|bẩn|你的鞋脏了。|Nǐ de xié zāng le.|Giày của bạn bẩn rồi.
清楚|qīngchu|rõ ràng|我看不清楚。|Wǒ kàn bu qīngchu.|Tôi nhìn không rõ.
明白|míngbai|hiểu, rõ|我明白你的意思。|Wǒ míngbai nǐ de yìsi.|Tôi hiểu ý bạn.
方便|fāngbiàn|tiện lợi|坐地铁很方便。|Zuò dìtiě hěn fāngbiàn.|Đi tàu điện ngầm rất tiện.
重要|zhòngyào|quan trọng|身体最重要。|Shēntǐ zuì zhòngyào.|Sức khỏe là quan trọng nhất.
主要|zhǔyào|chủ yếu|这是主要的问题。|Zhè shì zhǔyào de wèntí.|Đây là vấn đề chủ yếu.
有名|yǒumíng|nổi tiếng|这家饭店很有名。|Zhè jiā fàndiàn hěn yǒumíng.|Nhà hàng này rất nổi tiếng.
有用|yǒuyòng|hữu ích|这本书很有用。|Zhè běn shū hěn yǒuyòng.|Quyển sách này rất hữu ích.
常见|cháng jiàn|thường thấy, phổ biến|这种花很常见。|Zhè zhǒng huā hěn cháng jiàn.|Loại hoa này rất phổ biến.
常用|cháng yòng|thường dùng|这是常用的汉字。|Zhè shì cháng yòng de Hànzì.|Đây là chữ Hán thường dùng.
合适|héshì|phù hợp|这双鞋很合适。|Zhè shuāng xié hěn héshì.|Đôi giày này rất vừa.
奇怪|qíguài|kỳ lạ|真奇怪，门怎么开着？|Zhēn qíguài, mén zěnme kāi zhe?|Lạ thật, sao cửa lại mở?
特别|tèbié|đặc biệt|这个菜特别好吃。|Zhège cài tèbié hǎochī.|Món này đặc biệt ngon.
一般|yìbān|bình thường, thông thường|这个电影很一般。|Zhège diànyǐng hěn yìbān.|Bộ phim này rất bình thường.
一样|yíyàng|giống nhau|我们的手机一样。|Wǒmen de shǒujī yíyàng.|Điện thoại của chúng ta giống nhau.
不同|bù tóng|khác nhau|这两个字不同。|Zhè liǎng ge zì bù tóng.|Hai chữ này khác nhau.
突然|tūrán|đột nhiên|突然下雨了。|Tūrán xià yǔ le.|Trời đột nhiên mưa.
急|jí|gấp, vội|这件事很急。|Zhè jiàn shì hěn jí.|Việc này rất gấp.
久|jiǔ|lâu|你等了多久？|Nǐ děng le duō jiǔ?|Bạn đợi bao lâu rồi?
好久|hǎojiǔ|rất lâu|好久不见！|Hǎojiǔ bú jiàn!|Lâu rồi không gặp!
不久|bùjiǔ|không lâu|他来中国不久。|Tā lái Zhōngguó bùjiǔ.|Anh ấy đến Trung Quốc chưa lâu.
差|chà|kém; thiếu|现在差五分八点。|Xiànzài chà wǔ fēn bā diǎn.|Bây giờ là tám giờ kém năm.
凉快|liángkuai|mát mẻ|今天很凉快。|Jīntiān hěn liángkuai.|Hôm nay rất mát mẻ.
蓝|lán|màu xanh lam, xanh da trời|今天的天很蓝。|Jīntiān de tiān hěn lán.|Trời hôm nay rất xanh.
黄色|huángsè|màu vàng|她喜欢黄色的花。|Tā xǐhuan huángsè de huā.|Cô ấy thích hoa màu vàng.
`,
  'Từ hỏi & hư từ': `
把|bǎ|trợ từ đưa tân ngữ lên trước động từ; cái (ô, ghế)|请把门关上。|Qǐng bǎ mén guān shàng.|Hãy đóng cửa lại.
被|bèi|bị, được (câu bị động)|蛋糕被弟弟吃了。|Dàngāo bèi dìdi chī le.|Bánh bị em trai ăn mất rồi.
比如|bǐrú|ví dụ như|我喜欢运动，比如跑步。|Wǒ xǐhuan yùndòng, bǐrú pǎobù.|Tôi thích vận động, ví dụ như chạy bộ.
必须|bìxū|bắt buộc phải|你必须休息。|Nǐ bìxū xiūxi.|Bạn bắt buộc phải nghỉ ngơi.
别的|biéde|cái khác, khác|你还要别的吗？|Nǐ hái yào biéde ma?|Bạn còn cần gì khác không?
其他|qítā|những cái khác, còn lại|其他人都走了。|Qítā rén dōu zǒu le.|Những người khác đều đi rồi.
不但|búdàn|không những|她不但聪明，而且漂亮。|Tā búdàn cōngmíng, érqiě piàoliang.|Cô ấy không những thông minh mà còn xinh đẹp.
而且|érqiě|hơn nữa, mà còn|这儿很安静，而且很干净。|Zhèr hěn ānjìng, érqiě hěn gānjìng.|Ở đây rất yên tĩnh, hơn nữa rất sạch.
不用|búyòng|không cần|不用谢。|Búyòng xiè.|Không cần cảm ơn.
才|cái|mới (muộn, ít); vừa mới|他十点才起床。|Tā shí diǎn cái qǐchuáng.|Mười giờ anh ấy mới dậy.
差不多|chàbuduō|gần như, xấp xỉ|我们差不多高。|Wǒmen chàbuduō gāo.|Chúng tôi cao gần bằng nhau.
常|cháng|thường, hay|他常来我家。|Tā cháng lái wǒ jiā.|Anh ấy hay đến nhà tôi.
常常|chángcháng|thường xuyên|我常常给妈妈打电话。|Wǒ chángcháng gěi māma dǎ diànhuà.|Tôi thường xuyên gọi điện cho mẹ.
除了|chúle|ngoài… ra, trừ|除了他，大家都来了。|Chúle tā, dàjiā dōu lái le.|Trừ anh ấy ra, mọi người đều đến.
大概|dàgài|khoảng, có lẽ|大概要一个小时。|Dàgài yào yí ge xiǎoshí.|Khoảng cần một tiếng.
当然|dāngrán|đương nhiên|我当然愿意。|Wǒ dāngrán yuànyì.|Đương nhiên tôi bằng lòng.
到处|dàochù|khắp nơi|公园里到处都是人。|Gōngyuán lǐ dàochù dōu shì rén.|Trong công viên khắp nơi đều là người.
的话|dehuà|nếu (đứng cuối vế điều kiện)|下雨的话，我就不去。|Xià yǔ dehuà, wǒ jiù bú qù.|Nếu mưa thì tôi không đi.
该|gāi|nên, đến lượt, đến lúc|我该走了。|Wǒ gāi zǒu le.|Tôi phải đi rồi.
应该|yīnggāi|nên, chắc là|你应该多喝水。|Nǐ yīnggāi duō hē shuǐ.|Bạn nên uống nhiều nước.
刚|gāng|vừa mới|我刚到家。|Wǒ gāng dào jiā.|Tôi vừa về đến nhà.
刚刚|gānggāng|vừa mới, mới đây|电影刚刚开始。|Diànyǐng gānggāng kāishǐ.|Phim vừa mới bắt đầu.
根据|gēnjù|dựa theo, căn cứ|根据天气，我们明天出发。|Gēnjù tiānqì, wǒmen míngtiān chūfā.|Dựa theo thời tiết, ngày mai chúng ta xuất phát.
更|gèng|càng, hơn nữa|今天更冷了。|Jīntiān gèng lěng le.|Hôm nay còn lạnh hơn.
关于|guānyú|về (chủ đề)|这是关于历史的书。|Zhè shì guānyú lìshǐ de shū.|Đây là sách về lịch sử.
或|huò|hoặc|今天或明天都可以。|Jīntiān huò míngtiān dōu kěyǐ.|Hôm nay hoặc ngày mai đều được.
或者|huòzhě|hoặc là|我想喝茶或者咖啡。|Wǒ xiǎng hē chá huòzhě kāfēi.|Tôi muốn uống trà hoặc cà phê.
几乎|jīhū|hầu như, gần như|他几乎每天都来。|Tā jīhū měi tiān dōu lái.|Anh ấy hầu như ngày nào cũng đến.
极|jí|cực kỳ|这个菜好吃极了。|Zhège cài hǎochī jí le.|Món này ngon cực kỳ.
可|kě|nhưng (khẩu ngữ); có thể|我想去，可没时间。|Wǒ xiǎng qù, kě méi shíjiān.|Tôi muốn đi nhưng không có thời gian.
可是|kěshì|nhưng mà|衣服很好看，可是太贵了。|Yīfu hěn hǎokàn, kěshì tài guì le.|Quần áo rất đẹp nhưng đắt quá.
马上|mǎshàng|ngay lập tức|我马上来。|Wǒ mǎshàng lái.|Tôi đến ngay.
其实|qíshí|thực ra|其实我不喜欢咖啡。|Qíshí wǒ bù xǐhuan kāfēi.|Thực ra tôi không thích cà phê.
然后|ránhòu|sau đó, rồi|先吃饭，然后写作业。|Xiān chī fàn, ránhòu xiě zuòyè.|Ăn cơm trước, sau đó làm bài tập.
如果|rúguǒ|nếu|如果有时间，我就去。|Rúguǒ yǒu shíjiān, wǒ jiù qù.|Nếu có thời gian thì tôi đi.
挺|tǐng|khá, rất (khẩu ngữ)|这个地方挺好的。|Zhège dìfang tǐng hǎo de.|Chỗ này khá tốt đấy.
为|wèi|vì, cho|我们都为你高兴。|Wǒmen dōu wèi nǐ gāoxìng.|Chúng tôi đều vui cho bạn.
为了|wèile|để, vì (mục đích)|为了健康，他每天跑步。|Wèile jiànkāng, tā měi tiān pǎobù.|Để khỏe mạnh, ngày nào anh ấy cũng chạy bộ.
先|xiān|trước, trước tiên|你先走吧。|Nǐ xiān zǒu ba.|Bạn đi trước đi.
向|xiàng|hướng về, về phía|请向右走。|Qǐng xiàng yòu zǒu.|Hãy đi về bên phải.
一边|yìbiān|vừa… (vừa…)|他一边走一边听歌。|Tā yìbiān zǒu yìbiān tīng gē.|Anh ấy vừa đi vừa nghe nhạc.
一定|yídìng|nhất định, chắc chắn|我一定来。|Wǒ yídìng lái.|Tôi nhất định đến.
一共|yígòng|tổng cộng|一共多少钱？|Yígòng duōshao qián?|Tổng cộng bao nhiêu tiền?
一块儿|yíkuàir|cùng nhau (khẩu ngữ)|我们一块儿去吧。|Wǒmen yíkuàir qù ba.|Chúng ta cùng đi nhé.
一直|yìzhí|luôn luôn; đi thẳng|他一直在工作。|Tā yìzhí zài gōngzuò.|Anh ấy làm việc suốt.
又|yòu|lại (đã xảy ra); vừa… vừa…|他又迟到了。|Tā yòu chídào le.|Anh ấy lại đến muộn rồi.
越|yuè|càng|雨越下越大。|Yǔ yuè xià yuè dà.|Mưa càng lúc càng to.
怎么办|zěnme bàn|làm thế nào, làm sao đây|没有票怎么办？|Méiyǒu piào zěnme bàn?|Không có vé thì làm sao?
怎样|zěnyàng|như thế nào, thế nào|怎样学好汉语？|Zěnyàng xué hǎo Hànyǔ?|Làm thế nào để học tốt tiếng Trung?
直到|zhídào|cho đến khi|我等他，直到他来。|Wǒ děng tā, zhídào tā lái.|Tôi đợi anh ấy cho đến khi anh ấy đến.
只能|zhǐ néng|chỉ có thể|我只能等。|Wǒ zhǐ néng děng.|Tôi chỉ có thể đợi.
只是|zhǐshì|chỉ là|我没生病，只是有点儿累。|Wǒ méi shēngbìng, zhǐshì yǒudiǎnr lèi.|Tôi không ốm, chỉ là hơi mệt.
只要|zhǐyào|chỉ cần|只要你来，我就高兴。|Zhǐyào nǐ lái, wǒ jiù gāoxìng.|Chỉ cần bạn đến là tôi vui.
只有|zhǐyǒu|chỉ có|家里只有我一个人。|Jiā lǐ zhǐyǒu wǒ yí ge rén.|Ở nhà chỉ có một mình tôi.
终于|zhōngyú|cuối cùng cũng|我终于到家了。|Wǒ zhōngyú dào jiā le.|Cuối cùng tôi cũng về đến nhà.
总|zǒng|luôn, lúc nào cũng|他总说自己很忙。|Tā zǒng shuō zìjǐ hěn máng.|Anh ấy lúc nào cũng nói mình bận.
总是|zǒngshì|luôn luôn, lúc nào cũng|她总是很开心。|Tā zǒngshì hěn kāixīn.|Cô ấy lúc nào cũng vui vẻ.
最好|zuìhǎo|tốt nhất là|你最好早点儿来。|Nǐ zuìhǎo zǎodiǎnr lái.|Tốt nhất là bạn đến sớm một chút.
员|yuán|người làm nghề, thành viên (hậu tố)|哥哥是一名服务员。|Gēge shì yì míng fúwùyuán.|Anh trai là nhân viên phục vụ.
子|zi|hậu tố của danh từ|桌子和椅子都是新的。|Zhuōzi hé yǐzi dōu shì xīn de.|Bàn và ghế đều mới.
`
};
