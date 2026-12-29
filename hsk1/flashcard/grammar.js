// Cách dùng của hư từ, từ hỏi và các từ hay nhầm, hiện trong trang chi tiết của từ (detail.js).
// Mỗi dòng: từ | cách dùng | mẫu câu | câu ví dụ | pinyin | nghĩa | lưu ý (có thể để trống)
const GRAMMAR = `
什么|Hỏi "cái gì" hoặc "gì". Đặt đúng chỗ của câu trả lời, không đảo lên đầu câu.|Chủ ngữ + động từ + 什么 (+ danh từ)?|你想吃什么？|Nǐ xiǎng chī shénme?|Bạn muốn ăn gì?|Đã có 什么 thì không thêm 吗 ở cuối câu.
谁|Hỏi về người. Đứng ở vị trí của người cần hỏi. Thêm 的 để hỏi "của ai".|谁 + động từ? / Chủ ngữ + 是 + 谁?|谁是你的老师？|Shéi shì nǐ de lǎoshī?|Ai là giáo viên của bạn?|Cũng đọc là shuí.
哪|Hỏi để chọn một trong nhiều. Thường cần lượng từ ở giữa.|哪 + lượng từ + danh từ|你要哪本书？|Nǐ yào nǎ běn shū?|Bạn muốn quyển sách nào?|哪 (nǎ, thanh 3) là "nào", 那 (nà, thanh 4) là "kia".
哪个|Hỏi "cái nào", "người nào" khi chọn một.|哪个 (+ danh từ)|哪个杯子是你的？|Nǎge bēizi shì nǐ de?|Cái cốc nào là của bạn?|Hỏi nhiều cái thì dùng 哪些.
哪些|Hỏi "những cái nào", câu trả lời có từ hai trở lên.|哪些 + danh từ|你买了哪些书？|Nǐ mǎi le nǎxiē shū?|Bạn đã mua những quyển sách nào?|Sau 哪些 không dùng thêm 个.
哪儿|Hỏi nơi chốn. Nghĩa giống 哪里, hay dùng ở miền Bắc Trung Quốc.|Chủ ngữ + 在 / 去 + 哪儿?|你去哪儿？|Nǐ qù nǎr?|Bạn đi đâu?|
哪里|Hỏi nơi chốn. Dùng được cả khi nói và khi viết.|Chủ ngữ + 在 / 去 + 哪里?|你在哪里工作？|Nǐ zài nǎlǐ gōngzuò?|Bạn làm việc ở đâu?|Khi được khen, người Trung Quốc có thể đáp 哪里哪里 để tỏ ý khiêm tốn.
几|Hỏi số lượng nhỏ, thường dưới 10. Hỏi giờ, ngày, tháng, thứ cũng dùng 几.|几 + lượng từ + danh từ|现在几点？|Xiànzài jǐ diǎn?|Bây giờ là mấy giờ?|Số lượng lớn thì dùng 多少.
多少|Hỏi số lượng bất kỳ, giá tiền, số điện thoại. Có thể bỏ lượng từ.|多少 (+ lượng từ) + danh từ|你们学校有多少学生？|Nǐmen xuéxiào yǒu duōshao xuésheng?|Trường bạn có bao nhiêu học sinh?|几 thì bắt buộc có lượng từ, 多少 thì không.
怎么|Hỏi cách làm khi đứng trước động từ. Cũng dùng để hỏi lý do, kèm ý ngạc nhiên.|Chủ ngữ + 怎么 + động từ?|这个字怎么读？|Zhège zì zěnme dú?|Chữ này đọc thế nào?|你怎么没来？ nghĩa là "Sao bạn không đến?", không phải hỏi cách.
怎么样|Hỏi ý kiến hoặc tình trạng. Thường đứng cuối câu.|Chủ ngữ + 怎么样?|我们去看电影，怎么样？|Wǒmen qù kàn diànyǐng, zěnmeyàng?|Chúng ta đi xem phim, thế nào?|怎么 đi với động từ, 怎么样 thường đứng một mình cuối câu.
这|Chỉ người hoặc vật ở gần.|这 + 是 … / 这 + lượng từ + danh từ|这本书很好看。|Zhè běn shū hěn hǎokàn.|Quyển sách này rất hay.|Trước danh từ thường cần lượng từ: 这本书, không nói 这书 khi mới học.
这个|Chỉ một cái ở gần. Dùng một mình hoặc trước danh từ.|这个 (+ danh từ)|这个字我不认识。|Zhège zì wǒ bú rènshi.|Chữ này tôi không biết.|
这些|Chỉ nhiều cái ở gần.|这些 + danh từ|这些衣服都很便宜。|Zhèxiē yīfu dōu hěn piányi.|Những quần áo này đều rất rẻ.|Danh từ phía sau không cần thêm 们 hay 个.
这儿|Chỉ nơi gần người nói. Hay dùng khi nói chuyện.|在 + 这儿 / 这儿 + có, là …|请坐这儿。|Qǐng zuò zhèr.|Mời ngồi đây.|Đứng sau người để thành nơi chốn: 我这儿 là "chỗ tôi".
这里|Chỉ nơi gần người nói. Dùng được cả khi nói và khi viết.|在 + 这里 / 这里 + có, là …|这里有人吗？|Zhèlǐ yǒu rén ma?|Ở đây có ai không?|
那|Chỉ người hoặc vật ở xa. Đứng đầu câu còn có nghĩa "vậy thì".|那 + 是 … / 那 + lượng từ + danh từ|那我们明天去吧。|Nà wǒmen míngtiān qù ba.|Vậy ngày mai chúng ta đi nhé.|
那个|Chỉ một cái ở xa.|那个 (+ danh từ)|那个很贵。|Nàge hěn guì.|Cái kia rất đắt.|Khi nói, người Trung Quốc hay kéo dài 那个… để nghĩ, giống "ừm…".
那些|Chỉ nhiều cái ở xa.|那些 + danh từ|那些人是谁？|Nàxiē rén shì shéi?|Những người kia là ai?|
那儿|Chỉ nơi ở xa. Hay dùng khi nói chuyện.|在 + 那儿 / người + 那儿|我去朋友那儿。|Wǒ qù péngyou nàr.|Tôi đến chỗ bạn tôi.|
那里|Chỉ nơi ở xa.|在 + 那里 / 那里 + có, là …|我想去那里看看。|Wǒ xiǎng qù nàlǐ kànkan.|Tôi muốn đến đó xem thử.|
有的|Nói về một phần trong nhóm. Hay lặp lại để so sánh.|有的 (+ danh từ) …，有的 …|有的人喝茶，有的人喝咖啡。|Yǒude rén hē chá, yǒude rén hē kāfēi.|Có người uống trà, có người uống cà phê.|Thường đứng trước động từ, không đặt sau động từ làm tân ngữ.
有些|Nói về một số trong nhóm, số lượng không rõ.|有些 + danh từ + …|有些菜我不喜欢吃。|Yǒuxiē cài wǒ bù xǐhuan chī.|Có một số món tôi không thích ăn.|
不|Phủ định việc hiện tại, tương lai, thói quen hoặc ý muốn.|不 + động từ / tính từ|明天我不上班。|Míngtiān wǒ bú shàngbān.|Ngày mai tôi không đi làm.|Trước thanh 4 thì 不 đọc là bú. Việc đã qua và động từ 有 dùng 没.
没有|"Không có", hoặc phủ định việc đã qua. Cũng dùng để so sánh kém.|没有 + danh từ / A + 没有 + B + tính từ|我没有哥哥。|Wǒ méiyǒu gēge.|Tôi không có anh trai.|Trước động từ thường rút gọn thành 没 và bỏ 了: 我昨天没去. 他没有我高 nghĩa là "Anh ấy không cao bằng tôi".
很|"Rất". Cũng là từ nối chủ ngữ với tính từ, khi đó nghĩa rất nhẹ.|Chủ ngữ + 很 + tính từ|今天很冷。|Jīntiān hěn lěng.|Hôm nay lạnh.|Không dùng 是 trước tính từ: nói 我很忙, không nói 我是忙.
太|"Quá". Khen hoặc than phiền, thường có 了 ở cuối.|太 + tính từ + 了|这个太贵了！|Zhège tài guì le!|Cái này đắt quá!|不太 nghĩa là "không … lắm", khi đó không dùng 了.
真|"Thật là". Nói ra cảm xúc của người nói.|真 + tính từ|今天真热！|Jīntiān zhēn rè!|Hôm nay nóng thật!|Tả bình thường thì dùng 很. 真 mang ý cảm thán.
非常|"Vô cùng". Mạnh hơn 很.|非常 + tính từ / động từ chỉ cảm xúc|我非常喜欢中国菜。|Wǒ fēicháng xǐhuan Zhōngguó cài.|Tôi vô cùng thích món ăn Trung Quốc.|
有点儿|"Hơi", thường nói điều chưa hài lòng.|有点儿 + tính từ|这件衣服有点儿大。|Zhè jiàn yīfu yǒudiǎnr dà.|Chiếc áo này hơi to.|有点儿 đứng trước tính từ. 一点儿 đứng sau: 大一点儿 là "to hơn một chút".
一点儿|"Một chút", chỉ lượng ít. Đứng sau động từ hoặc tính từ.|động từ + 一点儿 + danh từ / tính từ + 一点儿|我会说一点儿汉语。|Wǒ huì shuō yìdiǎnr Hànyǔ.|Tôi biết nói một chút tiếng Trung.|"Hơi …" (chê) thì dùng 有点儿 trước tính từ.
都|"Đều". Gộp tất cả những gì đứng trước nó.|Chủ ngữ số nhiều + 都 + động từ|他们都来了。|Tāmen dōu lái le.|Họ đều đến rồi.|都不 là "đều không", 不都 là "không phải tất cả đều".
也|"Cũng". Đứng sau chủ ngữ, trước động từ.|Chủ ngữ + 也 + động từ / tính từ|我也很忙。|Wǒ yě hěn máng.|Tôi cũng bận.|Đi cùng 都 thì 也 đứng trước: 我们也都去.
还|"Vẫn, còn": việc chưa thay đổi. Cũng có nghĩa "còn … nữa".|Chủ ngữ + 还 + động từ|我还想喝一杯。|Wǒ hái xiǎng hē yì bēi.|Tôi còn muốn uống thêm một cốc.|还没 … 呢 nghĩa là "vẫn chưa …". Đọc huán thì là "trả lại".
再|"Lại, nữa" cho việc chưa xảy ra. Hay dùng khi nhờ hoặc hẹn.|再 + động từ + 一次 / 一下|明天再说吧。|Míngtiān zài shuō ba.|Để mai hãy nói nhé.|Việc đã lặp lại rồi thì người ta dùng 又 (yòu), không dùng 再.
正在|Nhấn mạnh việc đang xảy ra ngay lúc nói.|Chủ ngữ + 正在 + động từ (+ 呢)|他正在打电话呢。|Tā zhèngzài dǎ diànhuà ne.|Anh ấy đang gọi điện thoại.|Chỉ dùng 在 trước động từ cũng có nghĩa "đang". Không thêm 了.
在|Trước nơi chốn là "ở". Trước động từ là "đang".|在 + nơi chốn + động từ / 在 + động từ|我在家看书。|Wǒ zài jiā kàn shū.|Tôi đọc sách ở nhà.|Nơi chốn đứng trước động từ, ngược với tiếng Việt.
和|"Và, với". Nối danh từ hoặc đại từ.|A + 和 + B|我和妹妹都喜欢猫。|Wǒ hé mèimei dōu xǐhuan māo.|Tôi và em gái đều thích mèo.|Không dùng 和 để nối hai câu.
跟|"Với, cùng" ai đó làm gì.|A + 跟 + B + 一起 + động từ|他跟朋友一起吃饭。|Tā gēn péngyou yìqǐ chī fàn.|Anh ấy ăn cơm cùng bạn.|A 跟 B 一样 nghĩa là "A giống B".
一起|"Cùng nhau". Đứng trước động từ.|(A 和 / 跟 B +) 一起 + động từ|我们一起学习吧。|Wǒmen yìqǐ xuéxí ba.|Chúng ta cùng học nhé.|Tiếng Việt nói "đi cùng nhau", tiếng Trung nói 一起去.
的|Nối phần bổ nghĩa với danh từ. Danh từ chính luôn đứng cuối.|người / tính từ + 的 + danh từ|她是我妹妹的老师。|Tā shì wǒ mèimei de lǎoshī.|Cô ấy là giáo viên của em gái tôi.|Quan hệ thân thiết thì bỏ được 的: 我妈妈, 我朋友. Có ba chữ đọc là de: 的 trước danh từ, 地 trước động từ, 得 sau động từ.
得|Đứng sau động từ để nói làm việc đó thế nào.|động từ + 得 + 很 + tính từ|他跑得很快。|Tā pǎo de hěn kuài.|Anh ấy chạy rất nhanh.|Có tân ngữ thì lặp động từ: 他说汉语说得很好.
地|Biến tính từ thành trạng từ, đứng trước động từ.|tính từ + 地 + động từ|孩子们快乐地唱歌。|Háizimen kuàilè de chànggē.|Bọn trẻ vui vẻ hát.|Đọc dì thì là "đất".
了|Sau động từ: việc đã xong. Cuối câu: tình hình đã thay đổi.|động từ + 了 + (số lượng) danh từ / câu + 了|我买了两本书。|Wǒ mǎi le liǎng běn shū.|Tôi đã mua hai quyển sách.|Phủ định bằng 没 và bỏ 了. 了 không phải thì quá khứ: 下雨了 là "mưa rồi", trời đang mưa.
着|Trạng thái đang kéo dài.|động từ + 着|他坐着看书。|Tā zuò zhe kàn shū.|Anh ấy ngồi đọc sách.|正在 là hành động đang làm, 着 là trạng thái đang giữ.
过|Sau động từ: đã từng trải qua.|động từ + 过 + tân ngữ|我吃过中国菜。|Wǒ chīguo Zhōngguó cài.|Tôi đã từng ăn món Trung Quốc.|Phủ định: 没 + động từ + 过 (giữ lại 过), như 我没去过.
吗|Biến câu kể thành câu hỏi có hoặc không. Chỉ cần thêm vào cuối câu.|Câu kể + 吗？|你喜欢喝茶吗？|Nǐ xǐhuan hē chá ma?|Bạn có thích uống trà không?|Không dùng cùng 什么, 谁, 哪, hoặc với câu dạng 是不是, 有没有.
呢|Hỏi lại cùng câu hỏi. Cũng dùng cuối câu "đang …".|Danh từ / đại từ + 呢？|我的手机呢？|Wǒ de shǒujī ne?|Điện thoại của tôi đâu?|
吧|Rủ, khuyên nhẹ nhàng, hoặc đoán.|Câu + 吧|你是学生吧？|Nǐ shì xuésheng ba?|Bạn là học sinh nhỉ?|吗 là hỏi vì chưa biết. 吧 là đã đoán và muốn xác nhận.
啊|Làm câu nói mềm hơn hoặc bộc lộ cảm xúc.|Câu + 啊|你说得真好啊！|Nǐ shuō de zhēn hǎo a!|Bạn nói hay thật đấy!|
为什么|Hỏi lý do. Đứng trước động từ, sau hoặc trước chủ ngữ.|Chủ ngữ + 为什么 + động từ?|你为什么学汉语？|Nǐ wèi shénme xué Hànyǔ?|Tại sao bạn học tiếng Trung?|Trả lời bằng 因为 …
因为|Nêu lý do. Hay đi cặp với 所以.|因为 + lý do，所以 + kết quả|因为他病了，所以没来上课。|Yīnwèi tā bìng le, suǒyǐ méi lái shàngkè.|Vì anh ấy ốm nên không đến lớp.|Có thể dùng cả hai từ, hoặc chỉ một trong hai.
所以|Nêu kết quả. Đứng đầu vế sau.|(因为 …，) 所以 + kết quả|明天有考试，所以我要学习。|Míngtiān yǒu kǎoshì, suǒyǐ wǒ yào xuéxí.|Ngày mai có bài thi nên tôi phải học.|
虽然|"Mặc dù". Vế sau thường có 但是 hoặc 也.|虽然 …，但是 …|虽然汉字很多，但是很有意思。|Suīrán Hànzì hěn duō, dànshì hěn yǒu yìsi.|Chữ Hán tuy nhiều nhưng rất thú vị.|Tiếng Trung giữ cả 虽然 và 但是 trong một câu.
但是|"Nhưng". Đứng đầu vế sau.|Vế 1，但是 + vế 2|这件衣服很漂亮，但是太贵了。|Zhè jiàn yīfu hěn piàoliang, dànshì tài guì le.|Chiếc áo này rất đẹp nhưng đắt quá.|
但|"Nhưng", ngắn gọn hơn 但是 và hay dùng khi viết.|Vế 1，但 + vế 2|我想买，但没有钱。|Wǒ xiǎng mǎi, dàn méiyǒu qián.|Tôi muốn mua nhưng không có tiền.|
还是|Trong câu hỏi: "hay là" để chọn. Trong câu kể: "vẫn".|A + 还是 + B？|你今天去还是明天去？|Nǐ jīntiān qù háishi míngtiān qù?|Bạn đi hôm nay hay ngày mai?|Đã có 还是 thì không thêm 吗.
这么|Chỉ mức độ hoặc cách làm trước mắt.|这么 + tính từ / động từ|这么多菜！|Zhème duō cài!|Nhiều món thế này!|
那么|Chỉ mức độ ở xa hoặc đã nói tới. Đầu câu nghĩa là "vậy thì".|(没有) + 那么 + tính từ|今天没有昨天那么热。|Jīntiān méiyǒu zuótiān nàme rè.|Hôm nay không nóng bằng hôm qua.|
这样|"Như thế này". Đứng một mình hoặc trước động từ.|这样 + động từ / 这样 + 的 + danh từ|我喜欢这样的房间。|Wǒ xǐhuan zhèyàng de fángjiān.|Tôi thích căn phòng như thế này.|这么 đứng trước tính từ, 这样 đứng một mình được.
那样|"Như thế kia".|那样 + động từ / 那样 + 的 + danh từ|我没有那样的手机。|Wǒ méiyǒu nàyàng de shǒujī.|Tôi không có điện thoại như thế.|
最|"Nhất". Đứng trước tính từ hoặc động từ cảm xúc.|最 + tính từ / động từ|他是我最好的朋友。|Tā shì wǒ zuì hǎo de péngyou.|Anh ấy là bạn thân nhất của tôi.|Tiếng Việt đặt "nhất" ở sau, tiếng Trung đặt 最 ở trước.
比|So sánh hơn. 比 đứng giữa hai thứ được so sánh.|A + 比 + B + tính từ|哥哥比我高。|Gēge bǐ wǒ gāo.|Anh trai cao hơn tôi.|Không thêm 很 trước tính từ: không nói 比我很高.
别|Bảo ai đừng làm gì.|别 + động từ (+ 了)|别忘了你的手机。|Bié wàng le nǐ de shǒujī.|Đừng quên điện thoại của bạn.|Giống 不要 nhưng ngắn hơn.
可能|"Có lẽ". Thường đứng sau chủ ngữ, trước động từ.|Chủ ngữ + 可能 + động từ|明天可能会下雨。|Míngtiān kěnéng huì xià yǔ.|Ngày mai có thể sẽ mưa.|
不好意思|Xin lỗi nhẹ, hoặc mở lời khi làm phiền ai.|不好意思，+ câu|不好意思，请问地铁站在哪儿？|Bù hǎoyìsi, qǐngwèn dìtiě zhàn zài nǎr?|Xin lỗi, cho hỏi ga tàu điện ngầm ở đâu?|Lỗi nặng thì dùng 对不起.
是|Nối hai danh từ: A là B.|A + 是 + B (danh từ)|他不是老师。|Tā bú shì lǎoshī.|Anh ấy không phải giáo viên.|Trước tính từ dùng 很, không dùng 是.
有|"Có": sở hữu, hoặc nơi nào đó có gì.|người / nơi chốn + 有 + danh từ|桌子上有一杯水。|Zhuōzi shàng yǒu yì bēi shuǐ.|Trên bàn có một cốc nước.|Phủ định là 没有, không bao giờ nói 不有.
会|Biết làm nhờ học. Cũng nói việc sẽ xảy ra.|会 + động từ|我不会开车。|Wǒ bú huì kāichē.|Tôi không biết lái xe.|会 là biết cách, 能 là có đủ điều kiện, 可以 là được phép.
能|Có khả năng hoặc điều kiện làm gì.|能 + động từ|我今天不能去。|Wǒ jīntiān bù néng qù.|Hôm nay tôi không thể đi.|Hôm nay bận nên không đi được là 不能, không phải 不会.
可以|Được phép, hoặc có thể.|可以 + động từ|我可以坐这儿吗？|Wǒ kěyǐ zuò zhèr ma?|Tôi ngồi đây được không?|
想|Muốn, có ý định. Trước người hoặc nơi chốn là "nhớ".|想 + động từ / 想 + người|我想妈妈了。|Wǒ xiǎng māma le.|Tôi nhớ mẹ rồi.|想 nhẹ hơn 要. 要 là đã quyết hoặc cần.
要|Muốn (quyết tâm), cần, hoặc sắp.|要 + động từ / danh từ|我要一杯咖啡。|Wǒ yào yì bēi kāfēi.|Tôi muốn một cốc cà phê.|不要 là "đừng". "Không muốn" thì nói 不想.
从|"Từ" nơi hoặc lúc nào đó.|从 + điểm đầu + 到 + điểm cuối|我从星期一到星期五上班。|Wǒ cóng xīngqīyī dào xīngqīwǔ shàngbān.|Tôi đi làm từ thứ Hai đến thứ Sáu.|
给|"Cho" ai. Đứng trước động từ thì nghĩa là làm gì cho ai.|给 + người + động từ / 给 + người + vật|我给妈妈打电话。|Wǒ gěi māma dǎ diànhuà.|Tôi gọi điện cho mẹ.|Tiếng Trung đặt 给 cùng người ở trước động từ.
就|"Thì, ngay", nói việc xảy ra sớm hoặc nhanh.|thời gian + 就 + động từ|我六点就起床了。|Wǒ liù diǎn jiù qǐchuáng le.|Tôi dậy từ lúc sáu giờ rồi.|
已经|"Đã … rồi". Thường có 了 ở cuối câu.|已经 + động từ + 了|我已经吃饭了。|Wǒ yǐjīng chī fàn le.|Tôi đã ăn cơm rồi.|已 (đã) khác 己 (tự mình) ở nét cuối.
离|Khoảng cách giữa hai nơi.|A + 离 + B + 远 / 近|我家离学校很近。|Wǒ jiā lí xuéxiào hěn jìn.|Nhà tôi rất gần trường.|Không dùng 从 trong mẫu này.
两|"Hai" khi đếm đồ vật, người.|两 + lượng từ + danh từ|我有两个妹妹。|Wǒ yǒu liǎng ge mèimei.|Tôi có hai em gái.|Đọc số, số thứ tự thì dùng 二: 第二, 十二.
二|"Hai" khi đọc số, số thứ tự, ngày tháng.|số + 二 / 第 + 二|今天是二月二号。|Jīntiān shì èr yuè èr hào.|Hôm nay là ngày 2 tháng 2.|Trước lượng từ thì dùng 两: 两个人.
个|Lượng từ thông dụng nhất, dùng cho người và nhiều đồ vật.|số / 这 / 那 + 个 + danh từ|我家有三个人。|Wǒ jiā yǒu sān ge rén.|Nhà tôi có ba người.|Giữa số và danh từ luôn cần lượng từ.
一下|Làm nhanh một chút, giúp câu lịch sự hơn.|động từ + 一下|请等一下。|Qǐng děng yíxià.|Xin đợi một chút.|
觉得|Nêu cảm nhận hoặc ý kiến.|Chủ ngữ + 觉得 + câu|我觉得汉语很有意思。|Wǒ juéde Hànyǔ hěn yǒu yìsi.|Tôi thấy tiếng Trung rất thú vị.|Ý phủ định thường đặt ở trước: 我不觉得冷.
每|"Mỗi". Thường đi với 都.|每 + lượng từ + danh từ + 都 …|我每天都学汉语。|Wǒ měi tiān dōu xué Hànyǔ.|Ngày nào tôi cũng học tiếng Trung.|天 và 年 không cần lượng từ: 每天, 每年.
时候|"Lúc, khi".|… + 的时候，+ câu|吃饭的时候别看手机。|Chī fàn de shíhou bié kàn shǒujī.|Lúc ăn cơm đừng xem điện thoại.|Tiếng Trung đặt 的时候 ở cuối vế, tiếng Việt đặt "khi" ở đầu.
让|Bảo, để cho ai làm gì.|A + 让 + B + động từ|妈妈让我早点儿睡觉。|Māma ràng wǒ zǎodiǎnr shuìjiào.|Mẹ bảo tôi đi ngủ sớm.|
`;
