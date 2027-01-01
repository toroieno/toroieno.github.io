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
王|vương|vương giả, quốc vương||
荣|vinh|vinh dự, vinh quang||
耀|diệu|diệu võ dương oai||
雄|hùng|anh hùng, hùng mạnh||
战|chiến|chiến đấu, chiến tranh||
坦|thản|bình thản, thản nhiên||
克|khắc|khắc phục||
刺|thích (thứ)|thích khách||
射|xạ|xạ thủ, phản xạ||
辅|phụ|phụ trợ, phụ đạo||
野|dã|dã ngoại, hoang dã||
抗|kháng|kháng cự, phản kháng||
峡|hạp|||
谷|cốc|thâm sơn cùng cốc||
兵|binh|binh lính, bộ binh||
防|phòng|phòng thủ, đề phòng||
御|ngự|phòng ngự||
塔|tháp|tháp nước, bảo tháp||
晶|tinh|kết tinh, thủy tinh||
丛|tùng|tùng thư||
暴|bạo|bạo lực, bạo chúa||
君|quân|quân vương, quân tử||
宰|tể|chúa tể, tể tướng||
龙|long|long vương, hạ long||
技|kỹ|kỹ thuật, kỹ năng||
招|chiêu|chiêu thức, chiêu mộ||
却|khước|khước từ||
装|trang|trang bị, thời trang||
金|kim|kim loại, kim cương||
币|tệ|tiền tệ, ngoại tệ||
血|huyết|huyết áp, tâm huyết||
量|lượng|số lượng, chất lượng||
伤|thương|thương tích, vết thương||
盾|thuẫn|mâu thuẫn||
术|thuật|kỹ thuật, phẫu thuật||
击|kích|công kích, kích động||
攻|công|tấn công, công kích||
撤|triệt|triệt thoái||
退|thoái (thối)|thoái lui, rút thoái||
集|tập|tập hợp, tuyển tập||
推|thôi (suy)|thôi thúc, suy luận||
守|thủ|phòng thủ, bảo thủ||
团|đoàn|đoàn kết, đoàn thể||
支|chi|chi viện, chi nhánh||
援|viện|viện trợ, cứu viện||
埋|mai|mai phục, mai táng||
伏|phục|mai phục, khuất phục||
抢|thưởng|||
败|bại|thất bại, chiến bại||
滴|trích (đích)|||
杀|sát|sát hại, ám sát||
灭|diệt|tiêu diệt, hủy diệt||
神|thần|thần thánh, tinh thần||
稳|ổn|ổn định, yên ổn||
逆|nghịch|nghịch lý, phản nghịch||
排|bài|bài trừ, sắp bài||
匹|thất (sất)|thất phu||
配|phối|phối hợp, phân phối||
组|tổ|tổ chức, tổ hợp||
队|đội|đội ngũ, quân đội||
皮|bì|bì thư, biểu bì||
肤|phu|bì phu||
铭|minh|khắc cốt minh tâm||
青|thanh|thanh niên, thanh xuân||
铜|đồng|đồng thau||
铂|bạc|||
钻|toản (toàn)|||
强|cường|cường quốc, tăng cường||
胜|thắng|thắng lợi, chiến thắng||
失|thất|thất bại, tổn thất||
连|liên|liên tục, liên tiếp||
投|đầu|đầu tư, đầu hàng||
降|hàng (giáng)|đầu hàng, giáng cấp||
挂|quải|||
举|cử|cử động, tuyển cử||
赞|tán|tán thành, tán dương||
禁|cấm|cấm đoán, nghiêm cấm||
惩|trừng|trừng phạt, trừng trị||
狂|cuồng|điên cuồng, cuồng phong||
疾|tật|tật bệnh, khuyết tật||
治|trị|điều trị, chính trị||
疗|liệu|trị liệu, y liệu||
扰|nhiễu|quấy nhiễu, phiền nhiễu||
晕|vựng|||
眩|huyễn|||
弱|nhược|nhược điểm, suy nhược||
闪|thiểm|||
传|truyền (truyện)|truyền thống, truyện ký||
剑|kiếm|kiếm hiệp, bảo kiếm||
匕|chủy|||
首|thủ|thủ đô, nguyên thủ||
搏|bác|||
拳|quyền|quyền anh, võ quyền||
套|sáo|khách sáo||
吸|hấp|hấp thụ, hô hấp||
之|chi|||
镰|liêm|||
雷|lôi|địa lôi, lôi đài||
鸣|minh|cộng minh||
刃|nhận|||
巨|cự|cự phách, cự ly||
冕|miện|vương miện||
陨|vẫn|vẫn thạch||
碎|toái|||
锤|chùy|||
刀|đao|đao kiếm, đại đao||
寒|hàn|hàn đới, cơ hàn||
霜|sương|phong sương||
袭|tập|tập kích, không tập||
侵|xâm|xâm lược, xâm nhập||
速|tốc|tốc độ, cấp tốc||
枪|thương|thương pháp||
制|chế|chế tạo, chế độ||
裁|tài|trọng tài, chế tài||
泣|khấp|||
无|vô|vô hạn, vô địch||
尽|tận|vô tận, tận lực||
宗|tông|tông sư, tổ tông||
暗|ám|ám sát, u ám||
斧|phủ|||
破|phá|phá hoại, đột phá||
军|quân|quân đội, quân sự||
纯|thuần|đơn thuần, thuần khiết||
苍|thương|thương thiên||
穹|khung|thương khung||
逐|trục|trục xuất, giác trục||
弓|cung|cung tên||
魔|ma|ma quỷ, ác ma||
云|vân|vân vũ, tinh vân||
仁|nhân|nhân ái, nhân từ||
晓|hiểu|hiểu biết, thấu hiểu||
咒|chú|thần chú, niệm chú||
籍|tịch|thư tịch, quốc tịch||
宝|bảo|bảo vật, bảo bối||
圣|thánh|thánh nhân, thần thánh||
棒|bổng|||
族|tộc|dân tộc, gia tộc||
炽|sí|||
梦|mộng|mộng mơ, ác mộng||
魇|yểm|||
虚|hư|hư vô, khiêm hư||
杖|trượng|thiền trượng||
博|bác|bác học, uyên bác||
怒|nộ|phẫn nộ, nộ khí||
辉|huy|huy hoàng, quang huy||
凝|ngưng|ngưng tụ, ngưng kết||
痛|thống|thống khổ, đau thống thiết||
苦|khổ|khổ sở, cực khổ||
具|cụ|dụng cụ, công cụ||
巫|vu|vu thuật||
预|dự|dự báo, dự đoán||
贤|hiền|hiền triết, thánh hiền||
噬|phệ|||
玛|mã|mã não||
瑙|não|mã não||
布|bố|phân bố, tuyên bố||
甲|giáp|áo giáp, thiết giáp||
披|phi|||
腰|yêu|||
隐|ẩn|ẩn nấp, bí ẩn||
斗|đẩu (đấu)|chiến đấu, bắc đẩu||
篷|bồng|||
圆|viên|viên mãn, đoàn viên||
铠|khải|khải giáp||
反|phản|phản đối, phản bội||
莲|liên|liên hoa||
霸|bá|bá chủ, bá vương||
冲|xung|xung phong, xung kích||
祥|tường|cát tường||
征|chinh (trưng)|chinh phục, đặc trưng||
兆|triệu|triệu chứng, điềm triệu||
死|tử|tử vong, sinh tử||
痕|ngân|ngân tích||
握|ác|||
庇|tí|||
烈|liệt|mãnh liệt, kịch liệt||
靴|ngoa|||
忍|nhẫn|nhẫn nại, tàn nhẫn||
抵|để|để kháng||
秘|bí|bí mật, thần bí||
狩|thú|||
猎|liệp|||
宽|khoan|khoan dung, khoan hồng||
弯|loan|||
巡|tuần|tuần tra, tuần hành||
追|truy|truy đuổi, truy kích||
锋|phong|tiên phong, xung phong||
符|phù|phù hiệu, phù hợp||
贪|tham|tham lam, tham ô||
婪|lam|tham lam||
暮|mộ|||
流|lưu|lưu thông, lưu hành||
荆|kinh|kinh kha||
棘|cức|||
永|vĩnh|vĩnh viễn, vĩnh cửu||
原|nguyên|nguyên bản, thảo nguyên||
遗|di|di sản, di tích||
珠|châu|châu báu, trân châu||
魂|hồn|linh hồn, hồn phách||
凛|lẫm|lẫm liệt||
渊|uyên|uyên bác, uyên thâm||
灵|linh|linh hồn, linh hoạt||
木|mộc|thảo mộc, mộc mạc||
迅|tấn|tấn tốc||
捷|tiệp|mẫn tiệp||
矛|mâu|mâu thuẫn||
茧|kiển|||
旭|húc|||
光|quang|ánh quang, quang minh||
救|cứu|cứu trợ, cứu viện||
赎|thục|thục tội||
奔|bôn|bôn ba, bôn tẩu||
狼|lang|sài lang||
形|hình|hình dáng, hình thức||
昭|chiêu|||
残|tàn|tàn phá, tàn nhẫn||
精|tinh|tinh hoa, tinh thần||
钢|cương|cương thiết||
镜|kính|kính mắt, hiển vi kính||
幽|u|u ám, u tối||
袖|tụ|lãnh tụ||
箭|tiễn|cung tiễn||
衡|hành|cân bằng, quyền hành||
廉|liêm|liêm khiết, thanh liêm||
颇|pha|thiên pha||
乔|kiều|||
赵|triệu|họ Triệu||
墨|mặc|mặc thủy||
妲|đát|Đát Kỷ||
嬴|doanh|Doanh Chính||
政|chính (chánh)|chính trị, hành chính||
孙|tôn|tử tôn, họ Tôn||
尚|thượng|cao thượng||
鲁|lỗ|thô lỗ, Lỗ Ban||
庄|trang|trang nghiêm, thôn trang||
刘|lưu|họ Lưu||
禅|thiền (thiện)|thiền định, tọa thiền||
渐|tiệm|tiệm cận||
轲|kha|Kinh Kha||
艳|diễm|diễm lệ, kiều diễm||
膑|tẫn (tân)|Tôn Tẫn||
扁|biển|||
鹊|thước|ô thước||
悟|ngộ|giác ngộ, tỉnh ngộ||
芈|mị|||
吕|lã (lữ)|họ Lã||
瑜|du|du già||
侯|hầu|hầu tước, chư hầu||
惇|đôn|||
甄|chân|||
姬|cơ|ca cơ||
曹|tào|họ Tào||
操|thao (tháo)|thao tác, thể thao||
韦|vi|họ Vi||
宫|cung|cung điện, hoàng cung||
武|vũ (võ)|vũ khí, võ thuật||
藏|tàng (tạng)|bảo tàng, Tây Tạng||
波|ba|phong ba, ba động||
狄|địch|họ Địch||
杰|kiệt|hào kiệt, kiệt xuất||
达|đạt|đạt được, phát đạt||
摩|ma|ma sát||
项|hạng|hạng mục, họ Hạng||
则|tắc|quy tắc, nguyên tắc||
貂|điêu|||
蝉|thiền (thuyền)|||
琪|kỳ|||
拉|lạp|||
程|trình|trình độ, chương trình||
咬|giảo|||
露|lộ|bộc lộ, tiết lộ||
娜|na|||
姜|khương|họ Khương||
邦|bang|liên bang, lân bang||
兰|lan|hoa lan, mộc lan||
陵|lăng|lăng mộ, lăng tẩm||
良|lương|lương tâm, lương thiện||
橘|quất|cây quất||
瑟|sắt|cầm sắt||
羿|nghệ|Hậu Nghệ||
芳|phương|phương danh||
虞|ngu|họ Ngu||
馗|quỳ|Chung Quỳ||
杨|dương|dương liễu, họ Dương||
戬|tiễn|Dương Tiễn||
雅|nhã|nhã nhặn, tao nhã||
蔡|thái (sái)|họ Thái||
乙|ất|giáp ất||
吒|tra|Na Tra||
诸|chư|chư vị, chư hầu||
葛|cát|Gia Cát||
忠|trung|trung thành, trung thực||
皇|hoàng|hoàng đế, hoàng cung||
将|tướng (tương)|tướng quân, tương lai||
莫|mạc|mạc danh||
邪|tà|tà ác, gian tà||
鬼|quỷ|ma quỷ, quỷ quái||
约|ước|hẹn ước, hiệp ước||
玄|huyền|huyền bí, huyền ảo||
策|sách|chính sách, đối sách||
苏|tô|họ Tô, Tô Châu||
娲|oa|Nữ Oa||
玉|ngọc|bảo ngọc, ngọc thạch||
裴|bùi|họ Bùi||
擒|cầm|cầm nã||
虎|hổ|mãnh hổ, hổ phách||
弈|dịch|||
莱|lai|||
懿|ý|||
伽|già|già lam||
沈|thẩm (trầm)|họ Thẩm||
溪|khê|khê cốc||
官|quan|quan chức, sĩ quan||
婉|uyển|uyển chuyển||
嫦|thường (hằng)|Hằng Nga||
娥|nga|Hằng Nga, tố nga||
猪|trư|Trư Bát Giới||
戒|giới|giới luật, cảnh giới||
古|cổ|cổ đại, cổ điển||
瑶|dao|dao trì||
曜|diệu|||
施|thi|thi hành, thực thi||
蒙|mông|Mông Cổ||
犽|nha|||
恬|điềm|điềm đạm, điềm tĩnh||
洛|lạc|Lạc Dương||
澜|lan|ba lan||
震|chấn|địa chấn, chấn động||
艾|ngải|ngải cứu||
琳|lâm|||
缨|anh|||
暃|phỉ (phi)|||
桑|tang|tang thương||
启|khải|khải thị, khởi khải||
戈|qua|can qua||
娅|á|||
怀|hoài|hoài nghi, hoài bão||
奥|áo|áo bí||
莉|lị|mạt lị (hoa nhài)||
诺|nặc (lạc)|hứa nặc||
敖|ngao|||
命|mệnh (mạng)|vận mệnh, sinh mệnh||
缘|duyên|duyên phận, nhân duyên||
权|quyền|quyền lực, nhân quyền||
蚩|xi|Xi Vưu||
奼|xá|||
禹|vũ|Đại Vũ||
卢|lư|họ Lư||
维|duy|duy trì, tư duy||
贝|bối|bảo bối||
绯|phi|||
泪|lệ|lệ rơi, huyết lệ||
葵|quỳ|hướng dương quỳ||
芬|phân|||
妮|ni|||
索|sách (tác)|sưu sách||
鹤|hạc|chim hạc, bạch hạc||
石|thạch|thạch anh, hóa thạch||
厅|sảnh|đại sảnh||
背|bối|||
任|nhiệm|nhiệm vụ, trách nhiệm||
频|tần|tần số||
榜|bảng|bảng vàng||
框|khuông|||
昵|nật|||
称|xưng (xứng)|xưng hô, đối xứng||
改|cải|cải tạo, cải cách||
验|nghiệm|kinh nghiệm, thí nghiệm||
倍|bội|bội số||
券|khoán|chứng khoán||
充|sung|bổ sung, sung túc||
值|trị|giá trị||
购|cấu|||
赠|tặng|tặng phẩm, hiến tặng||
兑|đoái|||
抽|trừu|trừu tượng||
奖|tưởng (thưởng)|giải thưởng||
励|lệ|khích lệ||
领|lãnh (lĩnh)|lãnh đạo, bản lĩnh||
取|thủ|thủ tiêu, tiến thủ||
签|thiêm|||
令|lệnh|mệnh lệnh, pháp lệnh||
限|hạn|giới hạn, hạn chế||
熟|thục|thành thục, thuần thục||
度|độ|nhiệt độ, mức độ||
誉|dự|danh dự, vinh dự||
亲|thân|thân mật, song thân||
密|mật|bí mật, mật thiết||
徒|đồ|môn đồ, tín đồ||
恋|luyến|lưu luyến, quyến luyến||
闺|khuê|khuê phòng, khuê các||
蜜|mật|mật ong||
粉|phấn|phấn hoa||
丝|ti (tơ)|||
巅|điên|||
峰|phong|cao phong||
娱|ngu|||
模|mô|mô hình, quy mô||
式|thức|hình thức, công thức||
训|huấn|huấn luyện, giáo huấn||
营|doanh|doanh trại, kinh doanh||
邀|yêu|||
观|quan|quan sát, tham quan||
播|bá|truyền bá, quảng bá||
荐|tiến|tiến cử||
版|bản|xuất bản, phiên bản||
设|thiết|thiết kế, kiến thiết||
置|trí|bố trí, vị trí||
基|cơ|cơ sở, cơ bản||
础|sở|cơ sở||
质|chất|chất lượng, bản chất||
帧|tránh|||
率|suất (soái)|hiệu suất, tỷ suất||
辨|biện|biện biệt||
效|hiệu|hiệu quả, hữu hiệu||
麦|mạch|lúa mạch||
敏|mẫn|mẫn cảm, minh mẫn||
按|án|||
键|kiện|||
摇|dao|dao động||
杆|can|||
局|cục|kết cục, bố cục||
义|nghĩa|ý nghĩa, chính nghĩa||
轮|luân|luân hồi, pháp luân||
普|phổ|phổ thông, phổ biến||
补|bổ|bổ sung, tu bổ||
锁|tỏa|phong tỏa||
标|tiêu|mục tiêu, tiêu chuẩn||
闭|bế|bế mạc, bế tắc||
显|hiển|hiển thị, hiển nhiên||
示|thị|biểu thị, chỉ thị||
默|mặc|trầm mặc, mặc định||
保|bảo|bảo vệ, bảo tồn||
存|tồn|tồn tại, bảo tồn||
恢|khôi|khôi phục||
确|xác|chính xác, xác định||
消|tiêu|tiêu diệt, tiêu hóa||
返|phản|||
络|lạc|liên lạc, mạch lạc||
延|diên|diên trì||
省|tỉnh|tỉnh lỵ||
载|tải (tái)|vận tải, đăng tải||
资|tư|tư bản, tư liệu||
源|nguyên|tài nguyên, nguồn gốc||
缓|hoãn|trì hoãn, hòa hoãn||
账|trướng|||
登|đăng|đăng ký, đăng nhập||
录|lục|ghi lục, kỷ lục||
私|tư|riêng tư, tư nhân||
屏|bình|bình phong||
蔽|tế|che tế||
证|chứng|chứng minh, chứng cứ||
勇|dũng|dũng cảm||
爆|bộc (bạo)|bộc phát||
裂|liệt|phân liệt||
撞|tràng|||
熔|dung|dung nham||
岩|nham|nham thạch||
崩|băng|băng hoại||
愈|dũ|||
微|vi|vi mô, tinh vi||
绽|trán|||
华|hoa|Trung Hoa, hoa lệ||
缭|liêu|||
乱|loạn|hỗn loạn||
惊|kinh|kinh ngạc, kinh động||
翔|tường|phi tường||
兼|kiêm|kiêm nhiệm||
漫|mạn|lãng mạn||
炮|pháo|đại pháo, pháo binh||
规|quy|quy định, nội quy||
偶|ngẫu|ngẫu nhiên, ngẫu tượng||
魅|mị|mị lực||
崇|sùng|sùng bái, sùng kính||
审|thẩm|thẩm phán, thẩm vấn||
判|phán|phán xét, thẩm phán||
至|chí|chí tôn, chí ít||
尊|tôn|tôn trọng, tôn nghiêm||
迸|bính|||
翻|phiên|phiên dịch||
滚|cổn|||
弹|đạn (đàn)|bom đạn, đàn hồi||
究|cứu|nghiên cứu||
弩|nỗ|cung nỗ||
压|áp|áp lực, áp bức||
豚|đồn|||
敌|địch|kẻ địch, vô địch||
鲨|sa|||
志|chí|ý chí, chí hướng||
蝶|điệp|hồ điệp||
蝴|hồ|hồ điệp||
磁|từ|từ trường, từ tính||
障|chướng|chướng ngại, bảo chướng||
爪|trảo|||
哀|ai|bi ai, ai oán||
贯|quán|quán xuyến, nhất quán||
吻|vẫn|||
弧|hồ|hồ quang||
瞬|thuấn|||
幻|huyễn (ảo)|huyễn hoặc, ảo ảnh||
飙|tiêu|||
慑|nhiếp|||
飓|cụ|||
漏|lậu|buôn lậu, lậu hồ||
逝|thệ|||
恶|ác (ố)|độc ác, tội ác||
致|trí|trí mạng, nhất trí||
善|thiện|lương thiện, từ thiện||
诊|chẩn|chẩn đoán||
断|đoạn|phán đoán, đoạn tuyệt||
威|uy|uy lực, uy nghiêm||
箍|cô|vòng kim cô||
傲|ngạo|ngạo mạn, kiêu ngạo||
嘲|trào|trào phúng||
讽|phúng|châm phúng, trào phúng||
翼|dực|||
仆|bộc|nô bộc||
饕|thao|Thao Thiết||
餮|thiết|Thao Thiết||
统|thống|thống nhất, truyền thống||
斩|trảm|trảm quyết||
引|dẫn|hướng dẫn, dẫn dắt||
燃|nhiên|nhiên liệu||
浩|hạo|hạo nhiên||
荡|đãng|phóng đãng||
矢|thỉ|||
烽|phong|phong hỏa||
赤|xích|xích đạo, Xích Bích||
壁|bích|bích họa||
豪|hào|hào kiệt, phú hào||
卷|quyển|quyển sách||
羁|ky|||
涌|dũng|||
叹|thán|cảm thán, thán phục||
临|lâm|giáng lâm, lâm thời||
争|tranh|chiến tranh, cạnh tranh||
纵|tung (túng)|tung hoành, phóng túng||
横|hoành (hoạnh)|tung hoành||
浴|dục|||
枭|kiêu|kiêu hùng||
嗜|thị|thị hiếu||
侠|hiệp|hiệp khách, võ hiệp||
丽|lệ|mỹ lệ, diễm lệ||
幕|mạc (mộ)|khai mạc, bế mạc||
凶|hung|hung ác, hung thủ||
逃|đào|đào tẩu, đào ngũ||
脱|thoát|thoát thân, giải thoát||
朝|triều (triêu)|triều đình, triều đại||
渡|độ|quá độ||
陷|hãm|hãm hại, khuyết hãm||
阵|trận|trận chiến, trận địa||
畏|úy|úy kỵ||
釜|phủ|||
沉|trầm|trầm tĩnh, trầm mặc||
舟|chu|||
帝|đế|hoàng đế, đế quốc||
严|nghiêm|nghiêm khắc, trang nghiêm||
予|dữ (dư)|||
夺|đoạt|chiếm đoạt, tước đoạt||
诫|giới|huấn giới||
赴|phó|||
偃|yển|Yển Nguyệt||
印|ấn|ấn tượng, in ấn||
落|lạc|lạc hậu, tọa lạc||
焰|diễm|||
混|hỗn|hỗn hợp, hỗn loạn||
沌|độn|hỗn độn||
舍|xả (xá)|cư xá, xả thân||
旋|toàn|toàn phong||
潜|tiềm|tiềm năng, tiềm ẩn||
弦|huyền|đàn huyền cầm||
炙|chích (chá)|||
芒|mang|quang mang||
罚|phạt|hình phạt, xử phạt||
恐|khủng|khủng bố, khủng hoảng||
吓|hách|hách dịch||
凋|điêu|điêu tàn||
锢|cố|cấm cố||
蚀|thực|nhật thực, nguyệt thực||
匿|nặc|nặc danh, ẩn nặc||
垒|lũy|thành lũy||
蜂|phong|||
炎|viêm|viêm nhiệt||
扇|phiến|||
鹰|ưng|chim ưng||
胧|lung|mông lung||
燕|yến (yên)|chim yến||
细|tế|tế bào, tinh tế||
誓|thệ|tuyên thệ||
咆|bào|||
哮|hao|||
晖|huy|xuân huy||
灼|chước|||
霰|tản|||
卒|tốt|binh tốt||
牢|lao|nhà lao, lao ngục||
兽|thú|dã thú, mãnh thú||
性|tính|tính cách, giới tính||
探|thám|thám tử, thám hiểm||
谛|đế|chân đế||
谍|điệp|gián điệp, điệp viên||
遁|độn|độn thổ||
佑|hựu|phù hựu||
仪|nghi|nghi thức, nghi lễ||
湮|yên|||
吞|thôn|thôn tính||
智|trí|trí tuệ, trí thông minh||
转|chuyển|chuyển động, di chuyển||
乾|càn (kiền)|càn khôn||
坤|khôn|càn khôn||
妄|vọng|vọng tưởng||
醒|tỉnh|tỉnh táo, thức tỉnh||
敬|kính|kính trọng, tôn kính||
胡|hồ|người Hồ||
笳|già|tiếng hồ già||
忧|ưu|ưu tư, ưu phiền||
曲|khúc|ca khúc, khúc nhạc||
尖|tiêm|||
绫|lăng|lăng la||
谋|mưu|mưu kế, âm mưu||
梭|thoa|||
警|cảnh|cảnh sát, cảnh cáo||
台|đài|đài truyền hình, lâu đài||
川|xuyên|sơn xuyên||
鲤|lý|lý ngư||
跃|dược|hoạt dược||
潮|triều|thủy triều, cao trào||
宿|túc|ký túc xá||
绝|tuyệt|tuyệt đối, tuyệt vọng||
桥|kiều|||
漩|toàn|||
涡|oa|||
祭|tế|tế lễ||
烛|chúc|hoa chúc||
堕|đọa|đọa lạc, sa đọa||
契|khế|khế ước||
冢|trủng|||
雌|thư|thư hùng||
雾|vụ|||
修|tu|tu sửa, tu hành||
躯|khu|||
瞄|miêu|||
谧|mật|tĩnh mật||
序|tự|thứ tự, trật tự||
章|chương|chương trình, huy chương||
钩|câu|||
屈|khuất|khuất phục, bất khuất||
踏|đạp|||
靡|mỹ|phong mỹ||
食|thực|thực phẩm, ẩm thực||
萦|oanh|||
绕|nhiễu|||
泡|phao (bào)|bào ảnh||
煌|hoàng|huy hoàng||
指|chỉ|chỉ dẫn, chỉ huy||
创|sáng|sáng tạo, khai sáng||
造|tạo|chế tạo, cấu tạo||
迁|thiên|biến thiên||
毁|hủy|hủy diệt, phá hủy||
卦|quái|bát quái||
岑|sầm|họ Sầm||
归|quy|quy y, quy tụ||
叶|diệp|||
孤|cô|cô đơn, cô độc||
鹜|vụ|||
霞|hà|||
鸿|hồng|chim hồng, hồng nhạn||
霓|nghê|Nghê Thường||
裳|thường|y thường||
恨|hận|thù hận, ân hận||
寸|thốn|tấc, thốn||
劲|kình (kính)|kình lực||
啸|khiếu|||
镇|trấn|thị trấn, trấn áp||
械|giới|cơ giới, khí giới||
入|nhập|nhập khẩu, xâm nhập||
劫|kiếp|kiếp nạn||
控|khống|khống chế||
雏|sồ|||
鸾|loan|loan phượng||
散|tán (tản)|phân tán, giải tán||
劈|phách|||
浪|lãng|lãng mạn, phóng lãng||
涛|đào|ba đào||
骇|hãi|kinh hãi||
帆|phàm|||
荒|hoang|hoang vu, hoang dã||
芜|vu|hoang vu||
域|vực|khu vực, lĩnh vực||
困|khốn|khốn khổ, khốn đốn||
躁|táo|táo bạo||
奏|tấu|hòa tấu, tiết tấu||
咪|mi|||
炸|tạc|tạc đạn||
综|tổng (tông)|tổng hợp||
款|khoản|điều khoản, tài khoản||
灰|hôi|||
篆|triện|chữ triện||
势|thế|thế lực, tư thế||
鳞|lân|||
盈|doanh|doanh lợi||
辰|thần (thìn)|tinh thần (sao trời)||
璇|toàn|||
毫|hào|||
蹦|băng|||
倒|đảo|đảo lộn, lật đảo||
耙|bá|||
圈|quyển (khuyên)|||
辟|tịch (bích)|khai tịch||
鹿|lộc|||
若|nhược|nhược bằng||
兮|hề|||
飒|táp|||
萧|tiêu|tiêu điều||
独|độc|độc lập, cô độc||
立|lập|lập trường, thành lập||
隙|khích|hiềm khích||
彩|thái (thải)|sắc thái||
赐|tứ|ân tứ||
尘|trần|trần thế, phong trần||
鞘|sao|||
纱|sa|lụa sa||
缚|phược|thúc phược||
骛|vụ|||
稷|tắc|xã tắc||
科|khoa|khoa học, khoa kỹ||
驰|trì|||
纳|nạp|nạp tiền, tiếp nạp||
浑|hồn (hỗn)|||
轰|oanh|oanh tạc||
线|tuyến|tuyến đường, vô tuyến||
铸|chú|||
雍|ung|ung dung||
众|chúng|quần chúng, công chúng||
林|lâm|lâm nghiệp, sơn lâm||
蛮|man|man rợ, dã man||
喷|phún|phún xuất||
霆|đình|lôi đình||
钧|quân|thiên quân||
桂|quế|nguyệt quế||
盛|thịnh|thịnh vượng, hưng thịnh||
掠|lược|xâm lược||
锦|cẩm|gấm, cẩm tú||
襕|lan|||
紧|khẩn|khẩn cấp, khẩn trương||
眸|mâu|||
檐|thiềm|||
萤|huỳnh|huỳnh quang||
乘|thừa|thừa cơ, phép thừa||
移|di|di động, di chuyển||
砂|sa|sa thạch||
映|ánh|phản ánh||
随|tùy|tùy ý, tùy tùng||
拨|bát|||
秀|tú|ưu tú, tuấn tú||
稍|sảo|||
摸|mô|||
籁|lại|||
洞|động|hang động||
察|sát|quan sát, khảo sát||
途|đồ|tiền đồ||
溯|tố|||
阱|tịnh|||
汗|hãn|Khả Hãn||
蛇|xà|mãng xà||
使|sử (sứ)|sử dụng, sứ giả||
獠|liêu|||
焚|phần|||
吟|ngâm|ngâm thơ||
怨|oán|oán hận, ai oán||
际|tế|quốc tế, thực tế||
盗|đạo|đạo tặc||
亦|diệc|||
瞒|man|||
仙|tiên|thần tiên||
汇|hối (vị)|hối đoái||
齐|tề|chỉnh tề, nhất tề||
魄|phách|hồn phách, khí phách||
象|tượng|hiện tượng, đối tượng||
通|thông|giao thông, thông minh||
掷|trịch|||
薄|bạc|bạc mệnh, đạm bạc||
掌|chưởng|chưởng môn||
擎|kình|||
罡|cương|thiên cương||
驾|giá|xa giá||
穷|cùng|bần cùng, vô cùng||
江|giang|trường giang, giang hồ||
渺|diễu|||
念|niệm|ý niệm, kỷ niệm||
殳|thù|||
倾|khuynh|khuynh hướng, khuynh đảo||
狐|hồ|hồ ly||
炫|huyễn|||
测|trắc|trắc nghiệm||
骨|cốt|cốt nhục, xương cốt||
缠|triền|||
霄|tiêu|||
撼|hám|||
岳|nhạc|sơn nhạc||
俱|câu|||
琴|cầm|dương cầm, cầm kỳ||
梁|lương|||
鼎|đỉnh|cửu đỉnh||
嘟|đô|||
狠|ngận|||
翎|linh|||
麾|huy|chỉ huy, huy hạ||
召|triệu|triệu tập, hiệu triệu||
骤|sậu|||
旌|tinh|tinh kỳ||
焉|yên|||
寂|tịch|tịch mịch||
器|khí|vũ khí, khí cụ||
妙|diệu|diệu kỳ, tuyệt diệu||
脉|mạch|mạch máu, động mạch||
增|tăng|gia tăng, tăng cường||
`;
