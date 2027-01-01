// Từ trong game Vương Giả Vinh Diệu (王者荣耀, Honor of Kings): thuật ngữ, giao diện, cài đặt, tướng, trang bị, phép bổ trợ, chiêu của tướng. Định dạng giống words.js.
// Tên tướng, trang bị, phép bổ trợ, chiêu lấy từ trang chính thức pvp.qq.com (tháng 1/2027). Game có tướng mới thì chép thêm một dòng.
// Tên tướng ghi theo âm Hán Việt, tên trang bị và chiêu dịch theo nghĩa, không phải tên trong bản tiếng Việt của game.
// Trong câu ví dụ, pinyin của họ và tên viết liền để trò xếp câu không tách đôi tên.
// Tên chiêu bỏ dấu · ở giữa (真言·心经 ghi là 真言心经). Chiêu trùng tên ở nhiều tướng chỉ ghi một lần.
// Là cấp 7 trong lang.js, hiện nhãn "Game", không tính vào trình độ và mục tiêu HSK.
const TOPICS_GAME = {
  'Vai trò, đường đi': `
王者荣耀|Wángzhě Róngyào|Vương Giả Vinh Diệu (tên game)|我们一起玩王者荣耀吧。|Wǒmen yìqǐ wán Wángzhě Róngyào ba.|Chúng ta cùng chơi Vương Giả Vinh Diệu đi.
英雄|yīngxióng|tướng, anh hùng|你最喜欢哪个英雄？|Nǐ zuì xǐhuan nǎge yīngxióng?|Bạn thích tướng nào nhất?
战士|zhànshì|đấu sĩ, chiến sĩ|我们队没有战士。|Wǒmen duì méiyǒu zhànshì.|Đội chúng ta không có đấu sĩ.
法师|fǎshī|pháp sư|法师走中路。|Fǎshī zǒu zhōnglù.|Pháp sư đi đường giữa.
坦克|tǎnkè|tướng đỡ đòn, xe tăng|坦克站在前面。|Tǎnkè zhàn zài qiánmiàn.|Tướng đỡ đòn đứng ở phía trước.
刺客|cìkè|sát thủ, thích khách|刺客跑得很快。|Cìkè pǎo de hěn kuài.|Sát thủ chạy rất nhanh.
射手|shèshǒu|xạ thủ|我们要保护射手。|Wǒmen yào bǎohù shèshǒu.|Chúng ta phải bảo vệ xạ thủ.
辅助|fǔzhù|trợ thủ, hỗ trợ|这次我玩辅助。|Zhè cì wǒ wán fǔzhù.|Lần này tôi chơi trợ thủ.
打野|dǎyě|đi rừng, người đi rừng|谁会打野？|Shéi huì dǎyě?|Ai biết đi rừng?
对抗路|duìkànglù|đường đối kháng, đường đấu sĩ|我去对抗路。|Wǒ qù duìkànglù.|Tôi đi đường đối kháng.
中路|zhōnglù|đường giữa|中路没有人。|Zhōnglù méiyǒu rén.|Đường giữa không có ai.
发育路|fāyùlù|đường phát triển, đường xạ thủ|射手去发育路。|Shèshǒu qù fāyùlù.|Xạ thủ đi đường phát triển.
游走|yóuzǒu|đi lang thang giúp các đường|辅助要多游走。|Fǔzhù yào duō yóuzǒu.|Trợ thủ cần đi giúp các đường nhiều hơn.
`,
  'Bản đồ và chỉ số': `
王者峡谷|Wángzhě Xiágǔ|Hẻm Núi Vương Giả (bản đồ)|欢迎来到王者峡谷！|Huānyíng láidào Wángzhě Xiágǔ!|Chào mừng đến với Hẻm Núi Vương Giả!
小兵|xiǎobīng|lính|先打小兵。|Xiān dǎ xiǎobīng.|Đánh lính trước.
野怪|yěguài|quái rừng|他在打野怪。|Tā zài dǎ yěguài.|Anh ấy đang đánh quái rừng.
防御塔|fángyùtǎ|trụ phòng thủ|小心对面的防御塔！|Xiǎoxīn duìmiàn de fángyùtǎ!|Cẩn thận trụ của đối phương!
水晶|shuǐjīng|pha lê, nhà chính|我们的水晶还在。|Wǒmen de shuǐjīng hái zài.|Nhà chính của chúng ta vẫn còn.
草丛|cǎocóng|bụi cỏ|草丛里有人。|Cǎocóng lǐ yǒu rén.|Trong bụi cỏ có người.
野区|yěqū|khu rừng|他在我们的野区。|Tā zài wǒmen de yěqū.|Anh ta đang ở khu rừng của chúng ta.
河道|hédào|đường sông|他们都在河道。|Tāmen dōu zài hédào.|Họ đều ở đường sông.
泉水|quánshuǐ|suối hồi máu, nước suối|我在泉水等你。|Wǒ zài quánshuǐ děng nǐ.|Tôi đợi bạn ở suối hồi máu.
暴君|bàojūn|Bạo Quân (rồng đầu trận)|我们去打暴君吧。|Wǒmen qù dǎ bàojūn ba.|Chúng ta đi đánh Bạo Quân đi.
主宰|zhǔzǎi|Chúa Tể (rồng đẩy đường)|对面在打主宰。|Duìmiàn zài dǎ zhǔzǎi.|Đối phương đang đánh Chúa Tể.
风暴龙王|fēngbào lóngwáng|Long Vương Bão Tố|风暴龙王来了！|Fēngbào lóngwáng lái le!|Long Vương Bão Tố đến rồi!
技能|jìnéng|kỹ năng, chiêu|这个技能怎么用？|Zhège jìnéng zěnme yòng?|Chiêu này dùng thế nào?
大招|dàzhāo|chiêu cuối|我有大招了。|Wǒ yǒu dàzhāo le.|Tôi có chiêu cuối rồi.
被动|bèidòng|nội tại, bị động|他的被动很好。|Tā de bèidòng hěn hǎo.|Nội tại của anh ấy rất tốt.
冷却|lěngquè|hồi chiêu|我的技能在冷却。|Wǒ de jìnéng zài lěngquè.|Chiêu của tôi đang hồi.
装备|zhuāngbèi|trang bị|你买什么装备？|Nǐ mǎi shénme zhuāngbèi?|Bạn mua trang bị gì?
金币|jīnbì|vàng, xu vàng|我没有金币了。|Wǒ méiyǒu jīnbì le.|Tôi hết vàng rồi.
血量|xuèliàng|lượng máu|他的血量很少。|Tā de xuèliàng hěn shǎo.|Lượng máu của anh ta còn rất ít.
蓝量|lánliàng|năng lượng, mana|法师没有蓝量了。|Fǎshī méiyǒu lánliàng le.|Pháp sư hết mana rồi.
伤害|shānghài|sát thương, làm hại|这个英雄伤害很高。|Zhège yīngxióng shānghài hěn gāo.|Tướng này sát thương rất cao.
护盾|hùdùn|lá chắn|他有护盾，别打他。|Tā yǒu hùdùn, bié dǎ tā.|Anh ta có lá chắn, đừng đánh.
物理|wùlǐ|vật lý|射手买物理装备。|Shèshǒu mǎi wùlǐ zhuāngbèi.|Xạ thủ mua trang bị vật lý.
法术|fǎshù|phép thuật|妲己的法术伤害很高。|Dájǐ de fǎshù shānghài hěn gāo.|Sát thương phép của Đát Kỷ rất cao.
暴击|bàojī|chí mạng|这个装备有暴击。|Zhège zhuāngbèi yǒu bàojī.|Trang bị này có chí mạng.
`,
  'Kêu gọi trong trận': `
进攻|jìngōng|tấn công|我们开始进攻吧！|Wǒmen kāishǐ jìngōng ba!|Chúng ta bắt đầu tấn công đi!
撤退|chètuì|rút lui|人太多，快撤退！|Rén tài duō, kuài chètuì!|Đông người quá, mau rút lui!
集合|jíhé|tập hợp|大家来中路集合！|Dàjiā lái zhōnglù jíhé!|Mọi người tập hợp ở đường giữa!
推塔|tuītǎ|đẩy trụ, phá trụ|别打人，先推塔！|Bié dǎ rén, xiān tuītǎ!|Đừng đánh người, đẩy trụ trước!
守塔|shǒutǎ|thủ trụ|你在家守塔。|Nǐ zài jiā shǒutǎ.|Bạn ở nhà thủ trụ.
团战|tuánzhàn|giao tranh tổng|团战要一起打。|Tuánzhàn yào yìqǐ dǎ.|Giao tranh tổng phải đánh cùng nhau.
开团|kāituán|mở giao tranh|坦克快开团！|Tǎnkè kuài kāituán!|Đỡ đòn mau mở giao tranh!
支援|zhīyuán|chi viện, hỗ trợ đồng đội|我马上去支援你。|Wǒ mǎshàng qù zhīyuán nǐ.|Tôi đến chi viện cho bạn ngay.
埋伏|máifú|mai phục|我们在草丛埋伏。|Wǒmen zài cǎocóng máifú.|Chúng ta mai phục trong bụi cỏ.
抢龙|qiǎnglóng|cướp rồng|打野去抢龙了。|Dǎyě qù qiǎnglóng le.|Người đi rừng đi cướp rồng rồi.
回城|huíchéng|về thành, biến về|我没血了，先回城。|Wǒ méi xuè le, xiān huíchéng.|Tôi hết máu rồi, về thành trước đã.
复活|fùhuó|hồi sinh|等我复活再打。|Děng wǒ fùhuó zài dǎ.|Đợi tôi hồi sinh rồi hãy đánh.
击败|jībài|đánh bại, hạ gục|你击败了对面的法师。|Nǐ jībài le duìmiàn de fǎshī.|Bạn đã hạ gục pháp sư của đối phương.
第一滴血|dì yī dī xuè|chiến công đầu|他拿到了第一滴血。|Tā nádào le dì yī dī xuè.|Anh ấy lấy được chiến công đầu.
单杀|dānshā|hạ gục một mình|我单杀了他两次。|Wǒ dānshā le tā liǎng cì.|Tôi một mình hạ anh ta hai lần.
双杀|shuāngshā|hạ gục hai người liên tiếp|他又拿了双杀。|Tā yòu ná le shuāngshā.|Anh ấy lại hạ hai người liên tiếp.
五杀|wǔshā|hạ gục năm người liên tiếp|这是我的第一个五杀！|Zhè shì wǒ de dì yī ge wǔshā!|Đây là lần hạ năm đầu tiên của tôi!
团灭|tuánmiè|quét sạch cả đội|他们被团灭了！|Tāmen bèi tuánmiè le!|Họ bị quét sạch rồi!
超神|chāoshén|siêu thần|你今天超神了！|Nǐ jīntiān chāoshén le!|Hôm nay bạn siêu thần rồi!
稳住|wěnzhù|giữ vững|稳住，我们能赢！|Wěnzhù, wǒmen néng yíng!|Giữ vững, chúng ta có thể thắng!
逆风|nìfēng|bất lợi, ngược gió|我们逆风也能赢。|Wǒmen nìfēng yě néng yíng.|Bất lợi chúng ta vẫn có thể thắng.
`,
  'Xếp hạng, giao diện': `
排位赛|páiwèisài|trận xếp hạng|今晚打排位赛吗？|Jīnwǎn dǎ páiwèisài ma?|Tối nay đánh xếp hạng không?
匹配|pǐpèi|ghép trận|我们先打一场匹配。|Wǒmen xiān dǎ yì chǎng pǐpèi.|Chúng ta đánh một trận thường trước.
组队|zǔduì|lập đội|我想和你组队。|Wǒ xiǎng hé nǐ zǔduì.|Tôi muốn lập đội với bạn.
开黑|kāihēi|chơi cùng nhóm bạn|周末一起开黑吧！|Zhōumò yìqǐ kāihēi ba!|Cuối tuần cùng lập nhóm chơi nhé!
队友|duìyǒu|đồng đội|我的队友很厉害。|Wǒ de duìyǒu hěn lìhai.|Đồng đội của tôi rất giỏi.
对手|duìshǒu|đối thủ|这个对手不简单。|Zhège duìshǒu bù jiǎndān.|Đối thủ này không đơn giản.
皮肤|pífū|trang phục; da|这个皮肤真好看。|Zhège pífū zhēn hǎokàn.|Trang phục này đẹp thật.
铭文|míngwén|ngọc bổ trợ, minh văn|你用什么铭文？|Nǐ yòng shénme míngwén?|Bạn dùng ngọc bổ trợ gì?
段位|duànwèi|bậc hạng|你现在是什么段位？|Nǐ xiànzài shì shénme duànwèi?|Bây giờ bạn hạng gì?
青铜|qīngtóng|hạng Đồng, đồng thau|新手从青铜开始。|Xīnshǒu cóng qīngtóng kāishǐ.|Người mới bắt đầu từ hạng Đồng.
白银|báiyín|hạng Bạc, bạc trắng|我已经是白银了。|Wǒ yǐjīng shì báiyín le.|Tôi đã lên hạng Bạc rồi.
黄金|huángjīn|hạng Vàng, vàng ròng|他打到黄金了。|Tā dǎdào huángjīn le.|Anh ấy đánh lên hạng Vàng rồi.
铂金|bójīn|hạng Bạch Kim|铂金的对手很强。|Bójīn de duìshǒu hěn qiáng.|Đối thủ ở hạng Bạch Kim rất mạnh.
钻石|zuànshí|hạng Kim Cương, kim cương|我想打到钻石。|Wǒ xiǎng dǎdào zuànshí.|Tôi muốn đánh lên hạng Kim Cương.
星耀|xīngyào|hạng Tinh Diệu|我朋友是星耀。|Wǒ péngyou shì xīngyào.|Bạn tôi ở hạng Tinh Diệu.
最强王者|zuìqiáng wángzhě|Vương Giả Mạnh Nhất (hạng)|他是最强王者。|Tā shì zuìqiáng wángzhě.|Anh ấy ở hạng Vương Giả Mạnh Nhất.
荣耀王者|róngyào wángzhě|Vương Giả Vinh Quang (hạng)|荣耀王者有很多星星。|Róngyào wángzhě yǒu hěn duō xīngxing.|Hạng Vương Giả Vinh Quang có rất nhiều sao.
赛季|sàijì|mùa giải|新赛季开始了。|Xīn sàijì kāishǐ le.|Mùa giải mới bắt đầu rồi.
战队|zhànduì|chiến đội|欢迎来我们战队！|Huānyíng lái wǒmen zhànduì!|Chào mừng đến chiến đội của chúng tôi!
战绩|zhànjì|thành tích đấu|我看了你的战绩。|Wǒ kàn le nǐ de zhànjì.|Tôi xem thành tích đấu của bạn rồi.
胜利|shènglì|chiến thắng|胜利是我们的！|Shènglì shì wǒmen de!|Chiến thắng là của chúng ta!
失败|shībài|thất bại|失败了也没关系。|Shībài le yě méi guānxi.|Thất bại cũng không sao.
连胜|liánshèng|thắng liên tiếp|我们今天五连胜！|Wǒmen jīntiān wǔ liánshèng!|Hôm nay chúng ta thắng liền năm trận!
投降|tóuxiáng|đầu hàng|我们不投降！|Wǒmen bù tóuxiáng!|Chúng ta không đầu hàng!
挂机|guàjī|treo máy|请不要挂机。|Qǐng búyào guàjī.|Xin đừng treo máy.
举报|jǔbào|báo cáo, tố cáo|我要举报他。|Wǒ yào jǔbào tā.|Tôi sẽ báo cáo anh ta.
点赞|diǎnzàn|thích, khen|给队友点赞。|Gěi duìyǒu diǎnzàn.|Bấm khen đồng đội.
禁用|jìnyòng|cấm, không cho dùng|他们禁用了李白。|Tāmen jìnyòng le Lǐbái.|Họ đã cấm Lý Bạch.
新手|xīnshǒu|người mới chơi|我是新手，请多帮助。|Wǒ shì xīnshǒu, qǐng duō bāngzhù.|Tôi là người mới, mong giúp đỡ nhiều.
高手|gāoshǒu|cao thủ|你是高手，教教我吧。|Nǐ shì gāoshǒu, jiāojiao wǒ ba.|Bạn là cao thủ, dạy tôi với.
`,
  'Giao diện chính': `
大厅|dàtīng|sảnh chính|我在大厅等你。|Wǒ zài dàtīng děng nǐ.|Tôi đợi bạn ở sảnh chính.
背包|bēibāo|túi đồ, ba lô|你看看背包里有什么。|Nǐ kànkan bēibāo lǐ yǒu shénme.|Bạn xem trong túi đồ có gì.
商城|shāngchéng|cửa hàng (trong game)|商城里有新皮肤。|Shāngchéng lǐ yǒu xīn pífū.|Trong cửa hàng có trang phục mới.
备战|bèizhàn|chuẩn bị chiến đấu|上场前要先备战。|Shàngchǎng qián yào xiān bèizhàn.|Trước khi vào trận phải chuẩn bị trước.
铭文页|míngwényè|bảng ngọc|这个英雄用哪个铭文页？|Zhège yīngxióng yòng nǎge míngwényè?|Tướng này dùng bảng ngọc nào?
公会|gōnghuì|bang hội, công hội|我们公会有很多人。|Wǒmen gōnghuì yǒu hěn duō rén.|Bang hội của chúng tôi có rất nhiều người.
队长|duìzhǎng|đội trưởng|谁是队长？|Shéi shì duìzhǎng?|Ai là đội trưởng?
活动|huódòng|sự kiện, hoạt động|今天有新活动。|Jīntiān yǒu xīn huódòng.|Hôm nay có sự kiện mới.
任务|rènwu|nhiệm vụ|我做完今天的任务了。|Wǒ zuòwán jīntiān de rènwu le.|Tôi làm xong nhiệm vụ hôm nay rồi.
好友|hǎoyǒu|bạn bè (trong game)|我可以加你好友吗？|Wǒ kěyǐ jiā nǐ hǎoyǒu ma?|Tôi kết bạn với bạn được không?
聊天|liáotiān|trò chuyện|他们在队里聊天。|Tāmen zài duì lǐ liáotiān.|Họ đang trò chuyện trong đội.
频道|píndào|kênh|你在哪个频道说话？|Nǐ zài nǎge píndào shuōhuà?|Bạn đang nói ở kênh nào?
公告|gōnggào|thông báo chung|大家看一下公告。|Dàjiā kàn yíxià gōnggào.|Mọi người xem thông báo nhé.
客服|kèfú|chăm sóc khách hàng|有问题就找客服。|Yǒu wèntí jiù zhǎo kèfú.|Có vấn đề thì tìm chăm sóc khách hàng.
排行榜|páihángbǎng|bảng xếp hạng|他在排行榜第一。|Tā zài páihángbǎng dì yī.|Anh ấy đứng đầu bảng xếp hạng.
成就|chéngjiù|thành tựu|我有很多成就。|Wǒ yǒu hěn duō chéngjiù.|Tôi có rất nhiều thành tựu.
个人主页|gèrén zhǔyè|trang cá nhân|我看了你的个人主页。|Wǒ kàn le nǐ de gèrén zhǔyè.|Tôi xem trang cá nhân của bạn rồi.
头像|tóuxiàng|ảnh đại diện|你的头像真好看。|Nǐ de tóuxiàng zhēn hǎokàn.|Ảnh đại diện của bạn đẹp thật.
头像框|tóuxiàngkuàng|khung ảnh đại diện|这个头像框很漂亮。|Zhège tóuxiàngkuàng hěn piàoliang.|Khung ảnh đại diện này rất đẹp.
昵称|nìchēng|biệt danh, tên trong game|你的昵称是什么？|Nǐ de nìchēng shì shénme?|Tên trong game của bạn là gì?
改名卡|gǎimíngkǎ|thẻ đổi tên|我想买改名卡。|Wǒ xiǎng mǎi gǎimíngkǎ.|Tôi muốn mua thẻ đổi tên.
体验卡|tǐyànkǎ|thẻ dùng thử|这是三天的体验卡。|Zhè shì sān tiān de tǐyànkǎ.|Đây là thẻ dùng thử ba ngày.
双倍卡|shuāngbèikǎ|thẻ nhân đôi|打之前先用双倍卡。|Dǎ zhīqián xiān yòng shuāngbèikǎ.|Trước khi đánh thì dùng thẻ nhân đôi.
点券|diǎnquàn|điểm nạp, xu nạp|这个皮肤要多少点券？|Zhège pífū yào duōshao diǎnquàn?|Trang phục này cần bao nhiêu điểm nạp?
充值|chōngzhí|nạp tiền|我这个月没有充值。|Wǒ zhège yuè méiyǒu chōngzhí.|Tháng này tôi không nạp tiền.
购买|gòumǎi|mua sắm, mua vào|购买英雄要用金币。|Gòumǎi yīngxióng yào yòng jīnbì.|Mua tướng phải dùng vàng.
赠送|zèngsòng|tặng quà|我想赠送你一个皮肤。|Wǒ xiǎng zèngsòng nǐ yí ge pífū.|Tôi muốn tặng bạn một trang phục.
兑换|duìhuàn|đổi, quy đổi|碎片可以兑换英雄。|Suìpiàn kěyǐ duìhuàn yīngxióng.|Mảnh có thể đổi lấy tướng.
碎片|suìpiàn|mảnh, mảnh ghép|我还差两个碎片。|Wǒ hái chà liǎng ge suìpiàn.|Tôi còn thiếu hai mảnh.
礼包|lǐbāo|gói quà|打开礼包看看吧。|Dǎkāi lǐbāo kànkan ba.|Mở gói quà xem đi.
宝箱|bǎoxiāng|rương báu|我拿到了三个宝箱。|Wǒ nádào le sān ge bǎoxiāng.|Tôi lấy được ba rương báu.
抽奖|chōujiǎng|quay thưởng|今天可以免费抽奖。|Jīntiān kěyǐ miǎnfèi chōujiǎng.|Hôm nay được quay thưởng miễn phí.
奖励|jiǎnglì|phần thưởng|胜利就有奖励。|Shènglì jiù yǒu jiǎnglì.|Thắng thì có phần thưởng.
领取|lǐngqǔ|nhận (quà)|别忘了领取奖励。|Bié wàng le lǐngqǔ jiǎnglì.|Đừng quên nhận phần thưởng.
签到|qiāndào|điểm danh|我每天都签到。|Wǒ měi tiān dōu qiāndào.|Ngày nào tôi cũng điểm danh.
福利|fúlì|phúc lợi|新手有很多福利。|Xīnshǒu yǒu hěn duō fúlì.|Người mới có rất nhiều phúc lợi.
战令|zhànlìng|sổ sứ mệnh|你买战令了吗？|Nǐ mǎi zhànlìng le ma?|Bạn mua sổ sứ mệnh chưa?
贵族|guìzú|quý tộc, VIP|他是贵族八。|Tā shì guìzú bā.|Anh ấy là VIP 8.
限定|xiàndìng|giới hạn, bản giới hạn|这是限定皮肤。|Zhè shì xiàndìng pífū.|Đây là trang phục giới hạn.
熟练度|shúliàndù|độ thông thạo|我的李白熟练度很高。|Wǒ de Lǐbái shúliàndù hěn gāo.|Độ thông thạo Lý Bạch của tôi rất cao.
战力|zhànlì|lực chiến|你的战力是多少？|Nǐ de zhànlì shì duōshao?|Lực chiến của bạn là bao nhiêu?
信誉分|xìnyùfēn|điểm uy tín|挂机会少信誉分。|Guàjī huì shǎo xìnyùfēn.|Treo máy sẽ mất điểm uy tín.
亲密度|qīnmìdù|độ thân mật|我们的亲密度很高。|Wǒmen de qīnmìdù hěn gāo.|Độ thân mật của chúng tôi rất cao.
师徒|shītú|thầy trò, sư đồ|他们是师徒。|Tāmen shì shītú.|Họ là thầy trò.
恋人|liànrén|người yêu|他们在游戏里是恋人。|Tāmen zài yóuxì lǐ shì liànrén.|Trong game họ là người yêu.
闺蜜|guīmì|bạn thân (nữ)|我和闺蜜一起玩。|Wǒ hé guīmì yìqǐ wán.|Tôi chơi cùng bạn thân.
粉丝|fěnsī|người hâm mộ, người theo dõi|他有很多粉丝。|Tā yǒu hěn duō fěnsī.|Anh ấy có rất nhiều người theo dõi.
对战|duìzhàn|đối chiến, vào trận|开始对战吧！|Kāishǐ duìzhàn ba!|Bắt đầu vào trận đi!
巅峰赛|diānfēngsài|đấu trường đỉnh cao|高手都打巅峰赛。|Gāoshǒu dōu dǎ diānfēngsài.|Cao thủ đều chơi đấu trường đỉnh cao.
娱乐模式|yúlè móshì|chế độ giải trí|我们玩娱乐模式吧。|Wǒmen wán yúlè móshì ba.|Chúng ta chơi chế độ giải trí đi.
人机|rénjī|đấu với máy|新手可以先打人机。|Xīnshǒu kěyǐ xiān dǎ rénjī.|Người mới có thể đấu với máy trước.
训练营|xùnliànyíng|trại huấn luyện|我在训练营练习。|Wǒ zài xùnliànyíng liànxí.|Tôi luyện tập ở trại huấn luyện.
邀请|yāoqǐng|mời|他邀请我组队。|Tā yāoqǐng wǒ zǔduì.|Anh ấy mời tôi lập đội.
单排|dānpái|xếp hạng một mình|今天我单排。|Jīntiān wǒ dānpái.|Hôm nay tôi đánh xếp hạng một mình.
双排|shuāngpái|xếp hạng hai người|我们双排吧。|Wǒmen shuāngpái ba.|Chúng ta đánh xếp hạng đôi đi.
观战|guānzhàn|xem trận, theo dõi trận|我在观战，你打吧。|Wǒ zài guānzhàn, nǐ dǎ ba.|Tôi đang xem trận, bạn đánh đi.
回放|huífàng|xem lại, phát lại|我们看一下回放。|Wǒmen kàn yíxià huífàng.|Chúng ta xem lại trận nhé.
直播|zhíbō|phát trực tiếp|他晚上八点直播。|Tā wǎnshang bā diǎn zhíbō.|Tám giờ tối anh ấy phát trực tiếp.
赛事|sàishì|giải đấu|明天有大赛事。|Míngtiān yǒu dà sàishì.|Ngày mai có giải đấu lớn.
出装|chūzhuāng|lên đồ, cách lên đồ|这个英雄怎么出装？|Zhège yīngxióng zěnme chūzhuāng?|Tướng này lên đồ thế nào?
推荐|tuījiàn|đề xuất, giới thiệu|我用推荐的出装。|Wǒ yòng tuījiàn de chūzhuāng.|Tôi dùng cách lên đồ được đề xuất.
更新|gēngxīn|cập nhật|游戏要更新了。|Yóuxì yào gēngxīn le.|Game sắp cập nhật rồi.
版本|bǎnběn|phiên bản|这个版本射手很强。|Zhège bǎnběn shèshǒu hěn qiáng.|Phiên bản này xạ thủ rất mạnh.
`,
  'Cài đặt': `
设置|shèzhì|cài đặt|请打开设置。|Qǐng dǎkāi shèzhì.|Hãy mở cài đặt.
基础|jīchǔ|cơ bản, cơ sở|先看基础设置。|Xiān kàn jīchǔ shèzhì.|Xem cài đặt cơ bản trước.
操作|cāozuò|thao tác, điều khiển|他的操作很快。|Tā de cāozuò hěn kuài.|Thao tác của anh ấy rất nhanh.
画面|huàmiàn|hình ảnh, khung hình|游戏的画面很漂亮。|Yóuxì de huàmiàn hěn piàoliang.|Hình ảnh của game rất đẹp.
画质|huàzhì|chất lượng hình ảnh|画质太高，手机会热。|Huàzhì tài gāo, shǒujī huì rè.|Chất lượng hình cao quá thì điện thoại sẽ nóng.
帧率|zhēnlǜ|tốc độ khung hình, FPS|帧率高，画面就好。|Zhēnlǜ gāo, huàmiàn jiù hǎo.|FPS cao thì hình ảnh đẹp.
分辨率|fēnbiànlǜ|độ phân giải|我把分辨率改低了。|Wǒ bǎ fēnbiànlǜ gǎi dī le.|Tôi đã giảm độ phân giải.
特效|tèxiào|hiệu ứng|这个皮肤的特效真好。|Zhège pífū de tèxiào zhēn hǎo.|Hiệu ứng của trang phục này hay thật.
亮度|liàngdù|độ sáng|亮度太高了。|Liàngdù tài gāo le.|Độ sáng cao quá.
音量|yīnliàng|âm lượng|请把音量开小一点。|Qǐng bǎ yīnliàng kāi xiǎo yìdiǎn.|Hãy giảm âm lượng một chút.
音效|yīnxiào|hiệu ứng âm thanh|我喜欢这个音效。|Wǒ xǐhuan zhège yīnxiào.|Tôi thích hiệu ứng âm thanh này.
语音|yǔyīn|giọng nói, thoại|我们开语音吧。|Wǒmen kāi yǔyīn ba.|Chúng ta bật thoại đi.
麦克风|màikèfēng|micrô|你的麦克风没开。|Nǐ de màikèfēng méi kāi.|Micrô của bạn chưa bật.
震动|zhèndòng|rung|我不喜欢手机震动。|Wǒ bù xǐhuan shǒujī zhèndòng.|Tôi không thích điện thoại rung.
灵敏度|língmǐndù|độ nhạy|灵敏度高一点更好。|Língmǐndù gāo yìdiǎn gèng hǎo.|Độ nhạy cao một chút thì tốt hơn.
镜头|jìngtóu|góc nhìn, ống kính|我想把镜头开高。|Wǒ xiǎng bǎ jìngtóu kāi gāo.|Tôi muốn nâng góc nhìn lên cao.
小地图|xiǎodìtú|bản đồ nhỏ|打的时候要看小地图。|Dǎ de shíhou yào kàn xiǎodìtú.|Khi đánh phải nhìn bản đồ nhỏ.
按键|ànjiàn|nút bấm|这个按键太小了。|Zhège ànjiàn tài xiǎo le.|Nút bấm này nhỏ quá.
摇杆|yáogān|cần điều khiển|左边是摇杆。|Zuǒbian shì yáogān.|Bên trái là cần điều khiển.
布局|bùjú|bố cục, cách sắp xếp nút|我改了按键的布局。|Wǒ gǎi le ànjiàn de bùjú.|Tôi đã đổi cách sắp xếp nút.
自定义|zìdìngyì|tùy chỉnh|按键可以自定义。|Ànjiàn kěyǐ zìdìngyì.|Nút bấm có thể tùy chỉnh.
施法|shīfǎ|tung chiêu, thi triển phép|他施法很快。|Tā shīfǎ hěn kuài.|Anh ấy tung chiêu rất nhanh.
轮盘|lúnpán|vòng xoay chọn hướng|我用轮盘放技能。|Wǒ yòng lúnpán fàng jìnéng.|Tôi dùng vòng xoay để tung chiêu.
普攻|pǔgōng|đánh thường|射手要多用普攻。|Shèshǒu yào duō yòng pǔgōng.|Xạ thủ cần đánh thường nhiều.
补刀|bǔdāo|đánh kết liễu lính|新手要练习补刀。|Xīnshǒu yào liànxí bǔdāo.|Người mới cần luyện kết liễu lính.
锁定|suǒdìng|khóa mục tiêu, khóa|锁定那个射手！|Suǒdìng nàge shèshǒu!|Khóa xạ thủ kia!
目标|mùbiāo|mục tiêu|我们的目标是水晶。|Wǒmen de mùbiāo shì shuǐjīng.|Mục tiêu của chúng ta là nhà chính.
血条|xuètiáo|thanh máu|他的血条是红色的。|Tā de xuètiáo shì hóngsè de.|Thanh máu của anh ta màu đỏ.
自动|zìdòng|tự động|游戏会自动更新。|Yóuxì huì zìdòng gēngxīn.|Game sẽ tự động cập nhật.
手动|shǒudòng|thủ công, bằng tay|我喜欢手动买装备。|Wǒ xǐhuan shǒudòng mǎi zhuāngbèi.|Tôi thích tự tay mua trang bị.
开启|kāiqǐ|bật, mở ra|请开启麦克风。|Qǐng kāiqǐ màikèfēng.|Hãy bật micrô.
关闭|guānbì|tắt, đóng lại|我关闭了震动。|Wǒ guānbì le zhèndòng.|Tôi đã tắt rung.
显示|xiǎnshì|hiển thị|这里显示你的血量。|Zhèlǐ xiǎnshì nǐ de xuèliàng.|Ở đây hiển thị lượng máu của bạn.
隐藏|yǐncáng|ẩn đi|你可以隐藏战绩。|Nǐ kěyǐ yǐncáng zhànjì.|Bạn có thể ẩn thành tích đấu.
默认|mòrèn|mặc định|我用默认设置。|Wǒ yòng mòrèn shèzhì.|Tôi dùng cài đặt mặc định.
保存|bǎocún|lưu lại|改好了要保存。|Gǎi hǎo le yào bǎocún.|Sửa xong phải lưu lại.
恢复|huīfù|khôi phục, hồi phục|我想恢复默认设置。|Wǒ xiǎng huīfù mòrèn shèzhì.|Tôi muốn khôi phục cài đặt mặc định.
确定|quèdìng|xác nhận, chắc chắn|点一下确定。|Diǎn yíxià quèdìng.|Bấm xác nhận một cái.
取消|qǔxiāo|hủy bỏ|他取消了匹配。|Tā qǔxiāo le pǐpèi.|Anh ấy đã hủy ghép trận.
返回|fǎnhuí|quay lại|点这里返回大厅。|Diǎn zhèlǐ fǎnhuí dàtīng.|Bấm vào đây để quay lại sảnh.
网络|wǎngluò|mạng|我家网络不好。|Wǒ jiā wǎngluò bù hǎo.|Mạng nhà tôi không tốt.
延迟|yánchí|độ trễ, lag|今天延迟很高。|Jīntiān yánchí hěn gāo.|Hôm nay độ trễ rất cao.
省电模式|shěngdiàn móshì|chế độ tiết kiệm pin|手机没电了，开省电模式。|Shǒujī méi diàn le, kāi shěngdiàn móshì.|Điện thoại sắp hết pin, bật chế độ tiết kiệm pin.
下载|xiàzài|tải xuống|我在下载新皮肤。|Wǒ zài xiàzài xīn pífū.|Tôi đang tải trang phục mới.
资源|zīyuán|tài nguyên|下载资源要十分钟。|Xiàzài zīyuán yào shí fēnzhōng.|Tải tài nguyên mất mười phút.
缓存|huǎncún|bộ nhớ đệm|手机慢就清理缓存。|Shǒujī màn jiù qīnglǐ huǎncún.|Điện thoại chậm thì dọn bộ nhớ đệm.
清理|qīnglǐ|dọn dẹp|我清理了手机。|Wǒ qīnglǐ le shǒujī.|Tôi đã dọn dẹp điện thoại.
账号|zhànghào|tài khoản|这是我的账号。|Zhè shì wǒ de zhànghào.|Đây là tài khoản của tôi.
密码|mìmǎ|mật khẩu|别告诉别人密码。|Bié gàosu biérén mìmǎ.|Đừng nói mật khẩu cho người khác.
登录|dēnglù|đăng nhập|我用手机号登录。|Wǒ yòng shǒujīhào dēnglù.|Tôi đăng nhập bằng số điện thoại.
退出|tuìchū|thoát ra|他退出游戏了。|Tā tuìchū yóuxì le.|Anh ấy thoát game rồi.
隐私|yǐnsī|quyền riêng tư|你看看隐私设置。|Nǐ kànkan yǐnsī shèzhì.|Bạn xem cài đặt quyền riêng tư đi.
屏蔽|píngbì|chặn, tắt tin nhắn|我屏蔽了那个人。|Wǒ píngbì le nàge rén.|Tôi đã chặn người đó.
黑名单|hēimíngdān|danh sách đen|他在我的黑名单里。|Tā zài wǒ de hēimíngdān lǐ.|Anh ta ở trong danh sách đen của tôi.
消息|xiāoxi|tin nhắn, tin tức|你看到我的消息了吗？|Nǐ kàndào wǒ de xiāoxi le ma?|Bạn thấy tin nhắn của tôi chưa?
实名认证|shímíng rènzhèng|xác thực danh tính|新账号要实名认证。|Xīn zhànghào yào shímíng rènzhèng.|Tài khoản mới phải xác thực danh tính.
`,
  'Phép bổ trợ': `
惩击|chéngjī|trừng trị|打野要带惩击。|Dǎyě yào dài chéngjī.|Đi rừng phải mang Trừng Trị.
终结|zhōngjié|kết liễu, kết thúc|他没血了，用终结！|Tā méi xuè le, yòng zhōngjié!|Anh ta hết máu rồi, dùng Kết Liễu!
狂暴|kuángbào|cuồng bạo|射手可以带狂暴。|Shèshǒu kěyǐ dài kuángbào.|Xạ thủ có thể mang Cuồng Bạo.
疾跑|jípǎo|chạy nhanh, tốc hành|快用疾跑离开！|Kuài yòng jípǎo líkāi!|Mau dùng Tốc Hành rời đi!
治疗术|zhìliáoshù|phép trị liệu, hồi máu|辅助带了治疗术。|Fǔzhù dài le zhìliáoshù.|Trợ thủ mang phép trị liệu.
干扰|gānrǎo|làm nhiễu, quấy nhiễu|推塔的时候用干扰。|Tuītǎ de shíhou yòng gānrǎo.|Khi đẩy trụ thì dùng Làm Nhiễu.
晕眩|yūnxuàn|làm choáng, choáng váng|小心，他带了晕眩。|Xiǎoxīn, tā dài le yūnxuàn.|Cẩn thận, anh ta mang Làm Choáng.
净化|jìnghuà|thanh tẩy|对面控制多，带净化吧。|Duìmiàn kòngzhì duō, dài jìnghuà ba.|Đối phương nhiều khống chế, mang Thanh Tẩy đi.
弱化|ruòhuà|suy yếu, làm yếu đi|坦克常常带弱化。|Tǎnkè chángcháng dài ruòhuà.|Đỡ đòn thường mang Suy Yếu.
闪现|shǎnxiàn|tốc biến|他没有闪现了，快打！|Tā méiyǒu shǎnxiàn le, kuài dǎ!|Anh ta hết Tốc Biến rồi, đánh mau!
传送|chuánsòng|dịch chuyển|我用传送去救你。|Wǒ yòng chuánsòng qù jiù nǐ.|Tôi dùng Dịch Chuyển đến cứu bạn.
`,
  'Tướng: Đấu sĩ': `
赵云|Zhào Yún|Triệu Vân (tướng)|对面有赵云，小心！|Duìmiàn yǒu Zhàoyún, xiǎoxīn!|Đối phương có Triệu Vân, cẩn thận!
钟无艳|Zhōng Wúyàn|Chung Vô Diễm (tướng)|钟无艳是战士。|Zhōngwúyàn shì zhànshì.|Chung Vô Diễm là đấu sĩ.
吕布|Lǚ Bù|Lã Bố (tướng)|我喜欢玩吕布。|Wǒ xǐhuan wán Lǚbù.|Tôi thích chơi Lã Bố.
曹操|Cáo Cāo|Tào Thao (tướng)|曹操的技能很厉害。|Cáocāo de jìnéng hěn lìhai.|Chiêu của Tào Thao rất lợi hại.
典韦|Diǎn Wéi|Điển Vi (tướng)|典韦是战士。|Diǎnwéi shì zhànshì.|Điển Vi là đấu sĩ.
宫本武藏|Gōngběn Wǔzàng|Miyamoto Musashi (tướng)|我喜欢玩宫本武藏。|Wǒ xǐhuan wán Gōngběnwǔzàng.|Tôi thích chơi Miyamoto Musashi.
达摩|Dámó|Đạt Ma (tướng)|达摩的技能很厉害。|Dámó de jìnéng hěn lìhai.|Chiêu của Đạt Ma rất lợi hại.
老夫子|Lǎofūzǐ|Lão Phu Tử (tướng)|对面有老夫子，小心！|Duìmiàn yǒu Lǎofūzǐ, xiǎoxīn!|Đối phương có Lão Phu Tử, cẩn thận!
关羽|Guān Yǔ|Quan Vũ (tướng)|我们的战士是关羽。|Wǒmen de zhànshì shì Guānyǔ.|Đấu sĩ của chúng ta là Quan Vũ.
花木兰|Huā Mùlán|Hoa Mộc Lan (tướng)|我喜欢玩花木兰。|Wǒ xǐhuan wán Huāmùlán.|Tôi thích chơi Hoa Mộc Lan.
亚瑟|Yàsè|Arthur (tướng)|亚瑟是战士。|Yàsè shì zhànshì.|Arthur là đấu sĩ.
刘备|Liú Bèi|Lưu Bị (tướng)|我们的战士是刘备。|Wǒmen de zhànshì shì Liúbèi.|Đấu sĩ của chúng ta là Lưu Bị.
杨戬|Yáng Jiǎn|Dương Tiễn (tướng)|对面有杨戬，小心！|Duìmiàn yǒu Yángjiǎn, xiǎoxīn!|Đối phương có Dương Tiễn, cẩn thận!
雅典娜|Yǎdiǎnnà|Athena (tướng)|我们的战士是雅典娜。|Wǒmen de zhànshì shì Yǎdiǎnnà.|Đấu sĩ của chúng ta là Athena.
哪吒|Nézhā|Na Tra (tướng)|哪吒是战士。|Nézhā shì zhànshì.|Na Tra là đấu sĩ.
铠|Kǎi|Khải (tướng)|我喜欢玩铠。|Wǒ xǐhuan wán Kǎi.|Tôi thích chơi Khải.
狂铁|Kuángtiě|Cuồng Thiết (tướng)|狂铁是战士。|Kuángtiě shì zhànshì.|Cuồng Thiết là đấu sĩ.
李信|Lǐ Xìn|Lý Tín (tướng)|对面有李信，小心！|Duìmiàn yǒu Lǐxìn, xiǎoxīn!|Đối phương có Lý Tín, cẩn thận!
盘古|Pángǔ|Bàn Cổ (tướng)|盘古是战士。|Pángǔ shì zhànshì.|Bàn Cổ là đấu sĩ.
曜|Yào|Diệu (tướng)|我们的战士是曜。|Wǒmen de zhànshì shì Yào.|Đấu sĩ của chúng ta là Diệu.
马超|Mǎ Chāo|Mã Siêu (tướng)|你会玩马超吗？|Nǐ huì wán Mǎchāo ma?|Bạn biết chơi Mã Siêu không?
夏洛特|Xiàluòtè|Charlotte (tướng)|夏洛特的技能很厉害。|Xiàluòtè de jìnéng hěn lìhai.|Chiêu của Charlotte rất lợi hại.
司空震|Sīkōng Zhèn|Tư Không Chấn (tướng)|我喜欢玩司空震。|Wǒ xǐhuan wán Sīkōngzhèn.|Tôi thích chơi Tư Không Chấn.
云缨|Yún Yīng|Vân Anh (tướng)|我们的战士是云缨。|Wǒmen de zhànshì shì Yúnyīng.|Đấu sĩ của chúng ta là Vân Anh.
赵怀真|Zhào Huáizhēn|Triệu Hoài Chân (tướng)|我们的战士是赵怀真。|Wǒmen de zhànshì shì Zhàohuáizhēn.|Đấu sĩ của chúng ta là Triệu Hoài Chân.
姬小满|Jī Xiǎomǎn|Cơ Tiểu Mãn (tướng)|姬小满的技能很厉害。|Jīxiǎomǎn de jìnéng hěn lìhai.|Chiêu của Cơ Tiểu Mãn rất lợi hại.
亚连|Yàlián|Allain (tướng)|亚连是战士。|Yàlián shì zhànshì.|Allain là đấu sĩ.
海诺|Hǎinuò|Hải Nặc (tướng)|对面有海诺，小心！|Duìmiàn yǒu Hǎinuò, xiǎoxīn!|Đối phương có Hải Nặc, cẩn thận!
大司命|Dàsīmìng|Đại Tư Mệnh (tướng)|你会玩大司命吗？|Nǐ huì wán Dàsīmìng ma?|Bạn biết chơi Đại Tư Mệnh không?
影|Yǐng|Ảnh (tướng)|我喜欢玩影。|Wǒ xǐhuan wán Yǐng.|Tôi thích chơi Ảnh.
蚩奼|Chīchà|Xi Xá (tướng)|蚩奼的技能很厉害。|Chīchà de jìnéng hěn lìhai.|Chiêu của Xi Xá rất lợi hại.
绯泪|Fēilèi|Phi Lệ (tướng)|你会玩绯泪吗？|Nǐ huì wán Fēilèi ma?|Bạn biết chơi Phi Lệ không?
伏鹤|Fúhè|Phục Hạc (tướng)|你会玩伏鹤吗？|Nǐ huì wán Fúhè ma?|Bạn biết chơi Phục Hạc không?
`,
  'Tướng: Pháp sư': `
小乔|Xiǎo Qiáo|Tiểu Kiều (tướng)|我喜欢玩小乔。|Wǒ xǐhuan wán Xiǎoqiáo.|Tôi thích chơi Tiểu Kiều.
墨子|Mòzǐ|Mặc Tử (tướng)|我们的法师是墨子。|Wǒmen de fǎshī shì Mòzǐ.|Pháp sư của chúng ta là Mặc Tử.
妲己|Dájǐ|Đát Kỷ (tướng)|你会玩妲己吗？|Nǐ huì wán Dájǐ ma?|Bạn biết chơi Đát Kỷ không?
嬴政|Yíng Zhèng|Doanh Chính (tướng)|嬴政的技能很厉害。|Yíngzhèng de jìnéng hěn lìhai.|Chiêu của Doanh Chính rất lợi hại.
高渐离|Gāo Jiànlí|Cao Tiệm Ly (tướng)|你会玩高渐离吗？|Nǐ huì wán Gāojiànlí ma?|Bạn biết chơi Cao Tiệm Ly không?
扁鹊|Biǎn Què|Biển Thước (tướng)|对面有扁鹊，小心！|Duìmiàn yǒu Biǎnquè, xiǎoxīn!|Đối phương có Biển Thước, cẩn thận!
芈月|Mǐ Yuè|Mị Nguyệt (tướng)|芈月是法师。|Mǐyuè shì fǎshī.|Mị Nguyệt là pháp sư.
周瑜|Zhōu Yú|Chu Du (tướng)|对面有周瑜，小心！|Duìmiàn yǒu Zhōuyú, xiǎoxīn!|Đối phương có Chu Du, cẩn thận!
甄姬|Zhēn Jī|Chân Cơ (tướng)|你会玩甄姬吗？|Nǐ huì wán Zhēnjī ma?|Bạn biết chơi Chân Cơ không?
武则天|Wǔ Zétiān|Võ Tắc Thiên (tướng)|我喜欢玩武则天。|Wǒ xǐhuan wán Wǔzétiān.|Tôi thích chơi Võ Tắc Thiên.
貂蝉|Diāochán|Điêu Thuyền (tướng)|你会玩貂蝉吗？|Nǐ huì wán Diāochán ma?|Bạn biết chơi Điêu Thuyền không?
安琪拉|Ānqílā|Angela (tướng)|安琪拉的技能很厉害。|Ānqílā de jìnéng hěn lìhai.|Chiêu của Angela rất lợi hại.
姜子牙|Jiāng Zǐyá|Khương Tử Nha (tướng)|对面有姜子牙，小心！|Duìmiàn yǒu Jiāngzǐyá, xiǎoxīn!|Đối phương có Khương Tử Nha, cẩn thận!
王昭君|Wáng Zhāojūn|Vương Chiêu Quân (tướng)|王昭君的技能很厉害。|Wángzhāojūn de jìnéng hěn lìhai.|Chiêu của Vương Chiêu Quân rất lợi hại.
张良|Zhāng Liáng|Trương Lương (tướng)|对面有张良，小心！|Duìmiàn yǒu Zhāngliáng, xiǎoxīn!|Đối phương có Trương Lương, cẩn thận!
诸葛亮|Zhūgě Liàng|Gia Cát Lượng (tướng)|我喜欢玩诸葛亮。|Wǒ xǐhuan wán Zhūgěliàng.|Tôi thích chơi Gia Cát Lượng.
干将莫邪|Gānjiàng Mòyé|Can Tương Mạc Tà (tướng)|干将莫邪的技能很厉害。|Gānjiàngmòyé de jìnéng hěn lìhai.|Chiêu của Can Tương Mạc Tà rất lợi hại.
女娲|Nǚwā|Nữ Oa (tướng)|女娲是法师。|Nǚwā shì fǎshī.|Nữ Oa là pháp sư.
杨玉环|Yáng Yùhuán|Dương Ngọc Hoàn (tướng)|我们的法师是杨玉环。|Wǒmen de fǎshī shì Yángyùhuán.|Pháp sư của chúng ta là Dương Ngọc Hoàn.
弈星|Yì Xīng|Dịch Tinh (tướng)|弈星的技能很厉害。|Yìxīng de jìnéng hěn lìhai.|Chiêu của Dịch Tinh rất lợi hại.
米莱狄|Mǐláidí|Milady (tướng)|我喜欢玩米莱狄。|Wǒ xǐhuan wán Mǐláidí.|Tôi thích chơi Milady.
沈梦溪|Shěn Mèngxī|Thẩm Mộng Khê (tướng)|我喜欢玩沈梦溪。|Wǒ xǐhuan wán Shěnmèngxī.|Tôi thích chơi Thẩm Mộng Khê.
上官婉儿|Shàngguān Wǎn'ér|Thượng Quan Uyển Nhi (tướng)|我们的法师是上官婉儿。|Wǒmen de fǎshī shì Shàngguānwǎn'ér.|Pháp sư của chúng ta là Thượng Quan Uyển Nhi.
嫦娥|Cháng'é|Hằng Nga (tướng)|你会玩嫦娥吗？|Nǐ huì wán Cháng'é ma?|Bạn biết chơi Hằng Nga không?
西施|Xīshī|Tây Thi (tướng)|西施的技能很厉害。|Xīshī de jìnéng hěn lìhai.|Chiêu của Tây Thi rất lợi hại.
金蝉|Jīnchán|Kim Thiền (tướng)|你会玩金蝉吗？|Nǐ huì wán Jīnchán ma?|Bạn biết chơi Kim Thiền không?
海月|Hǎiyuè|Hải Nguyệt (tướng)|对面有海月，小心！|Duìmiàn yǒu Hǎiyuè, xiǎoxīn!|Đối phương có Hải Nguyệt, cẩn thận!
元流之子|Yuánliú Zhīzǐ|Nguyên Lưu Chi Tử (tướng)|我喜欢玩元流之子。|Wǒ xǐhuan wán Yuánliúzhīzǐ.|Tôi thích chơi Nguyên Lưu Chi Tử.
王维|Wáng Wéi|Vương Duy (tướng)|对面有王维，小心！|Duìmiàn yǒu Wángwéi, xiǎoxīn!|Đối phương có Vương Duy, cẩn thận!
莉莉安|Lìlì'ān|Lilian (tướng)|对面有莉莉安，小心！|Duìmiàn yǒu Lìlì'ān, xiǎoxīn!|Đối phương có Lilian, cẩn thận!
`,
  'Tướng: Đỡ đòn': `
廉颇|Lián Pō|Liêm Pha (tướng)|廉颇是坦克。|Liánpō shì tǎnkè.|Liêm Pha là tướng đỡ đòn.
白起|Bái Qǐ|Bạch Khởi (tướng)|白起的技能很厉害。|Báiqǐ de jìnéng hěn lìhai.|Chiêu của Bạch Khởi rất lợi hại.
夏侯惇|Xiàhóu Dūn|Hạ Hầu Đôn (tướng)|我们的坦克是夏侯惇。|Wǒmen de tǎnkè shì Xiàhóudūn.|Tướng đỡ đòn của chúng ta là Hạ Hầu Đôn.
项羽|Xiàng Yǔ|Hạng Vũ (tướng)|项羽是坦克。|Xiàngyǔ shì tǎnkè.|Hạng Vũ là tướng đỡ đòn.
程咬金|Chéng Yǎojīn|Trình Giảo Kim (tướng)|程咬金是坦克。|Chéngyǎojīn shì tǎnkè.|Trình Giảo Kim là tướng đỡ đòn.
刘邦|Liú Bāng|Lưu Bang (tướng)|我们的坦克是刘邦。|Wǒmen de tǎnkè shì Liúbāng.|Tướng đỡ đòn của chúng ta là Lưu Bang.
张飞|Zhāng Fēi|Trương Phi (tướng)|你会玩张飞吗？|Nǐ huì wán Zhāngfēi ma?|Bạn biết chơi Trương Phi không?
梦奇|Mèngqí|Mộng Kỳ (tướng)|梦奇的技能很厉害。|Mèngqí de jìnéng hěn lìhai.|Chiêu của Mộng Kỳ rất lợi hại.
孙策|Sūn Cè|Tôn Sách (tướng)|我们的坦克是孙策。|Wǒmen de tǎnkè shì Sūncè.|Tướng đỡ đòn của chúng ta là Tôn Sách.
猪八戒|Zhū Bājiè|Trư Bát Giới (tướng)|猪八戒的技能很厉害。|Zhūbājiè de jìnéng hěn lìhai.|Chiêu của Trư Bát Giới rất lợi hại.
蒙恬|Méng Tián|Mông Điềm (tướng)|我们的坦克是蒙恬。|Wǒmen de tǎnkè shì Méngtián.|Tướng đỡ đòn của chúng ta là Mông Điềm.
`,
  'Tướng: Sát thủ': `
阿轲|Ā Kē|A Kha (tướng)|阿轲的技能很厉害。|Ākē de jìnéng hěn lìhai.|Chiêu của A Kha rất lợi hại.
孙悟空|Sūn Wùkōng|Tôn Ngộ Không (tướng)|我们的刺客是孙悟空。|Wǒmen de cìkè shì Sūnwùkōng.|Sát thủ của chúng ta là Tôn Ngộ Không.
心魔六耳|Xīnmó Liù'ěr|Tâm Ma Lục Nhĩ (tướng)|你会玩心魔六耳吗？|Nǐ huì wán Xīnmóliù'ěr ma?|Bạn biết chơi Tâm Ma Lục Nhĩ không?
李白|Lǐ Bái|Lý Bạch (tướng)|对面有李白，小心！|Duìmiàn yǒu Lǐbái, xiǎoxīn!|Đối phương có Lý Bạch, cẩn thận!
露娜|Lùnà|Luna (tướng)|我喜欢玩露娜。|Wǒ xǐhuan wán Lùnà.|Tôi thích chơi Luna.
韩信|Hán Xìn|Hàn Tín (tướng)|你会玩韩信吗？|Nǐ huì wán Hánxìn ma?|Bạn biết chơi Hàn Tín không?
兰陵王|Lánlíng Wáng|Lan Lăng Vương (tướng)|兰陵王是刺客。|Lánlíngwáng shì cìkè.|Lan Lăng Vương là sát thủ.
不知火舞|Bùzhīhuǒ Wǔ|Mai Shiranui (tướng)|我们的刺客是不知火舞。|Wǒmen de cìkè shì Bùzhīhuǒwǔ.|Sát thủ của chúng ta là Mai Shiranui.
娜可露露|Nàkělùlù|Nakoruru (tướng)|你会玩娜可露露吗？|Nǐ huì wán Nàkělùlù ma?|Bạn biết chơi Nakoruru không?
橘右京|Jú Yòujīng|Ukyo Tachibana (tướng)|橘右京的技能很厉害。|Júyòujīng de jìnéng hěn lìhai.|Chiêu của Ukyo Tachibana rất lợi hại.
百里玄策|Bǎilǐ Xuáncè|Bách Lý Huyền Sách (tướng)|我们的刺客是百里玄策。|Wǒmen de cìkè shì Bǎilǐxuáncè.|Sát thủ của chúng ta là Bách Lý Huyền Sách.
裴擒虎|Péi Qínhǔ|Bùi Cầm Hổ (tướng)|你会玩裴擒虎吗？|Nǐ huì wán Péiqínhǔ ma?|Bạn biết chơi Bùi Cầm Hổ không?
元歌|Yuán Gē|Nguyên Ca (tướng)|对面有元歌，小心！|Duìmiàn yǒu Yuángē, xiǎoxīn!|Đối phương có Nguyên Ca, cẩn thận!
司马懿|Sīmǎ Yì|Tư Mã Ý (tướng)|你会玩司马懿吗？|Nǐ huì wán Sīmǎyì ma?|Bạn biết chơi Tư Mã Ý không?
云中君|Yúnzhōngjūn|Vân Trung Quân (tướng)|对面有云中君，小心！|Duìmiàn yǒu Yúnzhōngjūn, xiǎoxīn!|Đối phương có Vân Trung Quân, cẩn thận!
镜|Jìng|Kính (tướng)|对面有镜，小心！|Duìmiàn yǒu Jìng, xiǎoxīn!|Đối phương có Kính, cẩn thận!
澜|Lán|Lan (tướng)|澜是刺客。|Lán shì cìkè.|Lan là sát thủ.
暃|Fēi|Phi (tướng)|暃的技能很厉害。|Fēi de jìnéng hěn lìhai.|Chiêu của Phi rất lợi hại.
刀锋宝贝|Dāofēng Bǎobèi|Đao Phong Bảo Bối (tướng)|我们的刺客是刀锋宝贝。|Wǒmen de cìkè shì Dāofēngbǎobèi.|Sát thủ của chúng ta là Đao Phong Bảo Bối.
星葵|Xīngkuí|Tinh Quỳ (tướng)|星葵的技能很厉害。|Xīngkuí de jìnéng hěn lìhai.|Chiêu của Tinh Quỳ rất lợi hại.
`,
  'Tướng: Xạ thủ': `
孙尚香|Sūn Shàngxiāng|Tôn Thượng Hương (tướng)|孙尚香是射手。|Sūnshàngxiāng shì shèshǒu.|Tôn Thượng Hương là xạ thủ.
鲁班七号|Lǔbān Qīhào|Lỗ Ban số 7 (tướng)|我喜欢玩鲁班七号。|Wǒ xǐhuan wán Lǔbānqīhào.|Tôi thích chơi Lỗ Ban số 7.
马可波罗|Mǎkě Bōluó|Marco Polo (tướng)|我们的射手是马可波罗。|Wǒmen de shèshǒu shì Mǎkěbōluó.|Xạ thủ của chúng ta là Marco Polo.
狄仁杰|Dí Rénjié|Địch Nhân Kiệt (tướng)|你会玩狄仁杰吗？|Nǐ huì wán Dírénjié ma?|Bạn biết chơi Địch Nhân Kiệt không?
后羿|Hòuyì|Hậu Nghệ (tướng)|对面有后羿，小心！|Duìmiàn yǒu Hòuyì, xiǎoxīn!|Đối phương có Hậu Nghệ, cẩn thận!
李元芳|Lǐ Yuánfāng|Lý Nguyên Phương (tướng)|李元芳的技能很厉害。|Lǐyuánfāng de jìnéng hěn lìhai.|Chiêu của Lý Nguyên Phương rất lợi hại.
虞姬|Yú Jī|Ngu Cơ (tướng)|虞姬是射手。|Yújī shì shèshǒu.|Ngu Cơ là xạ thủ.
黄忠|Huáng Zhōng|Hoàng Trung (tướng)|对面有黄忠，小心！|Duìmiàn yǒu Huángzhōng, xiǎoxīn!|Đối phương có Hoàng Trung, cẩn thận!
百里守约|Bǎilǐ Shǒuyuē|Bách Lý Thủ Ước (tướng)|对面有百里守约，小心！|Duìmiàn yǒu Bǎilǐshǒuyuē, xiǎoxīn!|Đối phương có Bách Lý Thủ Ước, cẩn thận!
公孙离|Gōngsūn Lí|Công Tôn Ly (tướng)|对面有公孙离，小心！|Duìmiàn yǒu Gōngsūnlí, xiǎoxīn!|Đối phương có Công Tôn Ly, cẩn thận!
伽罗|Jiāluó|Già La (tướng)|伽罗是射手。|Jiāluó shì shèshǒu.|Già La là xạ thủ.
蒙犽|Méng Yá|Mông Nha (tướng)|我喜欢玩蒙犽。|Wǒ xǐhuan wán Méngyá.|Tôi thích chơi Mông Nha.
阿古朵|Āgǔduǒ|A Cổ Đóa (tướng)|你会玩阿古朵吗？|Nǐ huì wán Āgǔduǒ ma?|Bạn biết chơi A Cổ Đóa không?
艾琳|Àilín|Erin (tướng)|对面有艾琳，小心！|Duìmiàn yǒu Àilín, xiǎoxīn!|Đối phương có Erin, cẩn thận!
戈娅|Gēyà|Qua Á (tướng)|我喜欢玩戈娅。|Wǒ xǐhuan wán Gēyà.|Tôi thích chơi Qua Á.
莱西奥|Láixī'ào|Lai Tây Áo (tướng)|你会玩莱西奥吗？|Nǐ huì wán Láixī'ào ma?|Bạn biết chơi Lai Tây Áo không?
敖隐|Áo Yǐn|Ngao Ẩn (tướng)|我们的射手是敖隐。|Wǒmen de shèshǒu shì Áoyǐn.|Xạ thủ của chúng ta là Ngao Ẩn.
苍|Cāng|Thương (tướng)|对面有苍，小心！|Duìmiàn yǒu Cāng, xiǎoxīn!|Đối phương có Thương, cẩn thận!
孙权|Sūn Quán|Tôn Quyền (tướng)|你会玩孙权吗？|Nǐ huì wán Sūnquán ma?|Bạn biết chơi Tôn Quyền không?
卢雅那|Lúyǎnà|Lư Nhã Na (tướng)|我喜欢玩卢雅那。|Wǒ xǐhuan wán Lúyǎnà.|Tôi thích chơi Lư Nhã Na.
卡芬妮|Kǎfēnnī|Ca Phân Ni (tướng)|卡芬妮是射手。|Kǎfēnnī shì shèshǒu.|Ca Phân Ni là xạ thủ.
索文|Suǒwén|Sách Văn (tướng)|我喜欢玩索文。|Wǒ xǐhuan wán Suǒwén.|Tôi thích chơi Sách Văn.
`,
  'Tướng: Trợ thủ': `
庄周|Zhuāng Zhōu|Trang Chu (tướng)|对面有庄周，小心！|Duìmiàn yǒu Zhuāngzhōu, xiǎoxīn!|Đối phương có Trang Chu, cẩn thận!
刘禅|Liú Shàn|Lưu Thiện (tướng)|我们的辅助是刘禅。|Wǒmen de fǔzhù shì Liúshàn.|Trợ thủ của chúng ta là Lưu Thiện.
孙膑|Sūn Bìn|Tôn Tẫn (tướng)|我喜欢玩孙膑。|Wǒ xǐhuan wán Sūnbìn.|Tôi thích chơi Tôn Tẫn.
牛魔|Niúmó|Ngưu Ma (tướng)|我喜欢玩牛魔。|Wǒ xǐhuan wán Niúmó.|Tôi thích chơi Ngưu Ma.
钟馗|Zhōng Kuí|Chung Quỳ (tướng)|我喜欢玩钟馗。|Wǒ xǐhuan wán Zhōngkuí.|Tôi thích chơi Chung Quỳ.
蔡文姬|Cài Wénjī|Thái Văn Cơ (tướng)|你会玩蔡文姬吗？|Nǐ huì wán Càiwénjī ma?|Bạn biết chơi Thái Văn Cơ không?
太乙真人|Tàiyǐ Zhēnrén|Thái Ất Chân Nhân (tướng)|太乙真人的技能很厉害。|Tàiyǐzhēnrén de jìnéng hěn lìhai.|Chiêu của Thái Ất Chân Nhân rất lợi hại.
大乔|Dà Qiáo|Đại Kiều (tướng)|我们的辅助是大乔。|Wǒmen de fǔzhù shì Dàqiáo.|Trợ thủ của chúng ta là Đại Kiều.
东皇太一|Dōnghuáng Tàiyī|Đông Hoàng Thái Nhất (tướng)|你会玩东皇太一吗？|Nǐ huì wán Dōnghuángtàiyī ma?|Bạn biết chơi Đông Hoàng Thái Nhất không?
鬼谷子|Guǐgǔzǐ|Quỷ Cốc Tử (tướng)|鬼谷子是辅助。|Guǐgǔzǐ shì fǔzhù.|Quỷ Cốc Tử là trợ thủ.
苏烈|Sū Liè|Tô Liệt (tướng)|你会玩苏烈吗？|Nǐ huì wán Sūliè ma?|Bạn biết chơi Tô Liệt không?
明世隐|Míng Shìyǐn|Minh Thế Ẩn (tướng)|我喜欢玩明世隐。|Wǒ xǐhuan wán Míngshìyǐn.|Tôi thích chơi Minh Thế Ẩn.
盾山|Dùnshān|Thuẫn Sơn (tướng)|盾山的技能很厉害。|Dùnshān de jìnéng hěn lìhai.|Chiêu của Thuẫn Sơn rất lợi hại.
瑶|Yáo|Dao (tướng)|我喜欢玩瑶。|Wǒ xǐhuan wán Yáo.|Tôi thích chơi Dao.
鲁班大师|Lǔbān Dàshī|Lỗ Ban Đại Sư (tướng)|鲁班大师是辅助。|Lǔbāndàshī shì fǔzhù.|Lỗ Ban Đại Sư là trợ thủ.
桑启|Sāng Qǐ|Tang Khải (tướng)|桑启是辅助。|Sāngqǐ shì fǔzhù.|Tang Khải là trợ thủ.
朵莉亚|Duǒlìyà|Dolia (tướng)|我喜欢玩朵莉亚。|Wǒ xǐhuan wán Duǒlìyà.|Tôi thích chơi Dolia.
少司缘|Shàosīyuán|Thiếu Tư Duyên (tướng)|少司缘是辅助。|Shàosīyuán shì fǔzhù.|Thiếu Tư Duyên là trợ thủ.
空空儿|Kōngkōng'ér|Không Không Nhi (tướng)|我们的辅助是空空儿。|Wǒmen de fǔzhù shì Kōngkōng'ér.|Trợ thủ của chúng ta là Không Không Nhi.
大禹|Dà Yǔ|Đại Vũ (tướng)|大禹是辅助。|Dàyǔ shì fǔzhù.|Đại Vũ là trợ thủ.
皮皮|Pípí|Bì Bì (tướng)|我们的辅助是皮皮。|Wǒmen de fǔzhù shì Pípí.|Trợ thủ của chúng ta là Bì Bì.
`,
  'Trang bị: Công': `
铁剑|tiějiàn|kiếm sắt|我想买铁剑。|Wǒ xiǎng mǎi tiějiàn.|Tôi muốn mua kiếm sắt.
匕首|bǐshǒu|dao găm|你买匕首了吗？|Nǐ mǎi bǐshǒu le ma?|Bạn mua dao găm chưa?
搏击拳套|bójī quántào|găng tay quyền anh|先买搏击拳套吧。|Xiān mǎi bójī quántào ba.|Mua găng tay quyền anh trước đi.
吸血之镰|xīxuè zhī lián|lưỡi hái hút máu|吸血之镰是攻击装备。|Xīxuè zhī lián shì gōngjī zhuāngbèi.|Lưỡi hái hút máu là trang bị tấn công.
雷鸣刃|léimíng rèn|lưỡi đao sấm vang|他有雷鸣刃，小心！|Tā yǒu léimíng rèn, xiǎoxīn!|Anh ấy có lưỡi đao sấm vang, cẩn thận!
风暴巨剑|fēngbào jùjiàn|đại kiếm bão tố|我想买风暴巨剑。|Wǒ xiǎng mǎi fēngbào jùjiàn.|Tôi muốn mua đại kiếm bão tố.
日冕|rìmiǎn|vành nhật hoa|你买日冕了吗？|Nǐ mǎi rìmiǎn le ma?|Bạn mua vành nhật hoa chưa?
狂暴双刃|kuángbào shuāngrèn|song đao cuồng bạo|先买狂暴双刃吧。|Xiān mǎi kuángbào shuāngrèn ba.|Mua song đao cuồng bạo trước đi.
陨星|yǔnxīng|thiên thạch|陨星是攻击装备。|Yǔnxīng shì gōngjī zhuāngbèi.|Thiên thạch là trang bị tấn công.
碎星锤|suìxīng chuí|búa đập sao|他有碎星锤，小心！|Tā yǒu suìxīng chuí, xiǎoxīn!|Anh ấy có búa đập sao, cẩn thận!
末世|mòshì|tận thế|我想买末世。|Wǒ xiǎng mǎi mòshì.|Tôi muốn mua tận thế.
名刀|míngdāo|danh đao, đao nổi tiếng|你买名刀了吗？|Nǐ mǎi míngdāo le ma?|Bạn mua danh đao chưa?
寒霜袭侵|hánshuāng xíqīn|sương lạnh tập kích|先买寒霜袭侵吧。|Xiān mǎi hánshuāng xíqīn ba.|Mua sương lạnh tập kích trước đi.
速击之枪|sùjī zhī qiāng|thương tốc kích|速击之枪是攻击装备。|Sùjī zhī qiāng shì gōngjī zhuāngbèi.|Thương tốc kích là trang bị tấn công.
制裁之刃|zhìcái zhī rèn|lưỡi đao trừng phạt|他有制裁之刃，小心！|Tā yǒu zhìcái zhī rèn, xiǎoxīn!|Anh ấy có lưỡi đao trừng phạt, cẩn thận!
泣血之刃|qìxuè zhī rèn|lưỡi đao khóc máu|我想买泣血之刃。|Wǒ xiǎng mǎi qìxuè zhī rèn.|Tôi muốn mua lưỡi đao khóc máu.
无尽战刃|wújìn zhànrèn|chiến đao vô tận|你买无尽战刃了吗？|Nǐ mǎi wújìn zhànrèn le ma?|Bạn mua chiến đao vô tận chưa?
宗师之力|zōngshī zhī lì|sức mạnh tông sư|先买宗师之力吧。|Xiān mǎi zōngshī zhī lì ba.|Mua sức mạnh tông sư trước đi.
闪电匕首|shǎndiàn bǐshǒu|dao găm tia chớp|闪电匕首是攻击装备。|Shǎndiàn bǐshǒu shì gōngjī zhuāngbèi.|Dao găm tia chớp là trang bị tấn công.
影刃|yǐngrèn|lưỡi đao bóng|他有影刃，小心！|Tā yǒu yǐngrèn, xiǎoxīn!|Anh ấy có lưỡi đao bóng, cẩn thận!
暗影战斧|ànyǐng zhànfǔ|rìu chiến bóng tối|我想买暗影战斧。|Wǒ xiǎng mǎi ànyǐng zhànfǔ.|Tôi muốn mua rìu chiến bóng tối.
强者破军|qiángzhě pòjūn|phá quân của kẻ mạnh|你买强者破军了吗？|Nǐ mǎi qiángzhě pòjūn le ma?|Bạn mua phá quân của kẻ mạnh chưa?
纯净苍穹|chúnjìng cāngqióng|bầu trời trong vắt|先买纯净苍穹吧。|Xiān mǎi chúnjìng cāngqióng ba.|Mua bầu trời trong vắt trước đi.
逐日之弓|zhúrì zhī gōng|cung đuổi mặt trời|逐日之弓是攻击装备。|Zhúrì zhī gōng shì gōngjī zhuāngbèi.|Cung đuổi mặt trời là trang bị tấn công.
破魔刀|pòmódāo|đao phá ma|他有破魔刀，小心！|Tā yǒu pòmódāo, xiǎoxīn!|Anh ấy có đao phá ma, cẩn thận!
穿云弓|chuānyúngōng|cung xuyên mây|我想买穿云弓。|Wǒ xiǎng mǎi chuānyúngōng.|Tôi muốn mua cung xuyên mây.
仁者破晓|rénzhě pòxiǎo|bình minh của người nhân|你买仁者破晓了吗？|Nǐ mǎi rénzhě pòxiǎo le ma?|Bạn mua bình minh của người nhân chưa?
日渊|rìyuān|vực mặt trời|你买日渊了吗？|Nǐ mǎi rìyuān le ma?|Bạn mua vực mặt trời chưa?
天穹|tiānqióng|vòm trời|先买天穹吧。|Xiān mǎi tiānqióng ba.|Mua vòm trời trước đi.
迅捷长矛|xùnjié chángmáo|giáo dài nhanh nhẹn|你买迅捷长矛了吗？|Nǐ mǎi xùnjié chángmáo le ma?|Bạn mua giáo dài nhanh nhẹn chưa?
血魂刃|xuèhúnrèn|lưỡi đao huyết hồn|血魂刃是攻击装备。|Xuèhúnrèn shì gōngjī zhuāngbèi.|Lưỡi đao huyết hồn là trang bị tấn công.
逐风|zhúfēng|đuổi gió|他有逐风，小心！|Tā yǒu zhúfēng, xiǎoxīn!|Anh ấy có đuổi gió, cẩn thận!
附魔之羽|fùmó zhī yǔ|lông vũ phù phép|我想买附魔之羽。|Wǒ xiǎng mǎi fùmó zhī yǔ.|Tôi muốn mua lông vũ phù phép.
精钢锻刀|jīnggāng duàndāo|đao rèn thép tốt|精钢锻刀是攻击装备。|Jīnggāng duàndāo shì gōngjī zhuāngbèi.|Đao rèn thép tốt là trang bị tấn công.
幽影袖箭|yōuyǐng xiùjiàn|tên giấu tay áo bóng tối|我想买幽影袖箭。|Wǒ xiǎng mǎi yōuyǐng xiùjiàn.|Tôi muốn mua tên giấu tay áo bóng tối.
天衡剑|tiānhéngjiàn|kiếm thiên hành|你买天衡剑了吗？|Nǐ mǎi tiānhéngjiàn le ma?|Bạn mua kiếm thiên hành chưa?
`,
  'Trang bị: Phép': `
咒术典籍|zhòushù diǎnjí|sách thần chú|先买咒术典籍吧。|Xiān mǎi zhòushù diǎnjí ba.|Mua sách thần chú trước đi.
蓝宝石|lánbǎoshí|đá xa-phia, ngọc lam|蓝宝石是法术装备。|Lánbǎoshí shì fǎshù zhuāngbèi.|Đá xa-phia là trang bị phép thuật.
圣者法典|shèngzhě fǎdiǎn|pháp điển của thánh nhân|他有圣者法典，小心！|Tā yǒu shèngzhě fǎdiǎn, xiǎoxīn!|Anh ấy có pháp điển của thánh nhân, cẩn thận!
大棒|dàbàng|gậy lớn|我想买大棒。|Wǒ xiǎng mǎi dàbàng.|Tôi muốn mua gậy lớn.
血族之书|xuèzú zhī shū|sách của huyết tộc|你买血族之书了吗？|Nǐ mǎi xuèzú zhī shū le ma?|Bạn mua sách của huyết tộc chưa?
炽热支配|chìrè zhīpèi|thống trị nóng bỏng|先买炽热支配吧。|Xiān mǎi chìrè zhīpèi ba.|Mua thống trị nóng bỏng trước đi.
梦魇之牙|mèngyǎn zhī yá|nanh ác mộng|梦魇之牙是法术装备。|Mèngyǎn zhī yá shì fǎshù zhuāngbèi.|Nanh ác mộng là trang bị phép thuật.
虚无法杖|xūwú fǎzhàng|gậy phép hư vô|他有虚无法杖，小心！|Tā yǒu xūwú fǎzhàng, xiǎoxīn!|Anh ấy có gậy phép hư vô, cẩn thận!
博学者之怒|bóxuézhě zhī nù|cơn giận của học giả|我想买博学者之怒。|Wǒ xiǎng mǎi bóxuézhě zhī nù.|Tôi muốn mua cơn giận của học giả.
辉月|huīyuè|trăng sáng|你买辉月了吗？|Nǐ mǎi huīyuè le ma?|Bạn mua trăng sáng chưa?
回响之杖|huíxiǎng zhī zhàng|gậy tiếng vọng|先买回响之杖吧。|Xiān mǎi huíxiǎng zhī zhàng ba.|Mua gậy tiếng vọng trước đi.
凝冰之息|níngbīng zhī xī|hơi thở đóng băng|凝冰之息是法术装备。|Níngbīng zhī xī shì fǎshù zhuāngbèi.|Hơi thở đóng băng là trang bị phép thuật.
痛苦面具|tòngkǔ miànjù|mặt nạ đau khổ|他有痛苦面具，小心！|Tā yǒu tòngkǔ miànjù, xiǎoxīn!|Anh ấy có mặt nạ đau khổ, cẩn thận!
巫术法杖|wūshù fǎzhàng|gậy phép phù thủy|我想买巫术法杖。|Wǒ xiǎng mǎi wūshù fǎzhàng.|Tôi muốn mua gậy phép phù thủy.
圣杯|shèngbēi|chén thánh|你买圣杯了吗？|Nǐ mǎi shèngbēi le ma?|Bạn mua chén thánh chưa?
时之预言|shí zhī yùyán|lời tiên tri thời gian|先买时之预言吧。|Xiān mǎi shí zhī yùyán ba.|Mua lời tiên tri thời gian trước đi.
贤者天书|xiánzhě tiānshū|thiên thư của hiền giả|贤者天书是法术装备。|Xiánzhě tiānshū shì fǎshù zhuāngbèi.|Thiên thư của hiền giả là trang bị phép thuật.
噬神之书|shìshén zhī shū|sách nuốt thần|他有噬神之书，小心！|Tā yǒu shìshén zhī shū, xiǎoxīn!|Anh ấy có sách nuốt thần, cẩn thận!
日暮之流|rìmù zhī liú|dòng chảy hoàng hôn|日暮之流是法术装备。|Rìmù zhī liú shì fǎshù zhuāngbèi.|Dòng chảy hoàng hôn là trang bị phép thuật.
金色圣剑|jīnsè shèngjiàn|thánh kiếm vàng|他有金色圣剑，小心！|Tā yǒu jīnsè shèngjiàn, xiǎoxīn!|Anh ấy có thánh kiếm vàng, cẩn thận!
月神|yuèshén|thần mặt trăng|月神是法术装备。|Yuèshén shì fǎshù zhuāngbèi.|Thần mặt trăng là trang bị phép thuật.
魔道之石|módào zhī shí|đá ma đạo|他有魔道之石，小心！|Tā yǒu módào zhī shí, xiǎoxīn!|Anh ấy có đá ma đạo, cẩn thận!
云灵木|yúnlíngmù|gỗ linh mây|我想买云灵木。|Wǒ xiǎng mǎi yúnlíngmù.|Tôi muốn mua gỗ linh mây.
破茧之衣|pòjiǎn zhī yī|áo phá kén|先买破茧之衣吧。|Xiān mǎi pòjiǎn zhī yī ba.|Mua áo phá kén trước đi.
秘法残页|mìfǎ cányè|trang sách bí pháp rách|他有秘法残页，小心！|Tā yǒu mìfǎ cányè, xiǎoxīn!|Anh ấy có trang sách bí pháp rách, cẩn thận!
元流结晶|yuánliú jiéjīng|tinh thể nguyên lưu|你买元流结晶了吗？|Nǐ mǎi yuánliú jiéjīng le ma?|Bạn mua tinh thể nguyên lưu chưa?
`,
  'Trang bị: Thủ': `
红玛瑙|hóng mǎnǎo|mã não đỏ|我想买红玛瑙。|Wǒ xiǎng mǎi hóng mǎnǎo.|Tôi muốn mua mã não đỏ.
布甲|bùjiǎ|giáp vải|你买布甲了吗？|Nǐ mǎi bùjiǎ le ma?|Bạn mua giáp vải chưa?
抗魔披风|kàngmó pīfēng|áo choàng kháng phép|先买抗魔披风吧。|Xiān mǎi kàngmó pīfēng ba.|Mua áo choàng kháng phép trước đi.
力量腰带|lìliàng yāodài|đai lưng sức mạnh|力量腰带是防御装备。|Lìliàng yāodài shì fángyù zhuāngbèi.|Đai lưng sức mạnh là trang bị phòng thủ.
神隐斗篷|shényǐn dǒupeng|áo choàng ẩn thân|他有神隐斗篷，小心！|Tā yǒu shényǐn dǒupeng, xiǎoxīn!|Anh ấy có áo choàng ẩn thân, cẩn thận!
雪山圆盾|xuěshān yuándùn|khiên tròn núi tuyết|我想买雪山圆盾。|Wǒ xiǎng mǎi xuěshān yuándùn.|Tôi muốn mua khiên tròn núi tuyết.
守护者之铠|shǒuhùzhě zhī kǎi|áo giáp của người bảo vệ|你买守护者之铠了吗？|Nǐ mǎi shǒuhùzhě zhī kǎi le ma?|Bạn mua áo giáp của người bảo vệ chưa?
反伤刺甲|fǎnshāng cìjiǎ|giáp gai phản đòn|先买反伤刺甲吧。|Xiān mǎi fǎnshāng cìjiǎ ba.|Mua giáp gai phản đòn trước đi.
血魔之怒|xuèmó zhī nù|cơn giận của huyết ma|血魔之怒是防御装备。|Xuèmó zhī nù shì fángyù zhuāngbèi.|Cơn giận của huyết ma là trang bị phòng thủ.
红莲斗篷|hónglián dǒupeng|áo choàng sen đỏ|他有红莲斗篷，小心！|Tā yǒu hónglián dǒupeng, xiǎoxīn!|Anh ấy có áo choàng sen đỏ, cẩn thận!
霸者重装|bàzhě zhòngzhuāng|trọng giáp bá vương|我想买霸者重装。|Wǒ xiǎng mǎi bàzhě zhòngzhuāng.|Tôi muốn mua trọng giáp bá vương.
冰霜冲击|bīngshuāng chōngjī|xung kích băng sương|你买冰霜冲击了吗？|Nǐ mǎi bīngshuāng chōngjī le ma?|Bạn mua xung kích băng sương chưa?
不祥征兆|bùxiáng zhēngzhào|điềm gở|先买不祥征兆吧。|Xiān mǎi bùxiáng zhēngzhào ba.|Mua điềm gở trước đi.
不死鸟之眼|bùsǐniǎo zhī yǎn|mắt phượng hoàng|不死鸟之眼是防御装备。|Bùsǐniǎo zhī yǎn shì fángyù zhuāngbèi.|Mắt phượng hoàng là trang bị phòng thủ.
魔女斗篷|mónǚ dǒupeng|áo choàng ma nữ|他有魔女斗篷，小心！|Tā yǒu mónǚ dǒupeng, xiǎoxīn!|Anh ấy có áo choàng ma nữ, cẩn thận!
极寒风暴|jíhán fēngbào|bão cực lạnh|我想买极寒风暴。|Wǒ xiǎng mǎi jíhán fēngbào.|Tôi muốn mua bão cực lạnh.
冰痕之握|bīnghén zhī wò|cái nắm vết băng|你买冰痕之握了吗？|Nǐ mǎi bīnghén zhī wò le ma?|Bạn mua cái nắm vết băng chưa?
贤者的庇护|xiánzhě de bìhù|sự che chở của hiền giả|先买贤者的庇护吧。|Xiān mǎi xiánzhě de bìhù ba.|Mua sự che chở của hiền giả trước đi.
暴烈之甲|bàoliè zhī jiǎ|giáp bạo liệt|暴烈之甲是防御装备。|Bàoliè zhī jiǎ shì fángyù zhuāngbèi.|Giáp bạo liệt là trang bị phòng thủ.
怒龙剑盾|nùlóng jiàndùn|kiếm khiên rồng giận|我想买怒龙剑盾。|Wǒ xiǎng mǎi nùlóng jiàndùn.|Tôi muốn mua kiếm khiên rồng giận.
荆棘护手|jīngjí hùshǒu|găng tay gai|你买荆棘护手了吗？|Nǐ mǎi jīngjí hùshǒu le ma?|Bạn mua găng tay gai chưa?
永夜守护|yǒngyè shǒuhù|bảo hộ đêm vĩnh cửu|先买永夜守护吧。|Xiān mǎi yǒngyè shǒuhù ba.|Mua bảo hộ đêm vĩnh cửu trước đi.
原初遗珠|yuánchū yízhū|viên ngọc nguyên sơ|原初遗珠是防御装备。|Yuánchū yízhū shì fángyù zhuāngbèi.|Viên ngọc nguyên sơ là trang bị phòng thủ.
怒魂|nùhún|hồn giận dữ|他有怒魂，小心！|Tā yǒu nùhún, xiǎoxīn!|Anh ấy có hồn giận dữ, cẩn thận!
凛冬|lǐndōng|mùa đông rét buốt|我想买凛冬。|Wǒ xiǎng mǎi lǐndōng.|Tôi muốn mua mùa đông rét buốt.
旭日初光|xùrì chūguāng|ánh sáng bình minh|我想买旭日初光。|Wǒ xiǎng mǎi xùrì chūguāng.|Tôi muốn mua ánh sáng bình minh.
急速铠甲|jísù kǎijiǎ|áo giáp cấp tốc|急速铠甲是防御装备。|Jísù kǎijiǎ shì fángyù zhuāngbèi.|Áo giáp cấp tốc là trang bị phòng thủ.
天地石|tiāndìshí|đá trời đất|先买天地石吧。|Xiān mǎi tiāndìshí ba.|Mua đá trời đất trước đi.
玛瑙护心镜|mǎnǎo hùxīnjìng|gương hộ tâm mã não|他有玛瑙护心镜，小心！|Tā yǒu mǎnǎo hùxīnjìng, xiǎoxīn!|Anh ấy có gương hộ tâm mã não, cẩn thận!
`,
  'Trang bị: Giày, đi rừng, hỗ trợ': `
神速之靴|shénsù zhī xuē|giày thần tốc|他有神速之靴，小心！|Tā yǒu shénsù zhī xuē, xiǎoxīn!|Anh ấy có giày thần tốc, cẩn thận!
影忍之足|yǐngrěn zhī zú|bàn chân ninja|我想买影忍之足。|Wǒ xiǎng mǎi yǐngrěn zhī zú.|Tôi muốn mua bàn chân ninja.
抵抗之靴|dǐkàng zhī xuē|giày kháng cự|你买抵抗之靴了吗？|Nǐ mǎi dǐkàng zhī xuē le ma?|Bạn mua giày kháng cự chưa?
冷静之靴|lěngjìng zhī xuē|giày bình tĩnh|先买冷静之靴吧。|Xiān mǎi lěngjìng zhī xuē ba.|Mua giày bình tĩnh trước đi.
秘法之靴|mìfǎ zhī xuē|giày bí pháp|秘法之靴是移动装备。|Mìfǎ zhī xuē shì yídòng zhuāngbèi.|Giày bí pháp là trang bị di chuyển.
急速战靴|jísù zhànxuē|giày chiến cấp tốc|他有急速战靴，小心！|Tā yǒu jísù zhànxuē, xiǎoxīn!|Anh ấy có giày chiến cấp tốc, cẩn thận!
疾步之靴|jíbù zhī xuē|giày đi nhanh|我想买疾步之靴。|Wǒ xiǎng mǎi jíbù zhī xuē.|Tôi muốn mua giày đi nhanh.
狩猎宽刃|shòuliè kuānrèn|đao rộng săn bắn|你买狩猎宽刃了吗？|Nǐ mǎi shòuliè kuānrèn le ma?|Bạn mua đao rộng săn bắn chưa?
游击弯刀|yóujī wāndāo|đao cong du kích|先买游击弯刀吧。|Xiān mǎi yóujī wāndāo ba.|Mua đao cong du kích trước đi.
巡守利斧|xúnshǒu lìfǔ|rìu sắc tuần tra|巡守利斧是打野装备。|Xúnshǒu lìfǔ shì dǎyě zhuāngbèi.|Rìu sắc tuần tra là trang bị đi rừng.
追击刀锋|zhuījī dāofēng|lưỡi đao truy kích|他有追击刀锋，小心！|Tā yǒu zhuījī dāofēng, xiǎoxīn!|Anh ấy có lưỡi đao truy kích, cẩn thận!
符文大剑|fúwén dàjiàn|đại kiếm cổ ngữ|我想买符文大剑。|Wǒ xiǎng mǎi fúwén dàjiàn.|Tôi muốn mua đại kiếm cổ ngữ.
巨人之握|jùrén zhī wò|cái nắm của người khổng lồ|你买巨人之握了吗？|Nǐ mǎi jùrén zhī wò le ma?|Bạn mua cái nắm của người khổng lồ chưa?
贪婪之噬|tānlán zhī shì|cú cắn tham lam|先买贪婪之噬吧。|Xiān mǎi tānlán zhī shì ba.|Mua cú cắn tham lam trước đi.
学识宝石|xuéshí bǎoshí|đá quý tri thức|你买学识宝石了吗？|Nǐ mǎi xuéshí bǎoshí le ma?|Bạn mua đá quý tri thức chưa?
极影|jíyǐng|bóng cực nhanh|先买极影吧。|Xiān mǎi jíyǐng ba.|Mua bóng cực nhanh trước đi.
近卫|jìnwèi|cận vệ|近卫是辅助装备。|Jìnwèi shì fǔzhù zhuāngbèi.|Cận vệ là trang bị hỗ trợ.
救赎|jiùshú|cứu rỗi, cứu chuộc|他有救赎，小心！|Tā yǒu jiùshú, xiǎoxīn!|Anh ấy có cứu rỗi, cẩn thận!
星泉|xīngquán|suối sao|我想买星泉。|Wǒ xiǎng mǎi xīngquán.|Tôi muốn mua suối sao.
奔狼|bēnláng|sói chạy|你买奔狼了吗？|Nǐ mǎi bēnláng le ma?|Bạn mua sói chạy chưa?
形昭|xíngzhāo|hình hiện rõ|先买形昭吧。|Xiān mǎi xíngzhāo ba.|Mua hình hiện rõ trước đi.
`,
  'Chiêu: Đấu sĩ': `
龙鸣|lóngmíng|tiếng rồng gầm (chiêu)|赵云用了龙鸣。|Zhàoyún yòng le lóngmíng.|Triệu Vân đã dùng “Tiếng rồng gầm”.
惊雷之龙|jīngléi zhī lóng|rồng sấm sét (chiêu)|我喜欢赵云的惊雷之龙。|Wǒ xǐhuan Zhàoyún de jīngléi zhī lóng.|Tôi thích chiêu “Rồng sấm sét” của Triệu Vân.
破云之龙|pòyún zhī lóng|rồng phá mây (chiêu)|赵云有破云之龙这个技能。|Zhàoyún yǒu pòyún zhī lóng zhège jìnéng.|Triệu Vân có chiêu “Rồng phá mây”.
天翔之龙|tiānxiáng zhī lóng|rồng bay trên trời (chiêu)|天翔之龙是赵云的技能。|Tiānxiáng zhī lóng shì Zhàoyún de jìnéng.|“Rồng bay trên trời” là chiêu của Triệu Vân.
石之炼金|shí zhī liànjīn|luyện kim đá (chiêu)|钟无艳用了石之炼金。|Zhōngwúyàn yòng le shí zhī liànjīn.|Chung Vô Diễm đã dùng “Luyện kim đá”.
狂飙突进|kuángbiāo tūjìn|lao tới như bão (chiêu)|我喜欢钟无艳的狂飙突进。|Wǒ xǐhuan Zhōngwúyàn de kuángbiāo tūjìn.|Tôi thích chiêu “Lao tới như bão” của Chung Vô Diễm.
震慑打击|zhènshè dǎjī|đòn đánh trấn áp (chiêu)|钟无艳有震慑打击这个技能。|Zhōngwúyàn yǒu zhènshè dǎjī zhège jìnéng.|Chung Vô Diễm có chiêu “Đòn đánh trấn áp”.
飓风之锤|jùfēng zhī chuí|búa cuồng phong (chiêu)|飓风之锤是钟无艳的技能。|Jùfēng zhī chuí shì Zhōngwúyàn de jìnéng.|“Búa cuồng phong” là chiêu của Chung Vô Diễm.
饕餮血统|tāotiè xuètǒng|huyết thống Thao Thiết (chiêu)|饕餮血统是吕布的技能。|Tāotiè xuètǒng shì Lǚbù de jìnéng.|“Huyết thống Thao Thiết” là chiêu của Lã Bố.
方天画斩|fāngtiān huàzhǎn|nhát chém Phương Thiên (chiêu)|小心吕布的方天画斩！|Xiǎoxīn Lǚbù de fāngtiān huàzhǎn!|Cẩn thận chiêu “Nhát chém Phương Thiên” của Lã Bố!
贪狼之握|tānláng zhī wò|cái nắm của sói tham (chiêu)|吕布用了贪狼之握。|Lǚbù yòng le tānláng zhī wò.|Lã Bố đã dùng “Cái nắm của sói tham”.
魔神降世|móshén jiàngshì|ma thần giáng thế (chiêu)|我喜欢吕布的魔神降世。|Wǒ xǐhuan Lǚbù de móshén jiàngshì.|Tôi thích chiêu “Ma thần giáng thế” của Lã Bố.
争霸|zhēngbà|tranh bá (chiêu)|小心曹操的争霸！|Xiǎoxīn Cáocāo de zhēngbà!|Cẩn thận chiêu “Tranh bá” của Tào Thao!
霸道之刃|bàdào zhī rèn|lưỡi đao bá đạo (chiêu)|曹操用了霸道之刃。|Cáocāo yòng le bàdào zhī rèn.|Tào Thao đã dùng “Lưỡi đao bá đạo”.
纵横天下|zònghéng tiānxià|tung hoành thiên hạ (chiêu)|我喜欢曹操的纵横天下。|Wǒ xǐhuan Cáocāo de zònghéng tiānxià.|Tôi thích chiêu “Tung hoành thiên hạ” của Tào Thao.
浴血枭雄|yùxuè xiāoxióng|kiêu hùng tắm máu (chiêu)|曹操有浴血枭雄这个技能。|Cáocāo yǒu yùxuè xiāoxióng zhège jìnéng.|Tào Thao có chiêu “Kiêu hùng tắm máu”.
激怒|jīnù|chọc giận, nổi giận (chiêu)|激怒是典韦的技能。|Jīnù shì Diǎnwéi de jìnéng.|“Chọc giận, nổi giận” là chiêu của Điển Vi.
红眼|hóngyǎn|mắt đỏ (chiêu)|小心典韦的红眼！|Xiǎoxīn Diǎnwéi de hóngyǎn!|Cẩn thận chiêu “Mắt đỏ” của Điển Vi!
嗜血|shìxuè|khát máu (chiêu)|典韦用了嗜血。|Diǎnwéi yòng le shìxuè.|Điển Vi đã dùng “Khát máu”.
二天一流|èrtiān yīliú|Nhị Thiên Nhất Lưu (phái song kiếm)|我喜欢宫本武藏的二天一流。|Wǒ xǐhuan Gōngběnwǔzàng de èrtiān yīliú.|Tôi thích chiêu “Nhị Thiên Nhất Lưu” của Miyamoto Musashi.
空明斩|kōngmíng zhǎn|nhát chém Không Minh (chiêu)|宫本武藏有空明斩这个技能。|Gōngběnwǔzàng yǒu kōngmíng zhǎn zhège jìnéng.|Miyamoto Musashi có chiêu “Nhát chém Không Minh”.
神速|shénsù|thần tốc (chiêu)|神速是宫本武藏的技能。|Shénsù shì Gōngběnwǔzàng de jìnéng.|“Thần tốc” là chiêu của Miyamoto Musashi.
一决生死|yìjué shēngsǐ|quyết một trận sống chết (chiêu)|小心宫本武藏的一决生死！|Xiǎoxīn Gōngběnwǔzàng de yìjué shēngsǐ!|Cẩn thận chiêu “Quyết một trận sống chết” của Miyamoto Musashi!
真言心经|zhēnyán xīnjīng|chân ngôn Tâm Kinh (chiêu)|达摩有真言心经这个技能。|Dámó yǒu zhēnyán xīnjīng zhège jìnéng.|Đạt Ma có chiêu “Chân ngôn Tâm Kinh”.
真言无相|zhēnyán wúxiàng|chân ngôn vô tướng (chiêu)|真言无相是达摩的技能。|Zhēnyán wúxiàng shì Dámó de jìnéng.|“Chân ngôn vô tướng” là chiêu của Đạt Ma.
真言明王|zhēnyán míngwáng|chân ngôn Minh Vương (chiêu)|小心达摩的真言明王！|Xiǎoxīn Dámó de zhēnyán míngwáng!|Cẩn thận chiêu “Chân ngôn Minh Vương” của Đạt Ma!
真言普渡|zhēnyán pǔdù|chân ngôn phổ độ (chiêu)|达摩用了真言普渡。|Dámó yòng le zhēnyán pǔdù.|Đạt Ma đã dùng “Chân ngôn phổ độ”.
师道尊严|shīdào zūnyán|tôn nghiêm đạo thầy (chiêu)|小心老夫子的师道尊严！|Xiǎoxīn Lǎofūzǐ de shīdào zūnyán!|Cẩn thận chiêu “Tôn nghiêm đạo thầy” của Lão Phu Tử!
圣人训诫|shèngrén xùnjiè|lời răn của thánh nhân (chiêu)|老夫子用了圣人训诫。|Lǎofūzǐ yòng le shèngrén xùnjiè.|Lão Phu Tử đã dùng “Lời răn của thánh nhân”.
举一反三|jǔyī fǎnsān|học một biết ba (chiêu)|我喜欢老夫子的举一反三。|Wǒ xǐhuan Lǎofūzǐ de jǔyī fǎnsān.|Tôi thích chiêu “Học một biết ba” của Lão Phu Tử.
圣人之威|shèngrén zhī wēi|uy lực thánh nhân (chiêu)|老夫子有圣人之威这个技能。|Lǎofūzǐ yǒu shèngrén zhī wēi zhège jìnéng.|Lão Phu Tử có chiêu “Uy lực thánh nhân”.
一骑当千|yíjì dāngqiān|một người chọi nghìn quân (chiêu)|一骑当千是关羽的技能。|Yíjì dāngqiān shì Guānyǔ de jìnéng.|“Một người chọi nghìn quân” là chiêu của Quan Vũ.
单刀赴会|dāndāo fùhuì|một mình một đao dự hội (chiêu)|小心关羽的单刀赴会！|Xiǎoxīn Guānyǔ de dāndāo fùhuì!|Cẩn thận chiêu “Một mình một đao dự hội” của Quan Vũ!
青龙偃月|qīnglóng yǎnyuè|Thanh Long Yển Nguyệt (chiêu)|关羽用了青龙偃月。|Guānyǔ yòng le qīnglóng yǎnyuè.|Quan Vũ đã dùng “Thanh Long Yển Nguyệt”.
刀锋铁骑|dāofēng tiějì|thiết kỵ lưỡi đao (chiêu)|我喜欢关羽的刀锋铁骑。|Wǒ xǐhuan Guānyǔ de dāofēng tiějì.|Tôi thích chiêu “Thiết kỵ lưỡi đao” của Quan Vũ.
长城巡守者|chángchéng xúnshǒuzhě|người tuần tra Trường Thành (chiêu)|小心花木兰的长城巡守者！|Xiǎoxīn Huāmùlán de chángchéng xúnshǒuzhě!|Cẩn thận chiêu “Người tuần tra Trường Thành” của Hoa Mộc Lan!
空裂斩|kōngliè zhǎn|nhát chém xé không (chiêu)|花木兰用了空裂斩。|Huāmùlán yòng le kōngliè zhǎn.|Hoa Mộc Lan đã dùng “Nhát chém xé không”.
旋舞之华|xuánwǔ zhī huá|vẻ đẹp điệu múa xoay (chiêu)|我喜欢花木兰的旋舞之华。|Wǒ xǐhuan Huāmùlán de xuánwǔ zhī huá.|Tôi thích chiêu “Vẻ đẹp điệu múa xoay” của Hoa Mộc Lan.
绽放刀锋|zhànfàng dāofēng|lưỡi đao nở rộ (chiêu)|花木兰有绽放刀锋这个技能。|Huāmùlán yǒu zhànfàng dāofēng zhège jìnéng.|Hoa Mộc Lan có chiêu “Lưỡi đao nở rộ”.
圣光守护|shèngguāng shǒuhù|thánh quang bảo hộ (chiêu)|小心亚瑟的圣光守护！|Xiǎoxīn Yàsè de shèngguāng shǒuhù!|Cẩn thận chiêu “Thánh quang bảo hộ” của Arthur!
誓约之盾|shìyuē zhī dùn|khiên lời thề (chiêu)|亚瑟用了誓约之盾。|Yàsè yòng le shìyuē zhī dùn.|Arthur đã dùng “Khiên lời thề”.
回旋打击|huíxuán dǎjī|đòn đánh xoay (chiêu)|我喜欢亚瑟的回旋打击。|Wǒ xǐhuan Yàsè de huíxuán dǎjī.|Tôi thích chiêu “Đòn đánh xoay” của Arthur.
圣剑裁决|shèngjiàn cáijué|thánh kiếm phán quyết (chiêu)|亚瑟有圣剑裁决这个技能。|Yàsè yǒu shèngjiàn cáijué zhège jìnéng.|Arthur có chiêu “Thánh kiếm phán quyết”.
强化霰弹|qiánghuà xiàndàn|đạn ghém cường hóa (chiêu)|我喜欢刘备的强化霰弹。|Wǒ xǐhuan Liúbèi de qiánghuà xiàndàn.|Tôi thích chiêu “Đạn ghém cường hóa” của Lưu Bị.
双重射击|shuāngchóng shèjī|bắn kép (chiêu)|刘备有双重射击这个技能。|Liúbèi yǒu shuāngchóng shèjī zhège jìnéng.|Lưu Bị có chiêu “Bắn kép”.
身先士卒|shēn xiān shìzú|đi đầu binh sĩ (chiêu)|身先士卒是刘备的技能。|Shēn xiān shìzú shì Liúbèi de jìnéng.|“Đi đầu binh sĩ” là chiêu của Lưu Bị.
以德服人|yǐ dé fú rén|lấy đức thu phục người (chiêu)|小心刘备的以德服人！|Xiǎoxīn Liúbèi de yǐ dé fú rén!|Cẩn thận chiêu “Lấy đức thu phục người” của Lưu Bị!
神智侵蚀|shénzhì qīnshí|ăn mòn thần trí (chiêu)|我喜欢杨戬的神智侵蚀。|Wǒ xǐhuan Yángjiǎn de shénzhì qīnshí.|Tôi thích chiêu “Ăn mòn thần trí” của Dương Tiễn.
逆转乾坤|nìzhuǎn qiánkūn|xoay chuyển càn khôn (chiêu)|杨戬有逆转乾坤这个技能。|Yángjiǎn yǒu nìzhuǎn qiánkūn zhège jìnéng.|Dương Tiễn có chiêu “Xoay chuyển càn khôn”.
虚妄破灭|xūwàng pòmiè|phá tan ảo vọng (chiêu)|虚妄破灭是杨戬的技能。|Xūwàng pòmiè shì Yángjiǎn de jìnéng.|“Phá tan ảo vọng” là chiêu của Dương Tiễn.
根源之目|gēnyuán zhī mù|con mắt cội nguồn (chiêu)|小心杨戬的根源之目！|Xiǎoxīn Yángjiǎn de gēnyuán zhī mù!|Cẩn thận chiêu “Con mắt cội nguồn” của Dương Tiễn!
真神觉醒|zhēnshén juéxǐng|chân thần thức tỉnh (chiêu)|雅典娜用了真神觉醒。|Yǎdiǎnnà yòng le zhēnshén juéxǐng.|Athena đã dùng “Chân thần thức tỉnh”.
神圣进军|shénshèng jìnjūn|cuộc hành quân thần thánh (chiêu)|我喜欢雅典娜的神圣进军。|Wǒ xǐhuan Yǎdiǎnnà de shénshèng jìnjūn.|Tôi thích chiêu “Cuộc hành quân thần thánh” của Athena.
贯穿之枪|guànchuān zhī qiāng|thương xuyên thấu (chiêu)|雅典娜有贯穿之枪这个技能。|Yǎdiǎnnà yǒu guànchuān zhī qiāng zhège jìnéng.|Athena có chiêu “Thương xuyên thấu”.
敬畏圣盾|jìngwèi shèngdùn|thánh khiên kính sợ (chiêu)|敬畏圣盾是雅典娜的技能。|Jìngwèi shèngdùn shì Yǎdiǎnnà de jìnéng.|“Thánh khiên kính sợ” là chiêu của Athena.
炙炼火种|zhìliàn huǒzhǒng|mồi lửa tôi luyện (chiêu)|哪吒有炙炼火种这个技能。|Nézhā yǒu zhìliàn huǒzhǒng zhège jìnéng.|Na Tra có chiêu “Mồi lửa tôi luyện”.
火焰三尖枪|huǒyàn sānjiānqiāng|thương lửa ba mũi (chiêu)|火焰三尖枪是哪吒的技能。|Huǒyàn sānjiānqiāng shì Nézhā de jìnéng.|“Thương lửa ba mũi” là chiêu của Na Tra.
混天绫束|hùntiānlíng shù|dải lụa Hỗn Thiên trói (chiêu)|小心哪吒的混天绫束！|Xiǎoxīn Nézhā de hùntiānlíng shù!|Cẩn thận chiêu “Dải lụa Hỗn Thiên trói” của Na Tra!
乾坤天降|qiánkūn tiānjiàng|càn khôn giáng trời (chiêu)|哪吒用了乾坤天降。|Nézhā yòng le qiánkūn tiānjiàng.|Na Tra đã dùng “Càn khôn giáng trời”.
修罗之魂|xiūluó zhī hún|hồn Tu La (chiêu)|铠有修罗之魂这个技能。|Kǎi yǒu xiūluó zhī hún zhège jìnéng.|Khải có chiêu “Hồn Tu La”.
回旋之刃|huíxuán zhī rèn|lưỡi đao xoay (chiêu)|回旋之刃是铠的技能。|Huíxuán zhī rèn shì Kǎi de jìnéng.|“Lưỡi đao xoay” là chiêu của Khải.
极刃风暴|jírèn fēngbào|bão lưỡi đao cực hạn (chiêu)|小心铠的极刃风暴！|Xiǎoxīn Kǎi de jírèn fēngbào!|Cẩn thận chiêu “Bão lưỡi đao cực hạn” của Khải!
不灭魔躯|búmiè móqū|thân ma bất diệt (chiêu)|铠用了不灭魔躯。|Kǎi yòng le búmiè móqū.|Khải đã dùng “Thân ma bất diệt”.
无畏战车|wúwèi zhànchē|chiến xa không sợ hãi (chiêu)|狂铁用了无畏战车。|Kuángtiě yòng le wúwèi zhànchē.|Cuồng Thiết đã dùng “Chiến xa không sợ hãi”.
碎裂之刃|suìliè zhī rèn|lưỡi đao vỡ nát (chiêu)|我喜欢狂铁的碎裂之刃。|Wǒ xǐhuan Kuángtiě de suìliè zhī rèn.|Tôi thích chiêu “Lưỡi đao vỡ nát” của Cuồng Thiết.
强袭风暴|qiángxí fēngbào|bão cường tập (chiêu)|狂铁有强袭风暴这个技能。|Kuángtiě yǒu qiángxí fēngbào zhège jìnéng.|Cuồng Thiết có chiêu “Bão cường tập”.
力场压制|lìchǎng yāzhì|áp chế trường lực (chiêu)|力场压制是狂铁的技能。|Lìchǎng yāzhì shì Kuángtiě de jìnéng.|“Áp chế trường lực” là chiêu của Cuồng Thiết.
灰暗利刃|huī'àn lìrèn|lưỡi đao u tối (chiêu)|小心李信的灰暗利刃！|Xiǎoxīn Lǐxìn de huī'àn lìrèn!|Cẩn thận chiêu “Lưỡi đao u tối” của Lý Tín!
急速突进|jísù tūjìn|lao tới cấp tốc (chiêu)|李信用了急速突进。|Lǐxìn yòng le jísù tūjìn.|Lý Tín đã dùng “Lao tới cấp tốc”.
强力斩击|qiánglì zhǎnjī|nhát chém mạnh mẽ (chiêu)|我喜欢李信的强力斩击。|Wǒ xǐhuan Lǐxìn de qiánglì zhǎnjī.|Tôi thích chiêu “Nhát chém mạnh mẽ” của Lý Tín.
力量觉醒光|lìliàng juéxǐng guāng|sức mạnh thức tỉnh: ánh sáng (chiêu)|李信有力量觉醒光这个技能。|Lǐxìn yǒu lìliàng juéxǐng guāng zhège jìnéng.|Lý Tín có chiêu “Sức mạnh thức tỉnh: ánh sáng”.
力量觉醒暗|lìliàng juéxǐng àn|sức mạnh thức tỉnh: bóng tối (chiêu)|力量觉醒暗是李信的技能。|Lìliàng juéxǐng àn shì Lǐxìn de jìnéng.|“Sức mạnh thức tỉnh: bóng tối” là chiêu của Lý Tín.
盘古斧|Pángǔ fǔ|rìu Bàn Cổ (chiêu)|我喜欢盘古的盘古斧。|Wǒ xǐhuan Pángǔ de Pángǔ fǔ.|Tôi thích chiêu “Rìu Bàn Cổ” của Bàn Cổ.
狂怒突袭|kuángnù tūxí|đột kích cuồng nộ (chiêu)|盘古有狂怒突袭这个技能。|Pángǔ yǒu kuángnù tūxí zhège jìnéng.|Bàn Cổ có chiêu “Đột kích cuồng nộ”.
压制之握|yāzhì zhī wò|cái nắm áp chế (chiêu)|压制之握是盘古的技能。|Yāzhì zhī wò shì Pángǔ de jìnéng.|“Cái nắm áp chế” là chiêu của Bàn Cổ.
开天辟地|kāitiān pìdì|khai thiên lập địa (chiêu)|小心盘古的开天辟地！|Xiǎoxīn Pángǔ de kāitiān pìdì!|Cẩn thận chiêu “Khai thiên lập địa” của Bàn Cổ!
星辰之赐|xīngchén zhī cì|món quà của sao trời (chiêu)|星辰之赐是曜的技能。|Xīngchén zhī cì shì Yào de jìnéng.|“Món quà của sao trời” là chiêu của Diệu.
裂空斩|lièkōng zhǎn|nhát chém xé trời (chiêu)|小心曜的裂空斩！|Xiǎoxīn Yào de lièkōng zhǎn!|Cẩn thận chiêu “Nhát chém xé trời” của Diệu!
逐星|zhúxīng|đuổi sao (chiêu)|曜用了逐星。|Yào yòng le zhúxīng.|Diệu đã dùng “Đuổi sao”.
归尘|guīchén|về với cát bụi (chiêu)|我喜欢曜的归尘。|Wǒ xǐhuan Yào de guīchén.|Tôi thích chiêu “Về với cát bụi” của Diệu.
魔影突袭|móyǐng tūxí|ma ảnh đột kích (chiêu)|马超有魔影突袭这个技能。|Mǎchāo yǒu móyǐng tūxí zhège jìnéng.|Mã Siêu có chiêu “Ma ảnh đột kích”.
萧索之刃|xiāosuǒ zhī rèn|lưỡi đao tiêu điều (chiêu)|萧索之刃是马超的技能。|Xiāosuǒ zhī rèn shì Mǎchāo de jìnéng.|“Lưỡi đao tiêu điều” là chiêu của Mã Siêu.
日落孤枪|rìluò gūqiāng|cây thương cô độc lúc mặt trời lặn (chiêu)|小心马超的日落孤枪！|Xiǎoxīn Mǎchāo de rìluò gūqiāng!|Cẩn thận chiêu “Cây thương cô độc lúc mặt trời lặn” của Mã Siêu!
万刃归鞘|wànrèn guīqiào|vạn đao về vỏ (chiêu)|马超用了万刃归鞘。|Mǎchāo yòng le wànrèn guīqiào.|Mã Siêu đã dùng “Vạn đao về vỏ”.
七星光芒剑|qīxīng guāngmángjiàn|kiếm hào quang bảy sao (chiêu)|夏洛特用了七星光芒剑。|Xiàluòtè yòng le qīxīng guāngmángjiàn.|Charlotte đã dùng “Kiếm hào quang bảy sao”.
迅光三角剑|xùnguāng sānjiǎojiàn|kiếm tam giác ánh chớp (chiêu)|我喜欢夏洛特的迅光三角剑。|Wǒ xǐhuan Xiàluòtè de xùnguāng sānjiǎojiàn.|Tôi thích chiêu “Kiếm tam giác ánh chớp” của Charlotte.
前进喷泉|qiánjìn pēnquán|suối phun tiến lên (chiêu)|夏洛特有前进喷泉这个技能。|Xiàluòtè yǒu qiánjìn pēnquán zhège jìnéng.|Charlotte có chiêu “Suối phun tiến lên”.
破空光剑|pòkōng guāngjiàn|quang kiếm phá không (chiêu)|破空光剑是夏洛特的技能。|Pòkōng guāngjiàn shì Xiàluòtè de jìnéng.|“Quang kiếm phá không” là chiêu của Charlotte.
天雷引|tiānléiyǐn|gọi sấm trời (chiêu)|天雷引是司空震的技能。|Tiānléiyǐn shì Sīkōngzhèn de jìnéng.|“Gọi sấm trời” là chiêu của Tư Không Chấn.
奔雷疾|bēnléijí|sấm chạy nhanh (chiêu)|小心司空震的奔雷疾！|Xiǎoxīn Sīkōngzhèn de bēnléijí!|Cẩn thận chiêu “Sấm chạy nhanh” của Tư Không Chấn!
狂雷击|kuángléijī|đòn sấm cuồng (chiêu)|司空震用了狂雷击。|Sīkōngzhèn yòng le kuángléijī.|Tư Không Chấn đã dùng “Đòn sấm cuồng”.
雷霆万钧|léitíng wànjūn|mạnh như sấm sét (chiêu)|我喜欢司空震的雷霆万钧。|Wǒ xǐhuan Sīkōngzhèn de léitíng wànjūn.|Tôi thích chiêu “Mạnh như sấm sét” của Tư Không Chấn.
枪意掠火|qiāngyì lüèhuǒ|ý thương lướt lửa (chiêu)|我喜欢云缨的枪意掠火。|Wǒ xǐhuan Yúnyīng de qiāngyì lüèhuǒ.|Tôi thích chiêu “Ý thương lướt lửa” của Vân Anh.
断月|duànyuè|cắt trăng (chiêu)|云缨有断月这个技能。|Yúnyīng yǒu duànyuè zhège jìnéng.|Vân Anh có chiêu “Cắt trăng”.
追云|zhuīyún|đuổi mây (chiêu)|追云是云缨的技能。|Zhuīyún shì Yúnyīng de jìnéng.|“Đuổi mây” là chiêu của Vân Anh.
气随心动|qì suí xīn dòng|khí theo tâm mà động (chiêu)|气随心动是赵怀真的技能。|Qì suí xīn dòng shì Zhàohuáizhēn de jìnéng.|“Khí theo tâm mà động” là chiêu của Triệu Hoài Chân.
拨云见明|bōyún jiànmíng|vén mây thấy sáng (chiêu)|小心赵怀真的拨云见明！|Xiǎoxīn Zhàohuáizhēn de bōyún jiànmíng!|Cẩn thận chiêu “Vén mây thấy sáng” của Triệu Hoài Chân!
气定神凝|qìdìng shénníng|bình tĩnh tập trung (chiêu)|赵怀真用了气定神凝。|Zhàohuáizhēn yòng le qìdìng shénníng.|Triệu Hoài Chân đã dùng “Bình tĩnh tập trung”.
阴阳逆转|yīnyáng nìzhuǎn|âm dương đảo ngược (chiêu)|我喜欢赵怀真的阴阳逆转。|Wǒ xǐhuan Zhàohuáizhēn de yīnyáng nìzhuǎn.|Tôi thích chiêu “Âm dương đảo ngược” của Triệu Hoài Chân.
稍微摸鱼一下|shāowēi mōyú yíxià|lười biếng một chút (chiêu)|我喜欢姬小满的稍微摸鱼一下。|Wǒ xǐhuan Jīxiǎomǎn de shāowēi mōyú yíxià.|Tôi thích chiêu “Lười biếng một chút” của Cơ Tiểu Mãn.
随变一式|suíbiàn yīshì|tùy biến chiêu một (chiêu)|姬小满有随变一式这个技能。|Jīxiǎomǎn yǒu suíbiàn yīshì zhège jìnéng.|Cơ Tiểu Mãn có chiêu “Tùy biến chiêu một”.
随变二式|suíbiàn èrshì|tùy biến chiêu hai (chiêu)|随变二式是姬小满的技能。|Suíbiàn èrshì shì Jīxiǎomǎn de jìnéng.|“Tùy biến chiêu hai” là chiêu của Cơ Tiểu Mãn.
稍微认真一点|shāowēi rènzhēn yìdiǎn|nghiêm túc hơn một chút (chiêu)|小心姬小满的稍微认真一点！|Xiǎoxīn Jīxiǎomǎn de shāowēi rènzhēn yìdiǎn!|Cẩn thận chiêu “Nghiêm túc hơn một chút” của Cơ Tiểu Mãn!
剑啸|jiànxiào|tiếng kiếm rít (chiêu)|亚连用了剑啸。|Yàlián yòng le jiànxiào.|Allain đã dùng “Tiếng kiếm rít”.
流星斩|liúxīng zhǎn|nhát chém sao băng (chiêu)|我喜欢亚连的流星斩。|Wǒ xǐhuan Yàlián de liúxīng zhǎn.|Tôi thích chiêu “Nhát chém sao băng” của Allain.
逐月闪|zhúyuè shǎn|lướt đuổi trăng (chiêu)|亚连有逐月闪这个技能。|Yàlián yǒu zhúyuè shǎn zhège jìnéng.|Allain có chiêu “Lướt đuổi trăng”.
落日斩|luòrì zhǎn|nhát chém mặt trời lặn (chiêu)|落日斩是亚连的技能。|Luòrì zhǎn shì Yàlián de jìnéng.|“Nhát chém mặt trời lặn” là chiêu của Allain.
命运洞察|mìngyùn dòngchá|thấu hiểu vận mệnh (chiêu)|命运洞察是海诺的技能。|Mìngyùn dòngchá shì Hǎinuò de jìnéng.|“Thấu hiểu vận mệnh” là chiêu của Hải Nặc.
命刃追芒|mìngrèn zhuīmáng|lưỡi đao mệnh đuổi ánh sáng (chiêu)|小心海诺的命刃追芒！|Xiǎoxīn Hǎinuò de mìngrèn zhuīmáng!|Cẩn thận chiêu “Lưỡi đao mệnh đuổi ánh sáng” của Hải Nặc!
命刃旋击|mìngrèn xuánjī|lưỡi đao mệnh xoay chém (chiêu)|海诺用了命刃旋击。|Hǎinuò yòng le mìngrèn xuánjī.|Hải Nặc đã dùng “Lưỡi đao mệnh xoay chém”.
命途行游|mìngtú xíngyóu|lãng du trên đường đời (chiêu)|我喜欢海诺的命途行游。|Wǒ xǐhuan Hǎinuò de mìngtú xíngyóu.|Tôi thích chiêu “Lãng du trên đường đời” của Hải Nặc.
命运回溯|mìngyùn huísù|ngược dòng vận mệnh (chiêu)|海诺有命运回溯这个技能。|Hǎinuò yǒu mìngyùn huísù zhège jìnéng.|Hải Nặc có chiêu “Ngược dòng vận mệnh”.
鸣戈|mínggē|tiếng giáo vang (chiêu)|鸣戈是大司命的技能。|Mínggē shì Dàsīmìng de jìnéng.|“Tiếng giáo vang” là chiêu của Đại Tư Mệnh.
往生途|wǎngshēngtú|đường vãng sinh (chiêu)|小心大司命的往生途！|Xiǎoxīn Dàsīmìng de wǎngshēngtú!|Cẩn thận chiêu “Đường vãng sinh” của Đại Tư Mệnh!
寂无器|jìwúqì|vũ khí tịch diệt (chiêu)|大司命用了寂无器。|Dàsīmìng yòng le jìwúqì.|Đại Tư Mệnh đã dùng “Vũ khí tịch diệt”.
魂归忘忧|húnguī wàngyōu|hồn về cõi quên sầu (chiêu)|我喜欢大司命的魂归忘忧。|Wǒ xǐhuan Dàsīmìng de húnguī wàngyōu.|Tôi thích chiêu “Hồn về cõi quên sầu” của Đại Tư Mệnh.
羽刃回旋|yǔrèn huíxuán|đao lông vũ xoay (chiêu)|羽刃回旋是影的技能。|Yǔrèn huíxuán shì Yǐng de jìnéng.|“Đao lông vũ xoay” là chiêu của Ảnh.
狂热舞步|kuángrè wǔbù|bước nhảy cuồng nhiệt (chiêu)|小心影的狂热舞步！|Xiǎoxīn Yǐng de kuángrè wǔbù!|Cẩn thận chiêu “Bước nhảy cuồng nhiệt” của Ảnh!
翎羽风暴|língyǔ fēngbào|bão lông vũ (chiêu)|影用了翎羽风暴。|Yǐng yòng le língyǔ fēngbào.|Ảnh đã dùng “Bão lông vũ”.
最后的狂舞|zuìhòu de kuángwǔ|điệu múa cuồng cuối cùng (chiêu)|我喜欢影的最后的狂舞。|Wǒ xǐhuan Yǐng de zuìhòu de kuángwǔ.|Tôi thích chiêu “Điệu múa cuồng cuối cùng” của Ảnh.
五兵传人|wǔbīng chuánrén|truyền nhân năm binh khí (chiêu)|小心蚩奼的五兵传人！|Xiǎoxīn Chīchà de wǔbīng chuánrén!|Cẩn thận chiêu “Truyền nhân năm binh khí” của Xi Xá!
殳倾千山|shū qīng qiānshān|cây thù đổ nghìn núi (chiêu)|蚩奼用了殳倾千山。|Chīchà yòng le shū qīng qiānshān.|Xi Xá đã dùng “Cây thù đổ nghìn núi”.
矛碎六合|máo suì liùhé|giáo phá sáu phương (chiêu)|我喜欢蚩奼的矛碎六合。|Wǒ xǐhuan Chīchà de máo suì liùhé.|Tôi thích chiêu “Giáo phá sáu phương” của Xi Xá.
兵主再临|bīngzhǔ zàilín|chúa binh khí trở lại (chiêu)|蚩奼有兵主再临这个技能。|Chīchà yǒu bīngzhǔ zàilín zhège jìnéng.|Xi Xá có chiêu “Chúa binh khí trở lại”.
血吻|xuèwěn|nụ hôn máu (chiêu)|小心绯泪的血吻！|Xiǎoxīn Fēilèi de xuèwěn!|Cẩn thận chiêu “Nụ hôn máu” của Phi Lệ!
刺骨|cìgǔ|buốt xương (chiêu)|绯泪用了刺骨。|Fēilèi yòng le cìgǔ.|Phi Lệ đã dùng “Buốt xương”.
缠魂|chánhún|quấn lấy hồn (chiêu)|我喜欢绯泪的缠魂。|Wǒ xǐhuan Fēilèi de chánhún.|Tôi thích chiêu “Quấn lấy hồn” của Phi Lệ.
夺命|duómìng|đoạt mạng (chiêu)|绯泪有夺命这个技能。|Fēilèi yǒu duómìng zhège jìnéng.|Phi Lệ có chiêu “Đoạt mạng”.
四方成象|sìfāng chéngxiàng|bốn phương thành tượng (chiêu)|四方成象是伏鹤的技能。|Sìfāng chéngxiàng shì Fúhè de jìnéng.|“Bốn phương thành tượng” là chiêu của Phục Hạc.
周流|zhōuliú|chảy vòng quanh (chiêu)|小心伏鹤的周流！|Xiǎoxīn Fúhè de zhōuliú!|Cẩn thận chiêu “Chảy vòng quanh” của Phục Hạc!
变通|biàntōng|linh hoạt ứng biến (chiêu)|伏鹤用了变通。|Fúhè yòng le biàntōng.|Phục Hạc đã dùng “Linh hoạt ứng biến”.
八卦洞真|bāguà dòngzhēn|bát quái thấu chân lý (chiêu)|我喜欢伏鹤的八卦洞真。|Wǒ xǐhuan Fúhè de bāguà dòngzhēn.|Tôi thích chiêu “Bát quái thấu chân lý” của Phục Hạc.
`,
  'Chiêu: Pháp sư': `
治愈微笑|zhìyù wēixiào|nụ cười chữa lành (chiêu)|我喜欢小乔的治愈微笑。|Wǒ xǐhuan Xiǎoqiáo de zhìyù wēixiào.|Tôi thích chiêu “Nụ cười chữa lành” của Tiểu Kiều.
绽放之舞|zhànfàng zhī wǔ|điệu múa nở rộ (chiêu)|小乔有绽放之舞这个技能。|Xiǎoqiáo yǒu zhànfàng zhī wǔ zhège jìnéng.|Tiểu Kiều có chiêu “Điệu múa nở rộ”.
甜蜜恋风|tiánmì liànfēng|gió tình ngọt ngào (chiêu)|甜蜜恋风是小乔的技能。|Tiánmì liànfēng shì Xiǎoqiáo de jìnéng.|“Gió tình ngọt ngào” là chiêu của Tiểu Kiều.
星华缭乱|xīnghuá liáoluàn|ánh sao rực rỡ (chiêu)|小心小乔的星华缭乱！|Xiǎoxīn Xiǎoqiáo de xīnghuá liáoluàn!|Cẩn thận chiêu “Ánh sao rực rỡ” của Tiểu Kiều!
兼爱非攻|jiān'ài fēigōng|yêu mọi người và phản đối chiến tranh (chiêu)|小心墨子的兼爱非攻！|Xiǎoxīn Mòzǐ de jiān'ài fēigōng!|Cẩn thận chiêu “Yêu mọi người và phản đối chiến tranh” của Mặc Tử!
和平漫步|hépíng mànbù|dạo bước hòa bình (chiêu)|墨子用了和平漫步。|Mòzǐ yòng le hépíng mànbù.|Mặc Tử đã dùng “Dạo bước hòa bình”.
机关重炮|jīguān zhòngpào|đại pháo cơ quan (chiêu)|我喜欢墨子的机关重炮。|Wǒ xǐhuan Mòzǐ de jīguān zhòngpào.|Tôi thích chiêu “Đại pháo cơ quan” của Mặc Tử.
墨守成规|mòshǒu chéngguī|khư khư giữ lề lối cũ (chiêu)|墨子有墨守成规这个技能。|Mòzǐ yǒu mòshǒu chéngguī zhège jìnéng.|Mặc Tử có chiêu “Khư khư giữ lề lối cũ”.
失心|shīxīn|mất trí, mất hồn (chiêu)|失心是妲己的技能。|Shīxīn shì Dájǐ de jìnéng.|“Mất trí, mất hồn” là chiêu của Đát Kỷ.
灵魂冲击|línghún chōngjī|xung kích linh hồn (chiêu)|小心妲己的灵魂冲击！|Xiǎoxīn Dájǐ de línghún chōngjī!|Cẩn thận chiêu “Xung kích linh hồn” của Đát Kỷ!
偶像魅力|ǒuxiàng mèilì|sức hút thần tượng (chiêu)|妲己用了偶像魅力。|Dájǐ yòng le ǒuxiàng mèilì.|Đát Kỷ đã dùng “Sức hút thần tượng”.
女王崇拜|nǚwáng chóngbài|sùng bái nữ vương (chiêu)|我喜欢妲己的女王崇拜。|Wǒ xǐhuan Dájǐ de nǚwáng chóngbài.|Tôi thích chiêu “Sùng bái nữ vương” của Đát Kỷ.
王者审判|wángzhě shěnpàn|phán xét của vương giả (chiêu)|嬴政有王者审判这个技能。|Yíngzhèng yǒu wángzhě shěnpàn zhège jìnéng.|Doanh Chính có chiêu “Phán xét của vương giả”.
王者惩戒|wángzhě chéngjiè|trừng phạt của vương giả (chiêu)|王者惩戒是嬴政的技能。|Wángzhě chéngjiè shì Yíngzhèng de jìnéng.|“Trừng phạt của vương giả” là chiêu của Doanh Chính.
王者守御|wángzhě shǒuyù|phòng ngự của vương giả (chiêu)|小心嬴政的王者守御！|Xiǎoxīn Yíngzhèng de wángzhě shǒuyù!|Cẩn thận chiêu “Phòng ngự của vương giả” của Doanh Chính!
至尊王权|zhìzūn wángquán|vương quyền tối cao (chiêu)|嬴政用了至尊王权。|Yíngzhèng yòng le zhìzūn wángquán.|Doanh Chính đã dùng “Vương quyền tối cao”.
哀歌|āigē|khúc ca buồn (chiêu)|高渐离有哀歌这个技能。|Gāojiànlí yǒu āigē zhège jìnéng.|Cao Tiệm Ly có chiêu “Khúc ca buồn”.
狂歌|kuánggē|khúc ca cuồng nhiệt (chiêu)|狂歌是高渐离的技能。|Kuánggē shì Gāojiànlí de jìnéng.|“Khúc ca cuồng nhiệt” là chiêu của Cao Tiệm Ly.
离歌|lígē|khúc ca ly biệt (chiêu)|小心高渐离的离歌！|Xiǎoxīn Gāojiànlí de lígē!|Cẩn thận chiêu “Khúc ca ly biệt” của Cao Tiệm Ly!
魔音贯耳|móyīn guàn'ěr|ma âm xuyên tai (chiêu)|高渐离用了魔音贯耳。|Gāojiànlí yòng le móyīn guàn'ěr.|Cao Tiệm Ly đã dùng “Ma âm xuyên tai”.
恶德医疗|èdé yīliáo|y thuật ác đức (chiêu)|恶德医疗是扁鹊的技能。|Èdé yīliáo shì Biǎnquè de jìnéng.|“Y thuật ác đức” là chiêu của Biển Thước.
致命灵药|zhìmìng língyào|linh dược chết người (chiêu)|小心扁鹊的致命灵药！|Xiǎoxīn Biǎnquè de zhìmìng língyào!|Cẩn thận chiêu “Linh dược chết người” của Biển Thước!
善恶诊断|shàn'è zhěnduàn|chẩn đoán thiện ác (chiêu)|扁鹊用了善恶诊断。|Biǎnquè yòng le shàn'è zhěnduàn.|Biển Thước đã dùng “Chẩn đoán thiện ác”.
生命主宰|shēngmìng zhǔzǎi|chúa tể sinh mệnh (chiêu)|我喜欢扁鹊的生命主宰。|Wǒ xǐhuan Biǎnquè de shēngmìng zhǔzǎi.|Tôi thích chiêu “Chúa tể sinh mệnh” của Biển Thước.
永生之血|yǒngshēng zhī xuè|máu bất tử (chiêu)|小心芈月的永生之血！|Xiǎoxīn Mǐyuè de yǒngshēng zhī xuè!|Cẩn thận chiêu “Máu bất tử” của Mị Nguyệt!
痛苦冲击|tòngkǔ chōngjī|xung kích đau đớn (chiêu)|芈月用了痛苦冲击。|Mǐyuè yòng le tòngkǔ chōngjī.|Mị Nguyệt đã dùng “Xung kích đau đớn”.
幻翼仆从|huànyì púcóng|tôi tớ cánh ảo (chiêu)|我喜欢芈月的幻翼仆从。|Wǒ xǐhuan Mǐyuè de huànyì púcóng.|Tôi thích chiêu “Tôi tớ cánh ảo” của Mị Nguyệt.
暗影之月|ànyǐng zhī yuè|vầng trăng bóng tối (chiêu)|芈月有暗影之月这个技能。|Mǐyuè yǒu ànyǐng zhī yuè zhège jìnéng.|Mị Nguyệt có chiêu “Vầng trăng bóng tối”.
引燃|yǐnrán|châm lửa (chiêu)|周瑜有引燃这个技能。|Zhōuyú yǒu yǐnrán zhège jìnéng.|Chu Du có chiêu “Châm lửa”.
东风浩荡|dōngfēng hàodàng|gió đông lồng lộng (chiêu)|东风浩荡是周瑜的技能。|Dōngfēng hàodàng shì Zhōuyú de jìnéng.|“Gió đông lồng lộng” là chiêu của Chu Du.
流火之矢|liúhuǒ zhī shǐ|mũi tên lửa bay (chiêu)|小心周瑜的流火之矢！|Xiǎoxīn Zhōuyú de liúhuǒ zhī shǐ!|Cẩn thận chiêu “Mũi tên lửa bay” của Chu Du!
烽火赤壁|fēnghuǒ Chìbì|khói lửa Xích Bích (chiêu)|周瑜用了烽火赤壁。|Zhōuyú yòng le fēnghuǒ Chìbì.|Chu Du đã dùng “Khói lửa Xích Bích”.
凝泪成冰|nínglèi chéngbīng|nước mắt đóng băng (chiêu)|甄姬用了凝泪成冰。|Zhēnjī yòng le nínglèi chéngbīng.|Chân Cơ đã dùng “Nước mắt đóng băng”.
泪如泉涌|lèi rú quányǒng|nước mắt tuôn như suối (chiêu)|我喜欢甄姬的泪如泉涌。|Wǒ xǐhuan Zhēnjī de lèi rú quányǒng.|Tôi thích chiêu “Nước mắt tuôn như suối” của Chân Cơ.
叹息水流|tànxī shuǐliú|dòng nước thở dài (chiêu)|甄姬有叹息水流这个技能。|Zhēnjī yǒu tànxī shuǐliú zhège jìnéng.|Chân Cơ có chiêu “Dòng nước thở dài”.
洛神降临|Luòshén jiànglín|Lạc Thần giáng lâm (chiêu)|洛神降临是甄姬的技能。|Luòshén jiànglín shì Zhēnjī de jìnéng.|“Lạc Thần giáng lâm” là chiêu của Chân Cơ.
天命之女|tiānmìng zhī nǚ|người con gái của thiên mệnh (chiêu)|武则天用了天命之女。|Wǔzétiān yòng le tiānmìng zhī nǚ.|Võ Tắc Thiên đã dùng “Người con gái của thiên mệnh”.
女帝辉光|nǚdì huīguāng|hào quang nữ đế (chiêu)|我喜欢武则天的女帝辉光。|Wǒ xǐhuan Wǔzétiān de nǚdì huīguāng.|Tôi thích chiêu “Hào quang nữ đế” của Võ Tắc Thiên.
女帝威严|nǚdì wēiyán|uy nghiêm nữ đế (chiêu)|武则天有女帝威严这个技能。|Wǔzétiān yǒu nǚdì wēiyán zhège jìnéng.|Võ Tắc Thiên có chiêu “Uy nghiêm nữ đế”.
生杀予夺|shēngshā yǔduó|nắm quyền sinh sát (chiêu)|生杀予夺是武则天的技能。|Shēngshā yǔduó shì Wǔzétiān de jìnéng.|“Nắm quyền sinh sát” là chiêu của Võ Tắc Thiên.
语花印|yǔhuāyìn|ấn hoa ngôn ngữ (chiêu)|貂蝉有语花印这个技能。|Diāochán yǒu yǔhuāyìn zhège jìnéng.|Điêu Thuyền có chiêu “Ấn hoa ngôn ngữ”.
落红雨|luòhóngyǔ|mưa hoa rơi (chiêu)|落红雨是貂蝉的技能。|Luòhóngyǔ shì Diāochán de jìnéng.|“Mưa hoa rơi” là chiêu của Điêu Thuyền.
缘心结|yuánxīnjié|nút thắt duyên lòng (chiêu)|小心貂蝉的缘心结！|Xiǎoxīn Diāochán de yuánxīnjié!|Cẩn thận chiêu “Nút thắt duyên lòng” của Điêu Thuyền!
绽风华|zhànfēnghuá|nở rộ phong hoa (chiêu)|貂蝉用了绽风华。|Diāochán yòng le zhànfēnghuá.|Điêu Thuyền đã dùng “Nở rộ phong hoa”.
咒术火焰|zhòushù huǒyàn|ngọn lửa bùa chú (chiêu)|我喜欢安琪拉的咒术火焰。|Wǒ xǐhuan Ānqílā de zhòushù huǒyàn.|Tôi thích chiêu “Ngọn lửa bùa chú” của Angela.
火球术|huǒqiúshù|thuật cầu lửa (chiêu)|安琪拉有火球术这个技能。|Ānqílā yǒu huǒqiúshù zhège jìnéng.|Angela có chiêu “Thuật cầu lửa”.
混沌火种|hùndùn huǒzhǒng|mồi lửa hỗn độn (chiêu)|混沌火种是安琪拉的技能。|Hùndùn huǒzhǒng shì Ānqílā de jìnéng.|“Mồi lửa hỗn độn” là chiêu của Angela.
炽热光辉|chìrè guānghuī|hào quang nóng bỏng (chiêu)|小心安琪拉的炽热光辉！|Xiǎoxīn Ānqílā de chìrè guānghuī!|Cẩn thận chiêu “Hào quang nóng bỏng” của Angela!
封神|fēngshén|phong thần (chiêu)|封神是姜子牙的技能。|Fēngshén shì Jiāngzǐyá de jìnéng.|“Phong thần” là chiêu của Khương Tử Nha.
神力封印|shénlì fēngyìn|phong ấn thần lực (chiêu)|小心姜子牙的神力封印！|Xiǎoxīn Jiāngzǐyá de shénlì fēngyìn!|Cẩn thận chiêu “Phong ấn thần lực” của Khương Tử Nha!
打神之罚|dǎshén zhī fá|hình phạt đánh thần (chiêu)|姜子牙用了打神之罚。|Jiāngzǐyá yòng le dǎshén zhī fá.|Khương Tử Nha đã dùng “Hình phạt đánh thần”.
天人法则|tiānrén fǎzé|quy tắc trời và người (chiêu)|我喜欢姜子牙的天人法则。|Wǒ xǐhuan Jiāngzǐyá de tiānrén fǎzé.|Tôi thích chiêu “Quy tắc trời và người” của Khương Tử Nha.
冰封之心|bīngfēng zhī xīn|trái tim đóng băng (chiêu)|王昭君用了冰封之心。|Wángzhāojūn yòng le bīngfēng zhī xīn.|Vương Chiêu Quân đã dùng “Trái tim đóng băng”.
凋零冰晶|diāolíng bīngjīng|tinh thể băng tàn úa (chiêu)|我喜欢王昭君的凋零冰晶。|Wǒ xǐhuan Wángzhāojūn de diāolíng bīngjīng.|Tôi thích chiêu “Tinh thể băng tàn úa” của Vương Chiêu Quân.
禁锢寒霜|jìngù hánshuāng|sương lạnh giam cầm (chiêu)|王昭君有禁锢寒霜这个技能。|Wángzhāojūn yǒu jìngù hánshuāng zhège jìnéng.|Vương Chiêu Quân có chiêu “Sương lạnh giam cầm”.
凛冬已至|lǐndōng yǐ zhì|mùa đông đã đến (chiêu)|凛冬已至是王昭君的技能。|Lǐndōng yǐ zhì shì Wángzhāojūn de jìnéng.|“Mùa đông đã đến” là chiêu của Vương Chiêu Quân.
言灵咒令|yánlíng zhòulìng|ngôn linh chú lệnh (chiêu)|言灵咒令是张良的技能。|Yánlíng zhòulìng shì Zhāngliáng de jìnéng.|“Ngôn linh chú lệnh” là chiêu của Trương Lương.
言灵壁垒|yánlíng bìlěi|ngôn linh bức tường (chiêu)|小心张良的言灵壁垒！|Xiǎoxīn Zhāngliáng de yánlíng bìlěi!|Cẩn thận chiêu “Ngôn linh bức tường” của Trương Lương!
言灵命数|yánlíng mìngshù|ngôn linh số mệnh (chiêu)|张良用了言灵命数。|Zhāngliáng yòng le yánlíng mìngshù.|Trương Lương đã dùng “Ngôn linh số mệnh”.
言灵操纵|yánlíng cāozòng|ngôn linh điều khiển (chiêu)|我喜欢张良的言灵操纵。|Wǒ xǐhuan Zhāngliáng de yánlíng cāozòng.|Tôi thích chiêu “Ngôn linh điều khiển” của Trương Lương.
策谋之刻|cèmóu zhī kè|thời khắc mưu lược (chiêu)|我喜欢诸葛亮的策谋之刻。|Wǒ xǐhuan Zhūgěliàng de cèmóu zhī kè.|Tôi thích chiêu “Thời khắc mưu lược” của Gia Cát Lượng.
东风破袭|dōngfēng pòxí|gió đông đánh phá (chiêu)|诸葛亮有东风破袭这个技能。|Zhūgěliàng yǒu dōngfēng pòxí zhège jìnéng.|Gia Cát Lượng có chiêu “Gió đông đánh phá”.
时空穿梭|shíkōng chuānsuō|xuyên qua thời không (chiêu)|时空穿梭是诸葛亮的技能。|Shíkōng chuānsuō shì Zhūgěliàng de jìnéng.|“Xuyên qua thời không” là chiêu của Gia Cát Lượng.
元气弹|yuánqìdàn|đạn nguyên khí (chiêu)|小心诸葛亮的元气弹！|Xiǎoxīn Zhūgěliàng de yuánqìdàn!|Cẩn thận chiêu “Đạn nguyên khí” của Gia Cát Lượng!
比翼同心|bǐyì tóngxīn|liền cánh chung lòng (chiêu)|比翼同心是干将莫邪的技能。|Bǐyì tóngxīn shì Gānjiàngmòyé de jìnéng.|“Liền cánh chung lòng” là chiêu của Can Tương Mạc Tà.
护主邪冢|hùzhǔ xiézhǒng|nấm mồ tà hộ chủ (chiêu)|小心干将莫邪的护主邪冢！|Xiǎoxīn Gānjiàngmòyé de hùzhǔ xiézhǒng!|Cẩn thận chiêu “Nấm mồ tà hộ chủ” của Can Tương Mạc Tà!
雌雄双剑近|cíxióng shuāngjiàn jìn|song kiếm thư hùng: gần (chiêu)|干将莫邪用了雌雄双剑近。|Gānjiàngmòyé yòng le cíxióng shuāngjiàn jìn.|Can Tương Mạc Tà đã dùng “Song kiếm thư hùng: gần”.
雌雄双剑远|cíxióng shuāngjiàn yuǎn|song kiếm thư hùng: xa (chiêu)|我喜欢干将莫邪的雌雄双剑远。|Wǒ xǐhuan Gānjiàngmòyé de cíxióng shuāngjiàn yuǎn.|Tôi thích chiêu “Song kiếm thư hùng: xa” của Can Tương Mạc Tà.
剑来|jiàn lái|kiếm đến (chiêu)|干将莫邪有剑来这个技能。|Gānjiàngmòyé yǒu jiàn lái zhège jìnéng.|Can Tương Mạc Tà có chiêu “Kiếm đến”.
辉煌指引|huīhuáng zhǐyǐn|sự dẫn dắt huy hoàng (chiêu)|我喜欢女娲的辉煌指引。|Wǒ xǐhuan Nǚwā de huīhuáng zhǐyǐn.|Tôi thích chiêu “Sự dẫn dắt huy hoàng” của Nữ Oa.
指令放射|zhǐlìng fàngshè|chỉ lệnh phóng xạ (chiêu)|女娲有指令放射这个技能。|Nǚwā yǒu zhǐlìng fàngshè zhège jìnéng.|Nữ Oa có chiêu “Chỉ lệnh phóng xạ”.
指令创造|zhǐlìng chuàngzào|chỉ lệnh sáng tạo (chiêu)|指令创造是女娲的技能。|Zhǐlìng chuàngzào shì Nǚwā de jìnéng.|“Chỉ lệnh sáng tạo” là chiêu của Nữ Oa.
指令迁跃|zhǐlìng qiānyuè|chỉ lệnh dịch chuyển (chiêu)|小心女娲的指令迁跃！|Xiǎoxīn Nǚwā de zhǐlìng qiānyuè!|Cẩn thận chiêu “Chỉ lệnh dịch chuyển” của Nữ Oa!
指令毁灭|zhǐlìng huǐmiè|chỉ lệnh hủy diệt (chiêu)|女娲用了指令毁灭。|Nǚwā yòng le zhǐlìng huǐmiè.|Nữ Oa đã dùng “Chỉ lệnh hủy diệt”.
惊鸿调|jīnghóng diào|điệu Kinh Hồng (chiêu)|惊鸿调是杨玉环的技能。|Jīnghóng diào shì Yángyùhuán de jìnéng.|“Điệu Kinh Hồng” là chiêu của Dương Ngọc Hoàn.
霓裳曲|nícháng qǔ|khúc Nghê Thường (chiêu)|小心杨玉环的霓裳曲！|Xiǎoxīn Yángyùhuán de nícháng qǔ!|Cẩn thận chiêu “Khúc Nghê Thường” của Dương Ngọc Hoàn!
胡旋乐|húxuán yuè|nhạc múa xoay người Hồ (chiêu)|杨玉环用了胡旋乐。|Yángyùhuán yòng le húxuán yuè.|Dương Ngọc Hoàn đã dùng “Nhạc múa xoay người Hồ”.
长恨歌|chánghèn gē|Trường Hận Ca (bài thơ)|我喜欢杨玉环的长恨歌。|Wǒ xǐhuan Yángyùhuán de chánghèn gē.|Tôi thích chiêu “Trường Hận Ca” của Dương Ngọc Hoàn.
气合|qìhé|khí hợp (chiêu)|我喜欢弈星的气合。|Wǒ xǐhuan Yìxīng de qìhé.|Tôi thích chiêu “Khí hợp” của Dịch Tinh.
飞攻|fēigōng|phi công (nước cờ)|弈星有飞攻这个技能。|Yìxīng yǒu fēigōng zhège jìnéng.|Dịch Tinh có chiêu “Phi công”.
镇神|zhènshén|trấn thần (nước cờ)|镇神是弈星的技能。|Zhènshén shì Yìxīng de jìnéng.|“Trấn thần” là chiêu của Dịch Tinh.
万变之局|wànbiàn zhī jú|thế cờ vạn biến (chiêu)|小心弈星的万变之局！|Xiǎoxīn Yìxīng de wànbiàn zhī jú!|Cẩn thận chiêu “Thế cờ vạn biến” của Dịch Tinh!
机械仆从|jīxiè púcóng|tôi tớ máy (chiêu)|小心米莱狄的机械仆从！|Xiǎoxīn Mǐláidí de jīxiè púcóng!|Cẩn thận chiêu “Tôi tớ máy” của Milady!
空中力量|kōngzhōng lìliàng|sức mạnh trên không (chiêu)|米莱狄用了空中力量。|Mǐláidí yòng le kōngzhōng lìliàng.|Milady đã dùng “Sức mạnh trên không”.
强制入侵|qiángzhì rùqīn|cưỡng chế xâm nhập (chiêu)|我喜欢米莱狄的强制入侵。|Wǒ xǐhuan Mǐláidí de qiángzhì rùqīn.|Tôi thích chiêu “Cưỡng chế xâm nhập” của Milady.
浩劫磁场|hàojié cíchǎng|từ trường thảm họa (chiêu)|米莱狄有浩劫磁场这个技能。|Mǐláidí yǒu hàojié cíchǎng zhège jìnéng.|Milady có chiêu “Từ trường thảm họa”.
暴躁节奏|bàozào jiézòu|nhịp điệu nóng nảy (chiêu)|沈梦溪用了暴躁节奏。|Shěnmèngxī yòng le bàozào jiézòu.|Thẩm Mộng Khê đã dùng “Nhịp điệu nóng nảy”.
猫咪炸弹|māomī zhàdàn|bom mèo con (chiêu)|我喜欢沈梦溪的猫咪炸弹。|Wǒ xǐhuan Shěnmèngxī de māomī zhàdàn.|Tôi thích chiêu “Bom mèo con” của Thẩm Mộng Khê.
正常操作|zhèngcháng cāozuò|thao tác bình thường (chiêu)|沈梦溪有正常操作这个技能。|Shěnmèngxī yǒu zhèngcháng cāozuò zhège jìnéng.|Thẩm Mộng Khê có chiêu “Thao tác bình thường”.
综合爆款|zōnghé bàokuǎn|hàng hot tổng hợp (chiêu)|综合爆款是沈梦溪的技能。|Zōnghé bàokuǎn shì Shěnmèngxī de jìnéng.|“Hàng hot tổng hợp” là chiêu của Thẩm Mộng Khê.
笔阵|bǐzhèn|trận bút (chiêu)|小心上官婉儿的笔阵！|Xiǎoxīn Shàngguānwǎn'ér de bǐzhèn!|Cẩn thận chiêu “Trận bút” của Thượng Quan Uyển Nhi!
篆法疾势|zhuànfǎ jíshì|lối chữ triện, thế nhanh (chiêu)|上官婉儿用了篆法疾势。|Shàngguānwǎn'ér yòng le zhuànfǎ jíshì.|Thượng Quan Uyển Nhi đã dùng “Lối chữ triện, thế nhanh”.
飞白藏锋|fēibái cángfēng|nét phi bạch giấu ngọn (chiêu)|我喜欢上官婉儿的飞白藏锋。|Wǒ xǐhuan Shàngguānwǎn'ér de fēibái cángfēng.|Tôi thích chiêu “Nét phi bạch giấu ngọn” của Thượng Quan Uyển Nhi.
章草横鳞|zhāngcǎo hénglín|lối chương thảo, vảy ngang (chiêu)|上官婉儿有章草横鳞这个技能。|Shàngguānwǎn'ér yǒu zhāngcǎo hénglín zhège jìnéng.|Thượng Quan Uyển Nhi có chiêu “Lối chương thảo, vảy ngang”.
月盈|yuèyíng|trăng đầy (chiêu)|月盈是嫦娥的技能。|Yuèyíng shì Cháng'é de jìnéng.|“Trăng đầy” là chiêu của Hằng Nga.
月辰|yuèchén|trăng và sao (chiêu)|小心嫦娥的月辰！|Xiǎoxīn Cháng'é de yuèchén!|Cẩn thận chiêu “Trăng và sao” của Hằng Nga!
月璇|yuèxuán|trăng ngọc (chiêu)|嫦娥用了月璇。|Cháng'é yòng le yuèxuán.|Hằng Nga đã dùng “Trăng ngọc”.
月芒|yuèmáng|tia trăng (chiêu)|我喜欢嫦娥的月芒。|Wǒ xǐhuan Cháng'é de yuèmáng.|Tôi thích chiêu “Tia trăng” của Hằng Nga.
少女的把戏|shàonǚ de bǎxì|trò nghịch của thiếu nữ (chiêu)|我喜欢西施的少女的把戏。|Wǒ xǐhuan Xīshī de shàonǚ de bǎxì.|Tôi thích chiêu “Trò nghịch của thiếu nữ” của Tây Thi.
纱缚之印|shāfù zhī yìn|ấn lụa trói buộc (chiêu)|西施有纱缚之印这个技能。|Xīshī yǒu shāfù zhī yìn zhège jìnéng.|Tây Thi có chiêu “Ấn lụa trói buộc”.
幻纱之灵|huànshā zhī líng|linh hồn dải lụa ảo (chiêu)|幻纱之灵是西施的技能。|Huànshā zhī líng shì Xīshī de jìnéng.|“Linh hồn dải lụa ảo” là chiêu của Tây Thi.
心无旁骛|xīn wú pángwù|toàn tâm toàn ý (chiêu)|小心西施的心无旁骛！|Xiǎoxīn Xīshī de xīn wú pángwù!|Cẩn thận chiêu “Toàn tâm toàn ý” của Tây Thi!
锦襕宝衣|jǐnlán bǎoyī|áo cà sa gấm quý (chiêu)|小心金蝉的锦襕宝衣！|Xiǎoxīn Jīnchán de jǐnlán bǎoyī!|Cẩn thận chiêu “Áo cà sa gấm quý” của Kim Thiền!
紧箍之咒|jǐngū zhī zhòu|câu chú siết vòng kim cô (chiêu)|金蝉用了紧箍之咒。|Jīnchán yòng le jǐngū zhī zhòu.|Kim Thiền đã dùng “Câu chú siết vòng kim cô”.
九环之杖|jiǔhuán zhī zhàng|thiền trượng chín vòng (chiêu)|我喜欢金蝉的九环之杖。|Wǒ xǐhuan Jīnchán de jiǔhuán zhī zhàng.|Tôi thích chiêu “Thiền trượng chín vòng” của Kim Thiền.
轮回之印|lúnhuí zhī yìn|ấn luân hồi (chiêu)|金蝉有轮回之印这个技能。|Jīnchán yǒu lúnhuí zhī yìn zhège jìnéng.|Kim Thiền có chiêu “Ấn luân hồi”.
别月|biéyuè|từ biệt trăng (chiêu)|海月用了别月。|Hǎiyuè yòng le biéyuè.|Hải Nguyệt đã dùng “Từ biệt trăng”.
流光|liúguāng|ánh sáng trôi (chiêu)|我喜欢海月的流光。|Wǒ xǐhuan Hǎiyuè de liúguāng.|Tôi thích chiêu “Ánh sáng trôi” của Hải Nguyệt.
幻海映月|huànhǎi yìngyuè|biển ảo soi trăng (chiêu)|海月有幻海映月这个技能。|Hǎiyuè yǒu huànhǎi yìngyuè zhège jìnéng.|Hải Nguyệt có chiêu “Biển ảo soi trăng”.
万物为流|wànwù wéi liú|vạn vật thành dòng chảy (chiêu)|元流之子有万物为流这个技能。|Yuánliúzhīzǐ yǒu wànwù wéi liú zhège jìnéng.|Nguyên Lưu Chi Tử có chiêu “Vạn vật thành dòng chảy”.
汇流为一|huìliú wéi yī|hợp dòng làm một (chiêu)|汇流为一是元流之子的技能。|Huìliú wéi yī shì Yuánliúzhīzǐ de jìnéng.|“Hợp dòng làm một” là chiêu của Nguyên Lưu Chi Tử.
引流为阵|yǐnliú wéi zhèn|dẫn dòng thành trận (chiêu)|小心元流之子的引流为阵！|Xiǎoxīn Yuánliúzhīzǐ de yǐnliú wéi zhèn!|Cẩn thận chiêu “Dẫn dòng thành trận” của Nguyên Lưu Chi Tử!
万妙之法|wànmiào zhī fǎ|phép vạn diệu (chiêu)|元流之子用了万妙之法。|Yuánliúzhīzǐ yòng le wànmiào zhī fǎ.|Nguyên Lưu Chi Tử đã dùng “Phép vạn diệu”.
以身为引|yǐ shēn wéi yǐn|lấy thân làm mồi (chiêu)|我喜欢元流之子的以身为引。|Wǒ xǐhuan Yuánliúzhīzǐ de yǐ shēn wéi yǐn.|Tôi thích chiêu “Lấy thân làm mồi” của Nguyên Lưu Chi Tử.
倾注一击|qīngzhù yìjī|dồn sức một đòn (chiêu)|元流之子有倾注一击这个技能。|Yuánliúzhīzǐ yǒu qīngzhù yìjī zhège jìnéng.|Nguyên Lưu Chi Tử có chiêu “Dồn sức một đòn”.
破釜之箭|pòfǔ zhī jiàn|mũi tên quyết tử (chiêu)|破釜之箭是元流之子的技能。|Pòfǔ zhī jiàn shì Yuánliúzhīzǐ de jìnéng.|“Mũi tên quyết tử” là chiêu của Nguyên Lưu Chi Tử.
万箭齐发|wànjiàn qífā|vạn tên cùng bắn (chiêu)|小心元流之子的万箭齐发！|Xiǎoxīn Yuánliúzhīzǐ de wànjiàn qífā!|Cẩn thận chiêu “Vạn tên cùng bắn” của Nguyên Lưu Chi Tử!
琴音相守|qínyīn xiāngshǒu|tiếng đàn bên nhau (chiêu)|元流之子用了琴音相守。|Yuánliúzhīzǐ yòng le qínyīn xiāngshǒu.|Nguyên Lưu Chi Tử đã dùng “Tiếng đàn bên nhau”.
余音绕梁|yúyīn ràoliáng|dư âm còn vang mãi (chiêu)|我喜欢元流之子的余音绕梁。|Wǒ xǐhuan Yuánliúzhīzǐ de yúyīn ràoliáng.|Tôi thích chiêu “Dư âm còn vang mãi” của Nguyên Lưu Chi Tử.
爪舞流痕|zhǎowǔ liúhén|vuốt múa để lại vết (chiêu)|元流之子有爪舞流痕这个技能。|Yuánliúzhīzǐ yǒu zhǎowǔ liúhén zhège jìnéng.|Nguyên Lưu Chi Tử có chiêu “Vuốt múa để lại vết”.
断生双狩|duànshēng shuāngshòu|cuộc săn đôi đoạt mạng (chiêu)|断生双狩是元流之子的技能。|Duànshēng shuāngshòu shì Yuánliúzhīzǐ de jìnéng.|“Cuộc săn đôi đoạt mạng” là chiêu của Nguyên Lưu Chi Tử.
雾我无相|wùwǒ wúxiàng|sương và ta vô tướng (chiêu)|我喜欢王维的雾我无相。|Wǒ xǐhuan Wángwéi de wùwǒ wúxiàng.|Tôi thích chiêu “Sương và ta vô tướng” của Vương Duy.
空山入障|kōngshān rùzhàng|núi vắng vào màn (chiêu)|王维有空山入障这个技能。|Wángwéi yǒu kōngshān rùzhàng zhège jìnéng.|Vương Duy có chiêu “Núi vắng vào màn”.
江流渺渺|jiāngliú miǎomiǎo|dòng sông mênh mang (chiêu)|江流渺渺是王维的技能。|Jiāngliú miǎomiǎo shì Wángwéi de jìnéng.|“Dòng sông mênh mang” là chiêu của Vương Duy.
天地一念|tiāndì yíniàn|trời đất trong một ý niệm (chiêu)|小心王维的天地一念！|Xiǎoxīn Wángwéi de tiāndì yíniàn!|Cẩn thận chiêu “Trời đất trong một ý niệm” của Vương Duy!
灵狐|línghú|linh hồ, cáo thần (chiêu)|莉莉安用了灵狐。|Lìlì'ān yòng le línghú.|Lilian đã dùng “Linh hồ, cáo thần”.
闪耀之光|shǎnyào zhī guāng|ánh sáng lấp lánh (chiêu)|我喜欢莉莉安的闪耀之光。|Wǒ xǐhuan Lìlì'ān de shǎnyào zhī guāng.|Tôi thích chiêu “Ánh sáng lấp lánh” của Lilian.
炫目之光|xuànmù zhī guāng|ánh sáng chói mắt (chiêu)|莉莉安有炫目之光这个技能。|Lìlì'ān yǒu xuànmù zhī guāng zhège jìnéng.|Lilian có chiêu “Ánh sáng chói mắt”.
变幻莫测|biànhuàn mòcè|biến hóa khôn lường (chiêu)|变幻莫测是莉莉安的技能。|Biànhuàn mòcè shì Lìlì'ān de jìnéng.|“Biến hóa khôn lường” là chiêu của Lilian.
`,
  'Chiêu: Đỡ đòn': `
勇士之魂|yǒngshì zhī hún|hồn dũng sĩ (chiêu)|廉颇有勇士之魂这个技能。|Liánpō yǒu yǒngshì zhī hún zhège jìnéng.|Liêm Pha có chiêu “Hồn dũng sĩ”.
爆裂冲撞|bàoliè chōngzhuàng|cú húc bùng nổ (chiêu)|爆裂冲撞是廉颇的技能。|Bàoliè chōngzhuàng shì Liánpō de jìnéng.|“Cú húc bùng nổ” là chiêu của Liêm Pha.
熔岩重击|róngyán zhòngjī|đòn nặng dung nham (chiêu)|小心廉颇的熔岩重击！|Xiǎoxīn Liánpō de róngyán zhòngjī!|Cẩn thận chiêu “Đòn nặng dung nham” của Liêm Pha!
天崩地裂|tiānbēng dìliè|trời long đất lở (chiêu)|廉颇用了天崩地裂。|Liánpō yòng le tiānbēng dìliè.|Liêm Pha đã dùng “Trời long đất lở”.
反击之镰|fǎnjī zhī lián|lưỡi hái phản kích (chiêu)|白起用了反击之镰。|Báiqǐ yòng le fǎnjī zhī lián.|Bạch Khởi đã dùng “Lưỡi hái phản kích”.
血之回响|xuè zhī huíxiǎng|tiếng vọng của máu (chiêu)|我喜欢白起的血之回响。|Wǒ xǐhuan Báiqǐ de xuè zhī huíxiǎng.|Tôi thích chiêu “Tiếng vọng của máu” của Bạch Khởi.
死神之镰|sǐshén zhī lián|lưỡi hái tử thần (chiêu)|白起有死神之镰这个技能。|Báiqǐ yǒu sǐshén zhī lián zhège jìnéng.|Bạch Khởi có chiêu “Lưỡi hái tử thần”.
傲慢嘲讽|àomàn cháofěng|khiêu khích ngạo mạn (chiêu)|傲慢嘲讽是白起的技能。|Àomàn cháofěng shì Báiqǐ de jìnéng.|“Khiêu khích ngạo mạn” là chiêu của Bạch Khởi.
噬目|shìmù|nuốt mắt (chiêu)|我喜欢夏侯惇的噬目。|Wǒ xǐhuan Xiàhóudūn de shìmù.|Tôi thích chiêu “Nuốt mắt” của Hạ Hầu Đôn.
豪气斩|háoqì zhǎn|nhát chém hào khí (chiêu)|夏侯惇有豪气斩这个技能。|Xiàhóudūn yǒu háoqì zhǎn zhège jìnéng.|Hạ Hầu Đôn có chiêu “Nhát chém hào khí”.
龙卷闪|lóngjuǎn shǎn|lốc xoáy chớp nhoáng (chiêu)|龙卷闪是夏侯惇的技能。|Lóngjuǎn shǎn shì Xiàhóudūn de jìnéng.|“Lốc xoáy chớp nhoáng” là chiêu của Hạ Hầu Đôn.
不羁之刃|bùjī zhī rèn|lưỡi đao phóng khoáng (chiêu)|小心夏侯惇的不羁之刃！|Xiǎoxīn Xiàhóudūn de bùjī zhī rèn!|Cẩn thận chiêu “Lưỡi đao phóng khoáng” của Hạ Hầu Đôn!
陷阵之志|xiànzhèn zhī zhì|ý chí phá trận (chiêu)|我喜欢项羽的陷阵之志。|Wǒ xǐhuan Xiàngyǔ de xiànzhèn zhī zhì.|Tôi thích chiêu “Ý chí phá trận” của Hạng Vũ.
无畏冲锋|wúwèi chōngfēng|xung phong không sợ hãi (chiêu)|项羽有无畏冲锋这个技能。|Xiàngyǔ yǒu wúwèi chōngfēng zhège jìnéng.|Hạng Vũ có chiêu “Xung phong không sợ hãi”.
破釜沉舟|pòfǔ chénzhōu|đập nồi dìm thuyền, quyết không lùi (chiêu)|破釜沉舟是项羽的技能。|Pòfǔ chénzhōu shì Xiàngyǔ de jìnéng.|“Đập nồi dìm thuyền, quyết không lùi” là chiêu của Hạng Vũ.
霸王斩|bàwáng zhǎn|nhát chém bá vương (chiêu)|小心项羽的霸王斩！|Xiǎoxīn Xiàngyǔ de bàwáng zhǎn!|Cẩn thận chiêu “Nhát chém bá vương” của Hạng Vũ!
舍生忘死|shěshēng wàngsǐ|quên mình không sợ chết (chiêu)|程咬金用了舍生忘死。|Chéngyǎojīn yòng le shěshēng wàngsǐ.|Trình Giảo Kim đã dùng “Quên mình không sợ chết”.
爆裂双斧|bàoliè shuāngfǔ|song phủ bùng nổ (chiêu)|我喜欢程咬金的爆裂双斧。|Wǒ xǐhuan Chéngyǎojīn de bàoliè shuāngfǔ.|Tôi thích chiêu “Song phủ bùng nổ” của Trình Giảo Kim.
激热回旋|jīrè huíxuán|vòng xoáy nhiệt huyết (chiêu)|程咬金有激热回旋这个技能。|Chéngyǎojīn yǒu jīrè huíxuán zhège jìnéng.|Trình Giảo Kim có chiêu “Vòng xoáy nhiệt huyết”.
正义潜能|zhèngyì qiánnéng|tiềm năng chính nghĩa (chiêu)|正义潜能是程咬金的技能。|Zhèngyì qiánnéng shì Chéngyǎojīn de jìnéng.|“Tiềm năng chính nghĩa” là chiêu của Trình Giảo Kim.
君主野望|jūnzhǔ yěwàng|tham vọng quân chủ (chiêu)|刘邦有君主野望这个技能。|Liúbāng yǒu jūnzhǔ yěwàng zhège jìnéng.|Lưu Bang có chiêu “Tham vọng quân chủ”.
霸业之盾|bàyè zhī dùn|khiên bá nghiệp (chiêu)|霸业之盾是刘邦的技能。|Bàyè zhī dùn shì Liúbāng de jìnéng.|“Khiên bá nghiệp” là chiêu của Lưu Bang.
双重恐吓|shuāngchóng kǒnghè|uy hiếp kép (chiêu)|小心刘邦的双重恐吓！|Xiǎoxīn Liúbāng de shuāngchóng kǒnghè!|Cẩn thận chiêu “Uy hiếp kép” của Lưu Bang!
统御战场|tǒngyù zhànchǎng|thống lĩnh chiến trường (chiêu)|刘邦用了统御战场。|Liúbāng yòng le tǒngyù zhànchǎng.|Lưu Bang đã dùng “Thống lĩnh chiến trường”.
黑暗潜能|hēi'àn qiánnéng|tiềm năng hắc ám (chiêu)|张飞用了黑暗潜能。|Zhāngfēi yòng le hēi'àn qiánnéng.|Trương Phi đã dùng “Tiềm năng hắc ám”.
画地为牢|huàdì wéiláo|vẽ đất làm nhà giam (chiêu)|我喜欢张飞的画地为牢。|Wǒ xǐhuan Zhāngfēi de huàdì wéiláo.|Tôi thích chiêu “Vẽ đất làm nhà giam” của Trương Phi.
守护机关|shǒuhù jīguān|bảo vệ cơ quan (chiêu)|张飞有守护机关这个技能。|Zhāngfēi yǒu shǒuhù jīguān zhège jìnéng.|Trương Phi có chiêu “Bảo vệ cơ quan”.
狂兽血性|kuángshòu xuèxìng|máu thú điên (chiêu)|狂兽血性是张飞的技能。|Kuángshòu xuèxìng shì Zhāngfēi de jìnéng.|“Máu thú điên” là chiêu của Trương Phi.
食梦|shímèng|ăn giấc mơ (chiêu)|梦奇有食梦这个技能。|Mèngqí yǒu shímèng zhège jìnéng.|Mộng Kỳ có chiêu “Ăn giấc mơ”.
梦境萦绕|mèngjìng yíngrào|giấc mơ vấn vương (chiêu)|梦境萦绕是梦奇的技能。|Mèngjìng yíngrào shì Mèngqí de jìnéng.|“Giấc mơ vấn vương” là chiêu của Mộng Kỳ.
梦力泡泡|mènglì pàopao|bong bóng giấc mơ (chiêu)|小心梦奇的梦力泡泡！|Xiǎoxīn Mèngqí de mènglì pàopao!|Cẩn thận chiêu “Bong bóng giấc mơ” của Mộng Kỳ!
梦境环游|mèngjìng huányóu|du hành trong mơ (chiêu)|梦奇用了梦境环游。|Mèngqí yòng le mèngjìng huányóu.|Mộng Kỳ đã dùng “Du hành trong mơ”.
怒潮|nùcháo|cơn triều giận dữ (chiêu)|怒潮是孙策的技能。|Nùcháo shì Sūncè de jìnéng.|“Cơn triều giận dữ” là chiêu của Tôn Sách.
劈风斩浪|pīfēng zhǎnlàng|rẽ gió chém sóng (chiêu)|小心孙策的劈风斩浪！|Xiǎoxīn Sūncè de pīfēng zhǎnlàng!|Cẩn thận chiêu “Rẽ gió chém sóng” của Tôn Sách!
惊涛骇浪|jīngtāo hàilàng|sóng to gió lớn (chiêu)|孙策用了惊涛骇浪。|Sūncè yòng le jīngtāo hàilàng.|Tôn Sách đã dùng “Sóng to gió lớn”.
长帆破浪|chángfān pòlàng|buồm dài rẽ sóng (chiêu)|我喜欢孙策的长帆破浪。|Wǒ xǐhuan Sūncè de chángfān pòlàng.|Tôi thích chiêu “Buồm dài rẽ sóng” của Tôn Sách.
毫发无伤|háofà wúshāng|không sứt mẻ gì (chiêu)|猪八戒有毫发无伤这个技能。|Zhūbājiè yǒu háofà wúshāng zhège jìnéng.|Trư Bát Giới có chiêu “Không sứt mẻ gì”.
肉弹蹦床|ròudàn bèngchuáng|bạt nhún bom thịt (chiêu)|肉弹蹦床是猪八戒的技能。|Ròudàn bèngchuáng shì Zhūbājiè de jìnéng.|“Bạt nhún bom thịt” là chiêu của Trư Bát Giới.
倒打一耙|dào dǎ yì pá|vu ngược cho người khác (chiêu)|小心猪八戒的倒打一耙！|Xiǎoxīn Zhūbājiè de dào dǎ yì pá!|Cẩn thận chiêu “Vu ngược cho người khác” của Trư Bát Giới!
圈养时刻|juànyǎng shíkè|giờ nhốt chuồng (chiêu)|猪八戒用了圈养时刻。|Zhūbājiè yòng le juànyǎng shíkè.|Trư Bát Giới đã dùng “Giờ nhốt chuồng”.
玄雍防线|Xuányōng fángxiàn|phòng tuyến Huyền Ung (chiêu)|蒙恬有玄雍防线这个技能。|Méngtián yǒu Xuányōng fángxiàn zhège jìnéng.|Mông Điềm có chiêu “Phòng tuyến Huyền Ung”.
方阵突刺|fāngzhèn tūcì|phương trận đâm tới (chiêu)|方阵突刺是蒙恬的技能。|Fāngzhèn tūcì shì Méngtián de jìnéng.|“Phương trận đâm tới” là chiêu của Mông Điềm.
以守为攻|yǐ shǒu wéi gōng|lấy thủ làm công (chiêu)|小心蒙恬的以守为攻！|Xiǎoxīn Méngtián de yǐ shǒu wéi gōng!|Cẩn thận chiêu “Lấy thủ làm công” của Mông Điềm!
玄雍众将|Xuányōng zhòngjiàng|các tướng Huyền Ung (chiêu)|蒙恬用了玄雍众将。|Méngtián yòng le Xuányōng zhòngjiàng.|Mông Điềm đã dùng “Các tướng Huyền Ung”.
`,
  'Chiêu: Sát thủ': `
死吻|sǐwěn|nụ hôn tử thần (chiêu)|我喜欢阿轲的死吻。|Wǒ xǐhuan Ākē de sǐwěn.|Tôi thích chiêu “Nụ hôn tử thần” của A Kha.
弧光|húguāng|ánh hồ quang (chiêu)|阿轲有弧光这个技能。|Ākē yǒu húguāng zhège jìnéng.|A Kha có chiêu “Ánh hồ quang”.
瞬华|shùnhuá|vẻ đẹp thoáng qua (chiêu)|瞬华是阿轲的技能。|Shùnhuá shì Ākē de jìnéng.|“Vẻ đẹp thoáng qua” là chiêu của A Kha.
幻舞|huànwǔ|điệu múa ảo ảnh (chiêu)|小心阿轲的幻舞！|Xiǎoxīn Ākē de huànwǔ!|Cẩn thận chiêu “Điệu múa ảo ảnh” của A Kha!
大圣神威|dàshèng shénwēi|thần uy Đại Thánh (chiêu)|孙悟空有大圣神威这个技能。|Sūnwùkōng yǒu dàshèng shénwēi zhège jìnéng.|Tôn Ngộ Không có chiêu “Thần uy Đại Thánh”.
护身咒法|hùshēn zhòufǎ|thần chú hộ thân (chiêu)|护身咒法是孙悟空的技能。|Hùshēn zhòufǎ shì Sūnwùkōng de jìnéng.|“Thần chú hộ thân” là chiêu của Tôn Ngộ Không.
斗战冲锋|dòuzhàn chōngfēng|xung phong đấu chiến (chiêu)|小心孙悟空的斗战冲锋！|Xiǎoxīn Sūnwùkōng de dòuzhàn chōngfēng!|Cẩn thận chiêu “Xung phong đấu chiến” của Tôn Ngộ Không!
如意金箍|rúyì jīngū|gậy Như Ý (chiêu)|孙悟空用了如意金箍。|Sūnwùkōng yòng le rúyì jīngū.|Tôn Ngộ Không đã dùng “Gậy Như Ý”.
心魔凶焰|xīnmó xiōngyàn|lửa dữ tâm ma (chiêu)|我喜欢心魔六耳的心魔凶焰。|Wǒ xǐhuan Xīnmóliù'ěr de xīnmó xiōngyàn.|Tôi thích chiêu “Lửa dữ tâm ma” của Tâm Ma Lục Nhĩ.
前尘断灭|qiánchén duànmiè|dứt bỏ chuyện xưa (chiêu)|心魔六耳有前尘断灭这个技能。|Xīnmóliù'ěr yǒu qiánchén duànmiè zhège jìnéng.|Tâm Ma Lục Nhĩ có chiêu “Dứt bỏ chuyện xưa”.
冲霄撼岳|chōngxiāo hànyuè|xông trời lay núi (chiêu)|冲霄撼岳是心魔六耳的技能。|Chōngxiāo hànyuè shì Xīnmóliù'ěr de jìnéng.|“Xông trời lay núi” là chiêu của Tâm Ma Lục Nhĩ.
十方俱焚|shífāng jùfén|mười phương cháy rụi (chiêu)|小心心魔六耳的十方俱焚！|Xiǎoxīn Xīnmóliù'ěr de shífāng jùfén!|Cẩn thận chiêu “Mười phương cháy rụi” của Tâm Ma Lục Nhĩ!
侠客行|xiákè xíng|Hiệp Khách Hành (bài thơ)|李白用了侠客行。|Lǐbái yòng le xiákè xíng.|Lý Bạch đã dùng “Hiệp Khách Hành”.
将进酒|qiāng jìn jiǔ|Tương Tiến Tửu (bài thơ)|我喜欢李白的将进酒。|Wǒ xǐhuan Lǐbái de qiāng jìn jiǔ.|Tôi thích chiêu “Tương Tiến Tửu” của Lý Bạch.
神来之笔|shén lái zhī bǐ|nét bút thần (chiêu)|李白有神来之笔这个技能。|Lǐbái yǒu shén lái zhī bǐ zhège jìnéng.|Lý Bạch có chiêu “Nét bút thần”.
青莲剑歌|qīnglián jiàngē|kiếm ca Thanh Liên (chiêu)|青莲剑歌是李白的技能。|Qīnglián jiàngē shì Lǐbái de jìnéng.|“Kiếm ca Thanh Liên” là chiêu của Lý Bạch.
月光之舞|yuèguāng zhī wǔ|vũ điệu ánh trăng (chiêu)|小心露娜的月光之舞！|Xiǎoxīn Lùnà de yuèguāng zhī wǔ!|Cẩn thận chiêu “Vũ điệu ánh trăng” của Luna!
弦月斩|xiányuè zhǎn|nhát chém trăng khuyết (chiêu)|露娜用了弦月斩。|Lùnà yòng le xiányuè zhǎn.|Luna đã dùng “Nhát chém trăng khuyết”.
炙热剑芒|zhìrè jiànmáng|ánh kiếm nóng rực (chiêu)|我喜欢露娜的炙热剑芒。|Wǒ xǐhuan Lùnà de zhìrè jiànmáng.|Tôi thích chiêu “Ánh kiếm nóng rực” của Luna.
新月突击|xīnyuè tūjī|đột kích trăng non (chiêu)|露娜有新月突击这个技能。|Lùnà yǒu xīnyuè tūjī zhège jìnéng.|Luna có chiêu “Đột kích trăng non”.
杀意之枪|shāyì zhī qiāng|thương sát ý (chiêu)|我喜欢韩信的杀意之枪。|Wǒ xǐhuan Hánxìn de shāyì zhī qiāng.|Tôi thích chiêu “Thương sát ý” của Hàn Tín.
无情冲锋|wúqíng chōngfēng|xung phong vô tình (chiêu)|韩信有无情冲锋这个技能。|Hánxìn yǒu wúqíng chōngfēng zhège jìnéng.|Hàn Tín có chiêu “Xung phong vô tình”.
背水一战|bèishuǐ yízhàn|trận chiến quay lưng ra sông (chiêu)|背水一战是韩信的技能。|Bèishuǐ yízhàn shì Hánxìn de jìnéng.|“Trận chiến quay lưng ra sông” là chiêu của Hàn Tín.
国士无双|guóshì wúshuāng|quốc sĩ vô song (chiêu)|小心韩信的国士无双！|Xiǎoxīn Hánxìn de guóshì wúshuāng!|Cẩn thận chiêu “Quốc sĩ vô song” của Hàn Tín!
秘技极意|mìjì jíyì|bí kỹ cực ý (chiêu)|小心兰陵王的秘技极意！|Xiǎoxīn Lánlíngwáng de mìjì jíyì!|Cẩn thận chiêu “Bí kỹ cực ý” của Lan Lăng Vương!
秘技分身|mìjì fēnshēn|bí kỹ phân thân (chiêu)|兰陵王用了秘技分身。|Lánlíngwáng yòng le mìjì fēnshēn.|Lan Lăng Vương đã dùng “Bí kỹ phân thân”.
秘技影蚀|mìjì yǐngshí|bí kỹ bóng ăn mòn (chiêu)|我喜欢兰陵王的秘技影蚀。|Wǒ xǐhuan Lánlíngwáng de mìjì yǐngshí.|Tôi thích chiêu “Bí kỹ bóng ăn mòn” của Lan Lăng Vương.
秘技暗袭|mìjì ànxí|bí kỹ đánh lén (chiêu)|兰陵王有秘技暗袭这个技能。|Lánlíngwáng yǒu mìjì ànxí zhège jìnéng.|Lan Lăng Vương có chiêu “Bí kỹ đánh lén”.
秘技隐匿|mìjì yǐnnì|bí kỹ ẩn nấp (chiêu)|秘技隐匿是兰陵王的技能。|Mìjì yǐnnì shì Lánlíngwáng de jìnéng.|“Bí kỹ ẩn nấp” là chiêu của Lan Lăng Vương.
忍蜂|rěnfēng|ong ninja (chiêu)|不知火舞有忍蜂这个技能。|Bùzhīhuǒwǔ yǒu rěnfēng zhège jìnéng.|Mai Shiranui có chiêu “Ong ninja”.
飞翔龙炎阵|fēixiáng lóngyánzhèn|trận rồng lửa bay (chiêu)|飞翔龙炎阵是不知火舞的技能。|Fēixiáng lóngyánzhèn shì Bùzhīhuǒwǔ de jìnéng.|“Trận rồng lửa bay” là chiêu của Mai Shiranui.
花蝶扇|huādiéshàn|quạt hoa bướm (chiêu)|小心不知火舞的花蝶扇！|Xiǎoxīn Bùzhīhuǒwǔ de huādiéshàn!|Cẩn thận chiêu “Quạt hoa bướm” của Mai Shiranui!
必杀忍蜂|bìshā rěnfēng|tất sát ong ninja (chiêu)|不知火舞用了必杀忍蜂。|Bùzhīhuǒwǔ yòng le bìshā rěnfēng.|Mai Shiranui đã dùng “Tất sát ong ninja”.
流刀舞术|liúdāo wǔshù|thuật múa đao (chiêu)|我喜欢娜可露露的流刀舞术。|Wǒ xǐhuan Nàkělùlù de liúdāo wǔshù.|Tôi thích chiêu “Thuật múa đao” của Nakoruru.
飞鹰攻击|fēiyīng gōngjī|đại bàng tấn công (chiêu)|娜可露露有飞鹰攻击这个技能。|Nàkělùlù yǒu fēiyīng gōngjī zhège jìnéng.|Nakoruru có chiêu “Đại bàng tấn công”.
风之刃|fēng zhī rèn|lưỡi đao gió (chiêu)|风之刃是娜可露露的技能。|Fēng zhī rèn shì Nàkělùlù de jìnéng.|“Lưỡi đao gió” là chiêu của Nakoruru.
飞鹰急袭|fēiyīng jíxí|đại bàng tập kích (chiêu)|小心娜可露露的飞鹰急袭！|Xiǎoxīn Nàkělùlù de fēiyīng jíxí!|Cẩn thận chiêu “Đại bàng tập kích” của Nakoruru!
秘剑胧刀|mìjiàn lóngdāo|bí kiếm trăng mờ (chiêu)|橘右京用了秘剑胧刀。|Júyòujīng yòng le mìjiàn lóngdāo.|Ukyo Tachibana đã dùng “Bí kiếm trăng mờ”.
燕返|yànfǎn|yến phản (chiêu kiếm)|我喜欢橘右京的燕返。|Wǒ xǐhuan Júyòujīng de yànfǎn.|Tôi thích chiêu “Yến phản” của Ukyo Tachibana.
居合|jūhé|rút kiếm chém nhanh (chiêu)|橘右京有居合这个技能。|Júyòujīng yǒu jūhé zhège jìnéng.|Ukyo Tachibana có chiêu “Rút kiếm chém nhanh”.
细雪|xìxuě|tuyết mịn (chiêu)|细雪是橘右京的技能。|Xìxuě shì Júyòujīng de jìnéng.|“Tuyết mịn” là chiêu của Ukyo Tachibana.
狂热序章|kuángrè xùzhāng|chương mở đầu cuồng nhiệt (chiêu)|小心百里玄策的狂热序章！|Xiǎoxīn Bǎilǐxuáncè de kuángrè xùzhāng!|Cẩn thận chiêu “Chương mở đầu cuồng nhiệt” của Bách Lý Huyền Sách!
神乎钩镰|shénhū gōulián|lưỡi hái móc thần kỳ (chiêu)|百里玄策用了神乎钩镰。|Bǎilǐxuáncè yòng le shénhū gōulián.|Bách Lý Huyền Sách đã dùng “Lưỡi hái móc thần kỳ”.
梦魇钩锁|mèngyǎn gōusuǒ|móc xích ác mộng (chiêu)|我喜欢百里玄策的梦魇钩锁。|Wǒ xǐhuan Bǎilǐxuáncè de mèngyǎn gōusuǒ.|Tôi thích chiêu “Móc xích ác mộng” của Bách Lý Huyền Sách.
瞬镰闪|shùnlián shǎn|lưỡi hái chớp nhoáng (chiêu)|百里玄策有瞬镰闪这个技能。|Bǎilǐxuáncè yǒu shùnlián shǎn zhège jìnéng.|Bách Lý Huyền Sách có chiêu “Lưỡi hái chớp nhoáng”.
寸劲|cùnjìn|lực đấm cự ly ngắn (chiêu)|裴擒虎有寸劲这个技能。|Péiqínhǔ yǒu cùnjìn zhège jìnéng.|Bùi Cầm Hổ có chiêu “Lực đấm cự ly ngắn”.
冲拳式|chōngquánshì|thế đấm xông tới (chiêu)|冲拳式是裴擒虎的技能。|Chōngquánshì shì Péiqínhǔ de jìnéng.|“Thế đấm xông tới” là chiêu của Bùi Cầm Hổ.
气守式|qìshǒushì|thế thủ khí (chiêu)|小心裴擒虎的气守式！|Xiǎoxīn Péiqínhǔ de qìshǒushì!|Cẩn thận chiêu “Thế thủ khí” của Bùi Cầm Hổ!
虎啸风生|hǔxiào fēngshēng|hổ gầm sinh gió (chiêu)|裴擒虎用了虎啸风生。|Péiqínhǔ yòng le hǔxiào fēngshēng.|Bùi Cầm Hổ đã dùng “Hổ gầm sinh gió”.
秘术操控|mìshù cāokòng|bí thuật điều khiển (chiêu)|秘术操控是元歌的技能。|Mìshù cāokòng shì Yuángē de jìnéng.|“Bí thuật điều khiển” là chiêu của Nguyên Ca.
秘术影|mìshù yǐng|bí thuật bóng (chiêu)|小心元歌的秘术影！|Xiǎoxīn Yuángē de mìshù yǐng!|Cẩn thận chiêu “Bí thuật bóng” của Nguyên Ca!
秘术纸雏鸾|mìshù zhǐchúluán|bí thuật chim loan giấy (chiêu)|元歌用了秘术纸雏鸾。|Yuángē yòng le mìshù zhǐchúluán.|Nguyên Ca đã dùng “Bí thuật chim loan giấy”.
秘术十字闪|mìshù shízìshǎn|bí thuật chớp chữ thập (chiêu)|我喜欢元歌的秘术十字闪。|Wǒ xǐhuan Yuángē de mìshù shízìshǎn.|Tôi thích chiêu “Bí thuật chớp chữ thập” của Nguyên Ca.
秘术散|mìshù sàn|bí thuật tan (chiêu)|元歌有秘术散这个技能。|Yuángē yǒu mìshù sàn zhège jìnéng.|Nguyên Ca có chiêu “Bí thuật tan”.
静默之语|jìngmò zhī yǔ|lời nói lặng thầm (chiêu)|司马懿有静默之语这个技能。|Sīmǎyì yǒu jìngmò zhī yǔ zhège jìnéng.|Tư Mã Ý có chiêu “Lời nói lặng thầm”.
幽影之咬|yōuyǐng zhī yǎo|cú cắn bóng tối (chiêu)|幽影之咬是司马懿的技能。|Yōuyǐng zhī yǎo shì Sīmǎyì de jìnéng.|“Cú cắn bóng tối” là chiêu của Tư Mã Ý.
荒芜之域|huāngwú zhī yù|vùng đất hoang (chiêu)|小心司马懿的荒芜之域！|Xiǎoxīn Sīmǎyì de huāngwú zhī yù!|Cẩn thận chiêu “Vùng đất hoang” của Tư Mã Ý!
死神降临|sǐshén jiànglín|tử thần giáng lâm (chiêu)|司马懿用了死神降临。|Sīmǎyì yòng le sǐshén jiànglín.|Tư Mã Ý đã dùng “Tử thần giáng lâm”.
云间游|yúnjiānyóu|dạo chơi trong mây (chiêu)|小心云中君的云间游！|Xiǎoxīn Yúnzhōngjūn de yúnjiānyóu!|Cẩn thận chiêu “Dạo chơi trong mây” của Vân Trung Quân!
天隙鸣|tiānxìmíng|tiếng kêu khe trời (chiêu)|云中君用了天隙鸣。|Yúnzhōngjūn yòng le tiānxìmíng.|Vân Trung Quân đã dùng “Tiếng kêu khe trời”.
若英华彩|ruòyīng huácǎi|rực rỡ như hoa (chiêu)|我喜欢云中君的若英华彩。|Wǒ xǐhuan Yúnzhōngjūn de ruòyīng huácǎi.|Tôi thích chiêu “Rực rỡ như hoa” của Vân Trung Quân.
风雷引|fēngléiyǐn|khúc dẫn gió sấm (chiêu)|云中君有风雷引这个技能。|Yúnzhōngjūn yǒu fēngléiyǐn zhège jìnéng.|Vân Trung Quân có chiêu “Khúc dẫn gió sấm”.
铸镜|zhùjìng|đúc gương (chiêu)|铸镜是镜的技能。|Zhùjìng shì Jìng de jìnéng.|“Đúc gương” là chiêu của Kính.
开锋|kāifēng|mài sắc lưỡi (chiêu)|小心镜的开锋！|Xiǎoxīn Jìng de kāifēng!|Cẩn thận chiêu “Mài sắc lưỡi” của Kính!
裂空|lièkōng|xé trời (chiêu)|镜用了裂空。|Jìng yòng le lièkōng.|Kính đã dùng “Xé trời”.
见影|jiànyǐng|thấy bóng (chiêu)|我喜欢镜的见影。|Wǒ xǐhuan Jìng de jiànyǐng.|Tôi thích chiêu “Thấy bóng” của Kính.
狩猎|shòuliè|săn bắn (chiêu)|小心澜的狩猎！|Xiǎoxīn Lán de shòuliè!|Cẩn thận chiêu “Săn bắn” của Lan!
破浪|pòlàng|rẽ sóng (chiêu)|澜用了破浪。|Lán yòng le pòlàng.|Lan đã dùng “Rẽ sóng”.
断空|duànkōng|cắt ngang trời (chiêu)|我喜欢澜的断空。|Wǒ xǐhuan Lán de duànkōng.|Tôi thích chiêu “Cắt ngang trời” của Lan.
处决|chǔjué|xử quyết (chiêu)|澜有处决这个技能。|Lán yǒu chǔjué zhège jìnéng.|Lan có chiêu “Xử quyết”.
玉息星眸|yùxī xīngmóu|hơi ngọc mắt sao (chiêu)|玉息星眸是暃的技能。|Yùxī xīngmóu shì Fēi de jìnéng.|“Hơi ngọc mắt sao” là chiêu của Phi.
逐玉锋回|zhúyù fēnghuí|đuổi ngọc, lưỡi đao quay về (chiêu)|小心暃的逐玉锋回！|Xiǎoxīn Fēi de zhúyù fēnghuí!|Cẩn thận chiêu “Đuổi ngọc, lưỡi đao quay về” của Phi!
踏玉飞檐|tàyù fēiyán|đạp ngọc bay qua mái hiên (chiêu)|暃用了踏玉飞檐。|Fēi yòng le tàyù fēiyán.|Phi đã dùng “Đạp ngọc bay qua mái hiên”.
凝玉之印|níngyù zhī yìn|ấn ngọc ngưng tụ (chiêu)|我喜欢暃的凝玉之印。|Wǒ xǐhuan Fēi de níngyù zhī yìn.|Tôi thích chiêu “Ấn ngọc ngưng tụ” của Phi.
刺杀|cìshā|ám sát, đâm chết (chiêu)|刀锋宝贝用了刺杀。|Dāofēngbǎobèi yòng le cìshā.|Đao Phong Bảo Bối đã dùng “Ám sát, đâm chết”.
半月斩|bànyuè zhǎn|nhát chém bán nguyệt (chiêu)|我喜欢刀锋宝贝的半月斩。|Wǒ xǐhuan Dāofēngbǎobèi de bànyuè zhǎn.|Tôi thích chiêu “Nhát chém bán nguyệt” của Đao Phong Bảo Bối.
掷刀术|zhìdāoshù|thuật ném đao (chiêu)|刀锋宝贝有掷刀术这个技能。|Dāofēngbǎobèi yǒu zhìdāoshù zhège jìnéng.|Đao Phong Bảo Bối có chiêu “Thuật ném đao”.
暗杀术|ànshāshù|thuật ám sát (chiêu)|暗杀术是刀锋宝贝的技能。|Ànshāshù shì Dāofēngbǎobèi de jìnéng.|“Thuật ám sát” là chiêu của Đao Phong Bảo Bối.
龙祝|lóngzhù|lời chúc của rồng (chiêu)|龙祝是星葵的技能。|Lóngzhù shì Xīngkuí de jìnéng.|“Lời chúc của rồng” là chiêu của Tinh Quỳ.
龙刃斩|lóngrèn zhǎn|nhát chém long đao (chiêu)|小心星葵的龙刃斩！|Xiǎoxīn Xīngkuí de lóngrèn zhǎn!|Cẩn thận chiêu “Nhát chém long đao” của Tinh Quỳ!
龙魄爪|lóngpò zhǎo|vuốt hồn rồng (chiêu)|星葵用了龙魄爪。|Xīngkuí yòng le lóngpò zhǎo.|Tinh Quỳ đã dùng “Vuốt hồn rồng”.
龙吟落|lóngyínluò|rồng ngâm giáng xuống (chiêu)|我喜欢星葵的龙吟落。|Wǒ xǐhuan Xīngkuí de lóngyínluò.|Tôi thích chiêu “Rồng ngâm giáng xuống” của Tinh Quỳ.
`,
  'Chiêu: Xạ thủ': `
活力迸发|huólì bèngfā|sức sống tuôn trào (chiêu)|我喜欢孙尚香的活力迸发。|Wǒ xǐhuan Sūnshàngxiāng de huólì bèngfā.|Tôi thích chiêu “Sức sống tuôn trào” của Tôn Thượng Hương.
翻滚突袭|fāngǔn tūxí|lăn mình đột kích (chiêu)|孙尚香有翻滚突袭这个技能。|Sūnshàngxiāng yǒu fāngǔn tūxí zhège jìnéng.|Tôn Thượng Hương có chiêu “Lăn mình đột kích”.
红莲爆弹|hónglián bàodàn|bom sen đỏ (chiêu)|红莲爆弹是孙尚香的技能。|Hónglián bàodàn shì Sūnshàngxiāng de jìnéng.|“Bom sen đỏ” là chiêu của Tôn Thượng Hương.
究极弩炮|jiūjí nǔpào|pháo nỏ tối thượng (chiêu)|小心孙尚香的究极弩炮！|Xiǎoxīn Sūnshàngxiāng de jiūjí nǔpào!|Cẩn thận chiêu “Pháo nỏ tối thượng” của Tôn Thượng Hương!
火力压制|huǒlì yāzhì|áp chế hỏa lực (chiêu)|鲁班七号用了火力压制。|Lǔbānqīhào yòng le huǒlì yāzhì.|Lỗ Ban số 7 đã dùng “Áp chế hỏa lực”.
河豚手雷|hétún shǒuléi|lựu đạn cá nóc (chiêu)|我喜欢鲁班七号的河豚手雷。|Wǒ xǐhuan Lǔbānqīhào de hétún shǒuléi.|Tôi thích chiêu “Lựu đạn cá nóc” của Lỗ Ban số 7.
无敌鲨嘴炮|wúdí shāzuǐpào|pháo miệng cá mập vô địch (chiêu)|鲁班七号有无敌鲨嘴炮这个技能。|Lǔbānqīhào yǒu wúdí shāzuǐpào zhège jìnéng.|Lỗ Ban số 7 có chiêu “Pháo miệng cá mập vô địch”.
空中支援|kōngzhōng zhīyuán|chi viện trên không (chiêu)|空中支援是鲁班七号的技能。|Kōngzhōng zhīyuán shì Lǔbānqīhào de jìnéng.|“Chi viện trên không” là chiêu của Lỗ Ban số 7.
连锁反应|liánsuǒ fǎnyìng|phản ứng dây chuyền (chiêu)|小心马可波罗的连锁反应！|Xiǎoxīn Mǎkěbōluó de liánsuǒ fǎnyìng!|Cẩn thận chiêu “Phản ứng dây chuyền” của Marco Polo!
华丽左轮|huálì zuǒlún|súng lục hoa lệ (chiêu)|马可波罗用了华丽左轮。|Mǎkěbōluó yòng le huálì zuǒlún.|Marco Polo đã dùng “Súng lục hoa lệ”.
漫游之枪|mànyóu zhī qiāng|khẩu súng lãng du (chiêu)|我喜欢马可波罗的漫游之枪。|Wǒ xǐhuan Mǎkěbōluó de mànyóu zhī qiāng.|Tôi thích chiêu “Khẩu súng lãng du” của Marco Polo.
狂热弹幕|kuángrè dànmù|màn đạn cuồng nhiệt (chiêu)|马可波罗有狂热弹幕这个技能。|Mǎkěbōluó yǒu kuángrè dànmù zhège jìnéng.|Marco Polo có chiêu “Màn đạn cuồng nhiệt”.
迅捷|xùnjié|nhanh nhẹn (chiêu)|迅捷是狄仁杰的技能。|Xùnjié shì Dírénjié de jìnéng.|“Nhanh nhẹn” là chiêu của Địch Nhân Kiệt.
六令追凶|liùlìng zhuīxiōng|sáu lệnh truy bắt hung thủ (chiêu)|小心狄仁杰的六令追凶！|Xiǎoxīn Dírénjié de liùlìng zhuīxiōng!|Cẩn thận chiêu “Sáu lệnh truy bắt hung thủ” của Địch Nhân Kiệt!
逃脱|táotuō|trốn thoát (chiêu)|狄仁杰用了逃脱。|Dírénjié yòng le táotuō.|Địch Nhân Kiệt đã dùng “Trốn thoát”.
王朝密令|wángcháo mìlìng|mật lệnh vương triều (chiêu)|我喜欢狄仁杰的王朝密令。|Wǒ xǐhuan Dírénjié de wángcháo mìlìng.|Tôi thích chiêu “Mật lệnh vương triều” của Địch Nhân Kiệt.
惩戒射击|chéngjiè shèjī|phát bắn trừng phạt (chiêu)|后羿有惩戒射击这个技能。|Hòuyì yǒu chéngjiè shèjī zhège jìnéng.|Hậu Nghệ có chiêu “Phát bắn trừng phạt”.
多重箭矢|duōchóng jiànshǐ|tên bắn nhiều lớp (chiêu)|多重箭矢是后羿的技能。|Duōchóng jiànshǐ shì Hòuyì de jìnéng.|“Tên bắn nhiều lớp” là chiêu của Hậu Nghệ.
落日余晖|luòrì yúhuī|ánh chiều tà (chiêu)|小心后羿的落日余晖！|Xiǎoxīn Hòuyì de luòrì yúhuī!|Cẩn thận chiêu “Ánh chiều tà” của Hậu Nghệ!
灼日之矢|zhuórì zhī shǐ|mũi tên mặt trời rực cháy (chiêu)|后羿用了灼日之矢。|Hòuyì yòng le zhuórì zhī shǐ.|Hậu Nghệ đã dùng “Mũi tên mặt trời rực cháy”.
密探谛听|mìtàn dìtīng|mật thám lắng nghe (chiêu)|小心李元芳的密探谛听！|Xiǎoxīn Lǐyuánfāng de mìtàn dìtīng!|Cẩn thận chiêu “Mật thám lắng nghe” của Lý Nguyên Phương!
谍影重重|diéyǐng chóngchóng|bóng điệp viên trùng trùng (chiêu)|李元芳用了谍影重重。|Lǐyuánfāng yòng le diéyǐng chóngchóng.|Lý Nguyên Phương đã dùng “Bóng điệp viên trùng trùng”.
刃遁|rèndùn|đao độn (chiêu)|我喜欢李元芳的刃遁。|Wǒ xǐhuan Lǐyuánfāng de rèndùn.|Tôi thích chiêu “Đao độn” của Lý Nguyên Phương.
无间刃风|wújiàn rènfēng|gió đao không dứt (chiêu)|李元芳有无间刃风这个技能。|Lǐyuánfāng yǒu wújiàn rènfēng zhège jìnéng.|Lý Nguyên Phương có chiêu “Gió đao không dứt”.
树神护佑|shùshén hùyòu|thần cây phù hộ (chiêu)|树神护佑是虞姬的技能。|Shùshén hùyòu shì Yújī de jìnéng.|“Thần cây phù hộ” là chiêu của Ngu Cơ.
楚歌起|Chǔgē qǐ|tiếng hát nước Sở vang lên (chiêu)|小心虞姬的楚歌起！|Xiǎoxīn Yújī de Chǔgē qǐ!|Cẩn thận chiêu “Tiếng hát nước Sở vang lên” của Ngu Cơ!
大风来|dàfēng lái|gió lớn nổi lên (chiêu)|虞姬用了大风来。|Yújī yòng le dàfēng lái.|Ngu Cơ đã dùng “Gió lớn nổi lên”.
阵前舞|zhènqiánwǔ|múa trước trận (chiêu)|我喜欢虞姬的阵前舞。|Wǒ xǐhuan Yújī de zhènqiánwǔ.|Tôi thích chiêu “Múa trước trận” của Ngu Cơ.
炮手燃魂|pàoshǒu ránhún|pháo thủ cháy hết mình (chiêu)|黄忠用了炮手燃魂。|Huángzhōng yòng le pàoshǒu ránhún.|Hoàng Trung đã dùng “Pháo thủ cháy hết mình”.
追击潜能|zhuījī qiánnéng|tiềm năng truy kích (chiêu)|我喜欢黄忠的追击潜能。|Wǒ xǐhuan Huángzhōng de zhuījī qiánnéng.|Tôi thích chiêu “Tiềm năng truy kích” của Hoàng Trung.
警戒地雷|jǐngjiè dìléi|địa lôi cảnh giới (chiêu)|黄忠有警戒地雷这个技能。|Huángzhōng yǒu jǐngjiè dìléi zhège jìnéng.|Hoàng Trung có chiêu “Địa lôi cảnh giới”.
重装炮台|zhòngzhuāng pàotái|pháo đài hạng nặng (chiêu)|重装炮台是黄忠的技能。|Zhòngzhuāng pàotái shì Huángzhōng de jìnéng.|“Pháo đài hạng nặng” là chiêu của Hoàng Trung.
瞄准|miáozhǔn|ngắm bắn (chiêu)|我喜欢百里守约的瞄准。|Wǒ xǐhuan Bǎilǐshǒuyuē de miáozhǔn.|Tôi thích chiêu “Ngắm bắn” của Bách Lý Thủ Ước.
静谧之眼|jìngmì zhī yǎn|con mắt tĩnh lặng (chiêu)|百里守约有静谧之眼这个技能。|Bǎilǐshǒuyuē yǒu jìngmì zhī yǎn zhège jìnéng.|Bách Lý Thủ Ước có chiêu “Con mắt tĩnh lặng”.
狂风之息|kuángfēng zhī xī|hơi thở cuồng phong (chiêu)|狂风之息是百里守约的技能。|Kuángfēng zhī xī shì Bǎilǐshǒuyuē de jìnéng.|“Hơi thở cuồng phong” là chiêu của Bách Lý Thủ Ước.
晚云落|wǎnyúnluò|mây chiều rơi (chiêu)|小心公孙离的晚云落！|Xiǎoxīn Gōngsūnlí de wǎnyúnluò!|Cẩn thận chiêu “Mây chiều rơi” của Công Tôn Ly!
岑中归月|cénzhōng guīyuè|trăng về giữa núi (chiêu)|公孙离用了岑中归月。|Gōngsūnlí yòng le cénzhōng guīyuè.|Công Tôn Ly đã dùng “Trăng về giữa núi”.
霜叶舞|shuāngyèwǔ|lá sương múa (chiêu)|我喜欢公孙离的霜叶舞。|Wǒ xǐhuan Gōngsūnlí de shuāngyèwǔ.|Tôi thích chiêu “Lá sương múa” của Công Tôn Ly.
孤鹜断霞|gūwù duànxiá|vịt trời đơn độc giữa ráng chiều (chiêu)|公孙离有孤鹜断霞这个技能。|Gōngsūnlí yǒu gūwù duànxiá zhège jìnéng.|Công Tôn Ly có chiêu “Vịt trời đơn độc giữa ráng chiều”.
破魔之箭|pòmó zhī jiàn|tên phá ma (chiêu)|我喜欢伽罗的破魔之箭。|Wǒ xǐhuan Jiāluó de pòmó zhī jiàn.|Tôi thích chiêu “Tên phá ma” của Già La.
渡灵之箭|dùlíng zhī jiàn|tên độ linh hồn (chiêu)|伽罗有渡灵之箭这个技能。|Jiāluó yǒu dùlíng zhī jiàn zhège jìnéng.|Già La có chiêu “Tên độ linh hồn”.
静默之箭|jìngmò zhī jiàn|tên lặng thầm (chiêu)|静默之箭是伽罗的技能。|Jìngmò zhī jiàn shì Jiāluó de jìnéng.|“Tên lặng thầm” là chiêu của Già La.
纯净之域|chúnjìng zhī yù|vùng đất thuần khiết (chiêu)|小心伽罗的纯净之域！|Xiǎoxīn Jiāluó de chúnjìng zhī yù!|Cẩn thận chiêu “Vùng đất thuần khiết” của Già La!
炽热浑天|chìrè húntiān|nóng rực cả trời (chiêu)|小心蒙犽的炽热浑天！|Xiǎoxīn Méngyá de chìrè húntiān!|Cẩn thận chiêu “Nóng rực cả trời” của Mông Nha!
狂轰火线|kuánghōng huǒxiàn|dội bom tuyến lửa (chiêu)|蒙犽用了狂轰火线。|Méngyá yòng le kuánghōng huǒxiàn.|Mông Nha đã dùng “Dội bom tuyến lửa”.
爆裂重炮|bàoliè zhòngpào|đại pháo bùng nổ (chiêu)|我喜欢蒙犽的爆裂重炮。|Wǒ xǐhuan Méngyá de bàoliè zhòngpào.|Tôi thích chiêu “Đại pháo bùng nổ” của Mông Nha.
飞弹援袭|fēidàn yuánxí|tên lửa yểm trợ (chiêu)|蒙犽有飞弹援袭这个技能。|Méngyá yǒu fēidàn yuánxí zhège jìnéng.|Mông Nha có chiêu “Tên lửa yểm trợ”.
山林奇缘|shānlín qíyuán|kỳ duyên núi rừng (chiêu)|我喜欢阿古朵的山林奇缘。|Wǒ xǐhuan Āgǔduǒ de shānlín qíyuán.|Tôi thích chiêu “Kỳ duyên núi rừng” của A Cổ Đóa.
野蛮生长|yěmán shēngzhǎng|lớn lên hoang dã (chiêu)|阿古朵有野蛮生长这个技能。|Āgǔduǒ yǒu yěmán shēngzhǎng zhège jìnéng.|A Cổ Đóa có chiêu “Lớn lên hoang dã”.
翻滚吧球球|fāngǔn ba qiúqiu|lăn đi nào, Cầu Cầu (chiêu)|翻滚吧球球是阿古朵的技能。|Fāngǔn ba qiúqiu shì Āgǔduǒ de jìnéng.|“Lăn đi nào, Cầu Cầu” là chiêu của A Cổ Đóa.
峡谷总动员|xiágǔ zǒngdòngyuán|tổng động viên hẻm núi (chiêu)|小心阿古朵的峡谷总动员！|Xiǎoxīn Āgǔduǒ de xiágǔ zǒngdòngyuán!|Cẩn thận chiêu “Tổng động viên hẻm núi” của A Cổ Đóa!
精灵舞步|jīnglíng wǔbù|bước nhảy tinh linh (chiêu)|艾琳有精灵舞步这个技能。|Àilín yǒu jīnglíng wǔbù zhège jìnéng.|Erin có chiêu “Bước nhảy tinh linh”.
叶舞致意|yèwǔ zhìyì|lá múa chào mừng (chiêu)|叶舞致意是艾琳的技能。|Yèwǔ zhìyì shì Àilín de jìnéng.|“Lá múa chào mừng” là chiêu của Erin.
旋舞轻语|xuánwǔ qīngyǔ|múa xoay thì thầm (chiêu)|小心艾琳的旋舞轻语！|Xiǎoxīn Àilín de xuánwǔ qīngyǔ!|Cẩn thận chiêu “Múa xoay thì thầm” của Erin!
月桂之舞盛放|yuèguì zhī wǔ shèngfàng|điệu múa nguyệt quế nở rộ (chiêu)|艾琳用了月桂之舞盛放。|Àilín yòng le yuèguì zhī wǔ shèngfàng.|Erin đã dùng “Điệu múa nguyệt quế nở rộ”.
漂移疾射|piāoyí jíshè|trượt và bắn nhanh (chiêu)|我喜欢戈娅的漂移疾射。|Wǒ xǐhuan Gēyà de piāoyí jíshè.|Tôi thích chiêu “Trượt và bắn nhanh” của Qua Á.
弹射起步|tánshè qǐbù|khởi động bật lao (chiêu)|戈娅有弹射起步这个技能。|Gēyà yǒu tánshè qǐbù zhège jìnéng.|Qua Á có chiêu “Khởi động bật lao”.
逆转射击|nìzhuǎn shèjī|phát bắn đảo ngược (chiêu)|逆转射击是戈娅的技能。|Nìzhuǎn shèjī shì Gēyà de jìnéng.|“Phát bắn đảo ngược” là chiêu của Qua Á.
黑砂爆弹|hēishā bàodàn|bom cát đen (chiêu)|小心戈娅的黑砂爆弹！|Xiǎoxīn Gēyà de hēishā bàodàn!|Cẩn thận chiêu “Bom cát đen” của Qua Á!
不羁小火鹰|bùjī xiǎohuǒyīng|chim ưng lửa nhỏ phóng khoáng (chiêu)|莱西奥有不羁小火鹰这个技能。|Láixī'ào yǒu bùjī xiǎohuǒyīng zhège jìnéng.|Lai Tây Áo có chiêu “Chim ưng lửa nhỏ phóng khoáng”.
限定版强化弹|xiàndìngbǎn qiánghuàdàn|đạn cường hóa bản giới hạn (chiêu)|限定版强化弹是莱西奥的技能。|Xiàndìngbǎn qiánghuàdàn shì Láixī'ào de jìnéng.|“Đạn cường hóa bản giới hạn” là chiêu của Lai Tây Áo.
传奇英雄登场|chuánqí yīngxióng dēngchǎng|anh hùng huyền thoại xuất hiện (chiêu)|小心莱西奥的传奇英雄登场！|Xiǎoxīn Láixī'ào de chuánqí yīngxióng dēngchǎng!|Cẩn thận chiêu “Anh hùng huyền thoại xuất hiện” của Lai Tây Áo!
日落海烟花秀|rìluòhǎi yānhuāxiù|màn pháo hoa biển hoàng hôn (chiêu)|莱西奥用了日落海烟花秀。|Láixī'ào yòng le rìluòhǎi yānhuāxiù.|Lai Tây Áo đã dùng “Màn pháo hoa biển hoàng hôn”.
隐介藏形|yǐnjiè cángxíng|ẩn vảy giấu hình (chiêu)|隐介藏形是敖隐的技能。|Yǐnjiè cángxíng shì Áoyǐn de jìnéng.|“Ẩn vảy giấu hình” là chiêu của Ngao Ẩn.
薄日掌火|bó rì zhǎnghuǒ|áp mặt trời, nắm lửa (chiêu)|小心敖隐的薄日掌火！|Xiǎoxīn Áoyǐn de bó rì zhǎnghuǒ!|Cẩn thận chiêu “Áp mặt trời, nắm lửa” của Ngao Ẩn!
擎天司雨|qíngtiān sīyǔ|chống trời làm mưa (chiêu)|敖隐用了擎天司雨。|Áoyǐn yòng le qíngtiān sīyǔ.|Ngao Ẩn đã dùng “Chống trời làm mưa”.
踏罡驾风|tàgāng jiàfēng|đạp sao cưỡi gió (chiêu)|我喜欢敖隐的踏罡驾风。|Wǒ xǐhuan Áoyǐn de tàgāng jiàfēng.|Tôi thích chiêu “Đạp sao cưỡi gió” của Ngao Ẩn.
穷乎玄间|qióng hū xuánjiān|đi khắp cõi huyền diệu (chiêu)|敖隐有穷乎玄间这个技能。|Áoyǐn yǒu qióng hū xuánjiān zhège jìnéng.|Ngao Ẩn có chiêu “Đi khắp cõi huyền diệu”.
追猎|zhuīliè|truy săn (chiêu)|苍有追猎这个技能。|Cāng yǒu zhuīliè zhège jìnéng.|Thương có chiêu “Truy săn”.
鹰眼|yīngyǎn|mắt đại bàng (chiêu)|鹰眼是苍的技能。|Yīngyǎn shì Cāng de jìnéng.|“Mắt đại bàng” là chiêu của Thương.
百兽陷阱|bǎishòu xiànjǐng|bẫy trăm thú (chiêu)|小心苍的百兽陷阱！|Xiǎoxīn Cāng de bǎishòu xiànjǐng!|Cẩn thận chiêu “Bẫy trăm thú” của Thương!
可汗狂猎|kèhán kuángliè|cuộc săn cuồng của Khả Hãn (chiêu)|苍用了可汗狂猎。|Cāng yòng le kèhán kuángliè.|Thương đã dùng “Cuộc săn cuồng của Khả Hãn”.
坐断东南|zuòduàn dōngnán|hùng cứ Đông Nam (chiêu)|孙权用了坐断东南。|Sūnquán yòng le zuòduàn dōngnán.|Tôn Quyền đã dùng “Hùng cứ Đông Nam”.
麾召千锋|huīzhào qiānfēng|phất cờ gọi nghìn quân (chiêu)|我喜欢孙权的麾召千锋。|Wǒ xǐhuan Sūnquán de huīzhào qiānfēng.|Tôi thích chiêu “Phất cờ gọi nghìn quân” của Tôn Quyền.
疾弦骤羽|jíxián zhòuyǔ|dây cung gấp, tên bay dồn (chiêu)|孙权有疾弦骤羽这个技能。|Sūnquán yǒu jíxián zhòuyǔ zhège jìnéng.|Tôn Quyền có chiêu “Dây cung gấp, tên bay dồn”.
麾旌破阵|huījīng pòzhèn|phất cờ phá trận (chiêu)|麾旌破阵是孙权的技能。|Huījīng pòzhèn shì Sūnquán de jìnéng.|“Phất cờ phá trận” là chiêu của Tôn Quyền.
蛇焰使者|shéyàn shǐzhě|sứ giả lửa rắn (chiêu)|卢雅那有蛇焰使者这个技能。|Lúyǎnà yǒu shéyàn shǐzhě zhège jìnéng.|Lư Nhã Na có chiêu “Sứ giả lửa rắn”.
致命獠牙|zhìmìng liáoyá|nanh độc chết người (chiêu)|致命獠牙是卢雅那的技能。|Zhìmìng liáoyá shì Lúyǎnà de jìnéng.|“Nanh độc chết người” là chiêu của Lư Nhã Na.
蛇吻突袭|shéwěn tūxí|rắn hôn đột kích (chiêu)|小心卢雅那的蛇吻突袭！|Xiǎoxīn Lúyǎnà de shéwěn tūxí!|Cẩn thận chiêu “Rắn hôn đột kích” của Lư Nhã Na!
焚火灼目|fénhuǒ zhuómù|lửa cháy bỏng mắt (chiêu)|卢雅那用了焚火灼目。|Lúyǎnà yòng le fénhuǒ zhuómù.|Lư Nhã Na đã dùng “Lửa cháy bỏng mắt”.
幽蓝|yōulán|xanh thẳm (chiêu)|卡芬妮有幽蓝这个技能。|Kǎfēnnī yǒu yōulán zhège jìnéng.|Ca Phân Ni có chiêu “Xanh thẳm”.
磁动脉冲炮|cídòng màichōngpào|pháo xung từ (chiêu)|磁动脉冲炮是卡芬妮的技能。|Cídòng màichōngpào shì Kǎfēnnī de jìnéng.|“Pháo xung từ” là chiêu của Ca Phân Ni.
磁动增速|cídòng zēngsù|tăng tốc từ động (chiêu)|小心卡芬妮的磁动增速！|Xiǎoxīn Kǎfēnnī de cídòng zēngsù!|Cẩn thận chiêu “Tăng tốc từ động” của Ca Phân Ni!
磁动弹幕|cídòng dànmù|màn đạn từ động (chiêu)|卡芬妮用了磁动弹幕。|Kǎfēnnī yòng le cídòng dànmù.|Ca Phân Ni đã dùng “Màn đạn từ động”.
恶魔法令|èmó fǎlìng|pháp lệnh ác ma (chiêu)|我喜欢索文的恶魔法令。|Wǒ xǐhuan Suǒwén de èmó fǎlìng.|Tôi thích chiêu “Pháp lệnh ác ma” của Sách Văn.
魔能子弹|mónéng zǐdàn|viên đạn ma năng (chiêu)|索文有魔能子弹这个技能。|Suǒwén yǒu mónéng zǐdàn zhège jìnéng.|Sách Văn có chiêu “Viên đạn ma năng”.
魔枪入魂|móqiāng rùhún|súng ma nhập hồn (chiêu)|魔枪入魂是索文的技能。|Móqiāng rùhún shì Suǒwén de jìnéng.|“Súng ma nhập hồn” là chiêu của Sách Văn.
终焉之击|zhōngyān zhī jī|đòn tận cùng (chiêu)|小心索文的终焉之击！|Xiǎoxīn Suǒwén de zhōngyān zhī jī!|Cẩn thận chiêu “Đòn tận cùng” của Sách Văn!
`,
  'Chiêu: Trợ thủ': `
自然意志|zìrán yìzhì|ý chí tự nhiên (chiêu)|小心庄周的自然意志！|Xiǎoxīn Zhuāngzhōu de zìrán yìzhì!|Cẩn thận chiêu “Ý chí tự nhiên” của Trang Chu!
化蝶|huàdié|hóa bướm (chiêu)|庄周用了化蝶。|Zhuāngzhōu yòng le huàdié.|Trang Chu đã dùng “Hóa bướm”.
蝴蝶效应|húdié xiàoyìng|hiệu ứng cánh bướm (chiêu)|我喜欢庄周的蝴蝶效应。|Wǒ xǐhuan Zhuāngzhōu de húdié xiàoyìng.|Tôi thích chiêu “Hiệu ứng cánh bướm” của Trang Chu.
天人合一|tiānrén héyī|trời và người hợp một (chiêu)|庄周有天人合一这个技能。|Zhuāngzhōu yǒu tiānrén héyī zhège jìnéng.|Trang Chu có chiêu “Trời và người hợp một”.
磁力屏障|cílì píngzhàng|lá chắn từ lực (chiêu)|磁力屏障是刘禅的技能。|Cílì píngzhàng shì Liúshàn de jìnéng.|“Lá chắn từ lực” là chiêu của Lưu Thiện.
小霸王护盾|xiǎobàwáng hùdùn|khiên tiểu bá vương (chiêu)|小心刘禅的小霸王护盾！|Xiǎoxīn Liúshàn de xiǎobàwáng hùdùn!|Cẩn thận chiêu “Khiên tiểu bá vương” của Lưu Thiện!
机关魔爪|jīguān mózhǎo|vuốt ma cơ quan (chiêu)|刘禅用了机关魔爪。|Liúshàn yòng le jīguān mózhǎo.|Lưu Thiện đã dùng “Vuốt ma cơ quan”.
暴走熊猫|bàozǒu xióngmāo|gấu trúc nổi loạn (chiêu)|我喜欢刘禅的暴走熊猫。|Wǒ xǐhuan Liúshàn de bàozǒu xióngmāo.|Tôi thích chiêu “Gấu trúc nổi loạn” của Lưu Thiện.
时间沙漏|shíjiān shālòu|đồng hồ cát thời gian (chiêu)|小心孙膑的时间沙漏！|Xiǎoxīn Sūnbìn de shíjiān shālòu!|Cẩn thận chiêu “Đồng hồ cát thời gian” của Tôn Tẫn!
时空爆弹|shíkōng bàodàn|bom thời không (chiêu)|孙膑用了时空爆弹。|Sūnbìn yòng le shíkōng bàodàn.|Tôn Tẫn đã dùng “Bom thời không”.
时之波动|shí zhī bōdòng|sóng thời gian (chiêu)|我喜欢孙膑的时之波动。|Wǒ xǐhuan Sūnbìn de shí zhī bōdòng.|Tôi thích chiêu “Sóng thời gian” của Tôn Tẫn.
时光流逝|shíguāng liúshì|thời gian trôi qua (chiêu)|孙膑有时光流逝这个技能。|Sūnbìn yǒu shíguāng liúshì zhège jìnéng.|Tôn Tẫn có chiêu “Thời gian trôi qua”.
强力援护|qiánglì yuánhù|yểm hộ mạnh mẽ (chiêu)|强力援护是牛魔的技能。|Qiánglì yuánhù shì Niúmó de jìnéng.|“Yểm hộ mạnh mẽ” là chiêu của Ngưu Ma.
咆哮之斧|páoxiào zhī fǔ|rìu gầm thét (chiêu)|小心牛魔的咆哮之斧！|Xiǎoxīn Niúmó de páoxiào zhī fǔ!|Cẩn thận chiêu “Rìu gầm thét” của Ngưu Ma!
横行霸道|héngxíng bàdào|ngang ngược hoành hành (chiêu)|牛魔用了横行霸道。|Niúmó yòng le héngxíng bàdào.|Ngưu Ma đã dùng “Ngang ngược hoành hành”.
山崩地裂|shānbēng dìliè|núi lở đất nứt (chiêu)|我喜欢牛魔的山崩地裂。|Wǒ xǐhuan Niúmó de shānbēng dìliè.|Tôi thích chiêu “Núi lở đất nứt” của Ngưu Ma.
制裁仪式|zhìcái yíshì|nghi thức trừng phạt (chiêu)|钟馗有制裁仪式这个技能。|Zhōngkuí yǒu zhìcái yíshì zhège jìnéng.|Chung Quỳ có chiêu “Nghi thức trừng phạt”.
虚空清道者|xūkōng qīngdàozhě|người dọn đường hư không (chiêu)|虚空清道者是钟馗的技能。|Xūkōng qīngdàozhě shì Zhōngkuí de jìnéng.|“Người dọn đường hư không” là chiêu của Chung Quỳ.
湮灭之锁|yānmiè zhī suǒ|xiềng xích hủy diệt (chiêu)|小心钟馗的湮灭之锁！|Xiǎoxīn Zhōngkuí de yānmiè zhī suǒ!|Cẩn thận chiêu “Xiềng xích hủy diệt” của Chung Quỳ!
轮回吞噬|lúnhuí tūnshì|luân hồi nuốt chửng (chiêu)|钟馗用了轮回吞噬。|Zhōngkuí yòng le lúnhuí tūnshì.|Chung Quỳ đã dùng “Luân hồi nuốt chửng”.
长歌行|chánggē xíng|Trường Ca Hành (bài thơ)|小心蔡文姬的长歌行！|Xiǎoxīn Càiwénjī de chánggē xíng!|Cẩn thận chiêu “Trường Ca Hành” của Thái Văn Cơ!
思无邪|sī wú xié|nghĩ không tà (chiêu)|蔡文姬用了思无邪。|Càiwénjī yòng le sī wú xié.|Thái Văn Cơ đã dùng “Nghĩ không tà”.
胡笳乐|hújiā yuè|nhạc kèn Hồ (chiêu)|我喜欢蔡文姬的胡笳乐。|Wǒ xǐhuan Càiwénjī de hújiā yuè.|Tôi thích chiêu “Nhạc kèn Hồ” của Thái Văn Cơ.
忘忧曲|wàngyōuqǔ|khúc quên sầu (chiêu)|蔡文姬有忘忧曲这个技能。|Càiwénjī yǒu wàngyōuqǔ zhège jìnéng.|Thái Văn Cơ có chiêu “Khúc quên sầu”.
黄金闪闪|huángjīn shǎnshǎn|vàng lấp lánh (chiêu)|黄金闪闪是太乙真人的技能。|Huángjīn shǎnshǎn shì Tàiyǐzhēnrén de jìnéng.|“Vàng lấp lánh” là chiêu của Thái Ất Chân Nhân.
意外事故|yìwài shìgù|tai nạn bất ngờ (chiêu)|小心太乙真人的意外事故！|Xiǎoxīn Tàiyǐzhēnrén de yìwài shìgù!|Cẩn thận chiêu “Tai nạn bất ngờ” của Thái Ất Chân Nhân!
第三只手|dì sān zhī shǒu|bàn tay thứ ba (chiêu)|太乙真人用了第三只手。|Tàiyǐzhēnrén yòng le dì sān zhī shǒu.|Thái Ất Chân Nhân đã dùng “Bàn tay thứ ba”.
大变活人|dà biàn huórén|ảo thuật biến ra người (chiêu)|我喜欢太乙真人的大变活人。|Wǒ xǐhuan Tàiyǐzhēnrén de dà biàn huórén.|Tôi thích chiêu “Ảo thuật biến ra người” của Thái Ất Chân Nhân.
川流不息|chuānliú bùxī|dòng chảy không ngừng (chiêu)|小心大乔的川流不息！|Xiǎoxīn Dàqiáo de chuānliú bùxī!|Cẩn thận chiêu “Dòng chảy không ngừng” của Đại Kiều!
鲤跃之潮|lǐyuè zhī cháo|sóng cá chép nhảy (chiêu)|大乔用了鲤跃之潮。|Dàqiáo yòng le lǐyuè zhī cháo.|Đại Kiều đã dùng “Sóng cá chép nhảy”.
宿命之海|sùmìng zhī hǎi|biển định mệnh (chiêu)|我喜欢大乔的宿命之海。|Wǒ xǐhuan Dàqiáo de sùmìng zhī hǎi.|Tôi thích chiêu “Biển định mệnh” của Đại Kiều.
绝断之桥|juéduàn zhī qiáo|cây cầu đứt đoạn (chiêu)|大乔有绝断之桥这个技能。|Dàqiáo yǒu juéduàn zhī qiáo zhège jìnéng.|Đại Kiều có chiêu “Cây cầu đứt đoạn”.
漩涡之门|xuánwō zhī mén|cánh cửa xoáy nước (chiêu)|漩涡之门是大乔的技能。|Xuánwō zhī mén shì Dàqiáo de jìnéng.|“Cánh cửa xoáy nước” là chiêu của Đại Kiều.
暗冕之噬|ànmiǎn zhī shì|cú cắn vương miện tối (chiêu)|小心东皇太一的暗冕之噬！|Xiǎoxīn Dōnghuángtàiyī de ànmiǎn zhī shì!|Cẩn thận chiêu “Cú cắn vương miện tối” của Đông Hoàng Thái Nhất!
日蚀祭典|rìshí jìdiǎn|lễ tế nhật thực (chiêu)|东皇太一用了日蚀祭典。|Dōnghuángtàiyī yòng le rìshí jìdiǎn.|Đông Hoàng Thái Nhất đã dùng “Lễ tế nhật thực”.
曜龙烛兆|yàolóng zhúzhào|điềm sáng rồng lửa (chiêu)|我喜欢东皇太一的曜龙烛兆。|Wǒ xǐhuan Dōnghuángtàiyī de yàolóng zhúzhào.|Tôi thích chiêu “Điềm sáng rồng lửa” của Đông Hoàng Thái Nhất.
堕神契约|duòshén qìyuē|khế ước thần sa ngã (chiêu)|东皇太一有堕神契约这个技能。|Dōnghuángtàiyī yǒu duòshén qìyuē zhège jìnéng.|Đông Hoàng Thái Nhất có chiêu “Khế ước thần sa ngã”.
纵横兵法|zònghéng bīngfǎ|binh pháp tung hoành (chiêu)|纵横兵法是鬼谷子的技能。|Zònghéng bīngfǎ shì Guǐgǔzǐ de jìnéng.|“Binh pháp tung hoành” là chiêu của Quỷ Cốc Tử.
先知神隐|xiānzhī shényǐn|nhà tiên tri ẩn thân (chiêu)|小心鬼谷子的先知神隐！|Xiǎoxīn Guǐgǔzǐ de xiānzhī shényǐn!|Cẩn thận chiêu “Nhà tiên tri ẩn thân” của Quỷ Cốc Tử!
万物有灵|wànwù yǒulíng|vạn vật có linh hồn (chiêu)|鬼谷子用了万物有灵。|Guǐgǔzǐ yòng le wànwù yǒulíng.|Quỷ Cốc Tử đã dùng “Vạn vật có linh hồn”.
先知雾隐|xiānzhī wùyǐn|nhà tiên tri ẩn trong sương (chiêu)|我喜欢鬼谷子的先知雾隐。|Wǒ xǐhuan Guǐgǔzǐ de xiānzhī wùyǐn.|Tôi thích chiêu “Nhà tiên tri ẩn trong sương” của Quỷ Cốc Tử.
不屈铁壁|bùqū tiěbì|bức tường sắt bất khuất (chiêu)|不屈铁壁是苏烈的技能。|Bùqū tiěbì shì Sūliè de jìnéng.|“Bức tường sắt bất khuất” là chiêu của Tô Liệt.
烽烟踏破|fēngyān tàpò|đạp tan khói lửa (chiêu)|小心苏烈的烽烟踏破！|Xiǎoxīn Sūliè de fēngyān tàpò!|Cẩn thận chiêu “Đạp tan khói lửa” của Tô Liệt!
所向披靡|suǒ xiàng pīmǐ|đi đến đâu thắng đến đó (chiêu)|苏烈用了所向披靡。|Sūliè yòng le suǒ xiàng pīmǐ.|Tô Liệt đã dùng “Đi đến đâu thắng đến đó”.
豪烈万军|háoliè wànjūn|hào hùng vạn quân (chiêu)|我喜欢苏烈的豪烈万军。|Wǒ xǐhuan Sūliè de háoliè wànjūn.|Tôi thích chiêu “Hào hùng vạn quân” của Tô Liệt.
临卦无忧|línguà wúyōu|quẻ Lâm vô ưu (chiêu)|我喜欢明世隐的临卦无忧。|Wǒ xǐhuan Míngshìyǐn de línguà wúyōu.|Tôi thích chiêu “Quẻ Lâm vô ưu” của Minh Thế Ẩn.
师卦飞翼|shīguà fēiyì|quẻ Sư cánh bay (chiêu)|明世隐有师卦飞翼这个技能。|Míngshìyǐn yǒu shīguà fēiyì zhège jìnéng.|Minh Thế Ẩn có chiêu “Quẻ Sư cánh bay”.
泰卦长生|tàiguà chángshēng|quẻ Thái trường sinh (chiêu)|泰卦长生是明世隐的技能。|Tàiguà chángshēng shì Míngshìyǐn de jìnéng.|“Quẻ Thái trường sinh” là chiêu của Minh Thế Ẩn.
天地化盾|tiāndì huàdùn|trời đất hóa khiên (chiêu)|我喜欢盾山的天地化盾。|Wǒ xǐhuan Dùnshān de tiāndì huàdùn.|Tôi thích chiêu “Trời đất hóa khiên” của Thuẫn Sơn.
一夫当关|yìfū dāngguān|một người trấn ải (chiêu)|盾山有一夫当关这个技能。|Dùnshān yǒu yìfū dāngguān zhège jìnéng.|Thuẫn Sơn có chiêu “Một người trấn ải”.
万夫莫开|wànfū mòkāi|vạn người không qua nổi (chiêu)|万夫莫开是盾山的技能。|Wànfū mòkāi shì Dùnshān de jìnéng.|“Vạn người không qua nổi” là chiêu của Thuẫn Sơn.
不动如山|búdòng rú shān|vững như núi (chiêu)|小心盾山的不动如山！|Xiǎoxīn Dùnshān de búdòng rú shān!|Cẩn thận chiêu “Vững như núi” của Thuẫn Sơn!
困守成规|kùnshǒu chéngguī|bị lề lối cũ trói buộc (chiêu)|盾山用了困守成规。|Dùnshān yòng le kùnshǒu chéngguī.|Thuẫn Sơn đã dùng “Bị lề lối cũ trói buộc”.
山鬼白鹿|shānguǐ báilù|sơn quỷ hươu trắng (chiêu)|瑶用了山鬼白鹿。|Yáo yòng le shānguǐ báilù.|Dao đã dùng “Sơn quỷ hươu trắng”.
若有人兮|ruò yǒu rén xī|dường như có người (chiêu)|我喜欢瑶的若有人兮。|Wǒ xǐhuan Yáo de ruò yǒu rén xī.|Tôi thích chiêu “Dường như có người” của Dao.
风飒木萧|fēng sà mù xiāo|gió thổi cây xào xạc (chiêu)|瑶有风飒木萧这个技能。|Yáo yǒu fēng sà mù xiāo zhège jìnéng.|Dao có chiêu “Gió thổi cây xào xạc”.
独立兮山之上|dúlì xī shān zhī shàng|một mình đứng trên núi (chiêu)|独立兮山之上是瑶的技能。|Dúlì xī shān zhī shàng shì Yáo de jìnéng.|“Một mình đứng trên núi” là chiêu của Dao.
稷下科技|Jìxià kējì|công nghệ Tắc Hạ (chiêu)|鲁班大师用了稷下科技。|Lǔbāndàshī yòng le Jìxià kējì.|Lỗ Ban Đại Sư đã dùng “Công nghệ Tắc Hạ”.
助推跳跃|zhùtuī tiàoyuè|cú nhảy trợ lực (chiêu)|我喜欢鲁班大师的助推跳跃。|Wǒ xǐhuan Lǔbāndàshī de zhùtuī tiàoyuè.|Tôi thích chiêu “Cú nhảy trợ lực” của Lỗ Ban Đại Sư.
助手驰援|zhùshǒu chíyuán|trợ thủ đến cứu viện (chiêu)|鲁班大师有助手驰援这个技能。|Lǔbāndàshī yǒu zhùshǒu chíyuán zhège jìnéng.|Lỗ Ban Đại Sư có chiêu “Trợ thủ đến cứu viện”.
强力收纳|qiánglì shōunà|thu gom mạnh mẽ (chiêu)|强力收纳是鲁班大师的技能。|Qiánglì shōunà shì Lǔbāndàshī de jìnéng.|“Thu gom mạnh mẽ” là chiêu của Lỗ Ban Đại Sư.
萤火庇护|yínghuǒ bìhù|đom đóm che chở (chiêu)|桑启有萤火庇护这个技能。|Sāngqǐ yǒu yínghuǒ bìhù zhège jìnéng.|Tang Khải có chiêu “Đom đóm che chở”.
桑木为引|sāngmù wéi yǐn|lấy gỗ dâu dẫn đường (chiêu)|桑木为引是桑启的技能。|Sāngmù wéi yǐn shì Sāngqǐ de jìnéng.|“Lấy gỗ dâu dẫn đường” là chiêu của Tang Khải.
乘风启程|chéngfēng qǐchéng|cưỡi gió lên đường (chiêu)|小心桑启的乘风启程！|Xiǎoxīn Sāngqǐ de chéngfēng qǐchéng!|Cẩn thận chiêu “Cưỡi gió lên đường” của Tang Khải!
萤火微光|yínghuǒ wēiguāng|ánh sáng đom đóm (chiêu)|桑启用了萤火微光。|Sāngqǐ yòng le yínghuǒ wēiguāng.|Tang Khải đã dùng “Ánh sáng đom đóm”.
人鱼之赐|rényú zhī cì|món quà của người cá (chiêu)|小心朵莉亚的人鱼之赐！|Xiǎoxīn Duǒlìyà de rényú zhī cì!|Cẩn thận chiêu “Món quà của người cá” của Dolia!
欢歌|huāngē|khúc ca vui (chiêu)|朵莉亚用了欢歌。|Duǒlìyà yòng le huāngē.|Dolia đã dùng “Khúc ca vui”.
逐浪|zhúlàng|đuổi sóng (chiêu)|我喜欢朵莉亚的逐浪。|Wǒ xǐhuan Duǒlìyà de zhúlàng.|Tôi thích chiêu “Đuổi sóng” của Dolia.
天籁|tiānlài|tiếng trời (chiêu)|朵莉亚有天籁这个技能。|Duǒlìyà yǒu tiānlài zhège jìnéng.|Dolia có chiêu “Tiếng trời”.
吟行|yínxíng|vừa đi vừa ngâm thơ (chiêu)|小心少司缘的吟行！|Xiǎoxīn Shàosīyuán de yínxíng!|Cẩn thận chiêu “Vừa đi vừa ngâm thơ” của Thiếu Tư Duyên!
两同心|liǎngtóngxīn|hai lòng như một (chiêu)|少司缘用了两同心。|Shàosīyuán yòng le liǎngtóngxīn.|Thiếu Tư Duyên đã dùng “Hai lòng như một”.
怨离别|yuàn líbié|oán ly biệt (chiêu)|我喜欢少司缘的怨离别。|Wǒ xǐhuan Shàosīyuán de yuàn líbié.|Tôi thích chiêu “Oán ly biệt” của Thiếu Tư Duyên.
因缘际会|yīnyuán jìhuì|duyên phận gặp gỡ (chiêu)|少司缘有因缘际会这个技能。|Shàosīyuán yǒu yīnyuán jìhuì zhège jìnéng.|Thiếu Tư Duyên có chiêu “Duyên phận gặp gỡ”.
盗亦有道|dào yì yǒu dào|trộm cũng có đạo (chiêu)|我喜欢空空儿的盗亦有道。|Wǒ xǐhuan Kōngkōng'ér de dào yì yǒu dào.|Tôi thích chiêu “Trộm cũng có đạo” của Không Không Nhi.
瞒天|mántiān|che mắt trời (chiêu)|空空儿有瞒天这个技能。|Kōngkōng'ér yǒu mántiān zhège jìnéng.|Không Không Nhi có chiêu “Che mắt trời”.
过海|guòhǎi|vượt biển (chiêu)|过海是空空儿的技能。|Guòhǎi shì Kōngkōng'ér de jìnéng.|“Vượt biển” là chiêu của Không Không Nhi.
三洞藏仙|sāndòng cángxiān|ba động giấu tiên (chiêu)|小心空空儿的三洞藏仙！|Xiǎoxīn Kōngkōng'ér de sāndòng cángxiān!|Cẩn thận chiêu “Ba động giấu tiên” của Không Không Nhi!
九鼎齐鸣|jiǔdǐng qímíng|chín đỉnh cùng vang (chiêu)|九鼎齐鸣是大禹的技能。|Jiǔdǐng qímíng shì Dàyǔ de jìnéng.|“Chín đỉnh cùng vang” là chiêu của Đại Vũ.
随山定势|suíshān dìngshì|theo núi định thế (chiêu)|小心大禹的随山定势！|Xiǎoxīn Dàyǔ de suíshān dìngshì!|Cẩn thận chiêu “Theo núi định thế” của Đại Vũ!
辟命狩天|bìmìng shòutiān|phụng mệnh săn trời (chiêu)|大禹用了辟命狩天。|Dàyǔ yòng le bìmìng shòutiān.|Đại Vũ đã dùng “Phụng mệnh săn trời”.
乾坤以同|qiánkūn yǐ tóng|càn khôn thống nhất (chiêu)|我喜欢大禹的乾坤以同。|Wǒ xǐhuan Dàyǔ de qiánkūn yǐ tóng.|Tôi thích chiêu “Càn khôn thống nhất” của Đại Vũ.
胖嘟嘟|pàngdūdū|mũm mĩm (chiêu)|小心皮皮的胖嘟嘟！|Xiǎoxīn Pípí de pàngdūdū!|Cẩn thận chiêu “Mũm mĩm” của Bì Bì!
恶狠狠|èhěnhěn|hung dữ (chiêu)|皮皮用了恶狠狠。|Pípí yòng le èhěnhěn.|Bì Bì đã dùng “Hung dữ”.
气吞吞|qìtūntūn|nuốt hơi phồng lên (chiêu)|我喜欢皮皮的气吞吞。|Wǒ xǐhuan Pípí de qìtūntūn.|Tôi thích chiêu “Nuốt hơi phồng lên” của Bì Bì.
圆滚滚|yuángǔngǔn|tròn vo (chiêu)|皮皮有圆滚滚这个技能。|Pípí yǒu yuángǔngǔn zhège jìnéng.|Bì Bì có chiêu “Tròn vo”.
`
};
