// Thông tin từng chữ Hán, dùng trong trang chi tiết của từ (detail.js).
// Mỗi dòng: chữ | âm Hán Việt (âm khác) | từ tiếng Việt có chữ này | cấu tạo | mẹo nhớ
// Cấu tạo: các phần nối bằng dấu +, phần có dấu * chỉ gợi âm đọc. Để trống nếu không tách được.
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
`;
