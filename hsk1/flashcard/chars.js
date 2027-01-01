// Thông tin từng chữ Hán, dùng trong trang chi tiết của từ (detail.js).
// Mỗi dòng: chữ | âm Hán Việt (âm khác) | từ tiếng Việt có chữ này | cấu tạo | mẹo nhớ
// Cấu tạo: các phần nối bằng dấu +, phần có dấu * chỉ gợi âm đọc. Để trống nếu không tách được.
// Chữ chỉ có trong words4.js thì để trống cấu tạo và mẹo nhớ, trang chi tiết tự bỏ hai phần này.
// Mẹo nhớ do app đặt ra cho dễ nhớ, không phải lúc nào cũng là nguồn gốc thật của chữ.
const CHARS = `
你|nhĩ (nễ)||亻+尔*|Người (亻) đứng trước mặt mình là "bạn".
好|hảo (hiếu)|hoàn hảo, hiếu khách|女+子|Người phụ nữ có con bên cạnh: điều tốt đẹp.
谢|tạ|cảm tạ, đa tạ|讠+射*|Dùng lời nói (讠) để cảm ơn.
不|bất|bất ngờ, bất công||Hình mũi tên bị chặn ngang phía trên: không đi được.
客|khách|khách hàng, du khách|宀+各*|Người đến dưới mái nhà (宀) của mình là khách.
气|khí|không khí, khí hậu||Ba nét ngang như làn hơi bay lên.
对|đối|đối diện, đối thoại|又+寸|又 và 寸 đều là bàn tay: hai tay đối nhau, khớp là đúng.
起|khởi|khởi động, khởi đầu|走+己*|Muốn đi (走) thì phải đứng dậy trước.
没|một|mai một|氵+殳*|Chìm xuống nước (氵) là không còn thấy, không có.
关|quan|quan hệ, liên quan|丷+天|Hai nét trên như then cài cửa: đóng lại.
系|hệ|hệ thống, quan hệ|丿+糸|Sợi tơ (糸) buộc các thứ lại: có quan hệ.
事|sự|sự việc, lịch sự||Một bàn tay cầm dụng cụ ở giữa chữ: đang làm việc.
再|tái|tái bản, tái diễn||Nét ngang nằm trên cùng như xếp thêm một lớp nữa: lại.
见|kiến|ý kiến, chứng kiến||Phần dưới là đôi chân (儿), phần trên là con mắt: đi đến để thấy.
请|thỉnh|thỉnh cầu|讠+青*|Dùng lời nói (讠) nhẹ nhàng để mời.
问|vấn|vấn đề, phỏng vấn|门*+口|Đứng ở cửa (门) mở miệng (口) hỏi.
喂|uy||口+畏*|Mở miệng (口) gọi: a lô!
我|ngã|bản ngã, vị ngã|手+戈|Tay (手) cầm giáo (戈) tự bảo vệ mình: tôi.
们|môn||亻+门*|Nhiều người (亻) đứng ở cửa (门): số nhiều.
您|nâm||你+心|Chữ 你 đặt trên trái tim (心): "bạn" nói với lòng kính trọng.
他|tha|vị tha, tha nhân|亻+也|Một người (亻) khác: anh ấy.
她|tha||女+也|Thay 亻 của 他 bằng 女: cô ấy.
它|tha (đà)||宀+匕|Con vật cuộn mình dưới mái nhà (宀): nó.
大|đại|đại học, vĩ đại||Người dang rộng hai tay: to.
家|gia|gia đình, quốc gia|宀+豕|Ngày xưa dưới mái nhà (宀) có nuôi lợn (豕): nhà.
人|nhân|nhân dân, cá nhân||Hình người đang bước đi.
男|nam|nam giới, nam sinh|田+力|Dùng sức (力) làm ruộng (田): đàn ông.
女|nữ|phụ nữ, nữ sinh||Hình người phụ nữ ngồi, tay đặt trước người.
爸|ba (bả)|ba má|父+巴*|Có chữ cha (父) ở trên, đọc gần như "ba".
妈|ma|má|女+马*|Người phụ nữ (女), đọc giống 马 mǎ: mẹ.
哥|ca|ca ca|可+可*|Hai chữ 可 chồng lên nhau, người ở trên là anh.
姐|tỷ (thư)|tỷ muội|女+且*|Bên trái là 女: chị là nữ.
弟|đệ|đệ tử, huynh đệ||Hai chấm trên đầu như hai chỏm tóc của em trai nhỏ.
妹|muội|tỷ muội|女+未*|Người nữ (女) chưa (未) lớn: em gái.
儿|nhi|thiếu nhi, nhi đồng||Hai chân nhỏ của trẻ con đang tập đi.
子|tử|phụ tử, đệ tử||Em bé quấn tã, chỉ thấy đầu và hai tay.
孩|hài|hài nhi|子+亥*|Có chữ con (子) ở bên trái: đứa trẻ.
朋|bằng|bằng hữu|月+月|Hai chữ 月 giống nhau đi cạnh nhau: bạn bè.
友|hữu|bằng hữu, hữu nghị|bàn tay+又|Hai bàn tay nắm lấy nhau: bạn.
小|tiểu|tiểu học, tiểu thuyết||Một vật bị chia ra hai bên: còn nhỏ.
同|đồng|đồng ý, đồng nghiệp|冂+一+口|Mọi người dưới một mái cùng nói một (一) lời (口): giống nhau.
学|học|học sinh, đại học|phần trên+子|Đứa trẻ (子) dưới mái trường: học.
老|lão|lão luyện, trưởng lão|耂+匕|Hình cụ già chống gậy.
师|sư|giáo sư, sư phạm||Phần bên phải có 巾 (khăn): thầy quấn khăn thời xưa.
生|sinh|sinh nhật, học sinh||Mầm cây mọc lên từ mặt đất: sinh ra.
中|trung|trung tâm, trung học|口+丨|Nét sổ đi qua chính giữa: ở giữa.
医|y|y tế, y học|匚+矢|Rút mũi tên (矢) bỏ vào hộp: chữa vết thương.
先|tiên|tiên sinh, ưu tiên||Phần dưới là đôi chân (儿) bước đi trước.
士|sĩ|bác sĩ, chiến sĩ||Nét trên dài hơn nét dưới, khác với 土 (đất).
名|danh|danh sách, nổi danh|夕+口|Buổi tối (夕) không thấy mặt, phải mở miệng (口) nói tên.
字|tự|văn tự, tự điển|宀+子|Đứa trẻ (子) ngồi trong nhà (宀) tập viết chữ.
零|linh|linh kiện|雨+令*|Giọt mưa (雨) rơi lẻ tẻ, gần như không có gì: số 0.
一|nhất|thống nhất, nhất định||Một nét ngang: một.
二|nhị|nhị phân||Hai nét ngang: hai.
三|tam|tam giác||Ba nét ngang: ba.
四|tứ|tứ giác, tứ phía|囗+儿|Khung bốn cạnh (囗): bốn.
五|ngũ|ngũ giác, ngũ cốc||Viết hết chữ là đủ bốn nét, đừng đếm nhầm thành năm.
六|lục|lục giác||Một chấm, một ngang, hai chân phía dưới: sáu.
七|thất|thất tịch||Giống số 7 lộn ngược.
八|bát|bát giác||Hai nét tách ra hai bên: chia được, là tám.
九|cửu|cửu chương||Chữ 十 có đuôi cong: chưa tới mười, là chín.
十|thập|thập phân, thập niên||Hình dấu cộng: mười.
百|bách|bách khoa|一+白*|Chữ trắng (白) thêm một nét ngang: một trăm.
千|thiên|thiên niên kỷ|丿+十|Chữ mười (十) thêm một nét phẩy: nghìn.
两|lưỡng (lượng)|lưỡng cực||Hai chữ 人 đứng trong một khung: hai người, một cặp.
半|bán|bán kính, bán cầu||Nét sổ chia chữ thành hai nửa bằng nhau.
第|đệ|đệ nhất|竹+弟*|Các đốt tre (竹) xếp theo thứ tự.
个|cá|cá nhân, cá tính|人+丨|Một người (人) đứng thẳng: một cái, một người.
本|bản (bổn)|cơ bản, bản thân|木+一|Nét gạch ở gốc cây (木): gốc, và cũng là quyển sách.
件|kiện|sự kiện, kiện hàng|亻+牛|Người (亻) và con trâu (牛): từng món tài sản.
只|chỉ (chích)|chỉ|口+八|Cái miệng (口) có hai chân: đếm con vật.
口|khẩu|khẩu hiệu, nhân khẩu||Hình cái miệng mở.
块|khối|hình khối|土+夬*|Cục đất (土) là một khối, một miếng.
元|nguyên|nguyên đán, nguyên tố|二+儿|Phần trên là đầu người: đầu tiên, và là đơn vị tiền.
岁|tuế|vạn tuế|山+夕|Mặt trời xuống núi (山) hết ngày này qua ngày khác: thêm một tuổi.
些|ta||此*+二|此 (cái này) cộng hai (二): vài cái.
点|điểm|điểm số, địa điểm|占*+灬|Bốn chấm (灬) ở dưới: chấm, điểm.
下|hạ|hạ giá, thiên hạ||Vạch ngang là mặt đất, phần còn lại nằm bên dưới.
多|đa|đa số, đa dạng|夕+夕|Đêm này (夕) chồng lên đêm khác: nhiều.
少|thiểu (thiếu)|thiểu số, thiếu niên|小+丿|Đã nhỏ (小) lại bị phẩy bớt đi: ít.
今|kim|kim cổ, đương kim||Mái che trên đầu, việc đang ở ngay trước mắt: hiện nay.
天|thiên|thiên nhiên, thiên đường|一+大|Trên đầu người (大) là bầu trời.
明|minh|thông minh, văn minh|日+月|Mặt trời (日) và mặt trăng (月) cùng chiếu: sáng.
昨|tạc||日+乍*|Ngày (日) vừa qua: hôm qua.
日|nhật|nhật ký, sinh nhật||Hình mặt trời.
号|hiệu (hào)|số hiệu, khẩu hiệu|口+丂|Cái miệng (口) gọi số.
月|nguyệt|nguyệt thực||Hình trăng khuyết.
年|niên|thiếu niên, niên khóa||Ngày xưa là hình người vác lúa: mỗi vụ lúa là một năm.
去|khứ|quá khứ|土+厶|Rời khỏi mảnh đất (土) mình đứng: đi.
星|tinh|hành tinh, minh tinh|日+生*|Thứ sinh ra (生) ánh sáng như mặt trời (日): ngôi sao.
期|kỳ|thời kỳ, học kỳ|其*+月|Đếm theo mặt trăng (月): kỳ hạn.
早|tảo|tảo hôn|日+十|Mặt trời (日) vừa nhô lên ngọn cây (十): sáng sớm.
上|thượng|thượng đế, thượng hạng||Vạch ngang là mặt đất, phần còn lại nằm bên trên.
午|ngọ|giờ ngọ||Giống con trâu 牛 nhưng không nhô đầu: giữa trưa trâu nghỉ.
晚|vãn|vãn bối|日+免*|Mặt trời (日) được miễn (免) làm việc: buổi tối.
白|bạch|bạch kim, minh bạch||Mặt trời (日) thêm một tia sáng: trắng.
分|phân|phân chia, phân số|八+刀|Dùng dao (刀) chia ra hai bên (八).
钟|chung|đồng chung|钅+中*|Kim loại (钅) đúc thành cái chuông, cái đồng hồ.
时|thời (thì)|thời gian, thời đại|日+寸|Đo từng tấc (寸) bóng mặt trời (日): thời gian.
间|gian|không gian, trung gian|门+日|Ánh mặt trời (日) lọt qua khe cửa (门): khoảng giữa.
现|hiện|hiện tại, xuất hiện|王+见*|Viên ngọc (王) nhìn thấy (见) được: hiện ra.
在|tại|tại sao, hiện tại|才*+土|Có chỗ đứng trên mặt đất (土): ở.
候|hậu|khí hậu|亻+矦*|Người (亻) đứng chờ đúng lúc.
校|hiệu|hiệu trưởng, học hiệu|木+交*|Các thanh gỗ (木) giao nhau dựng thành trường.
商|thương|thương mại, thương gia||Có cửa và cái miệng (口) mời chào bên trong: buôn bán.
店|điếm|thương điếm|广+占*|Mái hiên (广) chiếm (占) một chỗ để bán hàng.
书|thư|thư viện, thư ký||Hình cây bút viết ra nét chữ: sách.
超|siêu|siêu thị, siêu nhân|走+召*|Chạy (走) vượt lên trước.
市|thị|thành thị, siêu thị|亠+巾|Treo tấm vải (巾) làm biển hiệu: chợ.
饭|phạn||饣+反*|Bộ đồ ăn (饣): cơm.
院|viện|bệnh viện, học viện|阝+完*|Nơi có tường bao trọn vẹn (完): viện.
电|điện|điện thoại, điện ảnh||Tia chớp từ đám mây đánh xuống, có cái đuôi cong.
影|ảnh|điện ảnh, hình ảnh|景*+彡|Ba nét (彡) là bóng của cảnh vật (景).
公|công|công cộng, công ty|八+厶|Chia (八) cái riêng (厶) ra cho mọi người: chung.
司|ty (tư)|công ty, tư lệnh||Một cái miệng (口) ra lệnh: người quản lý.
房|phòng|căn phòng, văn phòng|户+方*|Cánh cửa (户) và khoảng vuông (方): căn phòng.
国|quốc|quốc gia, tổ quốc|囗+玉|Viên ngọc (玉) được bao quanh bảo vệ (囗): đất nước.
里|lý|hải lý|田+土|Ruộng (田) nằm trên đất (土): trong làng.
外|ngoại|ngoại ngữ, ngoại quốc|夕+卜|Buổi tối (夕) còn ở bên ngoài.
边|biên|biên giới, vô biên|辶+力|Đi (辶) hết sức (力) tới tận bên rìa.
前|tiền|tiền tuyến, tiền sử||Hai chấm trên đầu như hai sừng luôn hướng về phía trước.
后|hậu|hậu quả, hậu phương||Nét phẩy dài che cái miệng (口) ở phía sau.
这|giá||文+辶|Đi (辶) tới gần chữ (文) này.
那|na||冄+阝|Thành phố (阝) ở phía xa kia.
水|thủy|thủy sản, thủy điện||Dòng nước ở giữa, hai bên bắn tung.
茶|trà|trà đạo|艹+人+木|Người (人) đứng giữa cỏ (艹) và cây (木) hái trà.
牛|ngưu|ngưu lang||Đầu con trâu có một sừng nhô lên.
奶|nãi||女+乃*|Người phụ nữ (女) cho con bú: sữa, và cũng là bà.
米|mễ|mễ cốc||Các hạt gạo rơi ra bốn phía.
菜|thái|thái (món ăn)|艹+采*|Rau cỏ (艹) được hái (采) về làm món ăn.
面|diện (miến)|đối diện, diện tích||Khuôn mặt có con mắt ở giữa.
包|bao|bao bì, bao gồm|勹+巳|Vòng ngoài (勹) ôm lấy vật ở trong: gói lại.
条|điều|điều kiện, điều khoản|夂+木|Cành cây (木) dài: đếm vật dài.
饺|giảo||饣+交*|Đồ ăn (饣) có mép bột giao (交) nhau: sủi cảo.
鸡|kê||又+鸟|Lại (又) là một con chim (鸟): con gà.
蛋|đản||疋+虫|Phía dưới là 虫 (côn trùng), loài nở ra từ trứng.
果|quả|kết quả, hoa quả|田+木|Trái chín to như thửa ruộng (田) trên ngọn cây (木).
苹|bình (tần)||艹+平*|Bộ cây cỏ (艹), đọc như 平 píng: quả táo.
东|đông|phương đông, đông y||Mặt trời mọc sau ngọn cây: hướng đông.
西|tây|phương tây, tây y||Chim về tổ khi mặt trời lặn: hướng tây.
桌|trác||卓*+木|Đồ bằng gỗ (木) đứng cao: cái bàn.
椅|ỷ||木+奇*|Đồ bằng gỗ (木) để dựa lưng: cái ghế.
杯|bôi||木+不*|Cốc xưa làm bằng gỗ (木).
衣|y|y phục||Hình cái áo có cổ và hai vạt.
服|phục|y phục, phục vụ||Tay (又) mặc đồ lên người (月): quần áo.
钱|tiền|tiền bạc|钅+戋*|Đồng xu bằng kim loại (钅): tiền.
手|thủ|thủ công, tuyển thủ||Bàn tay với các ngón xòe ra.
机|cơ (ky)|cơ hội, động cơ|木+几*|Máy ngày xưa làm bằng gỗ (木).
话|thoại|điện thoại, đối thoại|讠+舌|Lời (讠) phát ra từ cái lưỡi (舌).
脑|não|trí não, đầu não|月+亠+凶|Bộ 月 ở đây là cơ thể: bộ não.
视|thị|thị lực, thị giác|礻*+见|Có chữ thấy (见): nhìn.
歌|ca|ca sĩ, quốc ca|哥*+欠|Há miệng (欠) như anh (哥) đang hát.
车|xa|xa lộ||Hình chiếc xe nhìn từ trên xuống, có trục và bánh.
出|xuất|xuất khẩu, xuất hiện||Như hai ngọn núi chồng nhau, cây nhô ra ngoài.
租|tô|tô thuế|禾+且*|Trả bằng lúa (禾) để thuê ruộng.
火|hỏa|hỏa hoạn, hỏa tiễn||Ngọn lửa có tia bắn hai bên.
飞|phi|phi công, phi cơ||Đôi cánh đang vỗ.
猫|miêu||犭+苗*|Con vật (犭) nhỏ như mầm cây (苗): con mèo.
狗|cẩu|hải cẩu|犭+句*|Con vật (犭) hay sủa, có miệng (口) ở bên phải: con chó.
雨|vũ|vũ lượng||Bốn giọt nước rơi từ đám mây.
雪|tuyết|bông tuyết|雨+彐|Mưa (雨) đông lại, có thể hốt bằng tay (彐): tuyết.
习|tập|học tập, luyện tập||Một chiếc cánh chim đang tập bay.
读|độc|độc giả|讠+卖|Đọc thành lời (讠) như người bán (卖) rao hàng.
课|khóa|khóa học, thời khóa biểu|讠+果*|Lời giảng (讠) cho ra kết quả (果): bài học.
汉|hán|Hán tự, Hán ngữ|氵+又|Tên sông Hán nên có bộ nước (氵).
语|ngữ|ngôn ngữ, ngữ pháp|讠+吾*|Lời nói (讠) của tôi (吾): ngôn ngữ.
文|văn|văn hóa, văn học||Các nét đan chéo như hoa văn: chữ viết.
题|đề|đề bài, vấn đề|是*+页|页 là cái đầu: phần đứng đầu bài viết.
工|công|công nhân, công việc||Hình cây thước của người thợ.
作|tác|tác phẩm, hợp tác|亻+乍*|Người (亻) đang làm việc.
班|ban|trưởng ban, ban nhạc|王+刂+王|Dao (刂) chia ngọc (王) làm hai phần: chia thành lớp.
是|thị|thị phi|日+疋|Đi đúng dưới ánh mặt trời (日): đúng, là.
有|hữu|sở hữu, hữu ích|bàn tay+月|Bàn tay cầm miếng thịt (月): có.
爱|ái|tình ái, ái quốc|爫+冖+友|Bàn tay (爫) che chở cho bạn (友): yêu.
喜|hỷ|song hỷ, hoan hỷ|壴+口|Tiếng trống (壴) và tiếng cười (口): vui.
欢|hoan|hoan nghênh, hân hoan|又+欠|Tay (又) vẫy, miệng há (欠) ra cười: vui.
想|tưởng|tưởng tượng, tư tưởng|相*+心|Hình ảnh (相) ở trong lòng (心): nghĩ, nhớ.
要|yếu (yêu)|thiết yếu, yêu cầu|覀+女|Người phụ nữ (女) chống tay ngang eo: muốn cái này!
会|hội|hội họp, cơ hội|人+云|Mọi người (人) tụ lại như mây (云): họp.
能|năng|năng lực, khả năng||Xưa là hình con gấu rất khỏe: có khả năng.
可|khả|khả năng, khả thi|丁+口|Miệng (口) nói đồng ý: có thể.
以|dĩ|khả dĩ, sở dĩ||Bên phải là người (人) đang dùng đồ vật: dùng, lấy.
看|khán|khán giả, khán đài|手+目|Bàn tay (手) che trên mắt (目) để nhìn xa.
听|thính|thính giác, thính giả|口+斤|Người ta mở miệng (口) nói, mình nghe.
说|thuyết|thuyết minh, tiểu thuyết|讠+兑|Dùng lời (讠) để nói.
写|tả|miêu tả, tả cảnh|冖+与|Cúi đầu dưới mái (冖) để viết.
叫|khiếu|khiếu nại|口+丩*|Há miệng (口) gọi to.
认|nhận|nhận thức, xác nhận|讠+人*|Gọi được tên (讠) người (人) đó: nhận ra.
识|thức|kiến thức, nhận thức|讠+只*|Nói ra được (讠) là đã biết.
知|tri|tri thức, tri kỷ|矢*+口|Trả lời (口) nhanh như tên bắn (矢): biết.
道|đạo|đạo đức, đạo lý|辶+首|Cái đầu (首) dẫn lối đi (辶): con đường.
觉|giác|cảm giác, thị giác|phần trên+见|Mở mắt thấy (见): cảm nhận được, tỉnh ra.
得|đắc|đắc cử, tâm đắc|彳+日+寸|Đi (彳) cả ngày (日) mới có được một chút (寸).
来|lai|tương lai, lai lịch||Hình cây lúa mì: mùa màng đến.
到|đáo|đáo hạn, chu đáo|至+刂*|至 là đến, thêm 刂 dāo để gợi âm.
回|hồi|hồi hương, thu hồi|囗+口|Hai vòng tròn xoay quanh: quay về.
吃|cật (ngật)||口+乞*|Đưa đồ ăn vào miệng (口).
喝|hát||口+曷*|Khát (渴) thì mở miệng (口) uống.
做|tố||亻+故|Người (亻) làm ra việc.
买|mãi|mãi lộ, khuyến mãi|乛+头|Chưa có hàng nên chữ này thiếu 十 ở trên: mua vào.
卖|mại|thương mại, khuyến mại|十+买|Có hàng (十) ở trên chữ mua (买): đem bán.
给|cấp|cung cấp, cấp phát|纟+合*|Đưa sợi tơ (纟) tới tận tay: cho.
找|trảo||扌+戈|Tay (扌) tìm cây giáo (戈). Đừng nhầm với 我.
开|khai|khai giảng, khai mạc|一+廾|Hai tay (廾) nhấc then cửa: mở.
坐|tọa|tọa thiền|从+土|Hai người (从) ngồi trên mặt đất (土).
住|trú (trụ)|cư trú, trú ngụ|亻+主*|Người (亻) làm chủ (主) một nơi: ở.
穿|xuyên|xuyên qua|穴+牙|Răng (牙) khoét thành lỗ (穴) để xuyên qua: xỏ áo vào.
玩|ngoạn|du ngoạn|王+元*|Ngắm nghía viên ngọc (王): chơi.
唱|xướng|xướng ca, đề xướng|口+昌*|Mở miệng (口) hát to dưới hai mặt trời (昌).
打|đả|đả kích, ẩu đả|扌+丁*|Tay (扌) đóng cây đinh (丁): đánh.
床|sàng|lâm sàng|广+木|Đồ gỗ (木) dưới mái nhà (广): cái giường.
睡|thụy|thụy miên|目+垂*|Mí mắt (目) rũ xuống (垂): buồn ngủ.
休|hưu|hưu trí, về hưu|亻+木|Người (亻) dựa vào gốc cây (木): nghỉ.
息|tức|tin tức, lợi tức|自+心|Mũi (自) và tim (心) thở đều: nghỉ ngơi.
病|bệnh|bệnh viện, bệnh nhân|疒+丙*|Có bộ bệnh (疒): đau ốm.
新|tân|tân binh, tối tân|亲*+斤|Cây rìu (斤) vừa chặt gỗ: đồ mới.
冷|lãnh|lãnh đạm, lãnh cảm|冫+令*|Bộ băng (冫): lạnh. Chỉ hai chấm, ba chấm là nước.
热|nhiệt|nhiệt độ, nhiệt tình|执*+灬|Lửa (灬) cháy ở dưới: nóng.
高|cao|cao cấp, đề cao||Hình tòa tháp có mái và nhiều tầng.
兴|hưng (hứng)|hưng thịnh, hứng thú||Ba nét trên như những cánh tay giơ lên vui mừng.
忙|mang|hoang mang|忄+亡*|Bận tới mức trái tim (忄) như mất (亡) đi.
漂|phiêu|phiêu bạt, phiêu lưu|氵+票*|Tấm vé (票) nổi trên nước (氵): trôi. Trong 漂亮 là đẹp.
亮|lượng||亠+口+冖+几|Nhà cao cửa rộng nên sáng sủa.
贵|quý|quý khách, cao quý|中+一+贝|Vỏ sò (贝) ngày xưa là tiền: quý, đắt.
便|tiện|thuận tiện, phương tiện|亻+更|Người (亻) sửa đổi (更) cho thuận tiện.
宜|nghi|thích nghi, tiện nghi|宀+且|Đồ vật xếp gọn dưới mái nhà (宀): hợp lý.
什|thập (thậm)||亻+十*|Mười (十) người (亻) cùng hỏi: cái gì?
么|ma||丿+厶|Nhỏ và gọn, luôn đi sau: 什么, 怎么.
谁|thùy||讠+隹*|Lên tiếng (讠) hỏi: ai đó?
哪|na (nả)||口+那*|Thêm miệng (口) vào 那 (kia) thành câu hỏi: nào?
几|kỷ|kỷ hà||Hình cái bàn nhỏ, mượn để hỏi: mấy?
怎|chẩm||乍*+心|Trong lòng (心) thắc mắc: làm sao?
样|dạng|đa dạng, hình dạng|木+羊*|Cây (木) và con dê (羊), mỗi thứ một kiểu.
的|đích|mục đích, đích thực|白+勺|Cái thìa (勺) trắng (白) là của ai?
很|ngận (hẫn)||彳+艮*|Đi (彳) thật xa: rất.
太|thái|thái quá, thái dương|大+丶|Đã to (大) còn thêm một chấm: quá.
真|chân|chân thật, chân lý|十+具|Mười (十) dụng cụ (具) đều đủ cả: đồ thật.
非|phi|phi lý, phi thường||Hai cánh quay lưng vào nhau: không phải, trái lại.
常|thường|bình thường, thường xuyên|尚*+巾|Khăn (巾) là đồ dùng hằng ngày: thường.
都|đô|thủ đô, đô thị|者+阝|Mọi người (者) đều tới thành phố (阝).
也|dã|||Có mặt trong 他, 她, 地: "cũng" hay đi cùng chữ khác.
还|hoàn|hoàn trả, bồi hoàn|不+辶|Chưa (不) đi (辶): vẫn còn ở đây.
正|chính|chính xác, chính nghĩa|一+止|Dừng (止) đúng ở vạch (一): đúng, ngay.
和|hòa|hòa bình, hòa hợp|禾*+口|Có lúa (禾) cho mọi miệng (口): hòa thuận, và.
了|liễu|kết liễu||Như em bé 子 không có tay: xong rồi.
吗|ma||口+马*|Miệng (口) hỏi ở cuối câu, đọc giống 马 mǎ.
呢|ni||口+尼*|Miệng (口) hỏi lại: còn bạn thì sao?
吧|ba||口+巴*|Miệng (口) rủ rê: đi nhé!
爷|gia||父+卩|Có chữ cha (父): cha của cha là ông.
丈|trượng|trượng phu||Như chữ 大 nghiêng: người chồng, xưa gọi là trượng phu.
夫|phu|phu nhân, nông phu|一+大|Người lớn (大) cài trâm (一) trên đầu: đàn ông đã trưởng thành.
妻|thê|thê tử, phu thê||Bàn tay giữ mái tóc của người phụ nữ (女): vợ.
自|tự|tự do, tự nhiên||Hình cái mũi: người ta chỉ vào mũi để nói về mình.
己|kỷ|ích kỷ, tự kỷ||Miệng mở hẳn. Chữ 已 (đã) thì khép một nửa.
姓|tính|bách tính|女+生*|Người phụ nữ (女) sinh ra (生) ta: họ của ta.
身|thân|thân thể, bản thân||Hình người nhìn nghiêng có cái bụng to.
体|thể|cơ thể, thể thao|亻+本|Cái gốc (本) của con người (亻): cơ thể.
头|đầu|đầu tiên, đầu đề||Chữ 大 thêm hai chấm ở phía trên: cái đầu.
眼|nhãn|nhãn khoa, nhãn hiệu|目+艮*|Có bộ mắt (目): con mắt.
睛|tinh||目+青*|Phần xanh trong (青) của mắt (目): con ngươi.
万|vạn|vạn sự, hàng vạn||Chỉ ba nét mà tới mười nghìn.
次|thứ|thứ tự, thứ yếu|冫+欠|Há miệng (欠) ngáp hết lần này tới lần khác.
每|mỗi|mỗi||Phía dưới là mẹ (母): mỗi người đều có mẹ.
位|vị|vị trí, đơn vị|亻+立|Chỗ người (亻) đứng (立): vị trí.
从|tòng (tùng)|phục tùng, tòng quân|人+人|Người này đi theo người kia: từ, theo.
周|chu|chu vi, chu kỳ||Khung bao quanh: đi hết một vòng là một tuần.
经|kinh|kinh tế, kinh nghiệm||Sợi chỉ dọc (纟) trên khung dệt: đi qua, trải qua.
已|dĩ|dĩ vãng, dĩ nhiên||Khép một nửa: việc đã gần xong, đã rồi.
就|tựu|thành tựu|京+尤|Tới kinh đô (京) là thành tựu: liền, ngay.
快|khoái|khoái chí, sảng khoái|忄+夬*|Trái tim (忄) vui thì đập nhanh.
过|quá|quá khứ, quá trình|寸+辶|Đi (辶) từng tấc (寸) rồi cũng qua.
场|trường|thị trường, quảng trường||Khoảng đất (土) rộng: sân bãi.
站|trạm|trạm xe|立+占*|Đứng (立) giữ một chỗ (占): đứng, bến.
酒|tửu|tửu lượng|氵+酉|Nước (氵) trong bình (酉): rượu.
馆|quán|quán ăn, thư quán|饣+官*|Nơi có đồ ăn (饣): quán.
药|dược|dược phẩm, y dược|艹+约*|Cây cỏ (艹) dùng làm thuốc.
教|giáo|giáo dục, tôn giáo|孝*+攵|Tay cầm roi (攵) dạy đứa trẻ biết hiếu (孝).
室|thất|nội thất, tẩm thất|宀+至*|Về đến (至) dưới mái nhà (宀): căn phòng.
洗|tẩy|tẩy rửa|氵+先*|Dùng nước (氵) rửa trước (先) khi ăn.
路|lộ|xa lộ, quốc lộ|足+各*|Mỗi bàn chân (足) đi một lối (各): đường.
门|môn|môn học, chuyên môn||Hình khung cửa.
楼|lâu|lâu đài, cao lâu|木+娄*|Nhà gỗ (木) nhiều tầng.
左|tả|tả ngạn, cánh tả|bàn tay+工|Tay trái giữ cây thước (工).
右|hữu|hữu ngạn, cánh hữu|bàn tay+口|Tay phải đưa đồ ăn vào miệng (口).
旁|bàng|bàng quan, bàng hệ||Phía dưới là 方 (phương): bên cạnh.
离|ly|ly hôn, biệt ly||Con thú thoát khỏi cái bẫy: rời xa.
往|vãng|dĩ vãng, vãng lai|彳+主|Bước đi (彳) tới chỗ chủ nhà (主): đi về phía.
咖|ca||口+加*|Thức uống nên có miệng (口), đọc như 加: cà phê.
啡|phi||口+非*|Luôn đi cùng 咖, đọc như 非 fēi: cà phê.
红|hồng|hồng hào, hồng thập tự|纟+工*|Sợi tơ (纟) nhuộm đỏ.
绿|lục|diệp lục, xanh lục|纟+录*|Sợi tơ (纟) nhuộm xanh.
肉|nhục|cốt nhục|冂+人+人|Miếng thịt có vân bên trong.
鱼|ngư|ngư dân, ngư trường||Đầu cá, thân cá có vảy, dưới là mặt nước.
笔|bút|bút chì, bút ký|竹+毛|Cán tre (竹) gắn lông (毛): cây bút lông.
裤|khố|khố|衤+库*|Bộ áo (衤): cái quần.
表|biểu|biểu hiện, thời gian biểu|phần trên+衣|Phần ngoài của áo (衣): bề mặt, và là đồng hồ đeo tay.
票|phiếu|phiếu bầu, cổ phiếu|覀+示|Tờ giấy đưa ra cho người ta xem (示): vé.
花|hoa|hoa quả, hoa văn|艹+化*|Cây cỏ (艹) biến hóa (化) thành hoa.
鸟|điểu|đà điểu||Con chim có mắt và cái đuôi.
球|cầu|địa cầu, cầu thủ|王+求*|Viên ngọc (王) tròn: quả bóng.
交|giao|giao thông, ngoại giao||Người bắt chéo hai chân: giao nhau.
地|địa|địa lý, địa chỉ|土+也|Mặt đất (土) cũng (也) ở khắp nơi.
铁|thiết|thiết giáp|钅+失*|Kim loại (钅) dễ gỉ mất (失): sắt.
颜|nhan|nhan sắc, hồng nhan|彦*+页|页 là cái đầu: gương mặt, màu sắc.
色|sắc|màu sắc, xuất sắc||Đi cùng tên màu: 红色, 白色, 黑色.
黑|hắc|hắc ín||Lửa (灬) cháy ở dưới, khói bám đen.
词|từ|từ điển, từ ngữ|讠+司*|Lời nói (讠) được sắp xếp: từ.
考|khảo|khảo sát, khảo thí|耂+丂*|Người già (耂) ra đề kiểm tra.
试|thí|thí nghiệm, thí sinh|讠+式*|Hỏi bằng lời (讠) theo mẫu (式): thử, thi.
懂|đổng||忄+董*|Trong lòng (忄) đã rõ: hiểu.
记|ký|nhật ký, ký ức|讠+己*|Ghi lời nói (讠) cho mình (己): nhớ.
忘|vong|vong ân|亡*+心|Mất (亡) khỏi trái tim (心): quên.
意|ý|ý nghĩa, đồng ý|音+心|Âm thanh (音) từ trong lòng (心): ý.
思|tư|tư duy, tương tư|田+心|Trái tim (心) cày trên thửa ruộng (田): suy nghĩ.
准|chuẩn|tiêu chuẩn, chuẩn bị|冫+隹*|Con chim (隹) đậu đúng chỗ: chuẩn.
备|bị|chuẩn bị, thiết bị|夂+田|Chuẩn bị ruộng (田) trước mùa vụ.
始|thủy (thỉ)|nguyên thủy, thủy chung|女+台*|Cuộc đời bắt đầu từ người mẹ (女).
完|hoàn|hoàn thành, hoàn toàn|宀+元*|Mái nhà (宀) đã lợp xong.
情|tình|tình cảm, tình hình|忄+青*|Trái tim (忄) còn xanh (青): tình cảm.
网|võng|võng mạc|冂+乂+乂|Hình tấm lưới có các mắt đan chéo.
帮|bang|bang hội|邦*+巾|Đưa khăn (巾) cho người khác: giúp.
告|cáo|quảng cáo, báo cáo|牛+口|Mở miệng (口) nói cho biết.
诉|tố|tố cáo, khởi tố|讠+斥|Dùng lời (讠) kể ra.
介|giới|giới thiệu, môi giới||Người (人) đứng giữa hai bên: giới thiệu.
绍|thiệu|giới thiệu|纟+召*|Sợi tơ (纟) nối hai người lại với nhau.
等|đẳng|bình đẳng, đẳng cấp|竹+寺|Đứng chờ dưới bụi tre (竹) trước chùa (寺).
送|tống|tống tiễn, hộ tống|关+辶|Đóng cửa (关) rồi đi (辶) tiễn khách.
拿|nã|truy nã|合+手|Khép (合) bàn tay (手) lại: cầm.
画|họa|họa sĩ, hội họa|一+田+凵|Bức tranh (田) nằm trong khung (凵).
让|nhượng|nhượng bộ, chuyển nhượng|讠+上*|Nói (讠) mời người khác lên (上) trước: nhường.
希|hy|hy vọng|乂+布|Tấm vải (布) thêu hoa văn hiếm có: mong ước.
望|vọng|hy vọng, triển vọng|亡*+月+王|Vua (王) ngẩng đầu ngắm trăng (月): mong ngóng.
笑|tiếu|tiếu lâm, đàm tiếu|竹+夭*|Cây tre (竹) nghiêng ngả như người đang cười.
动|động|hoạt động, vận động|云+力|Dùng sức (力) thì mây (云) cũng chuyển động.
走|tẩu|tẩu thoát|土+止|Bàn chân (止) bước trên đất (土).
跑|bào||足+包*|Có bộ chân (足): chạy.
步|bộ|tiến bộ, bộ hành||Hai bàn chân trước sau: bước đi.
进|tiến|tiến bộ, tiến hành|井*+辶|Bước đi (辶) vào giếng nước (井) trong làng: vào.
运|vận|vận chuyển, vận động|云*+辶|Trôi đi (辶) như mây (云): vận chuyển.
篮|lam||竹+监*|Cái giỏ đan bằng tre (竹).
足|túc|túc cầu||Đầu gối (口) và bàn chân ở dưới.
踢|thích||足+易*|Dùng chân (足) đá.
游|du|du lịch, du khách|氵+斿*|Đi trên nước (氵): bơi, đi chơi.
泳|vịnh||氵+永*|Ở dưới nước (氵) thật lâu (永): bơi.
跳|khiêu|khiêu vũ|足+兆*|Dùng chân (足) bật lên: nhảy.
舞|vũ|khiêu vũ, vũ đạo||Người cầm dải lụa ở trên, hai chân múa ở dưới.
旅|lữ|lữ khách, lữ hành||Đoàn người đi theo lá cờ: du lịch.
长|trường (trưởng)|trường kỳ, trưởng thành||Người có mái tóc dài bay ra: dài.
远|viễn|viễn thị, vĩnh viễn|元*+辶|Đường đi (辶) dài: xa.
近|cận|cận thị, lân cận|斤*+辶|Chỉ đi (辶) một đoạn ngắn: gần.
慢|mạn|ngạo mạn|忄+曼*|Trong lòng (忄) thong thả: chậm.
累|lụy (lũy)|liên lụy, tích lũy|田+糸|Việc đồng (田) và việc dệt (糸) chồng chất: mệt.
乐|lạc (nhạc)|lạc quan, âm nhạc||Hình nhạc cụ đặt trên giá gỗ: vui.
舒|thư|thư giãn, thư thái|舍+予*|Ở trong nhà mình (舍) nên thoải mái.
疼|đông||疒+冬*|Bệnh (疒) gặp mùa đông (冬) càng đau.
错|thác|thác loạn|钅+昔*|Khắc nhầm trên kim loại (钅): sai.
坏|hoại|phá hoại, hủy hoại|土+不*|Đất (土) không (不) còn tốt: hỏng.
晴|tình||日+青*|Mặt trời (日) và trời xanh (青): nắng đẹp.
阴|âm|âm dương, âm u|阝+月|Phía có mặt trăng (月): âm u.
为|vi (vị)|hành vi, vị tha||Đang dùng sức (力) làm, mồ hôi rơi hai giọt: vì việc này.
因|nhân|nguyên nhân, nhân quả|囗+大|Người (大) nằm trong khung (囗): có nguyên do.
所|sở|cơ sở, sở hữu|户+斤|Cửa nhà (户) có để cây rìu (斤): nơi chốn.
虽|tuy|tuy nhiên|口+虫|Con sâu (虫) nhỏ, tuy vậy vẫn có miệng (口).
然|nhiên|tự nhiên, tất nhiên|肰*+灬|Lửa (灬) thì tất nhiên là nóng.
但|đãn||亻+旦*|Người (亻) dậy lúc bình minh (旦), nhưng còn buồn ngủ.
最|tối|tối đa, tối thiểu|日+取|Lấy (取) được cả mặt trời (日): nhất.
比|tỷ|tỷ lệ, tỷ số|匕+匕|Hai người đứng cạnh nhau để so sánh.
跟|cân||足+艮*|Bàn chân (足) đi theo sau: cùng với.
别|biệt|đặc biệt, biệt ly|另+刂|Con dao (刂) tách ra: khác, và là "đừng".
着|trước||羊+目|Con mắt (目) đang mở nhìn: trạng thái còn tiếp diễn.
啊|a||口+阿*|Miệng (口) thốt lên: a!
务|vụ|nhiệm vụ, phục vụ|夂+力|Dùng sức (力) làm công việc.
员|viên|nhân viên, giáo viên|口+贝|Một miệng ăn (口) lĩnh tiền (贝): nhân viên.
北|bắc|phương bắc, bắc cực||Hai người quay lưng vào nhau, tránh gió bắc.
京|kinh|kinh đô, Bắc Kinh||Hình tòa nhà cao trên nền đất: kinh đô.
宾|tân|tân khách, quý tân|宀+兵*|Người đến dưới mái nhà (宀): khách.
共|cộng|công cộng, cộng đồng||Hai bàn tay cùng nâng một vật: chung.
汽|khí||氵+气*|Nước (氵) bốc thành hơi (气).
羊|dương|sơn dương||Con dê có hai sừng.
瓜|qua|khổ qua||Quả dưa treo trên giàn.
铅|duyên (diên)||钅+几+口|Kim loại (钅): chì.
报|báo|báo chí, báo cáo||Tay (扌) cầm tờ tin: báo.
纸|chỉ||纟+氏*|Giấy xưa làm từ sợi (纟).
助|trợ|hỗ trợ, trợ lý|且*+力|Góp thêm sức (力): giúp.
阿|a||阝+可*|Âm "a" gọi thân mật: 阿姨 là cô, dì.
姨|di|dì|女+夷*|Người phụ nữ (女) là em của mẹ: dì.
叔|thúc|thúc phụ||Phần bên phải là bàn tay (又): chú nắm tay cháu.
咱|ta||口+自|Miệng (口) nói về chính mình (自): chúng ta.
邻|lân|lân cận|令*+阝|Khu dân cư (阝) ở ngay cạnh: hàng xóm.
居|cư|cư trú, định cư|尸+古*|Ở lâu (古) dưới một mái nhà: cư trú.
理|lý|lý do, quản lý|王+里*|Viên ngọc (王) có đường vân rõ ràng: có lý lẽ.
留|lưu|lưu trú, lưu luyến|卯*+田|Ở lại với thửa ruộng (田): giữ lại.
发|phát|phát triển, xuất phát||Phần dưới có bàn tay (又) đang ném ra: phát đi.
脸|kiểm (liễm)||月+佥*|Bộ 月 chỉ cơ thể: khuôn mặt.
耳|nhĩ|mộc nhĩ||Hình cái tai.
朵|đóa|đóa hoa|几+木|Bông hoa nở trên ngọn cây (木).
嘴|chủy||口+觜*|Có bộ miệng (口): cái miệng.
牙|nha|nha khoa, nha sĩ||Hình răng trên và răng dưới cắn vào nhau.
脚|cước|cước phí, căn cước|月+却*|Bộ 月 chỉ cơ thể: bàn chân.
腿|thoái||月+退*|Phần cơ thể (月) để lùi lại (退): chân.
层|tầng|tầng lớp, thượng tầng|尸+云|Mái nhà cao tới tận mây (云): có nhiều tầng.
斤|cân|cân||Hình cây rìu. Nay dùng để đếm cân nặng.
角|giác (giốc)|tam giác, giác độ||Hình cái sừng con vật: góc.
毛|mao|lông mao||Sợi lông có các nhánh nhỏ.
刻|khắc|khắc họa, thời khắc|亥*+刂|Dùng dao (刂) khắc vạch lên đồng hồ nước: 15 phút.
遍|biến|phổ biến|辶+扁*|Đi (辶) khắp một lượt từ đầu đến cuối.
段|đoạn|giai đoạn, thủ đoạn||Tay cầm búa (殳) đập ra từng khúc.
封|phong|phong bì, phong tỏa|圭+寸|Bàn tay (寸) đắp đất (圭) bịt kín: niêm phong.
节|tiết|thời tiết, tiết kiệm||Có bộ cỏ (艹): đốt cây, chia thành từng phần.
句|cú (câu)|câu, cú pháp|勹+口|Lời nói từ miệng (口) được gói lại (勹): một câu.
辆|lượng||车+两*|Đếm xe (车) thì dùng chữ này.
双|song|song song, song ngữ|又+又|Hai bàn tay (又) đi với nhau: một đôi.
页|hiệt||丆+贝|Xưa là hình cái đầu. Nay là trang sách.
张|trương|khai trương, khoa trương|弓+长*|Kéo cung (弓) cho dài (长) ra: mở rộng, tấm phẳng.
种|chủng (chúng)|chủng loại, chủng tộc|禾+中*|Hạt lúa (禾) giống: từng loại.
声|thanh|âm thanh, thanh điệu||Phần trên là 士, ngày xưa vẽ nhạc cụ đang gõ: âm thanh.
码|mã|mật mã, mã số|石+马*|Dùng viên đá (石) nhỏ để đếm: con số.
春|xuân|thanh xuân, mùa xuân||Ba người đi chơi dưới nắng (日): mùa xuân.
夏|hạ|mùa hạ||Phần dưới là bàn chân (夂) đi chậm vì trời nóng.
秋|thu|mùa thu, trung thu|禾+火|Lúa (禾) vàng như lửa (火): mùa thu.
冬|đông|mùa đông||Hai chấm ở dưới là băng đá: mùa đông.
季|quý|quý một, tứ quý|禾+子|Lúa (禾) mới lên như đứa con (子): một mùa.
末|mạt|mạt vận, mạt kỳ|木+一|Nét ngang dài ở ngọn cây (木): phần cuối.
假|giả (giá)|giả dối, nghỉ giá|亻+叚*|Người (亻) không thật. Đọc jià là kỳ nghỉ.
平|bình|bình an, hòa bình||Cái cân thăng bằng hai bên.
刚|cương|cương quyết, kim cương|冈*+刂|Dao (刂) cứng cáp. Nay còn nghĩa là vừa mới.
才|tài|tài năng||Mầm cây vừa mới nhú khỏi mặt đất: mới.
世|thế|thế giới, thế kỷ||Ngày xưa là ba chục năm ghép lại: một đời.
界|giới|thế giới, biên giới|田+介*|Ruộng (田) có đường ngăn (介): ranh giới.
城|thành|thành phố, thành trì|土+成*|Tường đất (土) xây thành.
方|phương|phương hướng, địa phương||Một chấm trên đầu chỉ hướng đi.
附|phụ|phụ lục, phụ cận|阝+付*|Gò đất (阝) nằm sát bên: gần đó.
区|khu|khu vực, đặc khu|匚+乂|Một khoảng được khoanh lại: khu vực.
屋|ốc|ốc xá|尸+至|Đến (至) dưới mái nhà: căn phòng.
办|biện (bạn)|biện pháp|力+八|Bỏ sức (力) ra hai bên để làm việc.
卫|vệ|bảo vệ, vệ sinh||Người lính đứng canh trên mặt đất: bảo vệ.
图|đồ|bản đồ, đồ thị|囗+冬|Khung giấy (囗) vẽ cảnh mùa đông (冬): bức vẽ.
育|dục|giáo dục, thể dục||Phần dưới là 月 (cơ thể): nuôi cho lớn.
园|viên|công viên, hoa viên|囗+元*|Khu đất có rào quanh (囗): vườn.
初|sơ|sơ cấp, ban sơ|衤+刀|Dùng dao (刀) cắt vải may áo (衤): bước đầu tiên.
银|ngân|ngân hàng, ngân sách|钅+艮*|Kim loại (钅) màu trắng: bạc.
行|hành (hàng)|hành động, ngân hàng|彳+亍|Bước chân trái rồi chân phải: đi.
物|vật|động vật, sự vật|牛+勿*|Con trâu (牛) là tài sản quý: đồ vật.
街|nhai||行+圭*|Có chữ đi (行) ở hai bên: con phố.
马|mã|mã lực, kỵ mã||Hình con ngựa có bờm và đuôi.
梯|thê||木+弟*|Dụng cụ bằng gỗ (木) có từng bậc: cái thang.
南|nam|phương nam, Việt Nam||Xưa là hình nhạc cụ của người phương nam.
向|hướng|phương hướng, hướng dẫn||Ngôi nhà có cửa sổ (口) quay về một phía.
心|tâm|trung tâm, quan tâm||Hình trái tim với các giọt máu.
山|sơn|sơn hà, giang sơn||Ba ngọn núi, ngọn giữa cao nhất.
河|hà|sơn hà, Hồng Hà|氵+可*|Có nước (氵): con sông.
海|hải|hải quân, hàng hải|氵+每*|Mỗi (每) giọt nước (氵) đều đổ về biển.
树|thụ|cổ thụ|木+对*|Cây (木) đứng đối (对) nhau hai bên đường.
草|thảo|thảo nguyên, thảo dược|艹+早*|Cây (艹) mọc từ sáng sớm (早): cỏ.
阳|dương|thái dương, dương lịch|阝+日|Phía có mặt trời (日): sáng, dương.
风|phong|phong cảnh, phong trào|几+乂|Gió thổi vào trong cánh buồm (几).
刮|quát||舌*+刂|Dao (刂) cạo trên bề mặt. Gió 刮 là gió thổi mạnh.
环|hoàn|tuần hoàn, hoàn cảnh|王+不*|Viên ngọc (王) hình vòng: bao quanh.
境|cảnh|hoàn cảnh, nhập cảnh|土+竟*|Vùng đất (土) tới tận ranh giới.
熊|hùng||能+灬|Con gấu (能) có bốn chân (灬).
单|đơn|đơn giản, cô đơn||Một cây nỏ có hai chấm ở đầu: chỉ có một.
糕|cao||米+羔*|Làm từ bột gạo (米): bánh.
冰|băng|băng giá, đóng băng|冫+水|Nước (水) gặp lạnh (冫) thành băng.
激|kích|kích thích, kích động|氵+敫*|Nước (氵) bắn lên mạnh.
凌|lăng|lăng nhục|冫+夌*|Bộ băng (冫): lớp băng dày.
糖|đường|đường|米+唐*|Làm từ hạt (米) lên mật ngọt: đường.
饮|ẩm|ẩm thực|饣+欠|Há miệng (欠) để ăn uống (饣): uống.
料|liệu|nguyên liệu, tài liệu|米+斗|Dùng cái đấu (斗) đong gạo (米): nguyên liệu.
矿|khoáng|khoáng sản|石+广*|Đá (石) nằm trong hầm (广): mỏ.
泉|tuyền|suối tuyền|白+水|Nước (水) trong trắng (白) chảy ra: suối.
啤|ti||口+卑*|Có miệng (口) để uống, đọc gần giống "beer": bia.
香|hương|hương vị, hương thơm|禾+日|Lúa (禾) phơi nắng (日) tỏa mùi thơm.
蕉|tiêu||艹+焦*|Bộ cây cỏ (艹): cây chuối.
碗|oản||石+宛*|Đồ làm từ đất đá (石): cái bát.
盘|bàn||舟+皿|Bộ 皿 là đồ đựng: cái đĩa.
筷|khoái||竹+快*|Hai que tre (竹) gắp nhanh (快): đôi đũa.
勺|thược||勹+丶|Cái thìa múc được một chút (丶).
瓶|bình|bình hoa|并*+瓦|Đồ làm bằng đất nung (瓦): cái bình.
尝|thường||尚*+云|Nếm thử, thấy ngon như ở trên mây (云).
饱|bão|bão hòa|饣+包*|Ăn (饣) đến khi bụng tròn như cái bao (包): no.
饿|ngạ|ngạ quỷ|饣+我*|Tôi (我) cần đồ ăn (饣): đói.
渴|khát|khát nước, khát vọng|氵+曷*|Cần nước (氵): khát. Khác 喝 (uống) có miệng 口.
甜|điềm||舌+甘|Lưỡi (舌) thấy ngọt (甘).
鲜|tiên||鱼+羊|Cá (鱼) và cừu (羊) mới bắt: tươi ngon.
衬|sấn||衤+寸*|Áo (衤) mặc bên trong.
衫|sam||衤+彡*|Có bộ áo (衤): áo mỏng.
裙|quần|hồng quần|衤+君*|Có bộ áo (衤): cái váy.
短|đoản|đoản mệnh, sở đoản|矢+豆*|Mũi tên (矢) chỉ cao bằng hạt đậu (豆): ngắn.
鞋|hài|đôi hài|革+圭*|Làm bằng da (革): giày.
伞|tản (tán)|||Hình cái ô có mái che và cán.
箱|tương||竹+相*|Hộp đan bằng tre (竹): cái hòm.
李|lý|họ Lý|木+子|Cây (木) có quả con (子): cây mận. 行李 là hành lý.
礼|lễ|lễ vật, lễ phép|礻+乚|Bộ thần (礻): cúng lễ.
刷|loát|ấn loát||Khăn (巾) và dao (刂) cọ cho sạch: chải.
灯|đăng|hải đăng, hoa đăng|火+丁*|Ngọn lửa (火) trên cây đinh (丁): cái đèn.
空|không|không khí, hàng không|穴+工*|Cái hang (穴) trống rỗng.
调|điều (điệu)|điều chỉnh, giai điệu|讠+周*|Dùng lời (讠) thu xếp chu toàn (周): điều hòa.
沙|sa|sa mạc|氵+少|Nước (氵) cạn ít (少) đi thì lộ ra cát.
相|tương (tướng)|tương tự, tướng mạo|木+目|Mắt (目) nhìn cái cây (木): quan sát nhau.
照|chiếu|chiếu sáng, hộ chiếu|昭*+灬|Lửa (灬) soi sáng: chiếu.
片|phiến|phiến đá||Nửa thân cây bổ đôi: miếng mỏng.
护|hộ|bảo hộ, hộ chiếu|扌+户*|Tay (扌) che trước cửa (户): bảo vệ.
卡|tạp (ca)||上+卜|Mắc giữa trên (上) và dưới (下): bị kẹt. Nay là cái thẻ.
信|tín|tín nhiệm, uy tín|亻+言|Người (亻) giữ lời nói (言): đáng tin.
用|dụng|sử dụng, công dụng||Hình cái thùng có quai: đồ để dùng.
船|thuyền|thuyền trưởng|舟+几+口|Chiếc thuyền (舟) chở nhiều miệng ăn (口).
骑|kỵ|kỵ binh, kỵ sĩ|马+奇*|Ngồi trên lưng ngựa (马): cưỡi.
检|kiểm|kiểm tra|木+佥*|Tra xem các thẻ gỗ (木): kiểm tra.
典|điển|từ điển, kinh điển|曲+八|Quyển sách đặt trang trọng trên cái bàn.
板|bản|tấm bản|木+反*|Tấm gỗ (木): tấm bảng.
言|ngôn|ngôn ngữ, phát ngôn||Lời nói từ miệng (口) bay lên.
数|số (sổ)|số học, thiểu số|娄*+攵|Tay cầm que (攵) đếm từng cái.
历|lịch|lịch sử, kinh lịch|厂+力*|Trải qua năm tháng bằng sức (力) của mình.
史|sử|lịch sử, sử sách||Bàn tay cầm bút ghi chép.
化|hóa|văn hóa, biến hóa|亻+匕|Người đứng (亻) đổi thành người ngồi (匕): biến đổi.
级|cấp|cấp bậc, giai cấp|纟+及*|Sợi tơ (纟) xếp theo thứ bậc.
成|thành|thành công, hoàn thành||Có cây giáo (戈): giữ được nên thành công.
绩|tích|thành tích|纟+责*|Dệt từng sợi (纟) nên thành quả.
业|nghiệp|sự nghiệp, tốt nghiệp||Hình giá treo nhạc cụ: công việc.
难|nan (nạn)|nan giải, tai nạn|又+隹|Bàn tay (又) bắt con chim (隹): thật khó.
法|pháp|phương pháp, pháp luật|氵+去|Nước (氵) chảy đi (去) luôn theo quy luật.
议|nghị|hội nghị, đề nghị|讠+义*|Dùng lời (讠) bàn điều đúng (义).
邮|bưu|bưu điện, bưu phẩm|由*+阝|Thư đi từ (由) thành phố (阝) này sang nơi khác.
放|phóng|giải phóng, phóng sinh|方*+攵|Tay (攵) thả ra bốn phương (方).
迟|trì|trì hoãn|尺*+辶|Đi (辶) từng thước (尺): chậm, muộn.
复|phục|phục hồi, phục hưng||Phần dưới là bàn chân (夂) quay lại đường cũ: lặp lại.
练|luyện|luyện tập, huấn luyện||Có bộ sợi tơ (纟): ngâm tơ nhiều lần, tập đi tập lại.
活|hoạt|sinh hoạt, hoạt động|氵+舌|Lưỡi (舌) có nước (氵) là còn sống.
健|kiện|kiện toàn, tráng kiện|亻+建*|Người (亻) được xây (建) vững: khỏe.
康|khang|khang trang, an khang|广+隶|Nhà (广) có đủ thóc gạo: yên khỏe.
惯|quán|tập quán|忄+贯*|Trong lòng (忄) đã thông suốt: quen.
感|cảm|cảm xúc, cảm động|咸*+心|Trái tim (心) rung động: cảm thấy.
冒|mạo|mạo hiểm, cảm mạo||Mũ che trên mắt (目) mà vẫn đi: liều.
烧|thiêu|thiêu đốt|火+尧*|Lửa (火) bốc cao: đốt, sốt.
查|tra|điều tra, kiểm tra|木+旦|Xem kỹ cái cây (木) từ sáng sớm (旦).
锻|đoán||钅+段*|Đập kim loại (钅) từng đoạn (段): rèn.
炼|luyện|tôi luyện, rèn luyện||Có bộ lửa (火): nung cho chắc hơn.
澡|táo||氵+喿*|Có nước (氵): tắm.
扫|tảo|tảo mộ|扌+彐|Tay (扌) cầm chổi (彐): quét.
搬|ban||扌+般*|Dùng tay (扌) chuyển đồ đi.
结|kết|kết hôn, đoàn kết|纟+吉*|Buộc hai sợi dây (纟) điều lành (吉): kết lại.
婚|hôn|kết hôn, hôn nhân|女+昏*|Đón cô dâu (女) lúc hoàng hôn (昏): cưới.
急|cấp|cấp cứu, khẩn cấp|刍*+心|Trái tim (心) đập vội.
担|đảm|đảm nhận, đảm đang|扌+旦*|Dùng tay (扌) gánh lấy.
害|hại|tai hại, độc hại||Dưới mái nhà (宀) có lời nói (口) làm hại nhau.
怕|phạ||忄+白*|Trong lòng (忄) sợ, mặt trắng (白) bệch.
哭|khốc||口+口+犬|Hai cái miệng (口) gào, giọt lệ là dấu chấm của 犬.
顾|cố|cố vấn, chiếu cố|厄+页|Quay đầu (页) lại nhìn: để ý tới.
养|dưỡng|nuôi dưỡng, dưỡng sinh||Phần trên là con cừu (羊): chăn nuôi.
变|biến|biến đổi, biến hóa|亦*+又|Bàn tay (又) làm cho khác đi.
较|giảo||车+交*|Hai xe (车) đi ngang nhau để so sánh.
参|tham (sâm)|tham gia, nhân sâm|厶+大+彡|Nhiều nét chụm lại một chỗ: tham gia.
加|gia|gia tăng, tham gia|力+口|Góp sức (力) và góp lời (口): thêm vào.
算|toán|toán học, tính toán|竹+具|Dùng que tre (竹) làm dụng cụ (具) để tính.
带|đới|nhiệt đới, liên đới||Phần dưới là khăn (巾), như thắt lưng luôn mang theo.
丢|đâu||丿+去|Đi (去) mất rồi: đánh rơi.
展|triển|phát triển, triển lãm||Dưới mái nhà mở rộng quần áo ra xem.
干|can (cán)|can thiệp, cán bộ|一+十|Đọc gàn là làm, đọc gān là khô.
趣|thú|hứng thú, thú vị|走+取*|Chạy (走) đi lấy (取) thứ mình thích.
注|chú|chú ý, chú thích|氵+主*|Nước (氵) rót vào một chỗ (主): tập trung.
迎|nghênh|hoan nghênh, nghênh đón|卬*+辶|Bước ra (辶) đón khách.
换|hoán|hoán đổi, giao hoán|扌+奂*|Hai tay (扌) trao đổi đồ.
答|đáp|đáp án, vấn đáp|竹+合|Mảnh tre (竹) khớp (合) với câu hỏi: trả lời.
坚|kiên|kiên trì, kiên cố||Phần dưới là đất (土) nện chặt: vững.
持|trì|duy trì, kiên trì|扌+寺*|Tay (扌) giữ chặt không buông.
讲|giảng|giảng bài, giảng viên|讠+井|Nói (讠) nhiều như nước giếng (井).
接|tiếp|tiếp nhận, trực tiếp|扌+妾*|Đưa tay (扌) ra đón.
束|thúc|kết thúc, câu thúc|木+口|Bó củi (木) được buộc lại (口): bó, kết.
解|giải|giải thích, giải quyết|角+刀+牛|Dùng dao (刀) xẻ sừng (角) con trâu (牛): tách ra.
决|quyết|quyết định, giải quyết|冫+夬*|Đã dứt khoát thì lạnh lùng như băng (冫).
借|tá|tá túc|亻+昔*|Người (亻) quen từ xưa (昔) mới cho mượn.
定|định|quyết định, ổn định||Ở yên dưới mái nhà (宀): cố định.
聊|liêu||耳+卯*|Ghé tai (耳) nghe nhau nói chuyện.
努|nỗ|nỗ lực|奴*+力|Dốc hết sức (力): cố gắng.
力|lực|nỗ lực, động lực||Cánh tay gồng lên có sức.
爬|ba||爪+巴*|Dùng móng vuốt (爪) để leo.
拍|phách|nhịp phách|扌+白*|Tay (扌) vỗ: đập, chụp ảnh.
收|thu|thu hoạch, thu nhập|丩*+攵|Tay (攵) gom về: thu.
受|thụ (thọ)|thụ động, hưởng thụ|爫+冖+又|Tay trên (爫) đưa, tay dưới (又) nhận.
提|đề|đề nghị, đề cao|扌+是*|Tay (扌) nhấc lên.
像|tượng|thần tượng|亻+象*|Người (亻) và bức tượng trông giống nhau.
需|nhu|nhu cầu, nhu yếu phẩm|雨+而|Trời mưa (雨) thì cần chỗ trú.
选|tuyển|tuyển chọn, tuyển cử|先*+辶|Đi (辶) trước (先) để được chọn.
择|trạch|tuyển trạch||Đưa tay (扌) chọn lấy cái tốt.
求|cầu|yêu cầu, cầu nguyện||Bàn tay chìa ra xin.
响|hưởng|ảnh hưởng, âm hưởng|口+向*|Tiếng từ miệng (口) vang ra mọi hướng (向).
遇|ngộ|hội ngộ, cảnh ngộ|禺*+辶|Đi (辶) đường tình cờ gặp.
愿|nguyện|nguyện vọng, tình nguyện|原*+心|Điều trái tim (心) mong.
音|âm|âm nhạc, âm thanh|立+日|Đứng (立) hát dưới nắng (日): âm thanh.
故|cố|cố hương, sự cố|古*+攵|Chuyện cũ xưa (古): câu chuyện, lý do.
目|mục|mục tiêu, tiết mục||Hình con mắt dựng đứng.
闻|văn|tân văn, kiến văn|门*+耳|Ghé tai (耳) vào cửa (门) nghe tin.
演|diễn|biểu diễn, diễn viên|氵+寅*|Trôi chảy như nước (氵): trình diễn.
戏|hí|hí kịch, du hí|又+戈|Tay (又) cầm giáo (戈) múa: diễn trò.
赛|tái|||Phần dưới là 贝 (tiền): thi để giành giải thưởng.
羽|vũ|lông vũ|习+习|Hai chiếc cánh chim cạnh nhau: lông vũ.
矮|ải||矢+委*|Mũi tên (矢) ngắn: thấp.
胖|bàn (phán)||月+半*|Cơ thể (月) to thêm một nửa (半): béo.
瘦|sấu||疒+叟*|Bộ bệnh (疒): ốm nên gầy.
轻|khinh|khinh khí cầu, khinh suất|车+工|Xe (车) không chở hàng thì nhẹ.
旧|cựu|cựu học sinh, kỳ cựu|丨+日|Đã qua một ngày (日): cũ.
安|an|an toàn, bình an|宀+女|Người phụ nữ (女) ở trong nhà (宀): yên ổn.
静|tĩnh|yên tĩnh, tĩnh tâm|青*+争|Hết tranh cãi (争) thì yên tĩnh.
全|toàn|an toàn, toàn bộ|人+王|Người (人) giữ trọn viên ngọc (王): đầy đủ.
聪|thông|thông minh|耳+总*|Tai (耳) lúc nào cũng (总) lắng nghe: thông minh.
满|mãn|thỏa mãn, mãn nguyện|氵+艹+两|Nước (氵) dâng đầy.
容|dung|dung lượng, dung nhan|宀+谷*|Nhà (宀) rộng như thung lũng (谷): chứa được.
易|dị (dịch)|dung dị, giao dịch|日+勿|Mặt trời (日) đổi chỗ mỗi ngày: thay đổi dễ dàng.
简|giản|đơn giản, giản dị|竹+间*|Thẻ tre (竹) ghi ngắn gọn.
净|tịnh|thanh tịnh|冫+争*|Trong như băng (冫): sạch.
脏|tảng (tạng)|nội tạng|月+庄*|Đọc zāng là bẩn, đọc zàng là nội tạng.
清|thanh|thanh khiết, thanh minh|氵+青*|Nước (氵) trong xanh (青): rõ ràng.
楚|sở||林+疋|Đi (疋) ra khỏi rừng cây (林) thì nhìn rõ.
重|trọng (trùng)|trọng lượng, quan trọng|千+里|Gánh đồ đi nghìn (千) dặm (里): nặng.
主|chủ|chủ nhân, chủ yếu|丶+王|Vua (王) có ngọn đèn trên đầu: người chủ.
合|hợp|hợp tác, phù hợp||Cái nắp đậy khít lên miệng (口) hộp.
适|thích|thích hợp, thích nghi|舌*+辶|Đi (辶) đúng chỗ mình cần: vừa hợp.
奇|kỳ|kỳ lạ, hiếu kỳ|大+可*|To (大) đến mức khó tin: kỳ lạ.
怪|quái|quái vật, kỳ quái|忄+圣|Trong lòng (忄) thấy lạ.
特|đặc|đặc biệt, đặc sắc|牛+寺*|Con trâu (牛) to khác hẳn các con khác.
般|ban (bàn)|vạn ban||Chiếc thuyền (舟) như mọi chiếc khác: bình thường.
突|đột|đột nhiên, xung đột|穴+犬|Con chó (犬) lao ra khỏi hang (穴): bất ngờ.
久|cửu|vĩnh cửu, trường cửu||Người bị níu chân phía sau: đi rất lâu.
差|sai|sai lệch|羊+工|Đọc chà là kém. Có 羊 ở trên, 工 ở dưới.
凉|lương|thê lương|冫+京*|Có băng (冫): mát lạnh.
蓝|lam|xanh lam|艹+监*|Cây (艹) dùng để nhuộm màu xanh.
黄|hoàng|hoàng hôn||Giữa chữ có 由, như thửa ruộng lúa chín vàng.
把|bả||扌+巴*|Tay (扌) nắm lấy: cầm.
被|bị|bị động|衤+皮*|Tấm vải (衤) phủ lên người: bị phủ, bị.
如|như|như ý, ví như|女*+口|Nói (口) giống như người phụ nữ (女) đã nói.
必|tất|tất nhiên, tất yếu||Trái tim (心) có một nét gạch chắc chắn: nhất định.
须|tu|||Bộ 页 (đầu) và 彡 (râu tóc). Nay nghĩa là phải.
其|kỳ|kỳ thực||Xưa là hình cái sàng. Nay là "của nó".
而|nhi|||Xưa là hình chòm râu. Nay là từ nối: mà.
且|thả|||Hình cái kệ xếp nhiều tầng: thêm nữa.
除|trừ|loại trừ, trừ phi|阝+余*|Bước qua bậc thềm (阝), bỏ phần dư (余).
概|khái|đại khái, khái niệm|木+既*|Thanh gỗ (木) gạt bằng đấu gạo: đại khái.
当|đương (đáng)|đương nhiên, chính đáng||Đứng đúng chỗ của mình: đảm nhận.
处|xứ (xử)|xứ sở, xử lý|夂+卜|Bàn chân (夂) dừng lại ở một nơi.
该|cai|||Bộ lời nói (讠): nhắc rằng nên làm.
应|ứng (ưng)|ứng dụng, thích ứng||Dưới mái nhà (广) có tiếng đáp lại.
根|căn|căn bản, căn cứ|木+艮*|Phần gốc của cây (木): rễ.
据|cứ|căn cứ, chứng cứ|扌+居*|Tay (扌) giữ bằng chứng.
更|canh (cánh)|canh tân||Đọc gèng là càng, hơn nữa.
于|vu (ư)|||Chữ rất ít nét, nghĩa là ở, tại.
或|hoặc|hoặc giả|戈+口+一|Cầm giáo (戈) giữ đất, có thể thắng hoặc thua.
者|giả|tác giả, học giả|耂+日|Người già (耂) ngồi dưới nắng (日): người làm việc gì đó.
乎|hồ|||Hơi thở bay ra ở cuối câu.
极|cực|cực kỳ, tích cực|木+及*|Đến (及) tận ngọn cây (木): cao nhất.
实|thực|thực tế, sự thực|宀+头|Dưới mái nhà (宀) có của cải thật.
挺|đĩnh||扌+廷*|Vươn thẳng người lên. Nay còn nghĩa là khá.
直|trực|trực tiếp, chính trực||Mắt (目) nhìn theo một đường thẳng.
又|hựu|||Hình bàn tay phải: làm lại lần nữa.
越|việt|siêu việt, Việt Nam|走+戉*|Chạy (走) vượt qua. Cũng là chữ Việt trong 越南.
终|chung|chung kết, thủy chung|纟+冬*|Sợi chỉ (纟) đến cuối, năm đến mùa đông (冬): kết thúc.
总|tổng|tổng thống, tổng cộng|丷+口+心|Gom mọi lời (口) vào lòng (心): tất cả, luôn luôn.
泰|thái|Thái Lan, núi Thái Sơn||Ba nét ngang, người (人) đứng trên nước (水): yên ổn, thái bình.
韩|hàn|Hàn Quốc||Mặt trời (日) ở bên trái: Hàn Quốc, xứ sở buổi sáng yên bình.
美|mỹ (mĩ)|thẩm mỹ, mỹ nhân|羊+大|Con cừu (羊) to (大): đẹp.
英|anh|anh hùng, anh tài|艹+央*|Bông hoa (艹) ở chính giữa (央): người nổi bật, anh hùng.
德|đức|đạo đức, nhân đức|彳+十+罒+一+心|Bước đi (彳) theo tấm lòng (心) ngay thẳng: đức hạnh.
俄|nga|nước Nga|亻+我*|Người (亻) đứng cạnh tôi (我) là người Nga.
罗|la|la bàn, la liệt|罒+夕|Tấm lưới (罒) giăng lúc trời tối (夕).
斯|tư|Ba Tư|其+斤|Cái rìu (斤) chặt cái này (其). Nay hay dùng để ghi âm tên nước ngoài.
坡|pha||土+皮*|Lớp da (皮) của đất (土) nhô lên: con dốc.
亚|á|châu Á, á khôi|一+业|Chữ 业 đội thêm một nét ngang: châu Á.
澳|úc (áo)|nước Úc, Áo Môn (Ma Cao)|氵+奥*|Đất nước nằm giữa biển (氵): nước Úc.
利|lợi|lợi ích, thắng lợi|禾+刂|Cầm dao (刂) gặt lúa (禾): có lợi.
售|thụ|tiêu thụ|隹+口|Cái miệng (口) rao liên tục như chim (隹) hót: bán hàng.
货|hóa|hàng hóa, hóa đơn|化*+贝|Thứ đổi được ra tiền (贝): hàng hóa.
祝|chúc|chúc mừng, chúc phúc|礻+兄|Người anh (兄) đứng trước bàn thờ (礻) khấn: cầu chúc.
夕|tịch|tịch dương, trừ tịch||Mặt trăng khuyết vừa ló ra: trời đã tối.
夜|dạ|dạ hội, dạ tiệc||Người (亻) về dưới mái nhà khi trăng (夕) lên: ban đêm.
联|liên|liên kết, liên hoan|耳+关|Tai (耳) nghe, cửa đóng (关) lại thành đôi: nối liền nhau.
烟|yên|yên hoa|火+因*|Lửa (火) là nguyên nhân (因) sinh ra khói.
拜|bái|bái phục, sùng bái||Hai bàn tay chắp lại để vái chào.
恭|cung|cung kính, cung hỷ|共*+㣺|Cùng nhau (共) để tấm lòng (㣺) ở dưới: cung kính.
财|tài|tài sản, phát tài|贝+才*|Có tiền (贝) và có tài (才): của cải.
余|dư|dư thừa, dư dả||Mái nhà trên cái cây (木): đủ ở mà vẫn còn dư.
吉|cát|cát tường, đại cát|士+口|Lời từ miệng (口) người có học (士): lời tốt lành.
顺|thuận|thuận lợi, hiếu thuận|川*+页|Đầu (页) xuôi theo dòng sông (川): thuận lợi.
幸|hạnh|hạnh phúc, vinh hạnh|土+丷+干|Có đất (土) ở trên, che cho mọi việc bên dưới: may mắn.
福|phúc|hạnh phúc, phúc lộc|礻+畐*|Trước bàn thờ (礻), nhà có miệng ăn (口) và ruộng (田): có phúc.
王|vương|vương giả, quốc vương||Ba nét ngang là trời, người, đất; vua nối cả ba.
荣|vinh|vinh dự, vinh quang|艹+冖+木|Cây (木) phủ đầy hoa lá (艹): vinh quang.
耀|diệu|diệu võ dương oai|光+翟*|Ánh sáng (光) như lông chim trĩ: chói lọi.
雄|hùng|anh hùng, hùng mạnh|厷*+隹|Con chim (隹) trống khoe sức mạnh: hùng.
战|chiến|chiến đấu, chiến tranh|占*+戈|Cầm giáo (戈) đi chiếm (占) đất: đánh trận.
坦|thản|bình thản, thản nhiên|土+旦*|Đất (土) phẳng lúc bình minh (旦): bằng phẳng.
克|khắc|khắc phục|古+儿|Người (儿) gánh cái nặng trên đầu: vượt qua.
刺|thích (thứ)|thích khách|朿*+刂|Gai nhọn và dao (刂): đâm.
射|xạ|xạ thủ, phản xạ|身+寸|Thân người (身) và bàn tay (寸) giương cung: bắn.
辅|phụ|phụ trợ, phụ đạo|车+甫*|Thanh gỗ đỡ thêm cho bánh xe (车): giúp đỡ.
野|dã|dã ngoại, hoang dã|里+予*|Ngoài làng (里) là đồng hoang.
抗|kháng|kháng cự, phản kháng|扌+亢*|Giơ tay (扌) lên chống lại.
峡|hạp||山+夹*|Hai ngọn núi (山) kẹp (夹) lại: hẻm núi.
谷|cốc|thâm sơn cùng cốc||Nước chảy ra từ miệng (口) khe núi: thung lũng.
兵|binh|binh lính, bộ binh|丘+八|Hai chân (八) đứng trên đồi (丘) canh gác: lính.
防|phòng|phòng thủ, đề phòng|阝+方*|Gò đất (阝) đắp bốn phương (方): phòng thủ.
御|ngự|phòng ngự|彳+卸*|Đi đường (彳) điều khiển xe ngựa: cai quản, chống giữ.
塔|tháp|tháp nước, bảo tháp|土+荅*|Đất (土) đắp cao từng tầng: tháp.
晶|tinh|kết tinh, thủy tinh|日+日+日|Ba mặt trời (日) cùng sáng: pha lê lấp lánh.
丛|tùng|tùng thư|从*+一|Hai người đi theo nhau (从) trên một (一) mặt đất: tụm lại.
暴|bạo|bạo lực, bạo chúa|日+共+氺|Mặt trời (日) cùng (共) nước lũ (氺) kéo đến: dữ dội.
君|quân|quân vương, quân tử|尹*+口|Tay cầm quyền, miệng (口) ra lệnh: vua.
宰|tể|chúa tể, tể tướng|宀+辛|Người cầm quyền trong nhà (宀): cai quản.
龙|long|long vương, hạ long||Hình con rồng uốn mình.
技|kỹ|kỹ thuật, kỹ năng|扌+支*|Bàn tay (扌) khéo léo: kỹ năng.
招|chiêu|chiêu thức, chiêu mộ|扌+召*|Đưa tay (扌) gọi (召) người đến: vẫy.
却|khước|khước từ|去*+卩|Đi (去) rồi lại quỳ (卩) xuống: lùi lại.
装|trang|trang bị, thời trang|壮*+衣|Mặc áo (衣) cho oai vệ (壮): trang phục, lắp đặt.
金|kim|kim loại, kim cương||Dưới mái che, hai hạt sáng nằm trong đất: vàng.
币|tệ|tiền tệ, ngoại tệ|丿+巾|Ngày xưa tấm vải (巾) cũng dùng làm tiền.
血|huyết|huyết áp, tâm huyết|丿+皿|Giọt máu (丿) rơi vào cái đĩa (皿).
量|lượng|số lượng, chất lượng|旦+里|Từ sáng (旦) đo đường bao nhiêu dặm (里): lượng.
伤|thương|thương tích, vết thương|亻+力|Người (亻) dùng sức (力) quá nên bị thương.
盾|thuẫn|mâu thuẫn|厂+十+目|Con mắt (目) nhìn ra từ sau tấm che: cái khiên.
术|thuật|kỹ thuật, phẫu thuật|木+丶|Thêm một chấm trên cái cây (木): khéo tay mới làm được.
击|kích|công kích, kích động||Cây gậy (丨) đập xuống cái hố (凵): đánh.
攻|công|tấn công, công kích|工*+攵|Tay cầm gậy (攵) ra sức (工): tấn công.
撤|triệt|triệt thoái|扌+育+攵|Bàn tay (扌) dọn đồ đi: rút bỏ.
退|thoái (thối)|thoái lui, rút thoái|辶+艮*|Bước chân (辶) lùi lại.
集|tập|tập hợp, tuyển tập|隹+木|Chim (隹) đậu đầy trên cây (木): tụ tập.
推|thôi (suy)|thôi thúc, suy luận|扌+隹*|Bàn tay (扌) đẩy con chim (隹) bay đi: đẩy.
守|thủ|phòng thủ, bảo thủ|宀+寸|Bàn tay (寸) giữ dưới mái nhà (宀): canh giữ.
团|đoàn|đoàn kết, đoàn thể|囗+才*|Người tài (才) quây lại thành vòng (囗): đoàn.
支|chi|chi viện, chi nhánh|十+又|Bàn tay (又) cầm cành cây (十): cành, chống đỡ.
援|viện|viện trợ, cứu viện|扌+爰*|Chìa tay (扌) ra kéo người khác: cứu giúp.
埋|mai|mai phục, mai táng|土+里|Cho vào trong (里) đất (土): chôn.
伏|phục|mai phục, khuất phục|亻+犬|Người (亻) nằm rạp như con chó (犬): mai phục.
抢|thưởng||扌+仓*|Thò tay (扌) vào kho (仓) lấy đồ: cướp.
败|bại|thất bại, chiến bại|贝*+攵|Của cải (贝) bị đập (攵) tan: thất bại.
滴|trích (đích)||氵+啇*|Nước (氵) rơi từng giọt.
杀|sát|sát hại, ám sát|㐅+木|Dấu chéo (㐅) chém lên cây (木): giết.
灭|diệt|tiêu diệt, hủy diệt|一+火|Đậy một tấm (一) lên lửa (火): dập tắt.
神|thần|thần thánh, tinh thần|礻+申*|Đứng trước bàn thờ (礻) để cầu thần.
稳|ổn|ổn định, yên ổn|禾+急*|Có lúa (禾) rồi thì hết gấp (急): yên ổn.
逆|nghịch|nghịch lý, phản nghịch|辶+屰*|Người lộn ngược mà đi (辶): ngược chiều.
排|bài|bài trừ, sắp bài|扌+非*|Dùng tay (扌) xếp hai bên (非) thành hàng.
匹|thất (sất)|thất phu|匚+儿|Tấm vải cuộn trong hộp (匚): một cuộn, một cặp xứng nhau.
配|phối|phối hợp, phân phối|酉+己|Chọn rượu (酉) hợp với mình (己): phối hợp.
组|tổ|tổ chức, tổ hợp|纟+且*|Các sợi (纟) kết lại với nhau: nhóm.
队|đội|đội ngũ, quân đội|阝+人|Nhiều người (人) đứng bên gò đất (阝): đội.
皮|bì|bì thư, biểu bì||Bàn tay lột tấm da: da.
肤|phu|bì phu|月+夫*|Lớp ngoài của thân thể (月): da.
铭|minh|khắc cốt minh tâm|钅+名*|Khắc tên (名) lên kim loại (钅).
青|thanh|thanh niên, thanh xuân|龶+月|Màu của cây non mọc dưới trăng (月): xanh.
铜|đồng|đồng thau|钅+同*|Kim loại (钅) cùng (同) màu với vàng: đồng.
铂|bạc||钅+白*|Kim loại (钅) màu trắng (白): bạch kim.
钻|toản (toàn)||钅+占*|Mũi kim loại (钅) chiếm (占) chỗ đi vào: khoan; kim cương.
强|cường|cường quốc, tăng cường|弓+虽*|Cây cung (弓) cứng thì người kéo phải mạnh.
胜|thắng|thắng lợi, chiến thắng|月+生*|Thân thể (月) đầy sức sống (生) thì thắng.
失|thất|thất bại, tổn thất||Vật tuột khỏi bàn tay: mất.
连|liên|liên tục, liên tiếp|车+辶|Xe (车) nối nhau đi (辶): liên tiếp.
投|đầu|đầu tư, đầu hàng|扌+殳|Tay (扌) ném cây gậy (殳): ném.
降|hàng (giáng)|đầu hàng, giáng cấp|阝+夅*|Bước chân đi xuống gò đất (阝): xuống, đầu hàng.
挂|quải||扌+圭*|Tay (扌) treo đồ lên: treo.
举|cử|cử động, tuyển cử|兴+扌|Nhiều bàn tay cùng nâng lên.
赞|tán|tán thành, tán dương|先+先+贝|Hai người giành nhau đi trước (先) tặng quà quý (贝): khen ngợi.
禁|cấm|cấm đoán, nghiêm cấm|林*+示|Khu rừng (林) có bảng báo (示): cấm vào.
惩|trừng|trừng phạt, trừng trị|征*+心|Đánh vào lòng (心) cho chừa: trừng phạt.
狂|cuồng|điên cuồng, cuồng phong|犭+王*|Con chó (犭) tưởng mình là vua (王): điên cuồng.
疾|tật|tật bệnh, khuyết tật|疒+矢|Trúng mũi tên (矢) thành bệnh (疒); tên bay thì nhanh.
治|trị|điều trị, chính trị|氵+台*|Trị thủy (氵) để yên dân: cai trị, chữa trị.
疗|liệu|trị liệu, y liệu|疒+了*|Bệnh (疒) đã hết (了): chữa bệnh.
扰|nhiễu|quấy nhiễu, phiền nhiễu|扌+尤*|Bàn tay (扌) cứ chọc vào: quấy rầy.
晕|vựng||日+军*|Nắng (日) làm đoàn quân (军) chóng mặt.
眩|huyễn||目+玄*|Mắt (目) nhìn thứ huyền ảo (玄): hoa mắt.
弱|nhược|nhược điểm, suy nhược||Hai cây cung mềm, dây rủ xuống: yếu.
闪|thiểm||门+人|Người (人) vụt qua cửa (门): lóe lên.
传|truyền (truyện)|truyền thống, truyện ký|亻+专*|Người (亻) này chuyển cho người kia: truyền.
剑|kiếm|kiếm hiệp, bảo kiếm|佥*+刂|Con dao (刂) dài, hai lưỡi: kiếm.
匕|chủy|||Hình cái thìa nhỏ nhọn: dao găm.
首|thủ|thủ đô, nguyên thủ|丷+丆+自|Hình cái đầu có tóc ở trên.
搏|bác||扌+尃*|Hai bàn tay (扌) vật nhau: đánh giáp lá cà.
拳|quyền|quyền anh, võ quyền|龹*+手|Bàn tay (手) cuộn lại: nắm đấm.
套|sáo|khách sáo|大+镸|Vật to (大) và dài (镸) trùm ra ngoài: vỏ bọc, bộ.
吸|hấp|hấp thụ, hô hấp|口+及*|Miệng (口) hút vào cho đến khi tới (及): hít.
之|chi|||Hình con đường ngoằn ngoèo nối hai vật: nghĩa là "của".
镰|liêm||钅+廉*|Kim loại (钅) cong để gặt lúa: lưỡi hái.
雷|lôi|địa lôi, lôi đài|雨+田|Mưa (雨) trên ruộng (田) kèm tiếng sấm.
鸣|minh|cộng minh|口+鸟|Cái miệng (口) của con chim (鸟): hót, kêu.
刃|nhận||刀+丶|Dấu chấm (丶) chỉ vào chỗ sắc của con dao (刀).
巨|cự|cự phách, cự ly||Hình cái thước thợ rất lớn: to lớn.
冕|miện|vương miện|冃+免*|Chiếc mũ (冃) của vua: vương miện.
陨|vẫn|vẫn thạch|阝+员*|Rơi từ trên gò cao (阝) xuống: rơi.
碎|toái||石+卒*|Đá (石) vỡ vụn, đến lúc hết (卒): mảnh vụn.
锤|chùy||钅+垂*|Cục kim loại (钅) nặng rủ xuống (垂): búa.
刀|đao|đao kiếm, đại đao||Hình con dao có lưỡi cong.
寒|hàn|hàn đới, cơ hàn|宀+冫|Trong nhà (宀) cũng có băng (冫): lạnh.
霜|sương|phong sương|雨+相*|Hơi nước như mưa (雨) đọng lại thành sương giá.
袭|tập|tập kích, không tập|龙*+衣|Con rồng (龙) khoác áo (衣) lặng lẽ đến đánh úp.
侵|xâm|xâm lược, xâm nhập|亻+彐+又|Người (亻) lấn từng chút vào đất khác: xâm chiếm.
速|tốc|tốc độ, cấp tốc|辶+束*|Buộc (束) gọn đồ rồi đi (辶) cho nhanh.
枪|thương|thương pháp|木+仓*|Cán gỗ (木) lấy ra từ kho (仓): cây thương, khẩu súng.
制|chế|chế tạo, chế độ|牛+巾+刂|Dùng dao (刂) cắt gọt cho thành vật: chế tạo.
裁|tài|trọng tài, chế tài|𢦏*+衣|Cắt vải may áo (衣): cắt, quyết định.
泣|khấp||氵+立*|Đứng (立) đó mà nước mắt (氵) rơi: khóc.
无|vô|vô hạn, vô địch||Giống chữ trời (天) nhưng chân cong đi mất: không còn.
尽|tận|vô tận, tận lực|尺+⺀|Đo hết thước (尺) chỉ còn vài chấm: cạn, hết.
宗|tông|tông sư, tổ tông|宀+示|Bàn thờ (示) dưới mái nhà (宀): tổ tông.
暗|ám|ám sát, u ám|日+音*|Mặt trời (日) tắt, chỉ còn nghe âm thanh (音): tối.
斧|phủ||父*+斤|Người cha (父) cầm rìu (斤) bổ củi.
破|phá|phá hoại, đột phá|石+皮*|Đá (石) đập rách cả lớp da (皮): phá vỡ.
军|quân|quân đội, quân sự|冖+车|Xe (车) có màn che (冖) ra trận: quân đội.
纯|thuần|đơn thuần, thuần khiết|纟+屯*|Sợi tơ (纟) chưa pha tạp: thuần khiết.
苍|thương|thương thiên|艹+仓*|Màu xanh thẫm của cỏ cây (艹).
穹|khung|thương khung|穴+弓*|Cong như cây cung (弓) trên cái hang (穴): vòm trời.
逐|trục|trục xuất, giác trục|辶+豕|Chạy (辶) đuổi theo con lợn (豕).
弓|cung|cung tên||Hình cây cung.
魔|ma|ma quỷ, ác ma|麻*+鬼|Con quỷ (鬼) làm người ta tê dại (麻).
云|vân|vân vũ, tinh vân||Lớp mây trôi trên bầu trời.
仁|nhân|nhân ái, nhân từ|亻+二|Hai (二) người (亻) đối xử tốt với nhau: nhân ái.
晓|hiểu|hiểu biết, thấu hiểu|日+尧*|Mặt trời (日) lên cao: rạng đông, sáng tỏ.
咒|chú|thần chú, niệm chú|口+口+几|Hai cái miệng (口) lẩm bẩm câu thần chú.
籍|tịch|thư tịch, quốc tịch|竹+耤*|Sổ sách làm từ thẻ tre (竹).
宝|bảo|bảo vật, bảo bối|宀+玉|Dưới mái nhà (宀) có ngọc (玉): của quý.
圣|thánh|thánh nhân, thần thánh|又+土|Bàn tay (又) nâng đất (土) tạo nên mọi thứ: bậc thánh.
棒|bổng||木+奉*|Hai tay dâng (奉) khúc gỗ (木): cây gậy.
族|tộc|dân tộc, gia tộc|方+矢|Cùng cầm tên (矢) dưới một lá cờ (方): gia tộc.
炽|sí||火+只*|Chỉ (只) còn lửa (火): nóng rực.
梦|mộng|mộng mơ, ác mộng|林+夕|Buổi tối (夕) lạc vào rừng (林): giấc mơ.
魇|yểm||厌*+鬼|Con ma (鬼) đè khi ngủ: ác mộng.
虚|hư|hư vô, khiêm hư|虍*+业|Chỉ có vằn hổ (虍), không có hổ: trống rỗng.
杖|trượng|thiền trượng|木+丈*|Khúc gỗ (木) dài một trượng (丈): cây gậy.
博|bác|bác học, uyên bác|十+尃*|Mười (十) lĩnh vực đều biết: uyên bác.
怒|nộ|phẫn nộ, nộ khí|奴*+心|Trái tim (心) của người nô lệ (奴) đầy giận dữ.
辉|huy|huy hoàng, quang huy|光+军*|Ánh sáng (光) trên áo giáp của quân đội (军): huy hoàng.
凝|ngưng|ngưng tụ, ngưng kết|冫+疑*|Nước thành băng (冫) nên đứng yên: đông lại.
痛|thống|thống khổ, đau thống thiết|疒+甬*|Bệnh (疒) đâm suốt người: đau.
苦|khổ|khổ sở, cực khổ|艹+古*|Cỏ (艹) già (古) thì đắng.
具|cụ|dụng cụ, công cụ||Hai tay bưng cái đồ đựng: dụng cụ.
巫|vu|vu thuật|工+人+人|Hai người (人) múa quanh cột (工) gọi thần: phù thủy.
预|dự|dự báo, dự đoán|予*+页|Cái đầu (页) nghĩ trước khi cho (予): trước.
贤|hiền|hiền triết, thánh hiền|〢+又+贝|Người tài quý như của cải (贝).
噬|phệ||口+筮*|Há miệng (口) ra mà cắn.
玛|mã|mã não|王+马*|Loại ngọc (王), đọc gần như 马: mã não.
瑙|não|mã não|王+㐫*|Loại ngọc (王) có vân: mã não.
布|bố|phân bố, tuyên bố|𠂇+巾|Bàn tay cầm tấm khăn (巾): vải.
甲|giáp|áo giáp, thiết giáp||Hình chiếc mai rùa: áo giáp.
披|phi||扌+皮*|Tay (扌) khoác tấm da (皮) lên vai.
腰|yêu||月+要*|Phần thân (月) quan trọng (要) ở giữa: eo.
隐|ẩn|ẩn nấp, bí ẩn|阝+急*|Chạy gấp (急) ra sau gò đất (阝) để trốn.
斗|đẩu (đấu)|chiến đấu, bắc đẩu||Hai hạt gạo bên cái đấu đong.
篷|bồng||竹+逢*|Khung tre (竹) che mưa gặp (逢) trên đường: mái che.
圆|viên|viên mãn, đoàn viên|囗+员*|Vòng khép kín (囗): tròn.
铠|khải|khải giáp|钅+岂*|Áo bằng kim loại (钅): giáp.
反|phản|phản đối, phản bội|厂+又|Bàn tay (又) lật ngược tảng đá (厂): ngược lại.
莲|liên|liên hoa|艹+连*|Loài cây (艹) mọc liền nhau (连) trên ao: sen.
霸|bá|bá chủ, bá vương|雨+革+月|Mưa (雨), da thuộc (革), trăng (月) đều chiếm: bá chủ.
冲|xung|xung phong, xung kích|冫+中*|Lao thẳng vào giữa (中) băng giá (冫): xông lên.
祥|tường|cát tường|礻+羊*|Dâng cừu (羊) lên thần (礻) để được tốt lành.
征|chinh (trưng)|chinh phục, đặc trưng|彳+正*|Đi (彳) thẳng (正) tới nơi xa: viễn chinh.
兆|triệu|triệu chứng, điềm triệu||Hình vết nứt trên mai rùa khi bói: điềm báo.
死|tử|tử vong, sinh tử|歹+匕|Xương tàn (歹) bên người ngã xuống (匕): chết.
痕|ngân|ngân tích|疒+艮*|Vết thương (疒) để lại sẹo.
握|ác||扌+屋*|Bàn tay (扌) khép lại như ngôi nhà (屋): nắm.
庇|tí||广+比*|Mái hiên (广) che cho người: che chở.
烈|liệt|mãnh liệt, kịch liệt|列*+灬|Lửa (灬) cháy thành hàng (列): dữ dội.
靴|ngoa||革+化*|Da thuộc (革) biến hóa (化) thành đôi ủng.
忍|nhẫn|nhẫn nại, tàn nhẫn|刃*+心|Lưỡi dao (刃) kề trái tim (心) vẫn chịu được: nhẫn.
抵|để|để kháng|扌+氐*|Giơ tay (扌) chống lại: chống đỡ.
秘|bí|bí mật, thần bí|禾+必*|Lúa (禾) quý thì nhất định (必) phải giấu kín.
狩|thú||犭+守*|Dắt chó (犭) đi canh (守) thú: săn bắn.
猎|liệp||犭+昔*|Chó (犭) săn đuổi con mồi như ngày xưa (昔).
宽|khoan|khoan dung, khoan hồng|宀+艹+见|Dưới mái nhà (宀) nhìn thấy (见) cả bãi cỏ (艹): rộng.
弯|loan||亦*+弓|Cũng (亦) cong như cây cung (弓).
巡|tuần|tuần tra, tuần hành|巛*+辶|Đi (辶) vòng theo dòng sông: tuần tra.
追|truy|truy đuổi, truy kích|辶+𠂤*|Bước chân (辶) bám theo phía sau: đuổi.
锋|phong|tiên phong, xung phong|钅+夆*|Chỗ sắc nhất của kim loại (钅): mũi nhọn.
符|phù|phù hiệu, phù hợp|竹+付*|Thẻ tre (竹) giao (付) cho nhau làm tin: ký hiệu, bùa.
贪|tham|tham lam, tham ô|今*+贝|Bây giờ (今) chỉ muốn tiền (贝): tham.
婪|lam|tham lam|林*+女|Muốn nhiều như cây trong rừng (林): tham.
暮|mộ||莫*+日|Mặt trời (日) không còn (莫): chiều tối.
流|lưu|lưu thông, lưu hành|氵+㐬*|Nước (氵) chảy thành dòng.
荆|kinh|kinh kha|艹+刑*|Loài cây (艹) gai dùng làm roi phạt (刑): bụi gai.
棘|cức||朿+朿|Hai cây gai (朿) mọc cạnh nhau: gai góc.
永|vĩnh|vĩnh viễn, vĩnh cửu||Dòng nước chảy mãi: vĩnh viễn.
原|nguyên|nguyên bản, thảo nguyên|厂+白+小|Dòng suối chảy ra từ vách đá (厂): nguồn, vốn có.
遗|di|di sản, di tích|贵*+辶|Đi (辶) mà bỏ lại vật quý (贵): để lại.
珠|châu|châu báu, trân châu|王+朱*|Viên ngọc (王) tròn đẹp: ngọc trai.
魂|hồn|linh hồn, hồn phách|云*+鬼|Hồn ma (鬼) bay như mây (云): linh hồn.
凛|lẫm|lẫm liệt|冫+禀*|Băng (冫) buốt: rét căm.
渊|uyên|uyên bác, uyên thâm||Nước (氵) xoáy giữa hai bờ: vực sâu.
灵|linh|linh hồn, linh hoạt|彐+火|Bàn tay (彐) hơ trên lửa (火) để gọi linh hồn.
木|mộc|thảo mộc, mộc mạc||Hình cái cây có cành và rễ.
迅|tấn|tấn tốc|辶+卂*|Bước đi (辶) như bay: nhanh.
捷|tiệp|mẫn tiệp|扌+疌*|Tay (扌) làm nhanh: nhanh nhẹn.
矛|mâu|mâu thuẫn||Hình cây giáo dài.
茧|kiển||艹+虫|Con tằm (虫) nằm dưới lớp tơ như cỏ (艹): cái kén.
旭|húc||九+日|Mặt trời (日) vừa mọc, tia nắng như số chín (九).
光|quang|ánh quang, quang minh|⺌+兀|Ánh lửa tỏa ra trên đầu người: ánh sáng.
救|cứu|cứu trợ, cứu viện|求*+攵|Nghe cầu xin (求) thì ra tay (攵): cứu.
赎|thục|thục tội|贝+卖*|Dùng tiền (贝) mua lại thứ đã bán (卖): chuộc.
奔|bôn|bôn ba, bôn tẩu|大+卉|Người (大) chạy băng qua cỏ (卉).
狼|lang|sài lang|犭+良*|Giống con chó (犭) tốt (良) mà không phải: sói.
形|hình|hình dáng, hình thức|开+彡|Nét vẽ (彡) tạo nên hình dáng.
昭|chiêu||日+召*|Mặt trời (日) được gọi (召) lên: sáng tỏ.
残|tàn|tàn phá, tàn nhẫn|歹+戋*|Xương (歹) còn lại sau trận đánh: tàn dư.
精|tinh|tinh hoa, tinh thần|米+青*|Hạt gạo (米) ngon nhất, trong xanh (青): tinh hoa.
钢|cương|cương thiết|钅+冈*|Kim loại (钅) cứng như sườn núi (冈): thép.
镜|kính|kính mắt, hiển vi kính|钅+竟*|Ngày xưa gương làm bằng kim loại (钅) mài bóng.
幽|u|u ám, u tối|山+幺+幺|Sợi tơ (幺) trong núi (山), khó nhìn thấy: u tối.
袖|tụ|lãnh tụ|衤+由*|Phần áo (衤) mà từ (由) đó bàn tay thò ra: tay áo.
箭|tiễn|cung tiễn|竹+前*|Cây trúc (竹) bay về phía trước (前): mũi tên.
衡|hành|cân bằng, quyền hành||Con cá (鱼) treo trên cân giữa đường đi: cân bằng.
廉|liêm|liêm khiết, thanh liêm|广+兼*|Nhà (广) đơn sơ mà giữ mình: liêm khiết, rẻ.
颇|pha|thiên pha|皮*+页|Cái đầu (页) nghiêng sang một bên: lệch, khá là.
乔|kiều||夭+丌|Người đứng trên cà kheo: cao.
赵|triệu|họ Triệu|走+㐅|Bước đi (走) và dấu chéo: họ Triệu.
墨|mặc|mặc thủy|黑*+土|Đất (土) màu đen (黑): mực.
妲|đát|Đát Kỷ|女+旦*|Người phụ nữ (女) tên Đát Kỷ.
嬴|doanh|Doanh Chính||Chữ họ cổ, có người phụ nữ (女) ở dưới: họ Doanh.
政|chính (chánh)|chính trị, hành chính|正*+攵|Dùng tay (攵) làm cho ngay thẳng (正): chính trị.
孙|tôn|tử tôn, họ Tôn|子+小|Đứa con (子) nhỏ (小) hơn nữa: cháu.
尚|thượng|cao thượng||Ngôi nhà nhỏ có khói bay lên cao: chuộng, còn.
鲁|lỗ|thô lỗ, Lỗ Ban|鱼+日|Con cá (鱼) phơi nắng (日): nước Lỗ.
庄|trang|trang nghiêm, thôn trang|广+土|Nhà (广) dựng trên đất (土): thôn trang.
刘|lưu|họ Lưu|文+刂|Văn (文) và đao (刂) đều giỏi: họ Lưu.
禅|thiền (thiện)|thiền định, tọa thiền|礻+单*|Ngồi một mình (单) trước bàn thờ (礻): thiền.
渐|tiệm|tiệm cận|氵+斩*|Nước (氵) bào mòn từng chút: dần dần.
轲|kha|Kinh Kha|车+可*|Một loại xe (车) thời xưa, nay dùng trong tên người.
艳|diễm|diễm lệ, kiều diễm|丰+色|Màu sắc (色) phong phú (丰): diễm lệ.
膑|tẫn (tân)|Tôn Tẫn|月+宾*|Một phần của chân người (月): xương bánh chè.
扁|biển||户+冊|Thẻ tre treo trên cửa (户): dẹt.
鹊|thước|ô thước|昔*+鸟|Loài chim (鸟) báo tin vui trong truyện xưa (昔): chim khách.
悟|ngộ|giác ngộ, tỉnh ngộ|忄+吾*|Trong lòng (忄) tự ta (吾) hiểu ra: ngộ.
芈|mị|||Hình con cừu đang kêu: họ Mị.
吕|lã (lữ)|họ Lã|口+口|Hai cái miệng (口) chồng lên nhau: họ Lã.
瑜|du|du già|王+俞*|Loại ngọc (王) đẹp.
侯|hầu|hầu tước, chư hầu|亻+矢|Người (亻) bắn tên (矢) giỏi được phong tước: hầu.
惇|đôn||忄+享*|Tấm lòng (忄) thật thà: đôn hậu.
甄|chân||垔*+瓦|Thợ gốm (瓦) chọn đồ tốt: phân biệt.
姬|cơ|ca cơ|女+𦣞*|Người phụ nữ (女) xinh đẹp trong cung.
曹|tào|họ Tào|曲+日|Ngày xưa là tên một chức quan: họ Tào.
操|thao (tháo)|thao tác, thể thao|扌+喿*|Bàn tay (扌) điều khiển mọi thứ: thao tác.
韦|vi|họ Vi||Hình bàn chân đi quanh tấm da: da thuộc, họ Vi.
宫|cung|cung điện, hoàng cung|宀+吕|Mái nhà (宀) che nhiều gian phòng (吕): cung điện.
武|vũ (võ)|vũ khí, võ thuật|止+弋|Cầm giáo bước đi (止): việc quân.
藏|tàng (tạng)|bảo tàng, Tây Tạng|艹+臧*|Giấu đồ dưới đám cỏ (艹): cất giấu.
波|ba|phong ba, ba động|氵+皮*|Lớp da (皮) của nước (氵) gợn lên: sóng.
狄|địch|họ Địch|犭+火|Con chó (犭) bên đống lửa (火): họ Địch.
杰|kiệt|hào kiệt, kiệt xuất|木+灬|Cây (木) đứng vững trên lửa (灬): kiệt xuất.
达|đạt|đạt được, phát đạt|大*+辶|Bước lớn (大) mà đi (辶) thì tới nơi: đạt.
摩|ma|ma sát|麻*+手|Bàn tay (手) xoa đi xoa lại: cọ xát.
项|hạng|hạng mục, họ Hạng|工*+页|Phần đỡ cái đầu (页): gáy; hạng mục.
则|tắc|quy tắc, nguyên tắc|贝+刂|Dùng dao (刂) khắc luật lên vật quý (贝): quy tắc.
貂|điêu||豸+召*|Con thú (豸) có bộ lông quý: con chồn.
蝉|thiền (thuyền)||虫+单*|Con côn trùng (虫) kêu đơn điệu (单): ve sầu.
琪|kỳ||王+其*|Loại ngọc (王) ấy (其): ngọc đẹp.
拉|lạp||扌+立*|Đứng (立) vững, dùng tay (扌) kéo.
程|trình|trình độ, chương trình|禾+呈*|Đo lúa (禾) theo từng bước: quá trình.
咬|giảo||口+交*|Hai hàm trong miệng (口) giao nhau (交): cắn.
露|lộ|bộc lộ, tiết lộ|雨+路*|Hạt nước như mưa (雨) trên đường (路): sương.
娜|na||女+那*|Cô gái (女) kia (那) thật duyên dáng.
姜|khương|họ Khương|羊*+女|Người phụ nữ (女) bên đàn cừu (羊): họ Khương.
邦|bang|liên bang, lân bang|丰*+阝|Vùng đất trù phú (丰) có thành (阝): quốc gia.
兰|lan|hoa lan, mộc lan|丷+三|Bông hoa hai cánh trên ba lá: hoa lan.
陵|lăng|lăng mộ, lăng tẩm|阝+夌*|Gò đất (阝) cao lớn: lăng mộ.
良|lương|lương tâm, lương thiện||Lương thực được chọn kỹ: tốt lành.
橘|quất|cây quất|木+矞*|Loài cây (木) cho quả quýt.
瑟|sắt|cầm sắt|玨+必*|Như ngọc (玨) chạm nhau thành tiếng: cây đàn cổ.
羿|nghệ|Hậu Nghệ|羽+廾|Hai tay (廾) cầm mũi tên có lông (羽): Hậu Nghệ bắn mặt trời.
芳|phương|phương danh|艹+方*|Hoa cỏ (艹) thơm khắp bốn phương (方).
虞|ngu|họ Ngu|虍+吴*|Con thú vằn như hổ (虍) trong truyện cổ: họ Ngu.
馗|quỳ|Chung Quỳ|九+首|Chín (九) cái đầu (首) cũng phải sợ: Chung Quỳ bắt ma.
杨|dương|dương liễu, họ Dương|木+昜*|Loài cây (木) ưa nắng: cây dương.
戬|tiễn|Dương Tiễn|晋*+戈|Cầm cây giáo (戈) diệt giặc: tên Dương Tiễn.
雅|nhã|nhã nhặn, tao nhã|牙*+隹|Con chim (隹) có dáng thanh nhã.
蔡|thái (sái)|họ Thái|艹+祭*|Có cỏ (艹) bên lễ tế (祭): họ Thái.
乙|ất|giáp ất||Nét cong như mầm cây: thứ hai, sau Giáp.
吒|tra|Na Tra|口+乇*|Cái miệng (口) hét lên: tên Na Tra.
诸|chư|chư vị, chư hầu|讠+者*|Nói (讠) với mọi người (者): các.
葛|cát|Gia Cát|艹+曷*|Loài cây leo (艹) cho sợi dệt vải: cây sắn dây.
忠|trung|trung thành, trung thực|中*+心|Trái tim (心) luôn đặt ở giữa (中), không nghiêng: trung thành.
皇|hoàng|hoàng đế, hoàng cung|白+王|Vị vua (王) đội vương miện sáng (白): hoàng đế.
将|tướng (tương)|tướng quân, tương lai|丬+夕+寸|Bàn tay (寸) điều binh: vị tướng.
莫|mạc|mạc danh|艹+日+大|Mặt trời (日) lặn vào đám cỏ (艹): không còn nữa.
邪|tà|tà ác, gian tà|牙*+阝|Nhe răng (牙) bên thành (阝): gian tà.
鬼|quỷ|ma quỷ, quỷ quái||Hình người có cái đầu lạ: con ma.
约|ước|hẹn ước, hiệp ước|纟+勺*|Buộc sợi chỉ (纟) làm tin: hẹn ước.
玄|huyền|huyền bí, huyền ảo|亠+幺|Sợi tơ (幺) treo lơ lửng (亠), nhìn không rõ: huyền bí.
策|sách|chính sách, đối sách|竹+朿*|Viết kế sách lên thẻ tre (竹).
苏|tô|họ Tô, Tô Châu|艹+办*|Loài cỏ (艹) giúp người khỏe lại: hồi tỉnh.
娲|oa|Nữ Oa|女+呙*|Nữ thần (女) nặn ra loài người: Nữ Oa.
玉|ngọc|bảo ngọc, ngọc thạch|王+丶|Vua (王) đeo một viên ngọc (丶).
裴|bùi|họ Bùi|非*+衣|Chiếc áo (衣) dài thướt tha: họ Bùi.
擒|cầm|cầm nã|扌+禽*|Tay (扌) bắt con chim (禽): bắt giữ.
虎|hổ|mãnh hổ, hổ phách|虍+几|Da vằn (虍) và chân: con hổ.
弈|dịch||亦*+廾|Hai tay (廾) đặt quân cờ: đánh cờ.
莱|lai||艹+来*|Loài cỏ (艹) tự đến (来) mọc đầy vườn.
懿|ý||壹+次+心|Trái tim (心) luôn một (壹) lòng: đức tốt.
伽|già|già lam|亻+加*|Chữ dùng để ghi âm tiếng nước ngoài.
沈|thẩm (trầm)|họ Thẩm|氵+冘*|Chữ có nước (氵), nay là họ Thẩm.
溪|khê|khê cốc|氵+奚*|Dòng nước (氵) nhỏ: khe suối.
官|quan|quan chức, sĩ quan|宀+㠯|Người làm việc dưới mái nhà (宀) công: quan.
婉|uyển|uyển chuyển|女+宛*|Người phụ nữ (女) dịu dàng: uyển chuyển.
嫦|thường (hằng)|Hằng Nga|女+常*|Người phụ nữ (女) mãi mãi (常) ở cung trăng: Hằng Nga.
娥|nga|Hằng Nga, tố nga|女+我*|Người con gái (女) đẹp: tố nga.
猪|trư|Trư Bát Giới|犭+者*|Con vật (犭) nuôi trong nhà: con lợn.
戒|giới|giới luật, cảnh giới|戈+廾|Hai tay (廾) cầm giáo (戈) canh chừng: đề phòng.
古|cổ|cổ đại, cổ điển|十+口|Chuyện kể qua mười (十) cái miệng (口): cổ xưa.
瑶|dao|dao trì|王+䍃*|Loại ngọc (王) quý của tiên.
曜|diệu||日+翟*|Mặt trời (日) rực rỡ như lông chim trĩ.
施|thi|thi hành, thực thi|方+也|Giương cờ (方) ra lệnh: thi hành.
蒙|mông|Mông Cổ|艹+冖+豕|Cỏ (艹) phủ (冖) lên con lợn (豕): che phủ.
犽|nha||犭+牙*|Con thú (犭) nhe răng (牙): dùng trong tên.
恬|điềm|điềm đạm, điềm tĩnh|忄+舌|Lòng (忄) nếm được vị ngọt (舌): bình thản.
洛|lạc|Lạc Dương|氵+各*|Tên một con sông (氵).
澜|lan|ba lan|氵+阑*|Nước (氵) dâng cao: sóng lớn.
震|chấn|địa chấn, chấn động|雨+辰*|Sấm trong mưa (雨) làm rung chuyển.
艾|ngải|ngải cứu|艹+乂*|Loài cỏ (艹) dùng chữa bệnh: ngải cứu.
琳|lâm||王+林*|Ngọc (王) nhiều như rừng (林).
缨|anh||纟+婴*|Dải tua làm bằng sợi (纟).
暃|phỉ (phi)||日+非*|Mặt trời (日) không (非) sáng như thường: dùng trong tên.
桑|tang|tang thương|又+又+木|Nhiều bàn tay (又) hái lá trên cây (木): cây dâu.
启|khải|khải thị, khởi khải|户+口|Mở cửa (户) cất tiếng (口): khởi đầu.
戈|qua|can qua||Hình cây giáo có lưỡi ngang.
娅|á||女+亚*|Chữ có người phụ nữ (女), hay dùng trong tên.
怀|hoài|hoài nghi, hoài bão|忄+不|Trong lòng (忄) không (不) quên: ôm ấp, nhớ.
奥|áo|áo bí||Góc sâu trong nhà, khó thấy: sâu xa.
莉|lị|mạt lị (hoa nhài)|艹+利*|Loài hoa (艹) thơm: hoa nhài.
诺|nặc (lạc)|hứa nặc|讠+若*|Lời nói (讠) đồng ý: hứa.
敖|ngao|||Người đi chơi ra ngoài: họ Ngao.
命|mệnh (mạng)|vận mệnh, sinh mệnh|亼+叩|Người trên ra lệnh, người dưới cúi đầu: mệnh lệnh, số mệnh.
缘|duyên|duyên phận, nhân duyên|纟+彖*|Sợi chỉ (纟) nối hai người: duyên.
权|quyền|quyền lực, nhân quyền|木+又|Bàn tay (又) nắm gậy gỗ (木): quyền lực.
蚩|xi|Xi Vưu|屮+一+虫|Có con sâu (虫) ở dưới: ngu dốt; tên Xi Vưu.
奼|xá||女+宅*|Cô gái (女) trẻ đẹp trong nhà (宅).
禹|vũ|Đại Vũ||Hình con vật bò: tên vua Vũ trị thủy.
卢|lư|họ Lư|卜+尸|Ngày xưa là cái lò, cái đồ đựng: họ Lư.
维|duy|duy trì, tư duy|纟+隹*|Sợi dây (纟) giữ con chim (隹): duy trì.
贝|bối|bảo bối||Hình vỏ sò, ngày xưa dùng làm tiền.
绯|phi||纟+非*|Lụa (纟) màu đỏ tươi.
泪|lệ|lệ rơi, huyết lệ|氵+目|Nước (氵) chảy từ mắt (目): nước mắt.
葵|quỳ|hướng dương quỳ|艹+癸*|Loài hoa (艹) quay theo mặt trời: hướng dương.
芬|phân||艹+分*|Mùi hoa cỏ (艹) tỏa (分) ra: thơm.
妮|ni||女+尼*|Cô bé (女): dùng trong tên.
索|sách (tác)|sưu sách|十+冖+糸|Sợi tơ (糸) bện lại: dây thừng.
鹤|hạc|chim hạc, bạch hạc|隺*+鸟|Loài chim (鸟) bay cao, sống lâu: hạc.
石|thạch|thạch anh, hóa thạch|丆+口|Hòn đá (口) nằm dưới vách núi.
厅|sảnh|đại sảnh|厂+丁*|Gian nhà (厂) rộng để tiếp khách: sảnh.
背|bối||北*+月|Phần thân (月) quay về hướng bắc (北): lưng.
任|nhiệm|nhiệm vụ, trách nhiệm|亻+壬*|Người (亻) gánh việc trên vai: nhiệm vụ.
频|tần|tần số|步+页|Bước (步) qua lại, đầu (页) cứ gật: nhiều lần.
榜|bảng|bảng vàng|木+旁*|Tấm gỗ (木) dựng bên (旁) đường ghi tên: bảng.
框|khuông||木+匡*|Khung bằng gỗ (木).
昵|nật||日+尼*|Gặp nhau mỗi ngày (日) nên thân: thân mật.
称|xưng (xứng)|xưng hô, đối xứng|禾+尔*|Cân lúa (禾) rồi nói ra số: cân, gọi tên.
改|cải|cải tạo, cải cách|己*+攵|Cầm roi (攵) tự sửa mình (己): thay đổi.
验|nghiệm|kinh nghiệm, thí nghiệm|马+佥*|Xem con ngựa (马) tốt hay không: kiểm tra.
倍|bội|bội số|亻+咅*|Một người (亻) hóa thành hai: gấp bội.
券|khoán|chứng khoán|龹*+刀|Dùng dao (刀) khắc dấu làm bằng: phiếu.
充|sung|bổ sung, sung túc||Đứa trẻ lớn lên đầy đặn: đầy.
值|trị|giá trị|亻+直*|Người (亻) ngay thẳng (直) thì đáng giá.
购|cấu||贝+勾*|Dùng tiền (贝) móc (勾) hàng về: mua.
赠|tặng|tặng phẩm, hiến tặng|贝+曾*|Đưa của quý (贝) cho người khác: tặng.
兑|đoái||丷+口+儿|Người (儿) mở miệng (口) vui vẻ khi đổi được hàng: đổi.
抽|trừu|trừu tượng|扌+由*|Tay (扌) rút từ (由) bên trong ra: rút.
奖|tưởng (thưởng)|giải thưởng|丬+夕+大|Trao cho người giỏi vật lớn (大): giải thưởng.
励|lệ|khích lệ|厉*+力|Nghiêm khắc (厉) để thêm sức (力): khích lệ.
领|lãnh (lĩnh)|lãnh đạo, bản lĩnh|令*+页|Cái đầu (页) ra lệnh (令): dẫn dắt, cổ áo.
取|thủ|thủ tiêu, tiến thủ|耳+又|Bàn tay (又) cầm lấy cái tai (耳): lấy.
签|thiêm||竹+佥*|Thẻ tre (竹) ghi chữ: ký tên, thẻ.
令|lệnh|mệnh lệnh, pháp lệnh||Người trên cao ban lệnh xuống.
限|hạn|giới hạn, hạn chế|阝+艮*|Gò đất (阝) chặn lại: giới hạn.
熟|thục|thành thục, thuần thục|孰*+灬|Lửa (灬) nấu cho chín: chín, quen thuộc.
度|độ|nhiệt độ, mức độ|广+廿+又|Bàn tay (又) đo đạc dưới mái nhà (广): mức độ.
誉|dự|danh dự, vinh dự|兴+言|Nhiều lời nói (言) nâng (兴) lên: danh tiếng.
亲|thân|thân mật, song thân|立+木|Đứng (立) trên cây (木) ngóng người nhà: người thân.
密|mật|bí mật, mật thiết|宓*+山|Giấu trong núi (山) sâu: bí mật.
徒|đồ|môn đồ, tín đồ|彳+走|Đi bộ (走) theo thầy trên đường (彳): học trò.
恋|luyến|lưu luyến, quyến luyến|亦*+心|Trái tim (心) cũng (亦) hướng về: yêu.
闺|khuê|khuê phòng, khuê các|门+圭*|Cánh cửa (门) nhỏ vào phòng con gái: khuê phòng.
蜜|mật|mật ong|宓*+虫|Thứ ngọt do con ong (虫) làm: mật.
粉|phấn|phấn hoa|米+分*|Gạo (米) chia (分) thật nhỏ: bột.
丝|ti (tơ)|||Hai sợi tơ đặt cạnh nhau.
巅|điên||山+颠*|Chỗ cao nhất của ngọn núi (山): đỉnh.
峰|phong|cao phong|山+夆*|Chỗ nhọn của ngọn núi (山): đỉnh núi.
娱|ngu||女+吴*|Người phụ nữ (女) ca hát: giải trí.
模|mô|mô hình, quy mô|木+莫*|Khuôn làm bằng gỗ (木): mẫu.
式|thức|hình thức, công thức|弋*+工|Người thợ (工) làm theo mẫu: kiểu cách.
训|huấn|huấn luyện, giáo huấn|讠+川*|Lời nói (讠) tuôn như sông (川): dạy bảo.
营|doanh|doanh trại, kinh doanh|艹+冖+吕|Nhiều gian lều (吕) có mái cỏ (艹): doanh trại.
邀|yêu||敫*+辶|Đi (辶) đến tận nơi để mời.
观|quan|quan sát, tham quan|又+见|Nhìn (见) đi nhìn lại (又): quan sát.
播|bá|truyền bá, quảng bá|扌+番*|Tay (扌) gieo hạt khắp nơi: truyền ra.
荐|tiến|tiến cử|艹+存|Trải cỏ (艹) dâng đồ ngon còn giữ (存): tiến cử.
版|bản|xuất bản, phiên bản|片+反*|Tấm gỗ (片) khắc chữ ngược (反): bản in.
设|thiết|thiết kế, kiến thiết|讠+殳|Dùng lời (讠) và tay cầm gậy (殳) chỉ đạo: bày ra, thiết lập.
置|trí|bố trí, vị trí|罒+直*|Giăng lưới (罒) cho thẳng (直): đặt.
基|cơ|cơ sở, cơ bản|其*+土|Phần đất (土) bên dưới: nền móng.
础|sở|cơ sở|石+出*|Hòn đá (石) lộ ra (出) dưới chân cột: nền tảng.
质|chất|chất lượng, bản chất|斤*+贝|Thử xem của cải (贝) có tốt không: chất lượng.
帧|tránh||巾+贞*|Một tấm vải (巾) vẽ tranh: khung hình.
率|suất (soái)|hiệu suất, tỷ suất|亠+幺+十|Sợi dây (幺) kéo mọi thứ theo: dẫn đầu, tỷ lệ.
辨|biện|biện biệt|辛+丶+丿+辛|Đặt giữa hai bên (辛) để phân rõ: phân biệt.
效|hiệu|hiệu quả, hữu hiệu|交*+攵|Cầm roi (攵) đốc thúc nên có kết quả: hiệu quả.
麦|mạch|lúa mạch|龶+夂|Cây lúa trên, rễ dài (夂) ở dưới: lúa mạch.
敏|mẫn|mẫn cảm, minh mẫn|每*+攵|Lần nào (每) tay (攵) cũng nhanh: nhạy bén.
按|án||扌+安*|Đặt tay (扌) cho yên (安): ấn.
键|kiện||钅+建*|Miếng kim loại (钅) để khóa cửa: chốt, phím.
摇|dao|dao động|扌+䍃*|Tay (扌) lắc qua lắc lại.
杆|can||木+干*|Khúc gỗ (木) thẳng: cái sào.
局|cục|kết cục, bố cục|尸+口|Người khom trong chỗ hẹp: cục, thế cờ.
义|nghĩa|ý nghĩa, chính nghĩa|丶+㐅|Điều đúng thì đánh dấu: chính nghĩa.
轮|luân|luân hồi, pháp luân|车+仑*|Bộ phận của xe (车) lăn được: bánh xe.
普|phổ|phổ thông, phổ biến|並+日|Mặt trời (日) chiếu đều mọi nơi: phổ biến.
补|bổ|bổ sung, tu bổ|衤+卜*|Chiếc áo (衤) được vá lại: bổ sung.
锁|tỏa|phong tỏa|钅+贝|Dùng kim loại (钅) giữ tiền của (贝): ổ khóa.
标|tiêu|mục tiêu, tiêu chuẩn|木+示|Tấm gỗ (木) chỉ (示) cho người ta thấy: dấu hiệu.
闭|bế|bế mạc, bế tắc|门+才|Cửa (门) cài thanh chắn (才): đóng.
显|hiển|hiển thị, hiển nhiên|日+业|Dưới mặt trời (日) mọi thứ hiện ra: hiển lộ.
示|thị|biểu thị, chỉ thị||Hình bàn thờ nơi thần báo điềm: chỉ cho thấy.
默|mặc|trầm mặc, mặc định|黑+犬|Con chó (犬) trong bóng tối (黑) không sủa: im lặng.
保|bảo|bảo vệ, bảo tồn|亻+呆*|Người (亻) cõng đứa trẻ (呆): bảo vệ.
存|tồn|tồn tại, bảo tồn|才*+子|Giữ gìn đứa con (子): tồn tại, cất giữ.
恢|khôi|khôi phục|忄+灰*|Lòng (忄) từ tro tàn (灰) cháy lại: khôi phục.
确|xác|chính xác, xác định|石+角*|Cứng như đá (石) như sừng (角): chắc chắn.
消|tiêu|tiêu diệt, tiêu hóa|氵+肖*|Nước (氵) bốc hơi dần: tan biến.
返|phản||辶+反*|Đi (辶) ngược lại (反): quay về.
络|lạc|liên lạc, mạch lạc|纟+各*|Sợi dây (纟) nối các (各) nơi: mạng lưới.
延|diên|diên trì|廴+丿+止|Bước chân dài (廴) cứ kéo mãi: kéo dài.
省|tỉnh|tỉnh lỵ|少+目|Nhìn (目) bớt (少) lại: tiết kiệm; tỉnh.
载|tải (tái)|vận tải, đăng tải|𢦏*+车|Chất đồ lên xe (车): chở.
资|tư|tư bản, tư liệu|次*+贝|Của cải (贝) để dùng dần: tài nguyên.
源|nguyên|tài nguyên, nguồn gốc|氵+原*|Nơi nước (氵) bắt đầu (原): nguồn.
缓|hoãn|trì hoãn, hòa hoãn|纟+爰*|Nới sợi dây (纟) ra: thong thả.
账|trướng||贝+长*|Ghi tiền (贝) thành danh sách dài (长): sổ sách.
登|đăng|đăng ký, đăng nhập|癶+豆|Hai chân (癶) bước lên cao: leo.
录|lục|ghi lục, kỷ lục|彐+氺|Tay (彐) ghi lại từng giọt (氺): ghi chép.
私|tư|riêng tư, tư nhân|禾+厶*|Lúa (禾) của riêng mình (厶): riêng tư.
屏|bình|bình phong|尸+并*|Tấm che ngăn thân người (尸): màn chắn.
蔽|tế|che tế|艹+敝*|Cỏ (艹) che kín: che phủ.
证|chứng|chứng minh, chứng cứ|讠+正*|Lời nói (讠) đúng (正): bằng chứng.
勇|dũng|dũng cảm|甬*+力|Sức lực (力) dâng trào: dũng cảm.
爆|bộc (bạo)|bộc phát|火+暴*|Lửa (火) bùng lên dữ dội (暴): nổ.
裂|liệt|phân liệt|列*+衣|Chiếc áo (衣) bị rách thành hàng (列).
撞|tràng||扌+童*|Tay (扌) đẩy trúng đứa trẻ (童): va.
熔|dung|dung nham|火+容*|Lửa (火) làm vật trong đồ đựng (容) chảy ra: nấu chảy.
岩|nham|nham thạch|山+石|Đá (石) trên núi (山): nham thạch.
崩|băng|băng hoại|山+朋*|Ngọn núi (山) tách đôi (朋) đổ xuống: sụp.
愈|dũ||俞*+心|Lòng (心) nhẹ dần: khỏi bệnh; càng.
微|vi|vi mô, tinh vi|彳+山+攵|Bước (彳) khẽ quanh núi (山), không ai thấy: nhỏ bé.
绽|trán||纟+定*|Đường chỉ (纟) bung ra như hoa nở.
华|hoa|Trung Hoa, hoa lệ|化*+十|Biến hóa (化) gấp mười (十): lộng lẫy.
缭|liêu||纟+尞*|Sợi chỉ (纟) quấn vòng vòng: vấn vít.
乱|loạn|hỗn loạn|舌+乚|Cái lưỡi (舌) nói linh tinh: lộn xộn.
惊|kinh|kinh ngạc, kinh động|忄+京*|Trái tim (忄) giật mình khi vào kinh thành (京).
翔|tường|phi tường|羊*+羽|Dang đôi cánh (羽) bay lượn.
兼|kiêm|kiêm nhiệm||Một tay cầm hai bó lúa: kiêm, cùng lúc.
漫|mạn|lãng mạn|氵+曼*|Nước (氵) tràn khắp nơi: lan man.
炮|pháo|đại pháo, pháo binh|火+包*|Lửa (火) được bọc (包) trong nòng: đại pháo.
规|quy|quy định, nội quy|夫+见|Người lớn (夫) nhìn (见) theo để làm: quy tắc.
偶|ngẫu|ngẫu nhiên, ngẫu tượng|亻+禺*|Hình nộm giống người (亻): tượng, tình cờ.
魅|mị|mị lực|鬼+未*|Con ma (鬼) hút hồn người: quyến rũ.
崇|sùng|sùng bái, sùng kính|山+宗*|Cao như núi (山), kính như tổ tông (宗): tôn sùng.
审|thẩm|thẩm phán, thẩm vấn|宀+申*|Trong nhà (宀) nghe trình bày (申): xét xử.
判|phán|phán xét, thẩm phán|半*+刂|Dao (刂) cắt làm đôi (半) cho rõ: phán xét.
至|chí|chí tôn, chí ít||Mũi tên cắm xuống đất: đến nơi.
尊|tôn|tôn trọng, tôn nghiêm|酋+寸|Bàn tay (寸) dâng rượu: tôn kính.
迸|bính||并*+辶|Cùng lúc (并) lao đi (辶): bắn ra.
翻|phiên|phiên dịch|番*+羽|Vỗ cánh (羽) lật qua lật lại.
滚|cổn||氵+衮*|Nước (氵) sôi cuộn lên: lăn.
弹|đạn (đàn)|bom đạn, đàn hồi|弓+单*|Cây cung (弓) bắn từng (单) viên đạn.
究|cứu|nghiên cứu|穴+九*|Chui chín (九) lần vào hang (穴): tìm đến cùng.
弩|nỗ|cung nỗ|奴*+弓|Cây cung (弓) bắn bằng máy: cái nỏ.
压|áp|áp lực, áp bức|厂+圡|Vách đá (厂) đè lên đất: ép.
豚|đồn||月+豕|Con lợn (豕) nhiều thịt (月): lợn con.
敌|địch|kẻ địch, vô địch|舌+攵|Dùng lời (舌) và gậy (攵) chống lại: kẻ địch.
鲨|sa||沙*+鱼|Con cá (鱼) da nhám như cát (沙): cá mập.
志|chí|ý chí, chí hướng|士*+心|Trái tim (心) của người có học (士): ý chí.
蝶|điệp|hồ điệp|虫+枼*|Loài côn trùng (虫) cánh như chiếc lá: bướm.
蝴|hồ|hồ điệp|虫+胡*|Con côn trùng (虫) có râu (胡): phần đầu của 蝴蝶.
磁|từ|từ trường, từ tính|石+兹*|Loại đá (石) hút được sắt: nam châm.
障|chướng|chướng ngại, bảo chướng|阝+章*|Gò đất (阝) chắn đường: chướng ngại.
爪|trảo|||Hình bàn chân thú có móng.
哀|ai|bi ai, ai oán|衣*+口|Miệng (口) khóc, lấy áo (衣) lau nước mắt: buồn.
贯|quán|quán xuyến, nhất quán|毌*+贝|Xâu chuỗi tiền (贝): xuyên qua.
吻|vẫn||口+勿*|Hai cái miệng (口) chạm nhau: hôn.
弧|hồ|hồ quang|弓+瓜*|Cong như cây cung (弓), như quả dưa (瓜): hình cung.
瞬|thuấn||目+舜*|Mắt (目) chớp một cái: khoảnh khắc.
幻|huyễn (ảo)|huyễn hoặc, ảo ảnh|幺+𠃌|Sợi tơ (幺) mỏng thoắt ẩn thoắt hiện: ảo.
飙|tiêu||猋*+风|Gió (风) chạy như đàn chó: gió lốc.
慑|nhiếp||忄+聂*|Trong lòng (忄) run sợ: khiếp.
飓|cụ||风+具*|Cơn gió (风) rất lớn: cuồng phong.
漏|lậu|buôn lậu, lậu hồ|氵+屚*|Nước mưa (氵) rơi vào trong nhà: dột, rò.
逝|thệ||折*+辶|Đi (辶) mất không quay lại: trôi qua.
恶|ác (ố)|độc ác, tội ác|亚*+心|Trong lòng (心) chứa điều xấu: ác.
致|trí|trí mạng, nhất trí|至*+攵|Thúc (攵) cho đến nơi (至): gây ra.
善|thiện|lương thiện, từ thiện|羊+口|Hiền như con cừu (羊), miệng (口) nói lời hay: lương thiện.
诊|chẩn|chẩn đoán|讠+㐱*|Hỏi (讠) bệnh rồi xem mạch: khám.
断|đoạn|phán đoán, đoạn tuyệt|米+斤|Chiếc rìu (斤) chặt đứt.
威|uy|uy lực, uy nghiêm|戌+女|Binh khí (戌) kề bên người (女): oai nghiêm.
箍|cô|vòng kim cô|竹+扌+匝|Tay (扌) quấn nan tre (竹) thành vòng: đai.
傲|ngạo|ngạo mạn, kiêu ngạo|亻+敖*|Người (亻) tự cho mình hơn hết: kiêu ngạo.
嘲|trào|trào phúng|口+朝*|Cái miệng (口) cười nhạo.
讽|phúng|châm phúng, trào phúng|讠+风*|Lời nói (讠) bóng gió (风): châm biếm.
翼|dực||羽+异*|Lông vũ (羽) ở hai bên: đôi cánh.
仆|bộc|nô bộc|亻+卜*|Người (亻) làm theo lệnh: người hầu.
饕|thao|Thao Thiết|號*+食|Gào (號) đòi ăn (食): tham ăn.
餮|thiết|Thao Thiết|殄*+食|Ăn (食) sạch không còn gì: tham ăn.
统|thống|thống nhất, truyền thống|纟+充*|Gom các sợi (纟) về một mối: thống nhất.
斩|trảm|trảm quyết|车+斤|Chiếc rìu (斤) chém vào xe (车).
引|dẫn|hướng dẫn, dẫn dắt|弓+丨|Kéo dây cung (弓) thành đường thẳng: dẫn.
燃|nhiên|nhiên liệu|火+然*|Thêm lửa (火) vào cho cháy.
浩|hạo|hạo nhiên|氵+告*|Nước (氵) mênh mông: rộng lớn.
荡|đãng|phóng đãng|艹+汤*|Cỏ (艹) lay động trên nước: đung đưa.
矢|thỉ|||Hình mũi tên có đầu nhọn.
烽|phong|phong hỏa|火+夆*|Đốt lửa (火) báo giặc: phong hỏa.
赤|xích|xích đạo, Xích Bích||Hình người đứng trên lửa: đỏ rực.
壁|bích|bích họa|辟*+土|Bức tường đắp bằng đất (土).
豪|hào|hào kiệt, phú hào|高*+豕|Con lợn rừng (豕) to cao: hào hùng.
卷|quyển|quyển sách|龹*+㔾|Người ngồi cuộn mình lại: cuốn.
羁|ky||罒+革+马|Dây da (革) và lưới (罒) giữ con ngựa (马): ràng buộc.
涌|dũng||氵+甬*|Nước (氵) phun lên: tuôn trào.
叹|thán|cảm thán, thán phục|口+又|Cái miệng (口) lại (又) thở dài.
临|lâm|giáng lâm, lâm thời||Người cúi xuống nhìn các vật bên dưới: đến gần.
争|tranh|chiến tranh, cạnh tranh|⺈+彐|Hai bàn tay cùng giành một vật: tranh.
纵|tung (túng)|tung hoành, phóng túng|纟+从*|Sợi chỉ (纟) buông theo (从) chiều dọc: thả.
横|hoành (hoạnh)|tung hoành|木+黄*|Thanh gỗ (木) chắn ngang cửa: ngang.
浴|dục||氵+谷*|Nước (氵) trong thung lũng (谷) để tắm.
枭|kiêu|kiêu hùng|鸟+木|Con chim (鸟) đậu trên cây (木) ban đêm: chim cú.
嗜|thị|thị hiếu|口+耆*|Cái miệng (口) thèm mãi một món: ham.
侠|hiệp|hiệp khách, võ hiệp|亻+夹*|Người (亻) kẹp (夹) thanh kiếm đi cứu người: hiệp khách.
丽|lệ|mỹ lệ, diễm lệ||Hai cái sừng hươu đối xứng: đẹp.
幕|mạc (mộ)|khai mạc, bế mạc|莫*+巾|Tấm vải (巾) che xuống: màn.
凶|hung|hung ác, hung thủ|㐅+凵|Rơi vào hố (凵) có chông (㐅): hung hiểm.
逃|đào|đào tẩu, đào ngũ|兆*+辶|Thấy điềm (兆) xấu liền chạy (辶): trốn.
脱|thoát|thoát thân, giải thoát|月+兑*|Thân thể (月) gầy đi, lớp ngoài rời ra: cởi, thoát.
朝|triều (triêu)|triều đình, triều đại|十+日+十+月|Mặt trời (日) lên khi còn trăng (月): buổi sáng, triều đình.
渡|độ|quá độ|氵+度*|Đi qua dòng nước (氵): sang sông.
陷|hãm|hãm hại, khuyết hãm|阝+臽*|Rơi vào hố bên gò đất (阝): sụt xuống.
阵|trận|trận chiến, trận địa|阝+车|Xe (车) dàn bên gò đất (阝): thế trận.
畏|úy|úy kỵ||Hình con quái vật cầm gậy làm người ta sợ.
釜|phủ||父*+金|Chiếc nồi kim loại (金) của cha (父): nồi lớn.
沉|trầm|trầm tĩnh, trầm mặc|氵+冗*|Vật nặng xuống nước (氵): chìm.
舟|chu|||Hình con thuyền nhỏ.
帝|đế|hoàng đế, đế quốc||Hình bàn tế trời; chỉ vua mới được tế: hoàng đế.
严|nghiêm|nghiêm khắc, trang nghiêm|亚+厂|Đứng dưới vách đá (厂) hiểm trở: nghiêm ngặt.
予|dữ (dư)|||Hình cái thoi đưa từ tay này sang tay kia: cho.
夺|đoạt|chiếm đoạt, tước đoạt|大+寸|Bàn tay (寸) giật vật lớn (大): cướp.
诫|giới|huấn giới|讠+戒*|Lời nói (讠) bảo phải đề phòng (戒): răn.
赴|phó||走+卜*|Chạy (走) đến nơi cần đến: đi tới.
偃|yển|Yển Nguyệt|亻+匽*|Người (亻) ngả xuống: nằm ngửa.
印|ấn|ấn tượng, in ấn||Bàn tay ấn xuống người đang quỳ: con dấu.
落|lạc|lạc hậu, tọa lạc|艹+洛*|Lá cây (艹) rụng xuống sông Lạc (洛): rơi.
焰|diễm||火+臽*|Lửa (火) bốc lên từ cái hố: ngọn lửa.
混|hỗn|hỗn hợp, hỗn loạn|氵+昆*|Các dòng nước (氵) hòa vào nhau: trộn.
沌|độn|hỗn độn|氵+屯*|Nước (氵) đục, chưa phân rõ: hỗn độn.
舍|xả (xá)|cư xá, xả thân|人+干+口|Ngôi nhà có mái (人) che: nhà; bỏ.
旋|toàn|toàn phong|方+疋|Bàn chân (疋) xoay vòng quanh lá cờ: quay.
潜|tiềm|tiềm năng, tiềm ẩn|氵+替*|Lặn xuống nước (氵), thay (替) chỗ: ẩn mình.
弦|huyền|đàn huyền cầm|弓+玄*|Sợi dây trên cây cung (弓): dây cung, dây đàn.
炙|chích (chá)||⺼+火|Miếng thịt (⺼) trên lửa (火): nướng.
芒|mang|quang mang|艹+亡*|Đầu nhọn của lá cỏ (艹) nhỏ đến mức như mất (亡): tia.
罚|phạt|hình phạt, xử phạt|罒+讠+刂|Bắt vào lưới (罒), mắng (讠) rồi phạt bằng dao (刂).
恐|khủng|khủng bố, khủng hoảng|巩*+心|Trái tim (心) co lại vì sợ.
吓|hách|hách dịch|口+下*|Há miệng (口), ngã xuống (下): làm sợ.
凋|điêu|điêu tàn|冫+周*|Lạnh giá (冫) làm cây cối rụng: tàn úa.
锢|cố|cấm cố|钅+固*|Kim loại (钅) đổ cho chắc (固): giam chặt.
蚀|thực|nhật thực, nguyệt thực|饣+虫|Sâu (虫) ăn (饣) dần: ăn mòn.
匿|nặc|nặc danh, ẩn nặc|匚+若*|Chui vào trong hộp (匚): ẩn nấp.
垒|lũy|thành lũy|厽*+土|Đất (土) chồng lên nhau: thành lũy.
蜂|phong||虫+夆*|Con côn trùng (虫) có ngòi nhọn: ong.
炎|viêm|viêm nhiệt|火+火|Hai ngọn lửa (火) chồng nhau: rất nóng.
扇|phiến||户+羽|Như cánh cửa (户), như đôi cánh (羽) phẩy gió: cái quạt.
鹰|ưng|chim ưng|广+隹+鸟|Loài chim (鸟) làm tổ trên vách cao: đại bàng.
胧|lung|mông lung|月+龙*|Trăng (月) mờ ảo.
燕|yến (yên)|chim yến||Hình chim én: đầu, hai cánh và đuôi chẻ.
细|tế|tế bào, tinh tế|纟+田*|Sợi chỉ (纟) rất nhỏ: mảnh.
誓|thệ|tuyên thệ|折*+言|Lời nói (言) chắc như bẻ (折) cành làm tin: thề.
咆|bào||口+包*|Cái miệng (口) gầm to: phần đầu của 咆哮.
哮|hao||口+孝*|Cái miệng (口) gầm to: phần sau của 咆哮.
晖|huy|xuân huy|日+军*|Ánh mặt trời (日).
灼|chước||火+勺*|Cầm muôi (勺) gần lửa (火): bỏng.
霰|tản||雨+散*|Mưa (雨) rơi vãi (散) thành hạt: mưa tuyết, đạn ghém.
卒|tốt|binh tốt||Người mặc áo lính có dấu: binh sĩ.
牢|lao|nhà lao, lao ngục|宀+牛|Con bò (牛) nhốt dưới mái (宀): chuồng, nhà lao.
兽|thú|dã thú, mãnh thú|丷+田+一+口|Hai tai trên đầu, mặt và cái miệng (口): con thú.
性|tính|tính cách, giới tính|忄+生*|Tấm lòng (忄) từ lúc sinh ra (生): bản tính.
探|thám|thám tử, thám hiểm|扌+罙*|Thò tay (扌) vào chỗ sâu: dò tìm.
谛|đế|chân đế|讠+帝*|Lời (讠) của hoàng đế (帝), phải nghe kỹ: chú ý.
谍|điệp|gián điệp, điệp viên|讠+枼*|Lấy lời nói (讠) bí mật đem đi: gián điệp.
遁|độn|độn thổ|盾*+辶|Nấp sau khiên (盾) mà chạy (辶): trốn.
佑|hựu|phù hựu|亻+右*|Người (亻) đứng bên phải (右) che chở: phù hộ.
仪|nghi|nghi thức, nghi lễ|亻+义*|Người (亻) làm đúng (义) phép tắc: nghi lễ.
湮|yên||氵+垔*|Nước (氵) ngập hết: chôn vùi.
吞|thôn|thôn tính|天*+口|Miệng (口) nuốt cả trời (天).
智|trí|trí tuệ, trí thông minh|知*+日|Mỗi ngày (日) biết (知) thêm một chút: trí tuệ.
转|chuyển|chuyển động, di chuyển|车+专*|Bánh xe (车) quay tròn.
乾|càn (kiền)|càn khôn|十+日+乞|Mặt trời (日) mọc lên cao: trời.
坤|khôn|càn khôn|土+申*|Đất (土) trải rộng: quẻ Khôn, mặt đất.
妄|vọng|vọng tưởng|亡*+女|Làm càn, mất (亡) hết lý lẽ: ngông cuồng.
醒|tỉnh|tỉnh táo, thức tỉnh|酉+星*|Hết rượu (酉), thấy sao (星): tỉnh.
敬|kính|kính trọng, tôn kính|苟+攵|Tay (攵) chắp lại cung kính: kính trọng.
胡|hồ|người Hồ|古*+月|Người già (古) để râu, nói lung tung: người Hồ, bừa.
笳|già|tiếng hồ già|竹+加*|Chiếc kèn làm bằng ống tre (竹).
忧|ưu|ưu tư, ưu phiền|忄+尤*|Trong lòng (忄) nặng trĩu: lo âu.
曲|khúc|ca khúc, khúc nhạc||Hình vật uốn cong: khúc, cong.
尖|tiêm||小+大|Trên nhỏ (小), dưới to (大): nhọn.
绫|lăng|lăng la|纟+夌*|Loại lụa (纟) mỏng có vân.
谋|mưu|mưu kế, âm mưu|讠+某*|Bàn bạc (讠) với ai đó (某): mưu tính.
梭|thoa||木+夋*|Miếng gỗ (木) đưa qua đưa lại khi dệt: con thoi.
警|cảnh|cảnh sát, cảnh cáo|敬*+言|Lời nói (言) khiến người ta phải giữ mình (敬): cảnh báo.
台|đài|đài truyền hình, lâu đài|厶+口|Chỗ cao để đứng nói (口): bục, đài.
川|xuyên|sơn xuyên||Hình ba dòng nước chảy: sông.
鲤|lý|lý ngư|鱼+里*|Loài cá (鱼) bơi hàng dặm (里) ngược dòng: cá chép.
跃|dược|hoạt dược|⻊+夭*|Bàn chân (⻊) bật lên: nhảy.
潮|triều|thủy triều, cao trào|氵+朝*|Nước (氵) dâng buổi sáng (朝): thủy triều.
宿|túc|ký túc xá|宀+亻+百|Người (亻) nằm trên chiếu dưới mái nhà (宀): ngủ lại.
绝|tuyệt|tuyệt đối, tuyệt vọng|纟+色|Sợi chỉ (纟) bị cắt đứt: tuyệt.
桥|kiều||木+乔*|Cây gỗ (木) cao (乔) bắc qua sông: cây cầu.
漩|toàn||氵+旋*|Nước (氵) quay vòng (旋): xoáy nước.
涡|oa||氵+呙*|Nước (氵) cuộn thành hố: xoáy.
祭|tế|tế lễ|⺼+又+示|Bàn tay (又) đặt thịt (⺼) lên bàn thờ (示): cúng tế.
烛|chúc|hoa chúc|火+虫|Ngọn lửa (火) nhỏ như con đom đóm (虫): nến.
堕|đọa|đọa lạc, sa đọa|陏*+土|Rơi xuống đất (土): sa ngã.
契|khế|khế ước|丰+刀+大|Dùng dao (刀) khắc dấu làm tin: khế ước.
冢|trủng||冖+豕|Gò đất phủ lên (冖): ngôi mộ.
雌|thư|thư hùng|此*+隹|Con chim (隹) này (此) là con mái.
雾|vụ||雨+务*|Hơi nước mỏng hơn mưa (雨): sương mù.
修|tu|tu sửa, tu hành|亻+攵+彡|Người (亻) cầm bút, nét vẽ (彡) sửa cho đẹp: tu sửa.
躯|khu||身+区*|Thân người (身): thân thể.
瞄|miêu||目+苗*|Mắt (目) nhìn chăm chú vào một điểm: ngắm.
谧|mật|tĩnh mật|讠+必+皿|Lời nói (讠) được đậy kín: yên tĩnh.
序|tự|thứ tự, trật tự|广+予*|Xếp chỗ dưới mái nhà (广): thứ tự.
章|chương|chương trình, huy chương|音+十|Mười (十) đoạn nhạc (音): chương.
钩|câu||钅+勾*|Kim loại (钅) uốn cong: cái móc.
屈|khuất|khuất phục, bất khuất|尸+出|Muốn ra (出) mà phải khom người (尸): cúi, chịu khuất.
踏|đạp||⻊+沓*|Bàn chân (⻊) giẫm xuống: đạp.
靡|mỹ|phong mỹ|麻*+非|Sợi gai (麻) rối đổ rạp: tan rã.
食|thực|thực phẩm, ẩm thực|人+良|Người (人) gặp đồ ngon (良): ăn.
萦|oanh||艹+冖+糸|Sợi tơ (糸) quấn quanh: vấn vương.
绕|nhiễu||纟+尧*|Sợi chỉ (纟) quấn quanh.
泡|phao (bào)|bào ảnh|氵+包*|Nước (氵) bọc (包) lấy không khí: bong bóng.
煌|hoàng|huy hoàng|火+皇*|Ngọn lửa (火) rực rỡ như hoàng đế (皇): huy hoàng.
指|chỉ|chỉ dẫn, chỉ huy|扌+旨*|Phần của bàn tay (扌) dùng để chỉ: ngón tay.
创|sáng|sáng tạo, khai sáng|仓*+刂|Dùng dao (刂) đẽo gọt ra vật mới: sáng tạo.
造|tạo|chế tạo, cấu tạo|告*+辶|Báo (告) xong thì đi (辶) làm: chế tạo.
迁|thiên|biến thiên|千*+辶|Đi (辶) nghìn (千) dặm: dời đi.
毁|hủy|hủy diệt, phá hủy|臼+工+殳|Cầm gậy (殳) đập vỡ cái cối (臼): phá hủy.
卦|quái|bát quái|圭*+卜|Bói toán (卜) ra quẻ.
岑|sầm|họ Sầm|山+今*|Ngọn núi (山) nhỏ mà cao.
归|quy|quy y, quy tụ|刂+彐|Cất dao (刂), cầm chổi (彐) quét nhà: đã trở về.
叶|diệp||口+十|Mười (十) cái miệng (口) cũng ăn không hết lá.
孤|cô|cô đơn, cô độc|子+瓜*|Đứa trẻ (子) một mình như quả dưa (瓜) còn sót: cô đơn.
鹜|vụ||敄*+鸟|Loài chim (鸟) bơi dưới nước: vịt trời.
霞|hà||雨+叚*|Mây mưa (雨) được nắng nhuộm hồng: ráng chiều.
鸿|hồng|chim hồng, hồng nhạn|江*+鸟|Loài chim (鸟) lớn bay qua sông (江): thiên nga, chim hồng.
霓|nghê|Nghê Thường|雨+兒*|Hiện ra sau cơn mưa (雨): cầu vồng.
裳|thường|y thường|尚*+衣|Phần áo (衣) mặc phía dưới: váy.
恨|hận|thù hận, ân hận|忄+艮*|Trong lòng (忄) giữ mãi không buông: hận.
寸|thốn|tấc, thốn|十+丶|Từ cổ tay đo lên một chấm (丶): một tấc.
劲|kình (kính)|kình lực|工+力|Dồn sức (力) vào việc (工): sức mạnh.
啸|khiếu||口+肃*|Cái miệng (口) kêu dài: gầm, hú.
镇|trấn|thị trấn, trấn áp|钅+真*|Miếng kim loại (钅) nặng đè lên: trấn áp; thị trấn.
械|giới|cơ giới, khí giới|木+戒*|Đồ bằng gỗ (木) để phòng bị (戒): khí giới, máy móc.
入|nhập|nhập khẩu, xâm nhập||Hình mũi nhọn đi vào: vào trong.
劫|kiếp|kiếp nạn|去+力|Dùng sức (力) lấy đi (去): cướp; tai kiếp.
控|khống|khống chế|扌+空*|Bàn tay (扌) nắm giữ: điều khiển.
雏|sồ||刍*+隹|Con chim (隹) còn non.
鸾|loan|loan phượng|亦*+鸟|Loài chim (鸟) thần giống phượng: chim loan.
散|tán (tản)|phân tán, giải tán|龷+月+攵|Bàn tay (攵) đánh cho tơi ra: tan.
劈|phách||辟*+刀|Con dao (刀) mở (辟) vật ra: bổ, chẻ.
浪|lãng|lãng mạn, phóng lãng|氵+良*|Nước (氵) dâng đẹp (良) mắt: sóng.
涛|đào|ba đào|氵+寿*|Nước (氵) dâng thành sóng lớn.
骇|hãi|kinh hãi|马+亥*|Con ngựa (马) hoảng sợ lồng lên: kinh hãi.
帆|phàm||巾+凡*|Tấm vải (巾) hứng gió: cánh buồm.
荒|hoang|hoang vu, hoang dã|艹+亡+川|Cỏ (艹) mọc, sông (川) cạn mất (亡): hoang vu.
芜|vu|hoang vu|艹+无*|Cỏ (艹) mọc um tùm, không (无) ai dọn.
域|vực|khu vực, lĩnh vực|土+或*|Mảnh đất (土) có ranh giới: vùng.
困|khốn|khốn khổ, khốn đốn|囗+木|Cái cây (木) bị nhốt trong khung (囗): mắc kẹt.
躁|táo|táo bạo|⻊+喿*|Bàn chân (⻊) giậm liên tục: nóng nảy.
奏|tấu|hòa tấu, tiết tấu||Hai tay dâng lên: tấu nhạc, tâu vua.
咪|mi||口+米*|Tiếng kêu (口) của mèo con.
炸|tạc|tạc đạn|火+乍*|Lửa (火) bỗng (乍) bùng ra: nổ.
综|tổng (tông)|tổng hợp|纟+宗*|Gom các sợi (纟) về một chỗ: tổng hợp.
款|khoản|điều khoản, tài khoản|士+示+欠|Ngày xưa là tiếp đãi chân thành; nay là khoản tiền, kiểu.
灰|hôi||𠂇+火|Lửa (火) tắt, tay cầm được: tro.
篆|triện|chữ triện|竹+彖*|Chữ cổ khắc trên thẻ tre (竹): chữ triện.
势|thế|thế lực, tư thế|执+力|Nắm (执) được sức (力): thế lực.
鳞|lân||鱼+粦*|Lớp vảy lấp lánh của con cá (鱼).
盈|doanh|doanh lợi|夃*+皿|Cái đĩa (皿) đã đầy: đầy.
辰|thần (thìn)|tinh thần (sao trời)||Hình con trai mở vỏ lúc sáng sớm: giờ Thìn, sao.
璇|toàn||王+旋*|Loại ngọc (王) đẹp.
毫|hào||高*+毛|Sợi lông (毛) rất mảnh: mảy may.
蹦|băng||⻊+崩*|Bàn chân (⻊) bật lên: nhảy.
倒|đảo|đảo lộn, lật đảo|亻+到*|Người (亻) ngã đến (到) đất: đổ.
耙|bá||耒+巴*|Nông cụ (耒) có răng: cái bừa.
圈|quyển (khuyên)||囗+卷*|Cuộn (卷) lại thành vòng (囗): vòng tròn, chuồng.
辟|tịch (bích)|khai tịch|尸+口+辛|Dùng dao (辛) rạch ra: mở mang.
鹿|lộc|||Hình con hươu có sừng và bốn chân.
若|nhược|nhược bằng|艹+右|Bàn tay phải (右) chọn cỏ (艹) giống nhau: nếu như.
兮|hề||八+丂|Hơi thở thoát ra: tiếng than trong thơ cổ.
飒|táp||立*+风|Đứng (立) nghe gió (风) thổi: tiếng gió vù vù.
萧|tiêu|tiêu điều|艹+肃*|Cỏ (艹) úa trong gió: tiêu điều.
独|độc|độc lập, cô độc|犭+虫|Con chó (犭) chỉ có con sâu (虫) làm bạn: một mình.
立|lập|lập trường, thành lập||Người đứng thẳng trên mặt đất.
隙|khích|hiềm khích|阝+小+日+小|Chút nắng (日) lọt qua khe tường (阝): khe hở.
彩|thái (thải)|sắc thái|采*+彡|Nét vẽ (彡) nhiều màu: màu sắc.
赐|tứ|ân tứ|贝+易*|Ban cho của cải (贝).
尘|trần|trần thế, phong trần|小+土|Hạt đất (土) rất nhỏ (小): bụi.
鞘|sao||革+肖*|Vỏ da (革) bọc dao kiếm.
纱|sa|lụa sa|纟+少*|Sợi (纟) dệt thưa, ít (少): vải sa.
缚|phược|thúc phược|纟+尃*|Dùng dây (纟) trói lại.
骛|vụ||敄*+马|Con ngựa (马) chạy theo: đuổi theo.
稷|tắc|xã tắc|禾+畟*|Một loại lúa (禾) cổ: cây kê.
科|khoa|khoa học, khoa kỹ|禾+斗|Dùng đấu (斗) đong lúa (禾), chia từng loại: khoa, ngành.
驰|trì||马+也*|Con ngựa (马) phi nhanh.
纳|nạp|nạp tiền, tiếp nạp|纟+内*|Đưa sợi tơ (纟) vào trong (内): nhận vào.
浑|hồn (hỗn)||氵+军*|Nước (氵) bị đoàn quân (军) lội qua: đục.
轰|oanh|oanh tạc|车+又+又|Nhiều xe (车) chạy ầm ầm: tiếng nổ lớn.
线|tuyến|tuyến đường, vô tuyến|纟+戋*|Sợi chỉ (纟) mảnh: đường, dây.
铸|chú||钅+寿*|Đổ kim loại (钅) vào khuôn: đúc.
雍|ung|ung dung|亠+乡+隹|Chim (隹) tụ về làng (乡): hòa thuận.
众|chúng|quần chúng, công chúng|人+人+人|Ba người (人) tụ lại: đám đông.
林|lâm|lâm nghiệp, sơn lâm|木+木|Hai cái cây (木) cạnh nhau: rừng.
蛮|man|man rợ, dã man|亦*+虫|Nơi hoang dã nhiều sâu bọ (虫): man dại.
喷|phún|phún xuất|口+贲*|Miệng (口) phun ra.
霆|đình|lôi đình|雨+廷*|Tiếng sấm lớn trong mưa (雨).
钧|quân|thiên quân|钅+匀*|Quả cân kim loại (钅): đơn vị nặng thời xưa.
桂|quế|nguyệt quế|木+圭*|Loài cây (木) thơm: cây quế.
盛|thịnh|thịnh vượng, hưng thịnh|成*+皿|Cái đĩa (皿) đầy đồ ăn: thịnh vượng.
掠|lược|xâm lược|扌+京*|Bàn tay (扌) lướt qua lấy đi: cướp, lướt.
锦|cẩm|gấm, cẩm tú|钅+帛*|Tấm lụa (帛) quý như vàng (钅): gấm.
襕|lan||衤+阑*|Một loại áo (衤) dài thời xưa.
紧|khẩn|khẩn cấp, khẩn trương|〢+又+糸|Bàn tay (又) siết sợi dây (糸): chặt.
眸|mâu||目+牟*|Con ngươi của mắt (目).
檐|thiềm||木+詹*|Phần gỗ (木) chìa ra của mái nhà: mái hiên.
萤|huỳnh|huỳnh quang|艹+冖+虫|Con côn trùng (虫) phát sáng trong cỏ (艹): đom đóm.
乘|thừa|thừa cơ, phép thừa||Người đứng trên ngọn cây: cưỡi, lên xe.
移|di|di động, di chuyển|禾+多*|Nhiều (多) lúa (禾) phải đem đi cấy: dời.
砂|sa|sa thạch|石+少*|Hòn đá (石) vụn rất nhỏ (少): cát.
映|ánh|phản ánh|日+央*|Ánh mặt trời (日) chiếu vào giữa (央): phản chiếu.
随|tùy|tùy ý, tùy tùng|阝+有+辶|Có (有) người đi trước thì bước (辶) theo.
拨|bát||扌+发*|Tay (扌) gạt ra: khều.
秀|tú|ưu tú, tuấn tú|禾+乃|Bông lúa (禾) trổ đẹp: ưu tú.
稍|sảo||禾+肖*|Ngọn lúa (禾) nhỏ dần: một chút.
摸|mô||扌+莫*|Tay (扌) mò tìm khi không (莫) thấy gì: sờ.
籁|lại||竹+赖*|Tiếng vang từ ống tre (竹): âm thanh.
洞|động|hang động|氵+同*|Nước (氵) xói lâu ngày thành hang.
察|sát|quan sát, khảo sát|宀+祭*|Trong nhà (宀) xem kỹ lễ tế (祭): xem xét.
途|đồ|tiền đồ|辶+余*|Nơi để bước đi (辶): con đường.
溯|tố||氵+朔*|Đi ngược dòng nước (氵).
阱|tịnh||阝+井*|Cái hố như giếng (井) để bắt thú: bẫy.
汗|hãn|Khả Hãn|氵+干*|Nước (氵) ra khi làm (干) việc: mồ hôi.
蛇|xà|mãng xà|虫+它*|Con vật (虫) ấy (它): con rắn.
使|sử (sứ)|sử dụng, sứ giả|亻+吏*|Người (亻) được quan (吏) sai đi: sai khiến, sứ giả.
獠|liêu||犭+尞*|Con thú (犭) nanh dài, mặt dữ.
焚|phần||林+火|Lửa (火) dưới khu rừng (林): thiêu đốt.
吟|ngâm|ngâm thơ|口+今*|Cái miệng (口) ngân nga: ngâm thơ.
怨|oán|oán hận, ai oán|夗*+心|Trong lòng (心) không vui: oán.
际|tế|quốc tế, thực tế|阝+示|Nơi hai gò đất (阝) gặp nhau: ranh giới.
盗|đạo|đạo tặc|次+皿|Thèm muốn cái đĩa (皿) của người ta: ăn trộm.
亦|diệc|||Chữ cổ nghĩa là "cũng", như 也.
瞒|man||目+艹+两|Che mắt (目) người khác: giấu.
仙|tiên|thần tiên|亻+山*|Người (亻) sống trên núi (山): tiên.
汇|hối (vị)|hối đoái|氵+匚|Nước (氵) dồn về một chỗ (匚): hội tụ.
齐|tề|chỉnh tề, nhất tề||Hình bông lúa mọc bằng nhau: đều.
魄|phách|hồn phách, khí phách|白*+鬼|Phần hồn (鬼) trắng (白) mờ: phách.
象|tượng|hiện tượng, đối tượng||Hình con voi có vòi dài.
通|thông|giao thông, thông minh|甬*+辶|Đường đi (辶) không bị chặn: thông.
掷|trịch||扌+郑*|Tay (扌) ném mạnh.
薄|bạc|bạc mệnh, đạm bạc|艹+溥*|Lá cỏ (艹) rất mỏng.
掌|chưởng|chưởng môn|尚*+手|Phần trong của bàn tay (手): lòng bàn tay; nắm giữ.
擎|kình||敬*+手|Bàn tay (手) giơ cao cung kính (敬): nâng.
罡|cương|thiên cương|罒+正*|Chòm sao Bắc Đẩu như cái lưới (罒) ngay (正) trên trời.
驾|giá|xa giá|加*+马|Thêm (加) ngựa (马) vào xe: lái.
穷|cùng|bần cùng, vô cùng|穴+力|Dùng hết sức (力) trong hang (穴) mà không ra: nghèo, cùng đường.
江|giang|trường giang, giang hồ|氵+工*|Dòng nước (氵) lớn: con sông.
渺|diễu||氵+眇*|Mặt nước (氵) xa tít, khó nhìn rõ: mịt mờ.
念|niệm|ý niệm, kỷ niệm|今*+心|Bây giờ (今) trong lòng (心) đang nghĩ đến: nhớ.
殳|thù||几+又|Bàn tay (又) cầm cây gậy dài: binh khí cổ.
倾|khuynh|khuynh hướng, khuynh đảo|亻+顷*|Người (亻) nghiêng đầu: nghiêng.
狐|hồ|hồ ly|犭+瓜*|Con thú (犭) tinh ranh: con cáo.
炫|huyễn||火+玄*|Lửa (火) huyền ảo (玄) làm chói mắt.
测|trắc|trắc nghiệm|氵+则*|Đo nước (氵) theo quy tắc (则): đo lường.
骨|cốt|cốt nhục, xương cốt||Hình khung xương có thịt (月) bám dưới.
缠|triền||纟+广+里|Sợi dây (纟) quấn chặt.
霄|tiêu||雨+肖*|Nơi cao hơn cả mưa (雨): trời xanh.
撼|hám||扌+感*|Tay (扌) làm người ta cảm (感) thấy rung: lay động.
岳|nhạc|sơn nhạc|丘+山|Ngọn đồi (丘) chồng lên núi (山): núi cao.
俱|câu||亻+具*|Mọi người (亻) đều có đủ (具): cùng, đều.
琴|cầm|dương cầm, cầm kỳ|玨+今*|Tiếng như ngọc (玨) chạm nhau: cây đàn.
梁|lương||氵+刅+木|Cây gỗ (木) bắc qua nước (氵): cái xà, cầu.
鼎|đỉnh|cửu đỉnh||Hình cái vạc có chân: đỉnh.
嘟|đô||口+都*|Cái miệng (口) chu ra: bĩu môi, tiếng tu tu.
狠|ngận||犭+艮*|Dữ như con thú (犭): tàn nhẫn.
翎|linh||令*+羽|Chiếc lông (羽) dài trên cánh, đuôi chim.
麾|huy|chỉ huy, huy hạ|麻*+毛|Lá cờ bằng lông (毛) để chỉ huy.
召|triệu|triệu tập, hiệu triệu|刀*+口|Cất tiếng (口) gọi người đến: triệu tập.
骤|sậu||马+聚*|Con ngựa (马) bỗng phi nhanh: đột ngột.
旌|tinh|tinh kỳ|方+生*|Lá cờ (方) cắm lông chim.
焉|yên||正+灬|Ngày xưa là tên một loài chim; nay là từ hư trong văn cổ.
寂|tịch|tịch mịch|宀+叔*|Trong nhà (宀) không một tiếng động: tĩnh lặng.
器|khí|vũ khí, khí cụ|口+口+犬+口+口|Con chó (犬) canh bốn đồ đựng (口): đồ dùng.
妙|diệu|diệu kỳ, tuyệt diệu|女+少|Cô gái (女) trẻ (少): tuyệt diệu.
脉|mạch|mạch máu, động mạch|月+永|Dòng chảy mãi (永) trong thân thể (月): mạch máu.
增|tăng|gia tăng, tăng cường|土+曾*|Đắp thêm đất (土): tăng lên.
`;
