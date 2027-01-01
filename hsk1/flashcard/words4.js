// Từ trong game Vương Giả Vinh Diệu (王者荣耀, Honor of Kings): thuật ngữ, tướng, trang bị, phép bổ trợ. Định dạng giống words.js.
// Tên tướng, trang bị, phép bổ trợ lấy từ trang chính thức pvp.qq.com (tháng 1/2027). Game có tướng mới thì chép thêm một dòng.
// Tên tướng ghi theo âm Hán Việt, tên trang bị dịch theo nghĩa, không phải tên trong bản tiếng Việt của game.
// Trong câu ví dụ, pinyin của họ và tên viết liền để trò xếp câu không tách đôi tên.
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
`
};
