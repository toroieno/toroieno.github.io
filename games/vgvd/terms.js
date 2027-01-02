// Dịch nội dung chỉnh tướng, trang bị ở updates.js. Mỗi dòng: chữ Trung|nghĩa Việt.
// Câu nào còn sót chữ Trung sau khi dịch thì trang hiện nguyên văn, nên thiếu câu không làm sai trang.
// Muốn dịch thêm: chép đúng một dòng của câu gốc vào SENTENCES. Công thức như (+0.8额外Ad) cứ để nguyên, máy tự đổi.
(() => {
  const read = s => new Map(s.trim().split('\n').map(l => { const i = l.indexOf('|'); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; }));

  // Từ và cụm từ, thay lần lượt từ dài đến ngắn
  const WORDS = read(`
基础伤害|sát thương cơ bản
额外伤害|sát thương thêm
持续伤害|sát thương theo thời gian
技能伤害|sát thương chiêu
旋转伤害|sát thương khi xoay
灼烧伤害|sát thương thiêu đốt
爆炸伤害|sát thương nổ
斩杀伤害|sát thương kết liễu
冲锋伤害|sát thương lao tới
火种伤害|sát thương mồi lửa
萤火伤害|sát thương đom đóm
强化伤害|sát thương cường hóa
真实伤害|sát thương chuẩn
物理伤害|sát thương vật lý
法术伤害|sát thương phép
伤害范围|phạm vi sát thương
强普伤害|sát thương đánh thường cường hóa
强化普攻冷却时间|hồi chiêu đánh thường cường hóa
强化普攻额外伤害|sát thương thêm của đánh thường cường hóa
强化普攻生命回复|hồi máu của đánh thường cường hóa
强化普攻|đánh thường cường hóa
自动结束效果调整|chỉnh hiệu ứng khi tự kết thúc
效果调整|chỉnh hiệu ứng
效果优化|cải thiện hiệu ứng
新增效果|hiệu ứng mới
移除效果|bỏ hiệu ứng
调整内容|nội dung chỉnh
特性条显示优化|cải thiện thanh nội tại
墙体跳跃优化|cải thiện nhảy tường
死亡判定优化|cải thiện cách tính hạ gục
手感优化|thao tác mượt hơn
冷却时间|hồi chiêu
冷却时长|hồi chiêu
施法距离|tầm dùng chiêu
位移距离|quãng lướt
范围成长|phạm vi tăng theo cấp
增加移速|tăng tốc chạy
爆发移速|tốc chạy bộc phát
狩猎移速|tốc chạy khi săn
获得移速|nhận tốc chạy
自身加速|tốc chạy của bản thân
加速效果|hiệu ứng tăng tốc
减速效果|hiệu ứng làm chậm
护盾效果|hiệu ứng khiên
获得护盾|nhận khiên
护盾和加速时长|thời gian khiên và tăng tốc
护盾持续时间|thời gian khiên
持续时间|thời gian kéo dài
持续时长|thời gian kéo dài
潜水时间|thời gian lặn
基础回复|hồi máu cơ bản
回复生命|hồi máu
生命回复|hồi máu
生命值|máu
攻击速度|tốc đánh
物理攻击|công vật lý
法术攻击|công phép
物理防御|giáp vật lý
法术防御|giáp phép
最大生命值|máu tối đa
冷却缩减|giảm hồi chiêu
移动速度|tốc chạy
暴击率|tỷ lệ chí mạng
物理穿透|xuyên giáp vật lý
法术穿透|xuyên giáp phép
韧性|kháng hiệu ứng
蓝量消耗|năng lượng tiêu hao
蓝耗|năng lượng tiêu hao
掌劲|Chưởng kình
拳劲|Quyền kình
靠劲|Kháo kình
惊云|Kinh Vân
回复|hồi máu
护盾|khiên
新增|mới
固定|cố định
移除|bỏ
冻结|đóng băng
造成|gây
次|lần
秒|giây
被动|nội tại
主动|kích hoạt
血统|Huyết Thống
冰甲|Băng Giáp
冲击|Xung Kích
`);

  const SENTENCES = read(`
优化了王维大招期间子弹的转向操控|Điều khiển hướng đạn dễ hơn khi Vương Duy dùng chiêu cuối
使用一技能后，普攻将会在目标之间弹射（三技能飞轮可作为弹射目标），最多弹射3次，每次造成20%物理伤害|Sau khi dùng chiêu 1, đánh thường nảy giữa các mục tiêu (phi luân của chiêu 3 cũng tính là mục tiêu), nảy tối đa 3 lần, mỗi lần gây 20% sát thương vật lý
160(+80/Lv)(+0.6Ad)(视为普攻行为)|160(+80/Lv)(+0.6Ad) (tính là đánh thường)
140(+70/Lv)(+0.4额外Ad)(中心位置造成2倍伤害）|140(+70/Lv)(+0.4额外Ad) (ở giữa gây gấp 2 lần)
64(+32/Lv)(+0.28Ad)(中心位置造成1.5倍伤害，每3次伤害视为1次普攻行为，可触发普攻吸血与法球效果，AD加成部分可暴击，频率受攻速影响）|64(+32/Lv)(+0.28Ad) (ở giữa gây gấp 1,5 lần; cứ 3 lần gây sát thương tính là 1 lần đánh thường, kích hoạt được hút máu và hiệu ứng khi đánh; phần cộng theo AD có thể chí mạng; nhịp đánh theo tốc đánh)
关闭法阵时如果伽罗处于法阵内保留100%增益效果|Khi tắt trận pháp, nếu Già La đứng trong đó thì giữ 100% hiệu ứng tăng cường
伽罗处于法阵内可再次使用技能向指定方向瞬移至法阵边缘(点击释放会瞬移至面朝方向边缘)，瞬移结束后关闭法阵并使伽罗获得50%增益效果|Già La đứng trong trận pháp có thể dùng lại chiêu để dịch chuyển tới mép trận theo hướng chọn (bấm nhanh thì tới mép phía trước mặt), sau đó trận pháp tắt và Già La nhận 50% hiệu ứng tăng cường
萤火之力储备时间受50%冷却缩减影响|Thời gian tích đom đóm được hưởng 50% giảm hồi chiêu
4~6层萤火之力，可以缓慢移动施法|Có 4~6 tầng đom đóm thì được di chuyển chậm khi dùng chiêu
7~9层萤火之力可以较快移动施法|Có 7~9 tầng đom đóm thì được di chuyển khá nhanh khi dùng chiêu
飞行速度优化，起飞时速度更快，随后平缓飞行|Bay mượt hơn: lúc cất cánh nhanh hơn, sau đó bay đều
光之草丛召唤后，立即对周围的每名英雄释放2只萤火虫，造成伤害(敌人)和回复(友军)，此后每秒朝周围英雄(最多1敌1友)持续释放萤火虫|Gọi bụi cỏ ánh sáng xong, thả ngay 2 đom đóm vào mỗi tướng xung quanh, gây sát thương cho địch và hồi máu cho đồng đội; sau đó mỗi giây tiếp tục thả vào tướng ở gần (tối đa 1 địch, 1 đồng đội)
怀真持续获得精力(回复速率随等级提升，上限三格)，精力满后可使用强化普攻直至靠劲被打出，强化普攻按精力格从右至左分别对应掌劲、拳劲、靠劲，每一击消耗一格精力，精力恢复期间，可快速打出基础力劲普攻，造成60~120(+0.75Ad)物理伤害|Triệu Hoài Chân tự hồi tinh lực (nhanh dần theo cấp, tối đa 3 ô). Đầy tinh lực thì được dùng đánh thường cường hóa, lần lượt là Chưởng kình, Quyền kình, Kháo kình, mỗi đòn tốn 1 ô. Trong lúc hồi tinh lực, đòn đánh thường cơ bản ra nhanh và gây 60~120(+0.75Ad) sát thương vật lý
突进至敌人身边并造成60~120(+0.75Ad)物理伤害|Lao tới cạnh địch và gây 60~120(+0.75Ad) sát thương vật lý
造成2次伤害，第一击造成40~80(+0.5Ad)物理伤害，第二击造成25~50(+0.3Ad)物理伤害并获得180~360(+2.5%额外生命)回复|Đánh 2 lần: lần đầu gây 40~80(+0.5Ad) sát thương vật lý, lần sau gây 25~50(+0.3Ad) sát thương vật lý và hồi 180~360(+2.5%额外生命) máu
短暂蓄力后造成110~220(+1.3Ad)(+3%已损生命)物理伤害|Gồng ngắn rồi gây 110~220(+1.3Ad)(+3%已损生命) sát thương vật lý
普攻速度受攻速影响|Nhịp đánh thường theo tốc đánh
怀真选择一个可用方向位移，获得400(+80/Lv)(+6%额外生命)护盾，若范围内有敌人则进入招架姿态，抵挡第一次受到的硬控并朝攻击者方向反击，造成150(+30/Lv)(+0.5额外Ad)物理伤害和晕眩与击退，结束招架姿态对范围内敌人造成305(+61/Lv)(+1.0额外Ad)物理伤害，不同方向产生不同效果：|Triệu Hoài Chân lướt theo một hướng còn dùng được, nhận khiên 400(+80/Lv)(+6%额外生命). Nếu có địch trong phạm vi thì vào thế đỡ: chặn khống chế cứng đầu tiên và phản đòn về phía kẻ tấn công, gây 150(+30/Lv)(+0.5额外Ad) sát thương vật lý, làm choáng và đẩy lùi. Kết thúc thế đỡ thì gây 305(+61/Lv)(+1.0额外Ad) sát thương vật lý cho địch trong phạm vi. Mỗi hướng có hiệu ứng riêng:
阳(左侧)方向：击退附近敌人(无控制效果)并额外造成25%伤害|Hướng Dương (trái): đẩy lùi địch ở gần (không khống chế) và gây thêm 25% sát thương
阴(右侧)方向：牵引附近敌人(无控制效果)并额外获得25%护盾|Hướng Âm (phải): kéo địch ở gần (không khống chế) và nhận thêm 25% khiên
若范围内没有敌人立刻返还50%冷却时间和法力消耗，各方向冷却单独计算(冷却时间：10~8)|Nếu không có địch trong phạm vi thì hoàn ngay 50% hồi chiêu và năng lượng; mỗi hướng hồi chiêu riêng (10~8 giây)
效果调整：位移距离|Chỉnh hiệu ứng: quãng lướt
怀真打出云手并获得霸体，在身边形成气旋保护自身获得20%~40%减伤，持续对周围敌人造成200(+100/Lv)(+0.6额外Ad)物理伤害(0.5秒1次)并根据【气定神凝】就绪情况产生不同效果：|Triệu Hoài Chân ra Vân Thủ và miễn khống chế, tạo luồng khí quanh người giúp giảm 20%~40% sát thương nhận vào, gây 200(+100/Lv)(+0.6额外Ad) sát thương vật lý cho địch xung quanh (0,5 giây một lần). Hiệu ứng thêm tùy chiêu 2 đang sẵn sàng hướng nào:
阴就绪：每0.5s获得40(+20/Lv)(+0.6%额外生命)护盾|Hướng Âm sẵn sàng: mỗi 0,5 giây nhận khiên 40(+20/Lv)(+0.6%额外生命)
阳就绪：每0.5s额外造成40(+20/Lv)(+0.12额外Ad)物理伤害|Hướng Dương sẵn sàng: mỗi 0,5 giây gây thêm 40(+20/Lv)(+0.12额外Ad) sát thương vật lý
气旋吸收飞行物，随后凝聚成气向选定敌人发出，造成范围500(+250/Lv)(+1.6额外Ad)物理伤害(目标血量越低伤害越高)，当目标生命低于50%时达到伤害上限并造成1000(+500/Lv)(+3.2额外Ad)物理伤害，被吸收的飞行物会随气弹一起打出，额外造成30(+15/Lv)(+0.1额外Ad)伤害|Luồng khí hút vật thể bay, rồi dồn thành khí đánh vào địch được chọn, gây 500(+250/Lv)(+1.6额外Ad) sát thương vật lý diện rộng (mục tiêu càng ít máu thì càng đau). Mục tiêu dưới 50% máu thì chịu mức tối đa 1000(+500/Lv)(+3.2额外Ad) sát thương vật lý. Vật thể bị hút được bắn ra cùng, mỗi vật gây thêm 30(+15/Lv)(+0.1额外Ad) sát thương
修复了刀锋宝贝一技能护盾和加速持续时间异常的问题|Sửa lỗi thời gian khiên và tăng tốc ở chiêu 1 của Đao Phong Bảo Bối
王维引领山岚回转，短暂减速快速调整方向|Vương Duy dẫn mây núi quay lại, chậm đi một chút để đổi hướng nhanh
王维结束穿行，向当前心神所在处位置发出一道雾旋，飞行路径造成150(+75/Lv)(+0.3Ap)法术伤害，在终点雾旋会扩散炸开，造成400(+200/Lv)(+0.8Ap)法术伤害|Vương Duy dừng bay và bắn một luồng sương xoáy tới vị trí tâm thần đang ở. Trên đường bay gây 150(+75/Lv)(+0.3Ap) sát thương phép, tới nơi thì nổ gây 400(+200/Lv)(+0.8Ap) sát thương phép
优化转向速度，略微提升飞行过程中伤害触发间隔|Đổi hướng mượt hơn, tăng nhẹ khoảng cách giữa các lần gây sát thương khi bay
时间结束后自动落地|Hết giờ thì tự đáp xuống
时间结束后发出雾旋|Hết giờ thì bắn ra luồng sương xoáy
修复了兰陵王在隐身状态下空放一技能特效显示异常的问题|Sửa lỗi hình ảnh khi Lan Lăng Vương đang tàng hình mà dùng chiêu 1 không trúng ai
普攻现在会被非英雄单位阻挡|Đánh thường giờ bị lính, quái và các đơn vị không phải tướng chặn lại
450(单人)/375(抱队友)|450 (một mình) / 375 (khi ôm đồng đội)
弹射5~7次|Nảy 5~7 lần
固定6次|Luôn nảy 6 lần
拥有寒冰护盾时，在水域额外获得25~50点移动速度|Khi có khiên băng, nhận thêm 25~50 tốc chạy trên vùng nước
王昭君对冰冻敌人会额外造成150(+30/Lv)(+0.2Ap)法术伤害|Vương Chiêu Quân gây thêm 150(+30/Lv)(+0.2Ap) sát thương phép cho địch bị đóng băng
王昭君对冰冻敌人造成伤害时会额外触发碎冰：对目标及附近的敌人造成135(+27/Lv)(+0.26Ap)法术伤害|Khi Vương Chiêu Quân gây sát thương cho địch bị đóng băng, băng vỡ gây 135(+27/Lv)(+0.26Ap) sát thương phép cho mục tiêu và địch ở gần
一技能牵引过程中释放三技能，依然可解锁第二次牵引|Dùng chiêu 3 khi đang kéo bằng chiêu 1 thì vẫn mở được lần kéo thứ hai
刷新二技能冷却|Làm mới hồi chiêu của chiêu 2
额外获得一次二技能的使用机会|Nhận thêm một lần dùng chiêu 2
修复了空空儿分身存在时推塔按键异常的问题|Sửa lỗi nút đánh trụ khi phân thân của Không Không Nhi còn tồn tại
修复了刀锋宝贝一技能爆发移速未正常线性衰减的问题|Sửa lỗi tốc chạy bộc phát ở chiêu 1 của Đao Phong Bảo Bối không giảm dần đúng cách
当双方均达到15级时，选定友方刀锋宝贝释放，额外赋予其霸体|Khi cả hai đạt cấp 15, dùng lên Đao Phong Bảo Bối đồng đội sẽ cho tướng đó miễn khống chế
下潜状态可使用普攻键释放强化普攻（若存在强化普攻次数）|Khi đang lặn có thể bấm nút đánh thường để ra đòn cường hóa (nếu còn lượt)
对血量低于500~1000的非英雄单位造成伤害，可直接玉化斩杀|Gây sát thương cho đơn vị không phải tướng còn dưới 500~1000 máu thì hạ gục ngay
支持从传送阵一侧跳跃至另一侧|Nhảy được từ bên này sang bên kia cổng dịch chuyển
新增强普特性条显示|Thêm thanh hiển thị đánh thường cường hóa
解除技能持续期间一技能禁用|Không còn bị khóa chiêu 1 trong lúc chiêu này có hiệu lực
每3层印记增加1格特性条|Mỗi 3 tầng ấn tăng 1 ô thanh nội tại
每层印记可增加1/3格特性条|Mỗi tầng ấn tăng 1/3 ô thanh nội tại
对小兵/野怪伤害提高40%/降低40%|Sát thương lên lính tăng 40%, lên quái rừng giảm 40%
提高20%/降低20%|Lên lính tăng 20%, lên quái rừng giảm 20%
120~240(+1.8%额外生命)(血量越低回复越高,最高2倍)|120~240(+1.8%额外生命) (càng ít máu hồi càng nhiều, tối đa gấp 2)
航行直接命中敌人时，孙策会向后跳跃一小段距离|Khi thuyền đâm trúng địch, Tôn Sách nhảy lùi một đoạn ngắn
船体爆炸命中敌人时获得5层不屈效果|Thuyền nổ trúng địch thì nhận 5 tầng Bất Khuất
获得4/6/8层不屈效果|Nhận 4/6/8 tầng Bất Khuất
航行期间不再禁用自身其他技能，并可预输入一、二技能|Khi đang lái thuyền không còn bị khóa chiêu khác, có thể bấm trước chiêu 1 và 2
优化基础击退距离|Cải thiện khoảng cách đẩy lùi cơ bản
第一个施法台|Đài thi pháp thứ nhất
第二个施法台|Đài thi pháp thứ hai
第三个施法台|Đài thi pháp thứ ba
增加75射程|Tăng 75 tầm đánh
增加35(+7/Lv)射程|Tăng 35(+7/Lv) tầm đánh
额外增加25射程|Tăng thêm 25 tầm đánh
额外增加50射程|Tăng thêm 50 tầm đánh
额外增加50%射程提升效果|Tăng thêm 50% mức cộng tầm đánh
额外增加100%射程提升效果|Tăng thêm 100% mức cộng tầm đánh
选中墙体近距离返还冷却时间|Hoàn hồi chiêu khi chọn tường ở gần
摸鱼减少三技能冷却：1%（随机1，1.5，2倍）|Mỗi lần "lười" giảm 1% hồi chiêu của chiêu 3 (ngẫu nhiên nhân 1, 1,5 hoặc 2)
回旋踢过程中目标死亡视作击杀目标，可以获得全额奖励（回复+力劲回复）|Mục tiêu chết khi đang bị đá xoay thì tính là hạ gục, nhận đủ phần thưởng (hồi máu và hồi lực)
被动-无畏：调整为逐层掉落|Nội tại Vô Úy: giờ mất dần từng tầng
新增被动-碎甲：对敌方英雄造成伤害时击碎10%物理防御（持续5秒，冷却7.5秒）|Thêm nội tại Toái Giáp: gây sát thương cho tướng địch thì phá 10% giáp vật lý (kéo dài 5 giây, hồi 7,5 giây)
新增被动-刃伤：受到伤害时反伤20~40真实伤害（冷却1秒）|Thêm nội tại Nhận Thương: khi bị đánh, phản lại 20~40 sát thương chuẩn (hồi 1 giây)
被动-冰甲：移除10%韧性|Nội tại Băng Giáp: bỏ 10% kháng hiệu ứng
主动-冲击：造成100~200法术伤害 → 200~400法术伤害|Kích hoạt Xung Kích: gây 100~200 sát thương phép → 200~400 sát thương phép
被动-回魂：效果调整：生命值低于30%时5秒内回复375~750生命值 → 生命值低于40%时1秒内回复160~320(+4%最大生命值)生命值，每次普攻行为命中敌人回复30~60(+0.8%最大生命值)生命值(持续4秒，普攻回复远程翻倍)|Nội tại Hồi Hồn: dưới 30% máu thì hồi 375~750 máu trong 5 giây → dưới 40% máu thì hồi 160~320(+4%最大生命值) máu trong 1 giây, và mỗi đòn đánh thường trúng địch hồi 30~60(+0.8%最大生命值) máu (kéo dài 4 giây, tướng đánh xa hồi gấp đôi)
被动-血统：损失10%生命提升5%生命回复效果 → 损失10%生命提升6.5%生命回复效果|Nội tại Huyết Thống: cứ mất 10% máu thì hồi máu tăng 5% → tăng 6,5%
`);

  // Tên trang bị và chiêu. Phần lớn chép từ hsk1/flashcard/words4.js cho thống nhất
  const NAMES = read(`
极影·救赎|Cực Ảnh: Cứu rỗi
极影·形昭|Cực Ảnh: Hình Chiêu
极影·奔狼|Cực Ảnh: Sói chạy
极影·星泉|Cực Ảnh: Suối sao
近卫·救赎|Cận Vệ: Cứu rỗi
近卫·形昭|Cận Vệ: Hình Chiêu
近卫·奔狼|Cận Vệ: Sói chạy
近卫·星泉|Cận Vệ: Suối sao
天衡剑·乾|Kiếm Thiên Hành: Càn
天衡剑·坤|Kiếm Thiên Hành: Khôn
天衡剑·震|Kiếm Thiên Hành: Chấn
天衡剑·巽|Kiếm Thiên Hành: Tốn
天衡剑·坎|Kiếm Thiên Hành: Khảm
天衡剑·离|Kiếm Thiên Hành: Ly
天衡剑·艮|Kiếm Thiên Hành: Cấn
天衡剑·兑|Kiếm Thiên Hành: Đoài
名刀·司命|Danh đao Tư Mệnh
不动·天穹|Bất Động: Vòm trời
迅疾·日渊|Tấn Tật: Nhật Uyên
徐行·凛冬|Từ Hành: Mùa đông rét buốt
侵掠·怒魂|Xâm Lược: Hồn giận
难知·月神|Nan Tri: Thần trăng
盾甲庇护|Khiên giáp che chở
机械飞索|Dây bay cơ khí
玉辇·星眸|Xe ngọc, mắt sao
强攻代守|Lấy công thay thủ
辉光·归尘|Ánh sáng: Về với bụi
秘术·操控|Bí thuật điều khiển
秘术·纸雏鸾|Bí thuật chim loan giấy
真言·普渡|Chân ngôn phổ độ
真言·无相|Chân ngôn vô tướng
真言·明王|Chân ngôn Minh Vương
月桂之舞·盛放|Điệu múa nguyệt quế nở rộ
乾坤·天降|Càn khôn giáng trời
混天绫·束|Dải lụa Hỗn Thiên trói
临卦·无忧|Quẻ Lâm vô ưu
师卦·飞翼|Quẻ Sư cánh bay
逐玉·锋回|Đuổi ngọc, lưỡi đao quay về
抵抗之靴|Giày kháng cự
暗影战斧|Rìu chiến bóng tối
影忍之足|Bàn chân ninja
贪婪之噬|Cú cắn tham lam
末世|Tận thế
冰霜冲击|Xung kích băng sương
无尽战刃|Chiến đao vô tận
梦魇之牙|Nanh ác mộng
仁者破晓|Bình minh của người nhân
魔女斗篷|Áo choàng ma nữ
影刃|Lưỡi đao bóng
秘法之靴|Giày bí pháp
日暮之流|Dòng chảy hoàng hôn
噬神之书|Sách nuốt thần
闪电匕首|Dao găm tia chớp
冰痕之握|Cái nắm vết băng
冷静之靴|Giày bình tĩnh
博学者之怒|Cơn giận của học giả
怒龙剑盾|Kiếm khiên rồng giận
纯净苍穹|Bầu trời trong vắt
强者破军|Phá quân của kẻ mạnh
痛苦面具|Mặt nạ đau khổ
红莲斗篷|Áo choàng sen đỏ
圣杯|Chén thánh
虚无法杖|Gậy phép hư vô
疾步之靴|Giày đi nhanh
暴烈之甲|Giáp bạo liệt
制裁之刃|Lưỡi đao trừng phạt
碎星锤|Búa đập sao
不祥征兆|Điềm gở
急速战靴|Giày chiến cấp tốc
宗师之力|Sức mạnh tông sư
贤者的庇护|Sự che chở của hiền giả
炽热支配|Thống trị nóng bỏng
寒霜袭侵|Sương lạnh tập kích
巫术法杖|Gậy phép phù thủy
极寒风暴|Bão cực lạnh
反伤刺甲|Giáp gai phản đòn
辉月|Trăng sáng
贤者天书|Thiên thư của hiền giả
凝冰之息|Hơi thở đóng băng
时之预言|Lời tiên tri thời gian
旭日初光|Ánh sáng bình minh
不死鸟之眼|Mắt phượng hoàng
逐风|Đuổi gió
破魔刀|Đao phá ma
霸者重装|Trọng giáp bá vương
永夜守护|Bảo hộ đêm vĩnh cửu
破茧之衣|Áo phá kén
泣血之刃|Lưỡi đao khóc máu
回响之杖|Gậy tiếng vọng
血魔之怒|Cơn giận của huyết ma
幽影袖箭|Tên giấu tay áo bóng tối
符文大剑|Đại kiếm cổ ngữ
金色圣剑|Thánh kiếm vàng
逐日之弓|Cung đuổi mặt trời
巨人之握|Cái nắm của người khổng lồ
爆裂冲撞|Cú húc bùng nổ
熔岩重击|Đòn nặng dung nham
天崩地裂|Trời long đất lở
惊雷之龙|Rồng sấm sét
破云之龙|Rồng phá mây
天翔之龙|Rồng bay trên trời
龙鸣|Tiếng rồng gầm
红莲爆弹|Bom sen đỏ
究极弩炮|Pháo nỏ tối thượng
活力迸发|Sức sống tuôn trào
翻滚突袭|Lăn mình đột kích
河豚手雷|Lựu đạn cá nóc
无敌鲨嘴炮|Pháo miệng cá mập vô địch
空中支援|Chi viện trên không
磁力屏障|Lá chắn từ lực
小霸王护盾|Khiên tiểu bá vương
机关魔爪|Vuốt ma cơ quan
石之炼金|Luyện kim đá
飓风之锤|Búa cuồng phong
时间沙漏|Đồng hồ cát thời gian
时之波动|Sóng thời gian
恶德医疗|Y thuật ác đức
致命灵药|Linh dược chết người
生命主宰|Chúa tể sinh mệnh
死神之镰|Lưỡi hái tử thần
傲慢嘲讽|Khiêu khích ngạo mạn
暗影之月|Vầng trăng bóng tối
永生之血|Máu bất tử
痛苦冲击|Xung kích đau đớn
幻翼仆从|Tôi tớ cánh ảo
饕餮血统|Huyết thống Thao Thiết
方天画斩|Nhát chém Phương Thiên
贪狼之握|Cái nắm của sói tham
魔神降世|Ma thần giáng thế
噬目|Nuốt mắt
豪气斩|Nhát chém hào khí
龙卷闪|Lốc xoáy chớp nhoáng
不羁之刃|Lưỡi đao phóng khoáng
叹息水流|Dòng nước thở dài
神来之笔|Nét bút thần
华丽左轮|Súng lục hoa lệ
六令追凶|Sáu lệnh truy bắt hung thủ
天地一念|Trời đất trong một ý niệm
师道尊严|Tôn nghiêm đạo thầy
单刀赴会|Một mình một đao dự hội
一骑当千|Một người chọi nghìn quân
爆裂双斧|Song phủ bùng nổ
打神之罚|Hình phạt đánh thần
炙热剑芒|Ánh kiếm nóng rực
新月突击|Đột kích trăng non
疾弦骤羽|Dây cung gấp, tên bay dồn
坐断东南|Hùng cứ Đông Nam
麾旌破阵|Phất cờ phá trận
冰封之心|Trái tim đóng băng
禁锢寒霜|Sương lạnh giam cầm
旋舞之华|Vẻ đẹp điệu múa xoay
精灵舞步|Bước nhảy tinh linh
誓约之盾|Khiên lời thề
如意金箍|Gậy Như Ý
咆哮之斧|Rìu gầm thét
横行霸道|Ngang ngược hoành hành
山崩地裂|Núi lở đất nứt
强力援护|Yểm hộ mạnh mẽ
强化霰弹|Đạn ghém cường hóa
身先士卒|Đi đầu binh sĩ
以德服人|Lấy đức thu phục người
守护机关|Bảo vệ cơ quan
狂兽血性|Máu thú điên
兵主再临|Chúa binh khí trở lại
矛碎六合|Giáo phá sáu phương
殳倾千山|Cây thù đổ nghìn núi
谍影重重|Bóng điệp viên trùng trùng
无间刃风|Gió đao không dứt
楚歌起|Tiếng hát nước Sở vang lên
大风来|Gió lớn nổi lên
树神护佑|Thần cây phù hộ
追猎|Truy săn
神智侵蚀|Ăn mòn thần trí
火焰三尖枪|Thương lửa ba mũi
辟命狩天|Phụng mệnh săn trời
乾坤以同|Càn khôn thống nhất
九鼎齐鸣|Chín đỉnh cùng vang
随山定势|Theo núi định thế
策谋之刻|Thời khắc mưu lược
东风破袭|Gió đông đánh phá
警戒地雷|Địa lôi cảnh giới
重装炮台|Pháo đài hạng nặng
豪烈万军|Hào hùng vạn quân
不灭魔躯|Thân ma bất diệt
逃脱|Trốn thoát
狂风之息|Hơi thở cuồng phong
静谧之眼|Con mắt tĩnh lặng
正常操作|Thao tác bình thường
综合爆款|Hàng hot tổng hợp
晚云落|Mây chiều rơi
气守式|Thế thủ khí
寸劲|Lực đấm cự ly ngắn
冲拳式|Thế đấm xông tới
虎啸风生|Hổ gầm sinh gió
无畏战车|Chiến xa không sợ hãi
碎裂之刃|Lưỡi đao vỡ nát
强袭风暴|Bão cường tập
力场压制|Áp chế trường lực
无畏冲锋|Xung phong không sợ hãi
急速突进|Lao tới cấp tốc
灰暗利刃|Lưỡi đao u tối
强力斩击|Nhát chém mạnh mẽ
纯净之域|Vùng đất thuần khiết
万夫莫开|Vạn người không qua nổi
天地化盾|Trời đất hóa khiên
怒潮|Cơn triều giận dữ
长帆破浪|Buồm dài rẽ sóng
肉弹蹦床|Bạt nhún bom thịt
倒打一耙|Vu ngược cho người khác
落日斩|Nhát chém mặt trời lặn
流星斩|Nhát chém sao băng
逐月闪|Lướt đuổi trăng
月盈|Trăng đầy
月璇|Trăng ngọc
月芒|Tia trăng
魔影突袭|Ma ảnh đột kích
萧索之刃|Lưỡi đao tiêu điều
日落孤枪|Cây thương cô độc lúc mặt trời lặn
万刃归鞘|Vạn đao về vỏ
薄日掌火|Áp mặt trời, nắm lửa
擎天司雨|Chống trời làm mưa
踏罡驾风|Đạp sao cưỡi gió
隐介藏形|Ẩn vảy giấu hình
瞬华|Vẻ đẹp thoáng qua
流光|Ánh sáng trôi
幻海映月|Biển ảo soi trăng
归尘|Về với cát bụi
心无旁骛|Toàn tâm toàn ý
炽热浑天|Nóng rực cả trời
狂轰火线|Dội bom tuyến lửa
爆裂重炮|Đại pháo bùng nổ
飞弹援袭|Tên lửa yểm trợ
助手驰援|Trợ thủ đến cứu viện
稷下科技|Công nghệ Tắc Hạ
强力收纳|Thu gom mạnh mẽ
助推跳跃|Cú nhảy trợ lực
破浪|Rẽ sóng
断空|Cắt ngang trời
铸镜|Đúc gương
见影|Thấy bóng
峡谷总动员|Tổng động viên hẻm núi
萤火庇护|Đom đóm che chở
桑木为引|Lấy gỗ dâu dẫn đường
乘风启程|Cưỡi gió lên đường
萤火微光|Ánh sáng đom đóm
断月|Cắt trăng
九环之杖|Thiền trượng chín vòng
气随心动|Khí theo tâm mà động
气定神凝|Bình tĩnh tập trung
阴阳逆转|Âm dương đảo ngược
限定版强化弹|Đạn cường hóa bản giới hạn
日落海烟花秀|Màn pháo hoa biển hoàng hôn
冲霄撼岳|Xông trời lay núi
三洞藏仙|Ba động giấu tiên
瞒天|Che mắt trời
过海|Vượt biển
翎羽风暴|Bão lông vũ
羽刃回旋|Đao lông vũ xoay
狂热舞步|Bước nhảy cuồng nhiệt
最后的狂舞|Điệu múa cuồng cuối cùng
稍微摸鱼一下|Lười biếng một chút
吟行|Vừa đi vừa ngâm thơ
两同心|Hai lòng như một
怨离别|Oán ly biệt
因缘际会|Duyên phận gặp gỡ
万物为流|Vạn vật thành dòng chảy
引流为阵|Dẫn dòng thành trận
万妙之法|Phép vạn diệu
断生双狩|Cuộc săn đôi đoạt mạng
万箭齐发|Vạn tên cùng bắn
余音绕梁|Dư âm còn vang mãi
琴音相守|Tiếng đàn bên nhau
暗杀术|Thuật ám sát
半月斩|Nhát chém bán nguyệt
`);

  const words = [...WORDS].sort((a, b) => b[0].length - a[0].length);
  // Công thức và dấu câu, áp dụng cho cả câu đã dịch tay
  const tidy = s => s.replace(/额外Ad/g, ' AD thêm').replace(/额外生命/g, ' máu thêm').replace(/已损生命/g, ' máu đã mất').replace(/最大生命值?/g, ' máu tối đa')
    .replace(/(\d)\s*Ad\b/g, '$1 AD').replace(/(\d)\s*Ap\b/g, '$1 AP').replace(/\/Lv/g, '/cấp').replace(/(\d)s\b/g, '$1 giây')
    .replace(/(\d)\.(\d)/g, '$1,$2').replace(/(\d%?)[~～](\d)/g, '$1–$2').replace(/([(（])-(\d)/g, '$1−$2')
    .replace(/：/g, ': ').replace(/，/g, ', ').replace(/（/g, ' (').replace(/）/g, ') ').replace(/([\d%])\(/g, '$1 (').replace(/\)\(/g, ') (')
    .replace(/ {2,}/g, ' ').replace(/ ([,.:;)])/g, '$1').trim();
  const line = s => {
    let t = SENTENCES.get(s);
    if (!t) { t = s; for (const [zh, vi] of words) t = t.replaceAll(zh, ` ${vi} `); }
    t = tidy(t);
    return t && t[0].toUpperCase() + t.slice(1);
  };
  const han = /[\u4e00-\u9fff]/;

  // Trả về { text, zh }: zh là true khi phải hiện nguyên văn tiếng Trung
  window.VGVD_VI = s => {
    const t = String(s).split('\n').map(l => l.trim()).filter(Boolean).map(line).join('\n');
    return han.test(t) ? { text: String(s).trim(), zh: true } : { text: t, zh: false };
  };
  window.VGVD_GEAR = s => NAMES.get(s) || '';
})();
