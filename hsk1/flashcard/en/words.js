// Tiếng Anh cho words.js, words2.js, words3.js, words4.js. Mỗi dòng: chữ Hán | nghĩa | bản dịch câu ví dụ
// Các nghĩa cách nhau bằng dấu phẩy. Hai từ cùng nghĩa phải ghi giống nhau, để trò chơi không đưa cả hai làm đáp án.
const WORDS_EN = `
你好|hello, hi|Hello, my name is Xiaoming.
谢谢|thank you, thanks|Thank you!
不客气|you're welcome|You're welcome. Goodbye!
对不起|sorry|Sorry, I can't speak Chinese.
没关系|it's okay, it doesn't matter|It's okay. Please sit down.
没事|it's okay; nothing is wrong|It's okay, I'm not busy.
再见|goodbye|Goodbye, teacher!
请|please|Please have some tea.
请问|excuse me (before a question)|Excuse me, where is the supermarket?
喂|hello (on the phone)|Hello, who is this?
我|I, me|I am a student.
我们|we, us|We are classmates.
你|you|How are you?
你们|you (plural)|Where are you all going?
您|you (polite)|May I ask your surname?
他|he, him|He is my dad.
他们|they (people)|They are my friends.
她|she, her|She is very pretty.
她们|they (all female)|They are all female students.
它|it|My dog is very small. It is two years old.
它们|they (animals or things)|I have two cats. They are very small.
大家|everyone|Hello, everyone!
们|(plural suffix for people)|The teachers are all very busy.
人|person, people|He is Chinese.
男|male|Who is that man?
女|female|Our teacher is a woman.
爸爸|dad, father|My dad is a doctor.
妈妈|mom, mother|Mom is at home.
哥哥|older brother|My older brother is taller than me.
姐姐|older sister|My older sister works at a company.
弟弟|younger brother|My younger brother likes playing soccer.
妹妹|younger sister|My younger sister is seven years old.
儿子|son|His son is five years old.
女儿|daughter|She has one daughter.
孩子|child|The children are playing.
家人|family members|I miss my family very much.
朋友|friend|He is my friend.
男朋友|boyfriend|She doesn't have a boyfriend.
女朋友|girlfriend|His girlfriend is a doctor.
小朋友|child, little friend|Little friend, how old are you?
同学|classmate|She is my classmate.
老师|teacher|Our teacher is very good.
学生|student|Are you a student?
小学生|primary school student|My younger brother is a primary school student.
中学生|secondary school student|My older sister is a secondary school student.
大学生|university student|She is a university student.
医生|doctor|I want to see a doctor.
先生|Mr., sir; husband|Is Mr. Wang here?
女士|Ms., madam|Hello, Ms. Wang!
名字|name|What is your name?
零|zero|It is five degrees below zero today.
一|one|I have one book.
二|two (number)|Today is February 2nd.
三|three|There are three people in my family.
四|four|It is four o'clock now.
五|five|I am buying five apples.
六|six|Today is Saturday.
七|seven|seven students
八|eight|He is eight years old.
九|nine|I go to sleep at nine o'clock.
十|ten|One cup costs ten yuan.
百|hundred|This piece of clothing costs 300 yuan.
千|thousand|This phone costs 2,000 yuan.
两|two (before measure words)|I have two younger sisters.
半|half, half past|It is half past nine now.
一半|half|I ate half of the apple.
第|(prefix for ordinal numbers)|I was the first to arrive.
个|(general measure word)|three cups
本|(measure word for books)|This book is very good.
件|(measure word for clothes or matters)|I bought a piece of clothing.
只|(measure word for animals)|My family has two dogs.
口|mouth; (measure word for family members)|There are four people in my family.
块|yuan; piece|This costs five yuan.
元|yuan|This book costs twenty yuan.
岁|years old|I am twenty years old.
些|some, a few|I want to buy some fruit.
一些|some, a few|I bought some fruit.
一点儿|a little, a bit|I can speak a little Chinese.
一下|a moment, briefly|Please wait a moment.
多|many, much, a lot; how (as in 多大: how old)|There are a lot of people.
少|few, little|There are very few people today.
今天|today|It is very hot today.
明天|tomorrow|See you tomorrow!
昨天|yesterday|It rained yesterday.
天|day; sky|I studied for three days.
日|day, day of the month|Today is October 1st.
号|day of the month; number|What is the date today?
月|month|It is August now.
年|year|There are twelve months in a year.
今年|this year|I am twenty years old this year.
明年|next year|I am going to China next year.
去年|last year|He came to China last year.
星期|week; day of the week|What day of the week is it today?
星期日|Sunday|I rest on Sundays.
星期天|Sunday|What are you doing on Sunday?
早上|early morning|I drink coffee early in the morning.
上午|morning|I study in the morning.
中午|noon|I eat rice at noon.
下午|afternoon|I am going to the shop in the afternoon.
晚上|evening, night|We are watching a movie in the evening.
白天|daytime|He sleeps during the day and works at night.
点|o'clock; to order (food)|What time is it now?
分|minute (on the clock); point|It is ten past eight now.
分钟|minute (duration)|I sat for ten minutes.
小时|hour|I slept for eight hours.
时间|time|I don't have time.
现在|now|He is at school now.
时候|when, point in time|When are you coming?
早|early; good morning|You came very early.
晚|late; evening|It's too late. Let's go home.
家|home, family; (measure word for shops and companies)|I want to go home.
学校|school|The school is very big.
小学|primary school|There is a primary school next to my home.
中学|secondary school|He works at a secondary school.
大学|university|This university is very famous.
商店|shop, store|The shop is up ahead.
店|shop, store|This shop is very small.
书店|bookstore|There are many books in the bookstore.
超市|supermarket|Mom goes to the supermarket to buy groceries.
饭店|restaurant, hotel|We are going to a restaurant to eat.
医院|hospital|She works at a hospital.
电影院|movie theater, cinema|There are many people in the movie theater.
公司|company|My company is in Beijing.
房间|room|Your room is very big.
国|country|China is a big country.
中国|China|I want to go to China.
上|on, above; to go up; to go to (school, work)|The book is on the table.
下|under, below; to go down; to fall (rain, snow)|The cat is under the chair.
里|in, inside|There is water in the cup.
外|outside|He is waiting for you outside the door.
外边|outside|It is very cold outside.
前|in front, ahead; before|Please walk forward.
后|behind; after|See you in three days.
边|side, edge|The car is at the side of the road.
这边|over here, this side|Please come over here.
那边|over there, that side|He is sitting over there.
水|water|I want to drink water.
茶|tea|Dad likes drinking tea.
牛奶|milk|I drink milk every day.
饭|meal, cooked rice|Have you eaten?
米饭|cooked rice|I don't eat rice.
菜|dish; vegetables|This dish is delicious.
面包|bread|I eat bread for breakfast.
面条儿|noodles|I like eating noodles.
包子|steamed stuffed bun|I eat steamed buns in the morning.
饺子|dumplings|Let's eat dumplings together.
鸡蛋|egg|I eat two eggs in the morning.
水果|fruit|What fruit do you like to eat?
苹果|apple|How much are the apples?
早饭|breakfast|Have you had breakfast?
午饭|lunch|What are you having for lunch?
晚饭|dinner|We eat dinner at six o'clock.
东西|thing, stuff|I am going shopping.
书|book|He is reading a book.
桌子|table, desk|There is a computer on the table.
椅子|chair|I bought two chairs.
杯子|cup, glass|This is my cup.
衣服|clothes|This piece of clothing is very pretty.
钱|money|I don't have any money.
手机|mobile phone|My phone is new.
电话|telephone, phone number|What is your phone number?
电脑|computer|His computer is very small.
电视|TV, television|Mom is watching TV.
电影|movie, film|Let's go see a movie.
歌|song|This song sounds very nice.
车|car, vehicle|This is my dad's car.
出租车|taxi|We are going by taxi.
火车|train|I am taking the train to Shanghai.
飞机|plane|I am taking a plane to Beijing.
猫|cat|My family has a cat.
狗|dog|This dog is very big.
天气|weather|The weather is very good today.
雨|rain|The rain is very heavy today.
雪|snow|It snowed yesterday.
学习|to study, to learn|He likes studying.
学|to study, to learn|I want to learn Chinese.
读书|to read books; to study|He is studying at a university.
上学|to go to school|My younger sister goes to school by car.
上课|to have class, to start class|We start class at eight o'clock.
下课|to finish class|Our class is over.
课|class, lesson|There is a Chinese class today.
汉语|Chinese (language)|I am learning Chinese.
中文|Chinese (language)|Can you speak Chinese?
汉字|Chinese character|This Chinese character is very difficult.
字|character, written word|How do you read this character?
问题|question, problem|I have a question.
问|to ask|I want to ask the teacher.
工作|to work; job|Where do you work?
上班|to go to work, to start work|Dad starts work at eight o'clock.
下班|to finish work|Dad finishes work at six o'clock.
事|matter, something to do|I have something to do today.
是|to be|I am Vietnamese.
有|to have, there is|Do you have time?
没有|to not have, there is not; not yet|I don't have an older brother.
在|to be at; currently (doing)|Where are you?
爱|to love|I love you.
喜欢|to like|I like cats.
想|to want; to miss|I miss my mom.
要|to want; to need|I want a glass of water.
不要|don't; to not want|Don't talk in class.
会|to know how to; will; meeting|Can you drive?
能|can, to be able to|Can you come?
可以|can, may|May I sit here?
看|to look, to watch, to read|I like reading books.
看见|to see|I saw him.
见|to meet, to see|I want to see you.
听|to listen|Please listen to the teacher.
听见|to hear|Did you hear it?
说|to speak, to say|What did he say?
说话|to speak, to talk|She likes talking.
读|to read, to read aloud|Please read this character aloud.
写|to write|I can write Chinese characters.
叫|to be called; to call|My name is Xiaoming.
认识|to know (a person), to recognize|I know him.
知道|to know (a fact)|I know his name.
觉得|to feel, to think|I think it's very good.
来|to come|He is coming tomorrow.
去|to go|Where are you going?
到|to arrive|I have arrived home.
回|to return, to go back|I go home at six o'clock.
吃|to eat|What do you want to eat?
喝|to drink|Do you drink tea?
做|to do, to make|What are you doing?
做饭|to cook|Dad is cooking.
买|to buy|She bought a lot of things.
卖|to sell|This shop sells fruit.
给|to give|Mom gives me 100 yuan.
找|to look for|What are you looking for?
开|to open; to drive; to depart (trains, buses)|Please open the door.
开车|to drive|He can't drive.
坐|to sit; to take (transport)|Please sit here.
住|to live (in a place)|Where do you live?
穿|to wear|She is wearing red clothes today.
玩|to play, to have fun|Let's go to the park to have fun.
唱|to sing|I can sing Chinese songs.
打电话|to make a phone call|She is making a phone call.
起床|to get up, to get out of bed|I get up at six o'clock.
睡觉|to sleep|He is sleeping.
睡|to sleep|I slept very well yesterday.
休息|to rest|You need to rest more.
病|illness; to be sick|He has recovered from his illness.
生病|to get sick, to be sick|He is sick.
看病|to see a doctor|I am going to the hospital to see a doctor.
下雨|to rain|Will it rain tomorrow?
好|good, well|He is a good person.
大|big, large|This apple is very big.
小|small, little (size)|My home is very small.
新|new|This is my new book.
冷|cold|Beijing is very cold.
热|hot|I want to drink hot water.
高兴|happy, glad|I'm very glad to meet you.
忙|busy|Are you busy?
漂亮|pretty, beautiful|Your daughter is very pretty.
好看|pretty; good (film or book)|This piece of clothing is very pretty.
好听|pleasant to hear|Her name sounds very nice.
好吃|delicious, tasty|Apples are delicious.
好玩儿|fun|This game is a lot of fun.
贵|expensive; precious|It's too expensive!
便宜|cheap|This is very cheap.
对|correct; regarding|What you said is right.
什么|what|What is this?
谁|who|Who is he?
哪|which|Which country are you from?
哪个|which one|Which one do you like?
哪些|which ones|Which characters do you know?
哪儿|where|Where is the shop?
哪里|where|Where is your home?
几|how many (small number)|How many people are there in your family?
多少|how many, how much|How much is this?
怎么|how|How do you get to school?
怎么样|how is it, how about|How is the weather?
这|this|This is my mom.
这个|this one|I want to buy this one.
这些|these|These apples are very big.
这儿|here|I live here.
这里|here|It is very pretty here.
那|that; in that case|Whose book is that?
那个|that one|Who is that person?
那些|those|Those books are all mine.
那儿|there|Your book is there.
那里|there|There are many people there.
有的|some|Some people don't like cats.
有些|some|There are some characters I don't know.
不|not, no|I don't drink tea.
很|very|I am very well.
太|too (excessively)|That's great!
真|really, truly|You are really kind!
非常|extremely, very|I am extremely happy.
有点儿|slightly, somewhat|It is a bit cold today.
都|all, both|We are all students.
也|also, as well|I am also a student.
还|still, yet|He is still sleeping.
再|again, once more|Please say it one more time.
正在|currently (doing), in the middle of|I am writing characters right now.
和|and; with|you and I
的|(possessive particle)|This is my book.
了|(particle for completion or change)|He has gone to school.
吗|(yes/no question particle)|Are you a teacher?
呢|what about (question particle)|I'm very well, and you?
吧|(suggestion particle)|Let's eat.
爷爷|grandfather (father's side)|My grandfather is eighty years old.
奶奶|grandmother (father's side)|My grandmother is in very good health.
丈夫|husband|Her husband is a teacher.
妻子|wife|His wife is very pretty.
男孩儿|boy|Who is that boy?
女孩儿|girl|That girl is very tall.
小孩儿|child|This child is very tall.
自己|oneself, by oneself|I like to cook for myself.
姓|surname; to be surnamed|My surname is Li.
姓名|full name|Please write your full name.
个子|height, build|He is very tall.
身体|body; health|Is your dad in good health?
头|head|That dog's head is very big.
手|hand|You should wash your hands before eating.
眼睛|eye|Her eyes are very big.
万|ten thousand|This computer costs 10,000 yuan.
次|time (as in how many times)|I have been to Beijing once.
每|every, each|I go running every day.
位|(polite measure word for people)|This is my teacher.
名|(formal measure word for people); name|He is a doctor.
条|(measure word for long things)|I bought a pair of pants.
间|(measure word for rooms)|We have three classrooms.
生日|birthday|Today is my birthday.
小时候|in childhood, when young|I lived in Beijing when I was little.
从小|since childhood|She has liked dancing since she was little.
周|week|There is an exam next week.
时|when|Don't talk when you are eating.
一会儿|a moment, a while|Let's rest for a while.
有时|sometimes|I sometimes cook at home.
经常|often|He often goes running.
已经|already|He has already left.
正|currently (doing); just at that time|I was just about to look for you.
就|right away; precisely|I'll go right now.
快要|about to, soon|It is about to rain.
过年|to celebrate Chinese New Year|Are you going home for Chinese New Year?
机场|airport|The airport is very far from here.
车站|station, bus stop|The station is not far from here.
站|station; to stand|He is standing at the door.
酒店|hotel|We are staying at this hotel.
饭馆|restaurant|There are many restaurants next to the school.
商场|shopping mall|We are going to the mall to buy clothes.
药店|pharmacy|The pharmacy is next to the hospital.
教室|classroom|There are twenty students in the classroom.
洗手间|restroom, toilet|Excuse me, where is the restroom?
高中|senior high school|My younger sister is in senior high school.
外国|foreign country|He has many foreign friends.
路|road|This road is very long.
路上|on the road, on the way|There are many cars on the road.
门|door, gate|Please open the door.
门口|doorway, entrance|I'll wait for you at the school entrance.
楼|building; floor|I live on the third floor.
上面|on top, above|The phone is on top of the book.
下面|under, below|The dog is under the table.
里面|inside|There is nobody inside the room.
外面|outside|It is raining outside.
前面|in front, ahead|The hospital is in front of the school.
后面|behind, at the back|He sits behind me.
左|left, left side|Please go left.
左边|left side|The hospital is to the left of the school.
右|right, right side|Please go right.
右边|right side|I sit on his right.
旁边|beside, next to|There is a restaurant next to the shop.
从|from|I come from Vietnam.
离|away from (distance)|My home is very close to the school.
往|towards|Go straight ahead.
咖啡|coffee|Do you want to drink coffee?
奶茶|milk tea|This cup of milk tea is delicious.
红茶|black tea|I want a cup of black tea.
绿茶|green tea|Grandpa likes drinking green tea.
肉|meat|I don't like eating meat.
鱼|fish|This fish is very big.
面|noodles; face|I want to eat noodles.
笔|pen|Whose pen is this?
本子|notebook|I bought two notebooks.
书包|schoolbag|Her schoolbag is red.
包|bag; to wrap|My bag is on the chair.
裤子|pants, trousers|These pants are very long.
手表|wristwatch|This watch is very expensive.
床|bed|The cat is sleeping on the bed.
票|ticket|I bought two movie tickets.
机票|plane ticket|The plane ticket is too expensive.
门票|entrance ticket|How much is an entrance ticket?
药|medicine|Have you taken your medicine?
花|flower; to spend (money)|These flowers are very pretty.
鸟|bird|That bird is very pretty.
球|ball|The ball is under the table.
公交车|bus|I go to school by bus.
地铁|subway|I go to work by subway.
打车|to take a taxi|Let's take a taxi there.
颜色|color|What color do you like?
红色|red|That red cup is mine.
白色|white|My phone is white.
黑色|black|I bought black clothes.
绿色|green|I like green.
班|class (group of students); shift|There are thirty students in our class.
开学|to start a school term|Our school term starts in September.
教|to teach|Teacher Wang teaches us Chinese.
词|word|What does this word mean?
题|question, exercise|I know how to do this question.
考|to take an exam|How did you do on the exam?
考试|exam; to take an exam|There is an exam tomorrow.
懂|to understand|I don't understand what I'm hearing.
记得|to remember|Do you still remember me?
忘|to forget|I forgot his name.
意思|meaning|What does this character mean?
准备|to prepare|I am preparing for an exam.
开始|to start, to begin|The movie starts at seven o'clock.
完|to finish, to be done|I have finished eating.
事情|matter, affair|This matter is very important.
上网|to go online|He is on the internet at home.
网上|online|I buy books online.
帮|to help|Can you help me?
帮忙|to help, to give a hand|Thank you for coming to help.
告诉|to tell|Please tell me.
介绍|to introduce|Let me make an introduction.
等|to wait|I am waiting for a friend.
送|to give as a gift; to see off|My friend gave me a book.
拿|to hold, to take|He is holding a book.
洗|to wash|I am washing clothes.
打|to hit; to play (ball); to dial|Can you play ball?
打开|to open; to turn on|Please turn on the computer.
画|to draw, to paint; painting|My younger brother is drawing a cat.
让|to let, to have (someone do)|Mom told me to study.
希望|to hope|I hope you will come.
笑|to laugh, to smile|The child smiled.
动|to move|Don't move!
走|to walk; to leave|Let's go.
走路|to walk|I walk to the office.
跑|to run|He runs really fast.
跑步|to run, to jog|He goes running in the morning.
飞|to fly|The bird flew away.
进|to enter|Please come in!
进来|to come in|Please come in and sit down.
进去|to go in, to enter|The teacher went in.
出|to go out, to exit|He has gone out.
出来|to come out|He came out of the classroom.
出去|to go out|Let's go out and have fun.
出门|to leave home, to go out|I leave home at eight o'clock every day.
出国|to go abroad|He wants to go abroad to study.
回来|to come back|Mom has come back.
回去|to go back|When are you going back?
过来|to come over|Please come over here for a moment.
过去|to go over; the past|Let's go over and have a look.
上来|to come up|Come on up here.
上去|to go up|Let's go up and have a look.
下来|to come down|Come down quickly!
下去|to go down; to continue|Let's go down.
起来|to get up, to stand up|Get up quickly!
爱好|hobby|What are your hobbies?
运动|sport; to exercise|He likes sports.
篮球|basketball|He likes watching basketball.
足球|soccer, football|Do you like watching soccer?
踢|to kick|He plays soccer very well.
游|to swim|He swims very fast.
游泳|to swim|Can you swim?
跳舞|to dance|My older sister can dance.
旅游|to travel|I want to travel to China.
高|tall, high|He is very tall.
长|long|Her hair is very long.
远|far|The school is not far.
近|near, close|My home is very close.
快|fast, quick|He runs very fast.
慢|slow|Please speak a little more slowly.
累|tired|I am very tired today.
快乐|happy, joyful|Happy birthday!
舒服|comfortable|This chair is very comfortable.
疼|painful, to hurt|My head hurts a lot.
不错|not bad, pretty good|This restaurant is pretty good.
坏|broken; bad|My phone is broken.
错|wrong|I wrote it wrong.
有意思|interesting|This book is very interesting.
没意思|boring|This movie is boring.
晴|sunny, clear (weather)|It is sunny today.
阴|cloudy, overcast|It will be cloudy tomorrow.
为什么|why|Why aren't you coming?
因为|because|Because it was raining, I didn't go.
所以|so, therefore|I am very tired, so I want to sleep.
虽然|although|Although it is very expensive, I still want to buy it.
但是|but, however|I want to go, but I don't have time.
但|but, however|He is very tired, but very happy.
还是|or (in questions); still|Do you want to drink tea or water?
这么|to this extent, like this|Why are you so late?
那么|to that extent, like that; in that case|Beijing is not that cold.
这样|like this, this way|Is it right to write it like this?
那样|like that, that way|Don't talk like that.
最|most|I like summer the most.
比|than, compared with|Today is hotter than yesterday.
跟|with|I want to go with you.
一起|together|Let's go together.
别|don't|Don't talk!
可能|maybe, possible|He might not be coming anymore.
不好意思|sorry, embarrassed|Sorry, I'm late.
得|(particle linking verb and degree)|He speaks very well.
地|-ly (adverb particle)|She smiled happily.
着|(particle for a continuing state)|The door is open.
过|(particle for past experience)|I have been to China.
啊|(exclamation particle)|It's so pretty here!
小姐|Miss (form of address)|Miss Li, please sit down.
服务员|waiter, server|Waiter, I'd like to order.
北京|Beijing|He lives in Beijing.
火车站|train station|Where is the train station?
公共汽车|bus|I take the bus to school.
第一|first|This is my first time coming to China.
面条|noodles|The noodles Mom makes are delicious.
羊肉|lamb, mutton|I don't eat lamb.
唱歌|to sing|She sings very well.
打篮球|to play basketball|Let's go play basketball.
踢足球|to play soccer|They are playing soccer.
白|white|I like white.
黑|black|He has a black cat.
红|red|This apple is very red.
阿姨|aunt, auntie|Excuse me, auntie, where is the subway station?
叔叔|uncle (father's younger brother)|My uncle works at a bank.
爱人|spouse, husband or wife|My spouse is a doctor.
夫妻|married couple, husband and wife|They are a married couple.
姐妹|sisters|They are not sisters; they are classmates.
大人|adult, grown-up|Children should listen to adults.
老人|elderly person|There are many elderly people in the park.
男人|man|Who is that man?
女人|woman|That woman is very pretty.
男生|boy, male student|There are ten boys in our class.
女生|girl, female student|This girl is a very good student.
别人|other people|You can't take other people's things.
咱们|we (including the listener)|Let's go!
邻居|neighbor|My neighbor is Chinese.
客人|guest|Three guests have come to our home.
同事|colleague, coworker|I have lunch with my colleagues.
经理|manager|The manager is in a meeting.
校长|principal, headmaster|The principal is in the office.
司机|driver|The taxi driver is very friendly.
画家|painter (artist)|I want to be a painter.
名人|celebrity, famous person|He is a celebrity.
游客|tourist|There are many tourists in Beijing.
运动员|athlete|My older sister is a basketball player.
留学生|international student|There are many international students at our school.
病人|patient|The doctor is seeing a patient.
身高|height (of a person)|How tall are you?
头发|hair (on the head)|Her hair is very long.
脸|face|Her face turned red.
耳朵|ear|My ears hurt a little.
嘴|mouth|The child's mouth is very small.
牙|tooth|My tooth hurts a lot.
脚|foot|My feet are very tired.
腿|leg|His legs are very long.
层|floor (of a building), layer|My home is on the third floor.
公斤|kilogram|I bought two kilograms of apples.
斤|jin (half a kilogram)|How much are bananas per jin?
米|meter|He is 1.8 meters tall.
角|jiao (0.1 yuan)|This one is five yuan and three jiao.
毛|jiao (0.1 yuan); fur|The pencil costs eight jiao.
刻|quarter of an hour|It is a quarter past two now.
遍|time (from start to finish)|Please say it again.
段|section, stretch|This stretch of road is very long.
封|(measure word for letters)|I received a letter.
节|(measure word for classes); festival|There are four classes today.
句|(measure word for sentences)|What does this sentence mean?
辆|(measure word for vehicles)|There is a car at the entrance.
双|pair|I bought a pair of shoes.
页|page|Please look at page ten.
张|(measure word for flat objects)|I'd like two movie tickets.
种|kind, type|I like this kind of fruit.
声|sound, tone|Chinese has four tones.
好多|a lot of, many|There are a lot of people here.
大小|size|These shoes are just the right size.
号码|number (phone or room)|What is your phone number?
以上|and above, or more|There are many people aged sixty and above.
以下|and below, or less|Children aged ten and under don't need to buy a ticket.
春天|spring|Spring flowers are very pretty.
夏天|summer|Summer is very hot.
秋天|autumn, fall|Autumn in Beijing is neither cold nor hot.
冬天|winter|It often snows in winter.
四季|the four seasons|There are flowers here in all four seasons.
季节|season|Which season do you like best?
季|season|There are four seasons in a year.
前天|the day before yesterday|I came the day before yesterday.
后天|the day after tomorrow|The day after tomorrow is my birthday.
前年|the year before last|I went to China the year before last.
后年|the year after next|He will start university the year after next.
新年|New Year|Happy New Year!
周末|weekend|What are you doing this weekend?
工作日|workday, weekday|Today is a workday.
节日|festival, holiday|China has many festivals.
假期|vacation, school break|I want to travel during the vacation.
学期|semester, school term|There are five courses this semester.
半天|half a day; a long time|I waited for him for a long time.
平时|usually, normally|I usually get up at six.
刚才|just now, a moment ago|Who came just now?
最近|recently, lately|Have you been busy lately?
最后|last, final|This is the last lesson.
后来|later on (in the past)|Later on, we became friends.
以前|before, in the past|I didn't like sports before.
以后|after, in the future|After class I go to the library.
国家|country|Which countries have you been to?
世界|world|There are many languages in the world.
城市|city|This city is very quiet.
市|city|He lives in Beijing City.
外地|other parts of the country|He has gone to work in another part of the country.
地方|place|This place is very pretty.
地点|location, venue|The meeting is on the third floor.
附近|nearby, vicinity|Is there a supermarket nearby?
小区|residential community|Our residential community is very safe.
房子|house|He bought a big house.
屋子|room|There is nobody in the room.
室|room|He lives in Room 302.
办公室|office|The teacher is in the office.
卫生间|restroom, bathroom|Excuse me, where is the restroom?
图书馆|library|I am reading in the library.
体育馆|gym, sports hall|We are going to the gym to play ball.
球场|ball court, sports field|There are many students on the sports field.
校园|campus|Our campus is very big.
初中|middle school|My younger brother is in middle school.
宾馆|hotel|I am staying at a hotel.
银行|bank|The bank opens at nine.
公园|park|Let's go for a walk in the park.
动物园|zoo|There are giant pandas in the zoo.
花园|garden|Her home has a small garden.
园|garden, park|The zoo is not open today.
街|street|This street is very famous.
马路|road|Be careful when you cross the road.
路口|intersection, crossing|Turn left at the intersection ahead.
路边|roadside|There is a coffee shop by the roadside.
楼梯|stairs|He takes the stairs up.
东|east|The sun rises in the east.
西|west|Walk west for five minutes.
南|south|The school is south of the park.
北|north|Walk north and you'll be there.
东北|northeast|Winter in the Northeast is very cold.
东南|southeast|The airport is in the southeast of the city.
西北|northwest|I have never been to the Northwest.
西南|southwest|His home is in the southwest.
东方|the East, the Orient|He likes Eastern culture.
西方|the West (Western world)|Westerners also like to drink tea.
南方|the south (of a country)|Winter in the south is not too cold.
北方|the north (of a country)|I am from the north.
方向|direction|You are going in the wrong direction.
中间|middle, between|He is sitting between us.
中|within, middle|He is very serious in his work.
面前|in front of (someone)|He is standing in front of me.
身边|at one's side|Mom is by my side.
心里|in one's heart|I feel very happy in my heart.
以外|outside of, beyond|I don't work outside of my eight hours.
山|mountain, hill|There are many trees on the mountain.
河|river|There are fish in the river.
海|sea, ocean|I want to go and see the sea.
树|tree|The trees in the park are very tall.
草|grass|Sheep like to eat grass.
草地|lawn, meadow|The children are playing on the lawn.
开花|to bloom|Spring is here, and the trees are all in bloom.
太阳|sun|The sun is very strong today.
月亮|moon|The moon is really beautiful tonight.
风|wind|The wind is very strong today.
刮|to blow (wind)|A strong wind is blowing outside.
环境|environment, surroundings|The environment here is very good.
动物|animal|What animals do you like?
大熊猫|giant panda|Giant pandas are extremely cute.
马|horse|He can ride a horse.
牛|cow, ox|There are three cows on the meadow.
羊|sheep, goat|His family keeps ten sheep.
鸡|chicken|Grandma keeps a few chickens.
菜单|menu|Please let me have a look at the menu.
蛋糕|cake|This cake is delicious.
冰激凌|ice cream|I love eating ice cream in summer.
冰|ice|I want a glass of ice water.
糖|sugar, candy|There is no sugar in the coffee.
饮料|drink, beverage|What would you like to drink?
矿泉水|mineral water|I bought a bottle of mineral water.
啤酒|beer|He doesn't drink beer.
酒|alcohol, liquor|You can't drink alcohol if you are driving.
方便面|instant noodles|I had instant noodles in the evening.
西瓜|watermelon|Watermelon is delicious.
香蕉|banana|I eat a banana every day.
外卖|takeout, food delivery|Let's order takeout today.
碗|bowl|He ate two bowls of rice.
盘子|plate|There is fruit on the plate.
筷子|chopsticks|Can you use chopsticks?
勺子|spoon|Please give me a spoon.
瓶子|bottle|There is no water left in the bottle.
尝|to taste|Taste this dish.
饱|full (after eating)|I'm full, thank you.
饿|hungry|I'm hungry and want to eat.
渴|thirsty|I'm very thirsty. Is there any water?
甜|sweet|This watermelon is really sweet.
新鲜|fresh|This fruit is very fresh.
请客|to treat someone (to a meal)|It's my treat today.
上衣|top (clothing)|This top is a bit expensive.
大衣|overcoat, coat|It's cold now, so put on your coat.
衬衫|shirt|He is wearing a white shirt.
裙子|skirt, dress|This skirt is very pretty.
短裤|shorts|I like to wear shorts in summer.
雨衣|raincoat|It's raining. Did you bring a raincoat?
鞋|shoes|How much is this pair of shoes?
伞|umbrella|It's raining outside, so take an umbrella.
箱子|suitcase, box|This suitcase is too heavy.
行李|luggage, baggage|Do you have a lot of luggage?
礼物|gift, present|Thank you for your gift.
牙刷|toothbrush|I forgot to bring a toothbrush.
灯|light, lamp|Please turn on the light.
空调|air conditioner|There is an air conditioner in the room.
冰箱|refrigerator, fridge|There is milk in the fridge.
洗衣机|washing machine|The washing machine is broken.
沙发|sofa, couch|The cat is sleeping on the sofa.
电梯|elevator, lift|Let's take the elevator up.
电|electricity, battery power|My phone is out of battery.
耳机|headphones, earphones|He listens to songs with headphones.
相机|camera|This camera is new.
照片|photo, picture|Whose photo is this?
地图|map|There is a map on the phone.
护照|passport|Please keep your passport safe.
卡|card|Where is my card?
信用卡|credit card|Can I use a credit card?
银行卡|bank card|I lost my bank card.
纸|paper|Please give me a sheet of paper.
信|letter (mail)|Grandma wrote me a letter.
汽车|car, automobile|There are many cars on the road.
自行车|bicycle, bike|I ride a bicycle to school.
高铁|high-speed train|We are taking the high-speed train to Beijing.
船|boat, ship|I have never been on a boat.
红绿灯|traffic light|There is a traffic light ahead.
骑|to ride (a bike or horse)|He rides his bike to work every day.
出发|to set off, to depart|We set off tomorrow morning.
起飞|to take off (plane)|The plane takes off at ten.
晚点|to be delayed (train or plane)|The train is delayed.
检票|to check tickets|Please have your ticket checked here.
铅笔|pencil|There is a pencil on the table.
笔记|notes|You should take notes in class.
笔记本|notebook, laptop|I bought a notebook.
课本|textbook|Please open your textbooks.
课文|lesson text|Everyone, please read the text aloud.
字典|dictionary, character dictionary|I use a dictionary to look up Chinese characters.
词典|dictionary|There is a dictionary on my phone.
电子书|e-book|I like reading e-books.
黑板|blackboard|The teacher is writing on the blackboard.
句子|sentence|This sentence is very long.
语言|language|She can speak three languages.
外语|foreign language|You need to practice a lot to learn a foreign language.
数学|math, mathematics|My younger brother likes math.
历史|history|I am interested in Chinese history.
文化|culture|I want to learn about Chinese culture.
班级|class (group of students)|There are thirty people in our class.
年级|grade (year in school)|My younger sister is in third grade.
成绩|results, marks|His exam results are very good.
水平|level (of ability)|My Chinese level is not high.
作业|homework|There is a lot of homework today.
难题|difficult problem|This is a difficult problem.
方法|method, way|This study method is very good.
办法|way, solution|I have a good solution.
名单|list of names|My name is not on the list.
机会|opportunity, chance|This is a good opportunity.
关系|relationship, relation|I have a good relationship with my colleagues.
会议|meeting, conference|What time does the meeting start?
网站|website|This website is very useful.
邮件|email, mail|I have received your email.
邮箱|mailbox, email address|What is your email address?
放学|to finish school (for the day)|We finish school at five in the afternoon.
放假|to have a holiday, to have time off|We have a holiday tomorrow.
请假|to ask for leave|I want to ask for leave today.
休假|to be on leave|The manager is on leave.
迟到|to be late, to arrive late|Sorry, I'm late.
开会|to have a meeting|We have a meeting at three in the afternoon.
留学|to study abroad|I want to go to China to study.
复习|to review (lessons)|You should review before an exam.
练习|to practice; practice exercise|I practice writing Chinese characters every day.
练|to practice|I want to practice speaking.
得分|to score; score|He scored again!
生活|life; to live (a life)|I like life here.
健康|healthy; health|Grandpa is very healthy.
习惯|habit; to be used to|Going to bed early is a good habit.
感冒|to have a cold; a cold|I have a cold and want to rest.
发烧|to have a fever|The child has a fever.
检查|to examine, to check|The doctor is giving him a checkup.
住院|to be in the hospital|Grandma is in the hospital.
出院|to leave the hospital|He can leave the hospital tomorrow.
锻炼|to exercise, to work out|Dad exercises every morning.
洗澡|to take a shower, to bathe|He is taking a shower.
刷|to brush; to swipe (a card)|You should brush your teeth before going to bed.
打扫|to clean, to sweep|I clean my room on weekends.
扫|to sweep|Dad is sweeping the floor.
搬|to move (an object), to carry|Please help me move the table.
搬家|to move house|We are moving house next month.
结婚|to get married|They are getting married next year.
出生|to be born|I was born in the south.
过节|to celebrate a festival|Let's celebrate the festival together.
做客|to be a guest, to visit (someone)|You are welcome to come and visit my home.
生气|angry, to get angry|Mom is angry.
着急|anxious, worried|Don't worry, there is still time.
担心|to worry|Don't worry, I'm fine.
放心|to rest assured, to feel at ease|You can rest assured.
害怕|to be afraid, to be scared|I'm afraid of dogs.
怕|to be afraid|She is afraid of the cold.
哭|to cry|Why is the child crying?
照顾|to take care of, to look after|She takes care of the children at home.
关心|to care about|Thank you for your concern.
养|to raise, to keep (animals)|I want to keep a cat.
办|to handle, to deal with|I'll handle this matter.
变|to change, to become|The weather has turned cold.
变成|to turn into, to become|The water turned into ice.
变化|change; to change|This place has changed a lot.
比较|fairly, relatively; to compare|This one is fairly cheap.
不见|to be missing, to disappear|My phone is missing.
参加|to take part in, to join|I want to take part in this competition.
查|to look up, to check|Let me look it up in the dictionary.
打算|to plan, to intend|What do you plan to do this weekend?
带|to bring, to take along|Don't forget to bring your passport.
得到|to get, to obtain|He got a good opportunity.
丢|to lose; to throw away|I lost my umbrella.
懂得|to understand, to know how to|He knows how to care about others.
对话|dialogue; to have a conversation|We have conversations in Chinese.
发|to send (a message)|I'll send you an email.
发生|to happen, to occur|What happened?
发现|to discover, to find out|I found out that he hadn't come.
发展|to develop; development|This city is developing very fast.
放|to put, to place|The book is on the table.
分开|to separate, to break up|They have broken up.
服务|service; to serve|The service at this shop is very good.
干|to do|What are you doing?
感到|to feel|I feel very happy.
感兴趣|to be interested|I am interested in music.
关|to close, to turn off|Please close the door.
关机|to power off|His phone is powered off.
开机|to power on|My computer won't power on.
关注|to follow (news), to pay attention to|Many people are following this news story.
欢迎|to welcome; welcome|Welcome to Beijing!
换|to exchange, to switch|I want to switch to another room.
回答|to answer, to reply|Please answer my question.
记|to remember, to write down|This character is very hard to remember.
加|to add, plus|Three plus five is eight.
坚持|to persist, to keep at it|You have to keep at it when learning Chinese.
见面|to meet, to meet up|Let's meet tomorrow.
讲|to tell, to speak, to explain|Mom is telling the child a story.
接|to pick up; to answer (a call)|I am going to the airport to pick up a friend.
结束|to end, to be over|What time does the movie end?
解决|to solve, to resolve|The problem has been solved.
借|to borrow, to lend|I want to borrow a book.
经过|to pass by, to go through|This bus passes by the school.
决定|to decide; decision|I've decided to go tomorrow.
看来|it seems, it looks like|It looks like it's going to rain.
来自|to come from|He comes from the south.
离开|to leave|He left Beijing yesterday.
聊|to chat|We chatted for a long time.
聊天儿|to chat|They are chatting.
了解|to know well, to learn about|I know him very well.
努力|hardworking; to try hard|He studies very hard.
爬|to climb, to crawl|We are going mountain climbing this weekend.
拍照|to take a photo|Can I take photos here?
照相|to take a photo|Please take a photo for us.
照|to shine on; to take (a photo)|The sun is shining on his face.
起|to get up, to rise|Why are you up so early?
认得|to recognize, to know (someone)|Do you still recognize me?
认为|to think, to be of the opinion|I think he is right.
以为|to assume (wrongly)|I thought you weren't coming.
试|to try, to try on|Can I try on this piece of clothing?
收|to receive, to accept|He didn't accept my money.
收到|to receive|I have received your gift.
受|to be met with, to suffer|This teacher is very popular.
受到|to be met with, to be subject to|He was welcomed by everyone.
提高|to improve, to increase|I want to improve my Chinese.
跳|to jump|He jumps very high.
听说|to hear that, it is said|I hear you are getting married.
同意|to agree|Dad agreed.
完成|to complete, to finish|I have finished my homework.
忘记|to forget|I forgot his name.
喜爱|to like, to be fond of|Everyone is fond of giant pandas.
相信|to believe, to trust|I believe you.
像|to look like, to resemble|She looks a lot like her mom.
好像|it seems, as if|He seems to be sick.
小心|careful; to be careful|Careful, a car is coming!
行|OK, all right|Let's go tomorrow, OK?
不行|not OK, won't do|Today won't do; I'm very busy.
需要|to need|I need your help.
帮助|to help; help|Thank you for helping me.
选|to choose, to pick|Which color do you choose?
选择|to choose; choice|This is your choice.
要求|to require; requirement|The teacher requires us to do homework.
影响|to affect; influence|Don't disturb his studies.
用|to use|May I use your pen?
有关|to be related to|This matter is related to me.
遇到|to run into, to encounter|I ran into a problem.
遇见|to run into, to meet by chance|I ran into my teacher on the road.
愿意|to be willing|Are you willing to help me?
注意|to pay attention to, to watch out|Please pay attention to safety.
兴趣|interest, hobby|My hobby is drawing.
音乐|music|I like listening to music.
声音|sound, voice|Her voice is very pleasant.
故事|story|This story is very interesting.
节目|program, show|What shows do you like to watch?
新闻|news|Dad watches the news every day.
报纸|newspaper|Dad is reading the newspaper.
表演|to perform; performance|They performed very well.
晚会|evening party, gala|The evening party starts at seven.
游戏|game|My younger brother is playing games.
比赛|match, competition|There is a soccer match today.
体育|sports, physical education|I like PE class best.
网球|tennis|Can you play tennis?
羽毛球|badminton|We often play badminton.
运动会|sports meet, sports day|The school is holding a sports meet tomorrow.
矮|short (in height)|My younger brother is shorter than me.
胖|fat, chubby|This cat is very fat.
瘦|thin, slim|You've gotten thinner lately.
短|short (in length)|Her hair is very short.
老|old (in age)|Grandpa has gotten old.
年轻|young|Our teacher is very young.
旧|old (of things), used|This car is very old.
安静|quiet|It is very quiet in the library.
安全|safe; safety|Taking the high-speed train is very safe.
聪明|smart, clever|This child is really smart.
可爱|cute, lovely|Your dog is really cute.
热情|warm-hearted, enthusiastic|He is very warm-hearted toward his friends.
认真|serious, conscientious|She studies very seriously.
开心|happy|I'm very happy today.
难过|sad|Don't be sad anymore.
满意|satisfied, pleased|I'm very satisfied with this room.
难|difficult, hard|Is Chinese difficult?
容易|easy|This question is very easy.
简单|simple|This dish is very simple to make.
难看|ugly|This piece of clothing is really ugly.
难听|unpleasant to hear|This sound is very unpleasant.
干净|clean|The room has been cleaned very well.
脏|dirty|Your shoes are dirty.
清楚|clear|I can't see clearly.
明白|to understand, clear|I understand what you mean.
方便|convenient|Taking the subway is very convenient.
重要|important|Health is the most important thing.
主要|main, major|This is the main problem.
有名|famous, well-known|This restaurant is very famous.
有用|useful|This book is very useful.
常见|common, often seen|This kind of flower is very common.
常用|commonly used|These are commonly used Chinese characters.
合适|suitable, fitting|This pair of shoes fits very well.
奇怪|strange, odd|How strange, why is the door open?
特别|especially; special|This dish is especially delicious.
一般|so-so, ordinary; generally|This movie is just so-so.
一样|the same, alike|Our phones are the same.
不同|different|These two characters are different.
突然|suddenly; sudden|It suddenly started to rain.
急|urgent, in a hurry|This matter is very urgent.
久|long (in time)|How long have you been waiting?
好久|a long time|Long time no see!
不久|not long, soon|He hasn't been in China long.
差|to be short of, to lack|It's five to eight now.
凉快|pleasantly cool|It's nice and cool today.
蓝|blue|The sky is very blue today.
黄色|yellow|She likes yellow flowers.
把|(puts the object before the verb)|Please close the door.
被|by (passive marker)|The cake was eaten by my younger brother.
比如|for example, such as|I like sports, such as running.
必须|must, to have to|You must rest.
别的|other, something else|Do you want anything else?
其他|other, the rest|The other people have all left.
不但|not only|She is not only smart but also pretty.
而且|and also, moreover|It's very quiet here, and also very clean.
不用|no need to|No need to thank me.
才|only then, not until|He didn't get up until ten.
差不多|almost, more or less|We are about the same height.
常|often|He often comes to my home.
常常|often|I often call my mom.
除了|except, besides|Everyone came except him.
大概|approximately, probably|It takes about an hour.
当然|of course|Of course I'm willing.
到处|everywhere|There are people everywhere in the park.
的话|if; (ends an if-clause)|If it rains, I won't go.
该|should, to be time to|I should go now.
应该|should, ought to|You should drink more water.
刚|just, only just|I just got home.
刚刚|just, only just|The movie has just started.
根据|according to, based on|Based on the weather, we will set off tomorrow.
更|even more, more|It's even colder today.
关于|about, concerning|This is a book about history.
或|or|Either today or tomorrow is fine.
或者|or|I'd like to drink tea or coffee.
几乎|almost, nearly|He comes almost every day.
极|extremely|This dish is extremely delicious.
可|but; can|I want to go, but I don't have time.
可是|but, however|The clothes are very nice, but they are too expensive.
马上|right away, immediately|I'll be right there.
其实|actually, in fact|Actually, I don't like coffee.
然后|then, after that|Eat first, then do your homework.
如果|if|If I have time, I'll go.
挺|quite, pretty (spoken)|This place is quite nice.
为|for|We are all happy for you.
为了|in order to, for the sake of|He runs every day for his health.
先|first|You go first.
向|toward|Please go to the right.
一边|while (doing two things)|He listens to songs while walking.
一定|definitely, surely|I will definitely come.
一共|altogether, in total|How much is it altogether?
一块儿|together|Let's go together.
一直|all along; straight ahead|He has been working all along.
又|again (already happened); both|He is late again.
越|the more ... the more|The rain is getting heavier and heavier.
怎么办|what to do|What should we do if there are no tickets?
怎样|how|How can I learn Chinese well?
直到|until|I'll wait for him until he comes.
只能|can only|I can only wait.
只是|merely, it's just that|I'm not sick, just a little tired.
只要|as long as|As long as you come, I'll be happy.
只有|only; to have only|I'm the only one at home.
终于|finally, at last|I'm finally home.
总|always|He always says he is busy.
总是|always|She is always happy.
最好|had better, it would be best to|You had better come a little early.
员|member, staff (suffix)|My older brother is a waiter.
子|(noun suffix)|The table and the chairs are all new.
越南|Vietnam|My home is in Vietnam.
泰国|Thailand|She is from Thailand.
日本|Japan|He works in Japan.
韩国|South Korea|She likes watching Korean movies.
美国|the United States, America|My older brother lives in the United States.
英国|the United Kingdom, Britain|My teacher is British.
法国|France|I have a French friend.
德国|Germany|My dad has been to Germany.
俄罗斯|Russia|Winter in Russia is very cold.
新加坡|Singapore|I am going to Singapore by plane.
马来西亚|Malaysia|We want to travel to Malaysia.
澳大利亚|Australia|There are many sheep in Australia.
没|not, did not, have not (before a verb)|I didn't see your phone.
前边|in front, ahead|The supermarket is in front of the school.
后边|behind, at the back|The cat is behind the chair.
售货员|shop assistant, salesperson|She is a shop assistant at the store.
医|medicine (the field of study)|My younger brother studies medicine at university.
杯|cup, glass (measure word)|Please give me a cup of tea.
西安|Xi'an (a city in China)|We are going to Xi'an by train.
祝|to wish (someone something)|I wish you a happy birthday!
春节|Lunar New Year, Spring Festival|Are you going home for the Lunar New Year?
除夕|Lunar New Year's Eve|We are all at home on Lunar New Year's Eve.
年夜饭|New Year's Eve dinner|The New Year's Eve dinner Mom makes is delicious.
红包|red envelope, lucky money|Grandma gives me a red envelope.
春联|New Year couplets|There are red New Year couplets on the door.
烟花|fireworks|We are going to watch the fireworks in the evening.
拜年|to pay a New Year visit|We go to our teacher's home to pay a New Year visit.
新年快乐|Happy New Year|Happy New Year, Grandpa!
春节快乐|Happy Lunar New Year|I wish you a happy Lunar New Year!
恭喜发财|wishing you wealth|Wishing you wealth, now give me a red envelope!
万事如意|may everything go as you wish|May everything go as you wish!
身体健康|wishing you good health|I wish Grandpa and Grandma good health!
年年有余|may you have plenty every year|May your family have plenty every year!
岁岁平安|may you be safe year after year|May everyone be safe year after year!
大吉大利|great luck and prosperity|Great luck and prosperity in the new year!
心想事成|may all your wishes come true|May all your wishes come true in the new year!
工作顺利|may your work go smoothly|May your work go smoothly, big brother!
学习进步|may you do well in your studies|May you do well in your studies!
全家幸福|may your whole family be happy|May your whole family be happy!
王者荣耀|Honor of Kings (the game)|Let's play Honor of Kings together.
英雄|hero|Which hero do you like most?
战士|warrior, fighter|Our team has no fighter.
法师|mage|The mage goes to the mid lane.
坦克|tank|The tank stands in front.
刺客|assassin|The assassin runs very fast.
射手|marksman|We must protect the marksman.
辅助|support|I will play support this time.
打野|to jungle, jungler|Who knows how to jungle?
对抗路|clash lane|I am going to the clash lane.
中路|mid lane|There is nobody in the mid lane.
发育路|farm lane|The marksman goes to the farm lane.
游走|to roam|The support should roam more.
王者峡谷|King's Gorge (the map)|Welcome to the King's Gorge!
小兵|minion|Hit the minions first.
野怪|jungle monster|He is fighting a jungle monster.
防御塔|defense tower, turret|Watch out for the enemy turret!
水晶|crystal, base|Our crystal is still standing.
草丛|bush, clump of grass|There is someone in the bush.
野区|jungle area|He is in our jungle.
河道|river lane|They are all in the river.
泉水|fountain, spring water|I am waiting for you at the fountain.
暴君|the Tyrant (early dragon)|Let's go fight the Tyrant.
主宰|the Overlord (lane-pushing dragon)|The enemy is fighting the Overlord.
风暴龙王|Storm Dragon King|The Storm Dragon King is here!
技能|skill|How do you use this skill?
大招|ultimate (skill)|I have my ultimate now.
被动|passive|His passive is very good.
冷却|cooldown|My skill is on cooldown.
装备|equipment, gear|What equipment are you buying?
金币|gold coin|I have no gold left.
血量|health points|He has very little health.
蓝量|mana|The mage has no mana left.
伤害|damage, to harm|This hero deals very high damage.
护盾|shield|He has a shield, don't attack him.
物理|physical, physics|The marksman buys physical equipment.
法术|magic|Daji's magic damage is very high.
暴击|critical hit|This equipment gives critical hits.
进攻|to attack|Let's start the attack!
撤退|to retreat|Too many people, retreat now!
集合|to gather|Everyone, gather in the mid lane!
推塔|to push a turret|Don't chase people, push the turret first!
守塔|to defend a turret|You stay home and defend the turret.
团战|team fight|In a team fight we have to fight together.
开团|to start a team fight|Tank, start the team fight!
支援|to back up, reinforce|I am coming to back you up right away.
埋伏|to ambush|We are waiting in ambush in the bush.
抢龙|to steal the dragon|The jungler went to steal the dragon.
回城|to recall to base|I'm out of health, recalling first.
复活|to revive, respawn|Wait until I respawn before you fight.
击败|to defeat|You have defeated the enemy mage.
第一滴血|first blood|He got first blood.
单杀|solo kill|I solo killed him twice.
双杀|double kill|He got a double kill again.
五杀|penta kill|This is my first penta kill!
团灭|to wipe out a whole team|Their whole team has been wiped out!
超神|godlike|You are godlike today!
稳住|to hold steady|Hold steady, we can win!
逆风|to be behind, against the wind|We can win even when we are behind.
排位赛|ranked match|Shall we play ranked tonight?
匹配|matchmaking, casual match|Let's play a casual match first.
组队|to form a team|I want to team up with you.
开黑|to play as a group of friends|Let's play together this weekend!
队友|teammate|My teammates are great.
对手|opponent|This opponent is not easy.
皮肤|skin|This skin looks really good.
铭文|arcana, inscription|Which arcana do you use?
段位|rank, tier|What is your rank now?
青铜|Bronze|New players start at Bronze.
白银|Silver|I am already Silver.
黄金|Gold|He has reached Gold.
铂金|Platinum|Opponents at Platinum are strong.
钻石|Diamond|I want to reach Diamond.
星耀|Star Glory (rank)|My friend is at the Star Glory rank.
最强王者|Strongest King (rank)|He is at the Strongest King rank.
荣耀王者|Glorious King (rank)|The Glorious King rank has many stars.
赛季|season (of a game)|The new season has started.
战队|team, clan|Welcome to our clan!
战绩|match record|I looked at your match record.
胜利|victory|Victory is ours!
失败|defeat, to fail|It's okay even if we lose.
连胜|winning streak|We are on a five-game winning streak today!
投降|to surrender|We will not surrender!
挂机|to go AFK|Please don't go AFK.
举报|to report (a player)|I am going to report him.
点赞|to like, give a thumbs up|Give your teammates a like.
禁用|to ban|They banned Li Bai.
新手|beginner|I am a beginner, please help me.
高手|expert, pro|You are a pro, please teach me.
惩击|Smite|The jungler must take Smite.
终结|Execute, to end|He is out of health, use Execute!
狂暴|Frenzy, frantic|The marksman can take Frenzy.
疾跑|Sprint|Quick, use Sprint to get away!
治疗术|Heal (spell)|The support took Heal.
干扰|Disrupt, to interfere|Use Disrupt when pushing a turret.
晕眩|Stun, dizzy|Careful, he took Stun.
净化|Purify, to cleanse|They have many stuns, take Purify.
弱化|Weaken|Tanks often take Weaken.
闪现|Flash|He has no Flash left, attack now!
传送|Teleport|I will use Teleport to come save you.
廉颇|Lian Po (hero)|Lian Po is a tank.
小乔|Xiao Qiao (hero)|I like playing Xiao Qiao.
赵云|Zhao Yun (hero)|The enemy has Zhao Yun, be careful!
墨子|Mozi (hero)|Our mage is Mozi.
妲己|Daji (hero)|Can you play Daji?
嬴政|Ying Zheng (hero)|Ying Zheng's skills are powerful.
孙尚香|Sun Shangxiang (hero)|Sun Shangxiang is a marksman.
鲁班七号|Luban No. 7 (hero)|I like playing Luban No. 7.
庄周|Zhuang Zhou (hero)|The enemy has Zhuang Zhou, be careful!
刘禅|Liu Shan (hero)|Our support is Liu Shan.
高渐离|Gao Jianli (hero)|Can you play Gao Jianli?
阿轲|A Ke (hero)|A Ke's skills are powerful.
钟无艳|Zhong Wuyan (hero)|Zhong Wuyan is a warrior.
孙膑|Sun Bin (hero)|I like playing Sun Bin.
扁鹊|Bian Que (hero)|The enemy has Bian Que, be careful!
孙悟空|Sun Wukong (hero)|Our assassin is Sun Wukong.
心魔六耳|Xinmo Liu'er (hero)|Can you play Xinmo Liu'er?
白起|Bai Qi (hero)|Bai Qi's skills are powerful.
芈月|Mi Yue (hero)|Mi Yue is a mage.
吕布|Lü Bu (hero)|I like playing Lü Bu.
周瑜|Zhou Yu (hero)|The enemy has Zhou Yu, be careful!
夏侯惇|Xiahou Dun (hero)|Our tank is Xiahou Dun.
甄姬|Zhen Ji (hero)|Can you play Zhen Ji?
曹操|Cao Cao (hero)|Cao Cao's skills are powerful.
典韦|Dian Wei (hero)|Dian Wei is a warrior.
宫本武藏|Miyamoto Musashi (hero)|I like playing Miyamoto Musashi.
李白|Li Bai (hero)|The enemy has Li Bai, be careful!
马可波罗|Marco Polo (hero)|Our marksman is Marco Polo.
狄仁杰|Di Renjie (hero)|Can you play Di Renjie?
达摩|Damo (hero)|Damo's skills are powerful.
项羽|Xiang Yu (hero)|Xiang Yu is a tank.
武则天|Wu Zetian (hero)|I like playing Wu Zetian.
老夫子|Laofuzi (hero)|The enemy has Laofuzi, be careful!
关羽|Guan Yu (hero)|Our warrior is Guan Yu.
貂蝉|Diaochan (hero)|Can you play Diaochan?
安琪拉|Angela (hero)|Angela's skills are powerful.
程咬金|Cheng Yaojin (hero)|Cheng Yaojin is a tank.
露娜|Luna (hero)|I like playing Luna.
姜子牙|Jiang Ziya (hero)|The enemy has Jiang Ziya, be careful!
刘邦|Liu Bang (hero)|Our tank is Liu Bang.
韩信|Han Xin (hero)|Can you play Han Xin?
王昭君|Wang Zhaojun (hero)|Wang Zhaojun's skills are powerful.
兰陵王|Lanling Wang (hero)|Lanling Wang is an assassin.
花木兰|Hua Mulan (hero)|I like playing Hua Mulan.
张良|Zhang Liang (hero)|The enemy has Zhang Liang, be careful!
不知火舞|Mai Shiranui (hero)|Our assassin is Mai Shiranui.
娜可露露|Nakoruru (hero)|Can you play Nakoruru?
橘右京|Ukyo Tachibana (hero)|Ukyo Tachibana's skills are powerful.
亚瑟|Arthur (hero)|Arthur is a warrior.
牛魔|Niumo (hero)|I like playing Niumo.
后羿|Houyi (hero)|The enemy has Houyi, be careful!
刘备|Liu Bei (hero)|Our warrior is Liu Bei.
张飞|Zhang Fei (hero)|Can you play Zhang Fei?
李元芳|Li Yuanfang (hero)|Li Yuanfang's skills are powerful.
虞姬|Yu Ji (hero)|Yu Ji is a marksman.
钟馗|Zhong Kui (hero)|I like playing Zhong Kui.
杨戬|Yang Jian (hero)|The enemy has Yang Jian, be careful!
雅典娜|Athena (hero)|Our warrior is Athena.
蔡文姬|Cai Wenji (hero)|Can you play Cai Wenji?
太乙真人|Taiyi Zhenren (hero)|Taiyi Zhenren's skills are powerful.
哪吒|Nezha (hero)|Nezha is a warrior.
诸葛亮|Zhuge Liang (hero)|I like playing Zhuge Liang.
黄忠|Huang Zhong (hero)|The enemy has Huang Zhong, be careful!
大乔|Da Qiao (hero)|Our support is Da Qiao.
东皇太一|Donghuang Taiyi (hero)|Can you play Donghuang Taiyi?
干将莫邪|Ganjiang Moye (hero)|Ganjiang Moye's skills are powerful.
鬼谷子|Guiguzi (hero)|Guiguzi is a support.
铠|Kai (hero)|I like playing Kai.
百里守约|Baili Shouyue (hero)|The enemy has Baili Shouyue, be careful!
百里玄策|Baili Xuance (hero)|Our assassin is Baili Xuance.
苏烈|Su Lie (hero)|Can you play Su Lie?
梦奇|Mengqi (hero)|Mengqi's skills are powerful.
女娲|Nüwa (hero)|Nüwa is a mage.
明世隐|Ming Shiyin (hero)|I like playing Ming Shiyin.
公孙离|Gongsun Li (hero)|The enemy has Gongsun Li, be careful!
杨玉环|Yang Yuhuan (hero)|Our mage is Yang Yuhuan.
裴擒虎|Pei Qinhu (hero)|Can you play Pei Qinhu?
弈星|Yi Xing (hero)|Yi Xing's skills are powerful.
狂铁|Kuangtie (hero)|Kuangtie is a warrior.
米莱狄|Milady (hero)|I like playing Milady.
元歌|Yuan Ge (hero)|The enemy has Yuan Ge, be careful!
孙策|Sun Ce (hero)|Our tank is Sun Ce.
司马懿|Sima Yi (hero)|Can you play Sima Yi?
盾山|Dunshan (hero)|Dunshan's skills are powerful.
伽罗|Jialuo (hero)|Jialuo is a marksman.
沈梦溪|Shen Mengxi (hero)|I like playing Shen Mengxi.
李信|Li Xin (hero)|The enemy has Li Xin, be careful!
上官婉儿|Shangguan Wan'er (hero)|Our mage is Shangguan Wan'er.
嫦娥|Chang'e (hero)|Can you play Chang'e?
猪八戒|Zhu Bajie (hero)|Zhu Bajie's skills are powerful.
盘古|Pangu (hero)|Pangu is a warrior.
瑶|Yao (hero)|I like playing Yao.
云中君|Yunzhongjun (hero)|The enemy has Yunzhongjun, be careful!
曜|Yao (hero)|Our warrior is Yao.
马超|Ma Chao (hero)|Can you play Ma Chao?
西施|Xishi (hero)|Xishi's skills are powerful.
鲁班大师|Luban Dashi (hero)|Luban Dashi is a support.
蒙犽|Meng Ya (hero)|I like playing Meng Ya.
镜|Jing (hero)|The enemy has Jing, be careful!
蒙恬|Meng Tian (hero)|Our tank is Meng Tian.
阿古朵|Aguduo (hero)|Can you play Aguduo?
夏洛特|Charlotte (hero)|Charlotte's skills are powerful.
澜|Lan (hero)|Lan is an assassin.
司空震|Sikong Zhen (hero)|I like playing Sikong Zhen.
艾琳|Erin (hero)|The enemy has Erin, be careful!
云缨|Yun Ying (hero)|Our warrior is Yun Ying.
金蝉|Jinchan (hero)|Can you play Jinchan?
暃|Fei (hero)|Fei's skills are powerful.
桑启|Sang Qi (hero)|Sang Qi is a support.
戈娅|Geya (hero)|I like playing Geya.
海月|Haiyue (hero)|The enemy has Haiyue, be careful!
赵怀真|Zhao Huaizhen (hero)|Our warrior is Zhao Huaizhen.
莱西奥|Laixi'ao (hero)|Can you play Laixi'ao?
姬小满|Ji Xiaoman (hero)|Ji Xiaoman's skills are powerful.
亚连|Allain (hero)|Allain is a warrior.
朵莉亚|Dolia (hero)|I like playing Dolia.
海诺|Hainuo (hero)|The enemy has Hainuo, be careful!
敖隐|Ao Yin (hero)|Our marksman is Ao Yin.
大司命|Dasiming (hero)|Can you play Dasiming?
元流之子|Yuanliu Zhizi (hero)|I like playing Yuanliu Zhizi.
少司缘|Shaosiyuan (hero)|Shaosiyuan is a support.
影|Ying (hero)|I like playing Ying.
苍|Cang (hero)|The enemy has Cang, be careful!
空空儿|Kongkong'er (hero)|Our support is Kongkong'er.
孙权|Sun Quan (hero)|Can you play Sun Quan?
蚩奼|Chicha (hero)|Chicha's skills are powerful.
大禹|Da Yu (hero)|Da Yu is a support.
卢雅那|Luyana (hero)|I like playing Luyana.
王维|Wang Wei (hero)|The enemy has Wang Wei, be careful!
刀锋宝贝|Daofeng Baobei (hero)|Our assassin is Daofeng Baobei.
绯泪|Feilei (hero)|Can you play Feilei?
星葵|Xingkui (hero)|Xingkui's skills are powerful.
卡芬妮|Kafenni (hero)|Kafenni is a marksman.
索文|Suowen (hero)|I like playing Suowen.
莉莉安|Lilian (hero)|The enemy has Lilian, be careful!
皮皮|Pipi (hero)|Our support is Pipi.
伏鹤|Fuhe (hero)|Can you play Fuhe?
铁剑|iron sword|I want to buy the iron sword.
匕首|dagger|Have you bought the dagger?
搏击拳套|boxing gloves|Buy the boxing gloves first.
吸血之镰|bloodsucking sickle|The bloodsucking sickle is an attack item.
雷鸣刃|thunder blade|He has the thunder blade, be careful!
风暴巨剑|storm greatsword|I want to buy the storm greatsword.
日冕|solar corona|Have you bought the solar corona?
狂暴双刃|berserk twin blades|Buy the berserk twin blades first.
陨星|meteorite|The meteorite is an attack item.
碎星锤|star-breaking hammer|He has the star-breaking hammer, be careful!
末世|doomsday|I want to buy the doomsday.
名刀|famed blade|Have you bought the famed blade?
寒霜袭侵|frost assault|Buy the frost assault first.
速击之枪|swift-strike spear|The swift-strike spear is an attack item.
制裁之刃|blade of sanction|He has the blade of sanction, be careful!
泣血之刃|blood-weeping blade|I want to buy the blood-weeping blade.
无尽战刃|endless battle blade|Have you bought the endless battle blade?
宗师之力|grandmaster's power|Buy the grandmaster's power first.
闪电匕首|lightning dagger|The lightning dagger is an attack item.
影刃|shadow blade|He has the shadow blade, be careful!
暗影战斧|dark shadow battle axe|I want to buy the dark shadow battle axe.
强者破军|army breaker of the strong|Have you bought the army breaker of the strong?
纯净苍穹|pure sky|Buy the pure sky first.
逐日之弓|sun-chasing bow|The sun-chasing bow is an attack item.
破魔刀|demon-breaking blade|He has the demon-breaking blade, be careful!
穿云弓|cloud-piercing bow|I want to buy the cloud-piercing bow.
仁者破晓|daybreak of the kind|Have you bought the daybreak of the kind?
咒术典籍|book of spells|Buy the book of spells first.
蓝宝石|sapphire|The sapphire is a magic item.
圣者法典|codex of the sage|He has the codex of the sage, be careful!
大棒|big club|I want to buy the big club.
血族之书|book of the vampires|Have you bought the book of the vampires?
炽热支配|blazing domination|Buy the blazing domination first.
梦魇之牙|nightmare fang|The nightmare fang is a magic item.
虚无法杖|void staff|He has the void staff, be careful!
博学者之怒|wrath of the scholar|I want to buy the wrath of the scholar.
辉月|radiant moon|Have you bought the radiant moon?
回响之杖|staff of echoes|Buy the staff of echoes first.
凝冰之息|freezing breath|The freezing breath is a magic item.
痛苦面具|mask of pain|He has the mask of pain, be careful!
巫术法杖|witchcraft staff|I want to buy the witchcraft staff.
圣杯|holy grail|Have you bought the holy grail?
时之预言|prophecy of time|Buy the prophecy of time first.
贤者天书|wise man's heavenly book|The wise man's heavenly book is a magic item.
噬神之书|god-devouring book|He has the god-devouring book, be careful!
红玛瑙|red agate|I want to buy the red agate.
布甲|cloth armor|Have you bought the cloth armor?
抗魔披风|anti-magic cape|Buy the anti-magic cape first.
力量腰带|belt of strength|The belt of strength is a defense item.
神隐斗篷|cloak of hiding|He has the cloak of hiding, be careful!
雪山圆盾|snow mountain round shield|I want to buy the snow mountain round shield.
守护者之铠|guardian's armor|Have you bought the guardian's armor?
反伤刺甲|spiked armor|Buy the spiked armor first.
血魔之怒|blood demon's rage|The blood demon's rage is a defense item.
红莲斗篷|red lotus cloak|He has the red lotus cloak, be careful!
霸者重装|overlord's heavy armor|I want to buy the overlord's heavy armor.
冰霜冲击|frost impact|Have you bought the frost impact?
不祥征兆|ominous sign|Buy the ominous sign first.
不死鸟之眼|eye of the phoenix|The eye of the phoenix is a defense item.
魔女斗篷|witch's cloak|He has the witch's cloak, be careful!
极寒风暴|freezing storm|I want to buy the freezing storm.
冰痕之握|grip of ice scars|Have you bought the grip of ice scars?
贤者的庇护|sage's protection|Buy the sage's protection first.
暴烈之甲|violent armor|The violent armor is a defense item.
神速之靴|boots of speed|He has the boots of speed, be careful!
影忍之足|shadow ninja's feet|I want to buy the shadow ninja's feet.
抵抗之靴|boots of resistance|Have you bought the boots of resistance?
冷静之靴|boots of calm|Buy the boots of calm first.
秘法之靴|arcane boots|The arcane boots is a movement item.
急速战靴|rapid war boots|He has the rapid war boots, be careful!
疾步之靴|boots of quick steps|I want to buy the boots of quick steps.
狩猎宽刃|broad hunting blade|Have you bought the broad hunting blade?
游击弯刀|guerrilla scimitar|Buy the guerrilla scimitar first.
巡守利斧|patrol axe|The patrol axe is a jungle item.
追击刀锋|pursuing blade|He has the pursuing blade, be careful!
符文大剑|rune greatsword|I want to buy the rune greatsword.
巨人之握|giant's grip|Have you bought the giant's grip?
贪婪之噬|greedy bite|Buy the greedy bite first.
日暮之流|dusk stream|The dusk stream is a magic item.
金色圣剑|golden holy sword|He has the golden holy sword, be careful!
怒龙剑盾|raging dragon sword and shield|I want to buy the raging dragon sword and shield.
荆棘护手|thorn gauntlets|Have you bought the thorn gauntlets?
永夜守护|guardian of eternal night|Buy the guardian of eternal night first.
原初遗珠|primal pearl|The primal pearl is a defense item.
怒魂|furious soul|He has the furious soul, be careful!
凛冬|bitter winter|I want to buy the bitter winter.
日渊|sun abyss|Have you bought the sun abyss?
天穹|vault of heaven|Buy the vault of heaven first.
月神|moon goddess|The moon goddess is a magic item.
魔道之石|stone of magic|He has the stone of magic, be careful!
云灵木|cloud spirit wood|I want to buy the cloud spirit wood.
迅捷长矛|swift long spear|Have you bought the swift long spear?
破茧之衣|cocoon-breaking robe|Buy the cocoon-breaking robe first.
血魂刃|blood soul blade|The blood soul blade is an attack item.
逐风|wind chaser|He has the wind chaser, be careful!
旭日初光|first light of the rising sun|I want to buy the first light of the rising sun.
学识宝石|gem of knowledge|Have you bought the gem of knowledge?
极影|extreme shadow|Buy the extreme shadow first.
近卫|royal guard|The royal guard is a support item.
救赎|redemption|He has the redemption, be careful!
星泉|star spring|I want to buy the star spring.
奔狼|running wolf|Have you bought the running wolf?
形昭|revealed form|Buy the revealed form first.
急速铠甲|rapid armor|The rapid armor is a defense item.
秘法残页|torn arcane page|He has the torn arcane page, be careful!
附魔之羽|enchanted feather|I want to buy the enchanted feather.
元流结晶|Yuanliu crystal|Have you bought the Yuanliu crystal?
天地石|heaven and earth stone|Buy the heaven and earth stone first.
精钢锻刀|forged fine steel blade|The forged fine steel blade is an attack item.
玛瑙护心镜|agate heart guard|He has the agate heart guard, be careful!
幽影袖箭|dark shadow sleeve arrow|I want to buy the dark shadow sleeve arrow.
天衡剑|sword of heavenly balance|Have you bought the sword of heavenly balance?
大厅|lobby, main hall|I am waiting for you in the lobby.
背包|bag, backpack|Have a look at what is in your bag.
商城|shop, mall|There is a new skin in the shop.
备战|battle preparation|Prepare before you enter the match.
铭文页|arcana page|Which arcana page does this hero use?
公会|guild|There are many people in our guild.
队长|captain, team leader|Who is the captain?
活动|event, activity|There is a new event today.
任务|mission, task|I have finished today's missions.
好友|friend (on a friends list)|Can I add you as a friend?
聊天|to chat|They are chatting in the team.
频道|channel|Which channel are you talking in?
公告|announcement|Everyone, take a look at the announcement.
客服|customer service|If there is a problem, contact customer service.
排行榜|leaderboard|He is first on the leaderboard.
成就|achievement|I have many achievements.
个人主页|personal page, profile|I looked at your profile.
头像|avatar|Your avatar looks really good.
头像框|avatar frame|This avatar frame is very pretty.
昵称|nickname|What is your nickname?
改名卡|name change card|I want to buy a name change card.
体验卡|trial card|This is a three-day trial card.
双倍卡|double reward card|Use a double reward card before you play.
点券|tokens (paid currency)|How many tokens does this skin cost?
充值|to top up|I did not top up this month.
购买|to purchase|You need gold to purchase a hero.
赠送|to give as a gift|I want to gift you a skin.
兑换|to exchange|Fragments can be exchanged for heroes.
碎片|fragment|I still need two more fragments.
礼包|gift pack|Open the gift pack and see.
宝箱|treasure chest|I got three treasure chests.
抽奖|lucky draw|You can do a free lucky draw today.
奖励|reward|There is a reward if you win.
领取|to claim, collect|Don't forget to claim your reward.
签到|to check in daily|I check in every day.
福利|benefits, perks|New players get many perks.
战令|battle pass|Have you bought the battle pass?
贵族|noble, VIP|He is VIP level 8.
限定|limited (edition)|This is a limited skin.
熟练度|proficiency|My proficiency with Li Bai is very high.
战力|combat power|What is your combat power?
信誉分|credit score|Going AFK lowers your credit score.
亲密度|intimacy level|Our intimacy level is very high.
师徒|master and apprentice|They are master and apprentice.
恋人|lover, couple|They are a couple in the game.
闺蜜|best friend (female)|I play with my best friend.
粉丝|fan, follower|He has many followers.
对战|battle, to fight a match|Let's start the battle!
巅峰赛|Peak Tournament|The pros all play the Peak Tournament.
娱乐模式|arcade mode|Let's play the arcade mode.
人机|match against bots|Beginners can play against bots first.
训练营|training camp|I am practicing in the training camp.
邀请|to invite|He invited me to team up.
单排|solo queue|I am playing solo queue today.
双排|duo queue|Let's play duo queue.
观战|to spectate|I am spectating, you play.
回放|replay|Let's watch the replay.
直播|to livestream|He livestreams at eight in the evening.
赛事|competition, tournament|There is a big tournament tomorrow.
出装|item build|How do you build this hero?
推荐|to recommend|I use the recommended build.
更新|to update|The game is about to update.
版本|version|Marksmen are strong in this version.
设置|settings, to set up|Please open the settings.
基础|basic, foundation|Look at the basic settings first.
操作|controls, to operate|His controls are very fast.
画面|graphics, picture|The graphics of the game are beautiful.
画质|picture quality|If the picture quality is too high, the phone gets hot.
帧率|frame rate|With a high frame rate, the picture is good.
分辨率|resolution|I lowered the resolution.
特效|special effects|The special effects of this skin are great.
亮度|brightness|The brightness is too high.
音量|volume|Please turn down the volume a little.
音效|sound effect|I like this sound effect.
语音|voice, voice chat|Let's turn on voice chat.
麦克风|microphone|Your microphone is not on.
震动|vibration, to vibrate|I don't like my phone vibrating.
灵敏度|sensitivity|A slightly higher sensitivity is better.
镜头|camera view, lens|I want to raise the camera view.
小地图|minimap|Look at the minimap while you fight.
按键|button, key|This button is too small.
摇杆|joystick|The joystick is on the left.
布局|layout|I changed the layout of the buttons.
自定义|to customize, custom|The buttons can be customized.
施法|to cast a spell|He casts spells very fast.
轮盘|aiming wheel|I use the wheel to cast skills.
普攻|basic attack|The marksman should use many basic attacks.
补刀|to last-hit|Beginners need to practice last-hitting.
锁定|to lock on|Lock on to that marksman!
目标|target, goal|Our target is the crystal.
血条|health bar|His health bar is red.
自动|automatic|The game will update automatically.
手动|manual|I like buying equipment manually.
开启|to turn on|Please turn on the microphone.
关闭|to turn off, close|I turned off vibration.
显示|to display|Your health is displayed here.
隐藏|to hide|You can hide your match record.
默认|default|I use the default settings.
保存|to save|Save after you make changes.
恢复|to restore, recover|I want to restore the default settings.
确定|to confirm, OK|Tap OK.
取消|to cancel|He cancelled the matchmaking.
返回|to go back|Tap here to go back to the lobby.
网络|network, internet|The internet at my home is bad.
延迟|lag, latency|The latency is very high today.
省电模式|power saving mode|The phone is out of power, turn on power saving mode.
下载|to download|I am downloading a new skin.
资源|resources|Downloading the resources takes ten minutes.
缓存|cache|If the phone is slow, clear the cache.
清理|to clean up|I cleaned up my phone.
账号|account|This is my account.
密码|password|Don't tell others your password.
登录|to log in|I log in with my phone number.
退出|to exit, log out|He exited the game.
隐私|privacy|Have a look at the privacy settings.
屏蔽|to block, mute|I blocked that person.
黑名单|blacklist|He is on my blacklist.
消息|message, news|Have you seen my message?
实名认证|real-name verification|New accounts need real-name verification.
勇士之魂|warrior's soul (skill)|Lian Po has the skill "Warrior's soul".
爆裂冲撞|explosive charge (skill)|"Explosive charge" is one of Lian Po's skills.
熔岩重击|lava smash (skill)|Watch out for Lian Po's "Lava smash"!
天崩地裂|earth-shattering (skill)|Lian Po used "Earth-shattering".
治愈微笑|healing smile (skill)|I like Xiao Qiao's "Healing smile".
绽放之舞|blooming dance (skill)|Xiao Qiao has the skill "Blooming dance".
甜蜜恋风|sweet love breeze (skill)|"Sweet love breeze" is one of Xiao Qiao's skills.
星华缭乱|dazzling starlight (skill)|Watch out for Xiao Qiao's "Dazzling starlight"!
龙鸣|dragon's cry (skill)|Zhao Yun used "Dragon's cry".
惊雷之龙|thunder dragon (skill)|I like Zhao Yun's "Thunder dragon".
破云之龙|cloud-breaking dragon (skill)|Zhao Yun has the skill "Cloud-breaking dragon".
天翔之龙|soaring dragon (skill)|"Soaring dragon" is one of Zhao Yun's skills.
兼爱非攻|universal love and no war (skill)|Watch out for Mozi's "Universal love and no war"!
和平漫步|peaceful stroll (skill)|Mozi used "Peaceful stroll".
机关重炮|mechanical heavy cannon (skill)|I like Mozi's "Mechanical heavy cannon".
墨守成规|sticking to the old rules (skill)|Mozi has the skill "Sticking to the old rules".
失心|losing one's mind (skill)|"Losing one's mind" is one of Daji's skills.
灵魂冲击|soul impact (skill)|Watch out for Daji's "Soul impact"!
偶像魅力|idol's charm (skill)|Daji used "Idol's charm".
女王崇拜|queen worship (skill)|I like Daji's "Queen worship".
王者审判|king's judgment (skill)|Ying Zheng has the skill "King's judgment".
王者惩戒|king's punishment (skill)|"King's punishment" is one of Ying Zheng's skills.
王者守御|king's guard (skill)|Watch out for Ying Zheng's "King's guard"!
至尊王权|supreme royal power (skill)|Ying Zheng used "Supreme royal power".
活力迸发|burst of energy (skill)|I like Sun Shangxiang's "Burst of energy".
翻滚突袭|rolling raid (skill)|Sun Shangxiang has the skill "Rolling raid".
红莲爆弹|red lotus bomb (skill)|"Red lotus bomb" is one of Sun Shangxiang's skills.
究极弩炮|ultimate ballista (skill)|Watch out for Sun Shangxiang's "Ultimate ballista"!
火力压制|fire suppression (skill)|Luban No. 7 used "Fire suppression".
河豚手雷|pufferfish grenade (skill)|I like Luban No. 7's "Pufferfish grenade".
无敌鲨嘴炮|invincible shark cannon (skill)|Luban No. 7 has the skill "Invincible shark cannon".
空中支援|air support (skill)|"Air support" is one of Luban No. 7's skills.
自然意志|will of nature (skill)|Watch out for Zhuang Zhou's "Will of nature"!
化蝶|turning into a butterfly (skill)|Zhuang Zhou used "Turning into a butterfly".
蝴蝶效应|butterfly effect (skill)|I like Zhuang Zhou's "Butterfly effect".
天人合一|heaven and man as one (skill)|Zhuang Zhou has the skill "Heaven and man as one".
磁力屏障|magnetic barrier (skill)|"Magnetic barrier" is one of Liu Shan's skills.
小霸王护盾|little overlord shield (skill)|Watch out for Liu Shan's "Little overlord shield"!
机关魔爪|mechanical claw (skill)|Liu Shan used "Mechanical claw".
暴走熊猫|rampaging panda (skill)|I like Liu Shan's "Rampaging panda".
哀歌|elegy (skill)|Gao Jianli has the skill "Elegy".
狂歌|wild song (skill)|"Wild song" is one of Gao Jianli's skills.
离歌|farewell song (skill)|Watch out for Gao Jianli's "Farewell song"!
魔音贯耳|piercing demon sound (skill)|Gao Jianli used "Piercing demon sound".
死吻|kiss of death (skill)|I like A Ke's "Kiss of death".
弧光|arc light (skill)|A Ke has the skill "Arc light".
瞬华|fleeting beauty (skill)|"Fleeting beauty" is one of A Ke's skills.
幻舞|phantom dance (skill)|Watch out for A Ke's "Phantom dance"!
石之炼金|stone alchemy (skill)|Zhong Wuyan used "Stone alchemy".
狂飙突进|storming forward (skill)|I like Zhong Wuyan's "Storming forward".
震慑打击|intimidating strike (skill)|Zhong Wuyan has the skill "Intimidating strike".
飓风之锤|hurricane hammer (skill)|"Hurricane hammer" is one of Zhong Wuyan's skills.
时间沙漏|hourglass of time (skill)|Watch out for Sun Bin's "Hourglass of time"!
时空爆弹|space-time bomb (skill)|Sun Bin used "Space-time bomb".
时之波动|time wave (skill)|I like Sun Bin's "Time wave".
时光流逝|passage of time (skill)|Sun Bin has the skill "Passage of time".
恶德医疗|wicked medicine (skill)|"Wicked medicine" is one of Bian Que's skills.
致命灵药|deadly elixir (skill)|Watch out for Bian Que's "Deadly elixir"!
善恶诊断|diagnosis of good and evil (skill)|Bian Que used "Diagnosis of good and evil".
生命主宰|master of life (skill)|I like Bian Que's "Master of life".
大圣神威|Great Sage's might (skill)|Sun Wukong has the skill "Great Sage's might".
护身咒法|protective spell (skill)|"Protective spell" is one of Sun Wukong's skills.
斗战冲锋|battle charge (skill)|Watch out for Sun Wukong's "Battle charge"!
如意金箍|golden cudgel (skill)|Sun Wukong used "Golden cudgel".
心魔凶焰|fierce flame of the inner demon (skill)|I like Xinmo Liu'er's "Fierce flame of the inner demon".
前尘断灭|cutting off the past (skill)|Xinmo Liu'er has the skill "Cutting off the past".
冲霄撼岳|sky-charging mountain shaker (skill)|"Sky-charging mountain shaker" is one of Xinmo Liu'er's skills.
十方俱焚|all directions burn (skill)|Watch out for Xinmo Liu'er's "All directions burn"!
反击之镰|counterattack scythe (skill)|Bai Qi used "Counterattack scythe".
血之回响|echo of blood (skill)|I like Bai Qi's "Echo of blood".
死神之镰|death's scythe (skill)|Bai Qi has the skill "Death's scythe".
傲慢嘲讽|arrogant taunt (skill)|"Arrogant taunt" is one of Bai Qi's skills.
永生之血|immortal blood (skill)|Watch out for Mi Yue's "Immortal blood"!
痛苦冲击|painful impact (skill)|Mi Yue used "Painful impact".
幻翼仆从|phantom-winged servant (skill)|I like Mi Yue's "Phantom-winged servant".
暗影之月|shadow moon (skill)|Mi Yue has the skill "Shadow moon".
饕餮血统|bloodline of Taotie (skill)|"Bloodline of Taotie" is one of Lü Bu's skills.
方天画斩|Fangtian slash (skill)|Watch out for Lü Bu's "Fangtian slash"!
贪狼之握|greedy wolf's grip (skill)|Lü Bu used "Greedy wolf's grip".
魔神降世|demon god's descent (skill)|I like Lü Bu's "Demon god's descent".
引燃|to ignite (skill)|Zhou Yu has the skill "To ignite".
东风浩荡|mighty east wind (skill)|"Mighty east wind" is one of Zhou Yu's skills.
流火之矢|arrow of streaming fire (skill)|Watch out for Zhou Yu's "Arrow of streaming fire"!
烽火赤壁|fires of the Red Cliffs (skill)|Zhou Yu used "Fires of the Red Cliffs".
噬目|eye-eating (skill)|I like Xiahou Dun's "Eye-eating".
豪气斩|heroic slash (skill)|Xiahou Dun has the skill "Heroic slash".
龙卷闪|tornado flash (skill)|"Tornado flash" is one of Xiahou Dun's skills.
不羁之刃|unruly blade (skill)|Watch out for Xiahou Dun's "Unruly blade"!
凝泪成冰|tears turning to ice (skill)|Zhen Ji used "Tears turning to ice".
泪如泉涌|tears gushing like a spring (skill)|I like Zhen Ji's "Tears gushing like a spring".
叹息水流|sighing stream (skill)|Zhen Ji has the skill "Sighing stream".
洛神降临|descent of the Luo River goddess (skill)|"Descent of the Luo River goddess" is one of Zhen Ji's skills.
争霸|struggle for supremacy (skill)|Watch out for Cao Cao's "Struggle for supremacy"!
霸道之刃|tyrant's blade (skill)|Cao Cao used "Tyrant's blade".
纵横天下|roaming the world freely (skill)|I like Cao Cao's "Roaming the world freely".
浴血枭雄|blood-bathed warlord (skill)|Cao Cao has the skill "Blood-bathed warlord".
激怒|to enrage (skill)|"To enrage" is one of Dian Wei's skills.
红眼|red eyes (skill)|Watch out for Dian Wei's "Red eyes"!
嗜血|bloodthirsty (skill)|Dian Wei used "Bloodthirsty".
二天一流|Niten Ichi-ryu (two-sword style)|I like Miyamoto Musashi's "Niten Ichi-ryu".
空明斩|clear sky slash (skill)|Miyamoto Musashi has the skill "Clear sky slash".
神速|godlike speed (skill)|"Godlike speed" is one of Miyamoto Musashi's skills.
一决生死|fight to the death (skill)|Watch out for Miyamoto Musashi's "Fight to the death"!
侠客行|Ode to the Swordsmen (poem)|Li Bai used "Ode to the Swordsmen".
将进酒|Bring in the Wine (poem)|I like Li Bai's "Bring in the Wine".
神来之笔|a stroke of genius (skill)|Li Bai has the skill "A stroke of genius".
青莲剑歌|song of the blue lotus sword (skill)|"Song of the blue lotus sword" is one of Li Bai's skills.
连锁反应|chain reaction (skill)|Watch out for Marco Polo's "Chain reaction"!
华丽左轮|gorgeous revolver (skill)|Marco Polo used "Gorgeous revolver".
漫游之枪|wandering gun (skill)|I like Marco Polo's "Wandering gun".
狂热弹幕|frenzied barrage (skill)|Marco Polo has the skill "Frenzied barrage".
迅捷|swift (skill)|"Swift" is one of Di Renjie's skills.
六令追凶|six tokens chasing the culprit (skill)|Watch out for Di Renjie's "Six tokens chasing the culprit"!
逃脱|to escape (skill)|Di Renjie used "To escape".
王朝密令|secret order of the dynasty (skill)|I like Di Renjie's "Secret order of the dynasty".
真言心经|mantra: Heart Sutra (skill)|Damo has the skill "Mantra: Heart Sutra".
真言无相|mantra: formless (skill)|"Mantra: formless" is one of Damo's skills.
真言明王|mantra: Wisdom King (skill)|Watch out for Damo's "Mantra: Wisdom King"!
真言普渡|mantra: deliver all beings (skill)|Damo used "Mantra: deliver all beings".
陷阵之志|will to break the enemy line (skill)|I like Xiang Yu's "Will to break the enemy line".
无畏冲锋|fearless charge (skill)|Xiang Yu has the skill "Fearless charge".
破釜沉舟|burn one's boats (skill)|"Burn one's boats" is one of Xiang Yu's skills.
霸王斩|overlord's slash (skill)|Watch out for Xiang Yu's "Overlord's slash"!
天命之女|daughter of destiny (skill)|Wu Zetian used "Daughter of destiny".
女帝辉光|empress's radiance (skill)|I like Wu Zetian's "Empress's radiance".
女帝威严|empress's majesty (skill)|Wu Zetian has the skill "Empress's majesty".
生杀予夺|power over life and death (skill)|"Power over life and death" is one of Wu Zetian's skills.
师道尊严|dignity of the teacher (skill)|Watch out for Laofuzi's "Dignity of the teacher"!
圣人训诫|sage's admonition (skill)|Laofuzi used "Sage's admonition".
举一反三|infer many things from one (skill)|I like Laofuzi's "Infer many things from one".
圣人之威|sage's might (skill)|Laofuzi has the skill "Sage's might".
一骑当千|one rider against a thousand (skill)|"One rider against a thousand" is one of Guan Yu's skills.
单刀赴会|going alone into the enemy camp (skill)|Watch out for Guan Yu's "Going alone into the enemy camp"!
青龙偃月|Green Dragon Crescent (skill)|Guan Yu used "Green Dragon Crescent".
刀锋铁骑|blade cavalry (skill)|I like Guan Yu's "Blade cavalry".
语花印|flower mark of words (skill)|Diaochan has the skill "Flower mark of words".
落红雨|rain of falling petals (skill)|"Rain of falling petals" is one of Diaochan's skills.
缘心结|knot of fated hearts (skill)|Watch out for Diaochan's "Knot of fated hearts"!
绽风华|blooming elegance (skill)|Diaochan used "Blooming elegance".
咒术火焰|spell flame (skill)|I like Angela's "Spell flame".
火球术|fireball (skill)|Angela has the skill "Fireball".
混沌火种|chaos fire seed (skill)|"Chaos fire seed" is one of Angela's skills.
炽热光辉|blazing radiance (skill)|Watch out for Angela's "Blazing radiance"!
舍生忘死|risking one's life (skill)|Cheng Yaojin used "Risking one's life".
爆裂双斧|explosive twin axes (skill)|I like Cheng Yaojin's "Explosive twin axes".
激热回旋|heated whirl (skill)|Cheng Yaojin has the skill "Heated whirl".
正义潜能|potential of justice (skill)|"Potential of justice" is one of Cheng Yaojin's skills.
月光之舞|moonlight dance (skill)|Watch out for Luna's "Moonlight dance"!
弦月斩|crescent slash (skill)|Luna used "Crescent slash".
炙热剑芒|scorching sword light (skill)|I like Luna's "Scorching sword light".
新月突击|new moon assault (skill)|Luna has the skill "New moon assault".
封神|granting godhood (skill)|"Granting godhood" is one of Jiang Ziya's skills.
神力封印|seal of divine power (skill)|Watch out for Jiang Ziya's "Seal of divine power"!
打神之罚|god-striking punishment (skill)|Jiang Ziya used "God-striking punishment".
天人法则|law of heaven and man (skill)|I like Jiang Ziya's "Law of heaven and man".
君主野望|monarch's ambition (skill)|Liu Bang has the skill "Monarch's ambition".
霸业之盾|shield of hegemony (skill)|"Shield of hegemony" is one of Liu Bang's skills.
双重恐吓|double threat (skill)|Watch out for Liu Bang's "Double threat"!
统御战场|commanding the battlefield (skill)|Liu Bang used "Commanding the battlefield".
杀意之枪|spear of killing intent (skill)|I like Han Xin's "Spear of killing intent".
无情冲锋|merciless charge (skill)|Han Xin has the skill "Merciless charge".
背水一战|fight with one's back to the river (skill)|"Fight with one's back to the river" is one of Han Xin's skills.
国士无双|peerless hero of the nation (skill)|Watch out for Han Xin's "Peerless hero of the nation"!
冰封之心|frozen heart (skill)|Wang Zhaojun used "Frozen heart".
凋零冰晶|withering ice crystal (skill)|I like Wang Zhaojun's "Withering ice crystal".
禁锢寒霜|imprisoning frost (skill)|Wang Zhaojun has the skill "Imprisoning frost".
凛冬已至|winter has come (skill)|"Winter has come" is one of Wang Zhaojun's skills.
秘技极意|secret art: ultimate intent (skill)|Watch out for Lanling Wang's "Secret art: ultimate intent"!
秘技分身|secret art: clone (skill)|Lanling Wang used "Secret art: clone".
秘技影蚀|secret art: shadow eclipse (skill)|I like Lanling Wang's "Secret art: shadow eclipse".
秘技暗袭|secret art: ambush (skill)|Lanling Wang has the skill "Secret art: ambush".
秘技隐匿|secret art: concealment (skill)|"Secret art: concealment" is one of Lanling Wang's skills.
长城巡守者|Great Wall patroller (skill)|Watch out for Hua Mulan's "Great Wall patroller"!
空裂斩|air-splitting slash (skill)|Hua Mulan used "Air-splitting slash".
旋舞之华|splendor of the whirling dance (skill)|I like Hua Mulan's "Splendor of the whirling dance".
绽放刀锋|blooming blade (skill)|Hua Mulan has the skill "Blooming blade".
言灵咒令|word spirit: spell (skill)|"Word spirit: spell" is one of Zhang Liang's skills.
言灵壁垒|word spirit: barrier (skill)|Watch out for Zhang Liang's "Word spirit: barrier"!
言灵命数|word spirit: destiny (skill)|Zhang Liang used "Word spirit: destiny".
言灵操纵|word spirit: control (skill)|I like Zhang Liang's "Word spirit: control".
忍蜂|ninja bee (skill)|Mai Shiranui has the skill "Ninja bee".
飞翔龙炎阵|flying dragon flame (skill)|"Flying dragon flame" is one of Mai Shiranui's skills.
花蝶扇|flower butterfly fan (skill)|Watch out for Mai Shiranui's "Flower butterfly fan"!
必杀忍蜂|deadly ninja bee (skill)|Mai Shiranui used "Deadly ninja bee".
流刀舞术|flowing blade dance (skill)|I like Nakoruru's "Flowing blade dance".
飞鹰攻击|flying eagle attack (skill)|Nakoruru has the skill "Flying eagle attack".
风之刃|wind blade (skill)|"Wind blade" is one of Nakoruru's skills.
飞鹰急袭|flying eagle raid (skill)|Watch out for Nakoruru's "Flying eagle raid"!
秘剑胧刀|secret sword: hazy blade (skill)|Ukyo Tachibana used "Secret sword: hazy blade".
燕返|swallow return (skill)|I like Ukyo Tachibana's "Swallow return".
居合|iai (quick draw)|Ukyo Tachibana has the skill "Iai".
细雪|fine snow (skill)|"Fine snow" is one of Ukyo Tachibana's skills.
圣光守护|holy light protection (skill)|Watch out for Arthur's "Holy light protection"!
誓约之盾|shield of the oath (skill)|Arthur used "Shield of the oath".
回旋打击|whirling strike (skill)|I like Arthur's "Whirling strike".
圣剑裁决|holy sword's verdict (skill)|Arthur has the skill "Holy sword's verdict".
强力援护|powerful protection (skill)|"Powerful protection" is one of Niumo's skills.
咆哮之斧|roaring axe (skill)|Watch out for Niumo's "Roaring axe"!
横行霸道|running wild (skill)|Niumo used "Running wild".
山崩地裂|landslide and earthquake (skill)|I like Niumo's "Landslide and earthquake".
惩戒射击|punishing shot (skill)|Houyi has the skill "Punishing shot".
多重箭矢|multiple arrows (skill)|"Multiple arrows" is one of Houyi's skills.
落日余晖|sunset afterglow (skill)|Watch out for Houyi's "Sunset afterglow"!
灼日之矢|burning sun arrow (skill)|Houyi used "Burning sun arrow".
强化霰弹|enhanced shotgun shell (skill)|I like Liu Bei's "Enhanced shotgun shell".
双重射击|double shot (skill)|Liu Bei has the skill "Double shot".
身先士卒|leading the troops in person (skill)|"Leading the troops in person" is one of Liu Bei's skills.
以德服人|win people with virtue (skill)|Watch out for Liu Bei's "Win people with virtue"!
黑暗潜能|dark potential (skill)|Zhang Fei used "Dark potential".
画地为牢|drawing a circle as a prison (skill)|I like Zhang Fei's "Drawing a circle as a prison".
守护机关|guarding mechanism (skill)|Zhang Fei has the skill "Guarding mechanism".
狂兽血性|wild beast's blood (skill)|"Wild beast's blood" is one of Zhang Fei's skills.
密探谛听|secret agent listening (skill)|Watch out for Li Yuanfang's "Secret agent listening"!
谍影重重|shadows of spies (skill)|Li Yuanfang used "Shadows of spies".
刃遁|blade escape (skill)|I like Li Yuanfang's "Blade escape".
无间刃风|endless blade wind (skill)|Li Yuanfang has the skill "Endless blade wind".
树神护佑|blessing of the tree spirit (skill)|"Blessing of the tree spirit" is one of Yu Ji's skills.
楚歌起|the songs of Chu rise (skill)|Watch out for Yu Ji's "The songs of Chu rise"!
大风来|the great wind comes (skill)|Yu Ji used "The great wind comes".
阵前舞|dance before the battle (skill)|I like Yu Ji's "Dance before the battle".
制裁仪式|ritual of sanction (skill)|Zhong Kui has the skill "Ritual of sanction".
虚空清道者|void cleaner (skill)|"Void cleaner" is one of Zhong Kui's skills.
湮灭之锁|chain of annihilation (skill)|Watch out for Zhong Kui's "Chain of annihilation"!
轮回吞噬|devouring reincarnation (skill)|Zhong Kui used "Devouring reincarnation".
神智侵蚀|erosion of the mind (skill)|I like Yang Jian's "Erosion of the mind".
逆转乾坤|turning the tide (skill)|Yang Jian has the skill "Turning the tide".
虚妄破灭|shattering illusions (skill)|"Shattering illusions" is one of Yang Jian's skills.
根源之目|eye of origin (skill)|Watch out for Yang Jian's "Eye of origin"!
真神觉醒|awakening of the true god (skill)|Athena used "Awakening of the true god".
神圣进军|holy march (skill)|I like Athena's "Holy march".
贯穿之枪|piercing spear (skill)|Athena has the skill "Piercing spear".
敬畏圣盾|awe-inspiring holy shield (skill)|"Awe-inspiring holy shield" is one of Athena's skills.
长歌行|Long Song Ballad (poem)|Watch out for Cai Wenji's "Long Song Ballad"!
思无邪|thoughts without evil (skill)|Cai Wenji used "Thoughts without evil".
胡笳乐|music of the hujia (skill)|I like Cai Wenji's "Music of the hujia".
忘忧曲|song of forgetting sorrow (skill)|Cai Wenji has the skill "Song of forgetting sorrow".
黄金闪闪|glittering gold (skill)|"Glittering gold" is one of Taiyi Zhenren's skills.
意外事故|accident (skill)|Watch out for Taiyi Zhenren's "Accident"!
第三只手|third hand (skill)|Taiyi Zhenren used "Third hand".
大变活人|making a person appear (magic trick)|I like Taiyi Zhenren's "Making a person appear".
炙炼火种|tempered fire seed (skill)|Nezha has the skill "Tempered fire seed".
火焰三尖枪|three-pointed flame spear (skill)|"Three-pointed flame spear" is one of Nezha's skills.
混天绫束|binding Huntian ribbon (skill)|Watch out for Nezha's "Binding Huntian ribbon"!
乾坤天降|heaven and earth descend (skill)|Nezha used "Heaven and earth descend".
策谋之刻|moment of strategy (skill)|I like Zhuge Liang's "Moment of strategy".
东风破袭|east wind raid (skill)|Zhuge Liang has the skill "East wind raid".
时空穿梭|space-time travel (skill)|"Space-time travel" is one of Zhuge Liang's skills.
元气弹|energy ball (skill)|Watch out for Zhuge Liang's "Energy ball"!
炮手燃魂|gunner's burning soul (skill)|Huang Zhong used "Gunner's burning soul".
追击潜能|pursuit potential (skill)|I like Huang Zhong's "Pursuit potential".
警戒地雷|warning mine (skill)|Huang Zhong has the skill "Warning mine".
重装炮台|heavy gun turret (skill)|"Heavy gun turret" is one of Huang Zhong's skills.
川流不息|endless flow (skill)|Watch out for Da Qiao's "Endless flow"!
鲤跃之潮|tide of the leaping carp (skill)|Da Qiao used "Tide of the leaping carp".
宿命之海|sea of destiny (skill)|I like Da Qiao's "Sea of destiny".
绝断之桥|severed bridge (skill)|Da Qiao has the skill "Severed bridge".
漩涡之门|whirlpool gate (skill)|"Whirlpool gate" is one of Da Qiao's skills.
暗冕之噬|bite of the dark crown (skill)|Watch out for Donghuang Taiyi's "Bite of the dark crown"!
日蚀祭典|solar eclipse ceremony (skill)|Donghuang Taiyi used "Solar eclipse ceremony".
曜龙烛兆|omen of the shining dragon (skill)|I like Donghuang Taiyi's "Omen of the shining dragon".
堕神契约|fallen god's pact (skill)|Donghuang Taiyi has the skill "Fallen god's pact".
比翼同心|side by side with one heart (skill)|"Side by side with one heart" is one of Ganjiang Moye's skills.
护主邪冢|evil tomb guarding its master (skill)|Watch out for Ganjiang Moye's "Evil tomb guarding its master"!
雌雄双剑近|male and female swords: near (skill)|Ganjiang Moye used "Male and female swords: near".
雌雄双剑远|male and female swords: far (skill)|I like Ganjiang Moye's "Male and female swords: far".
剑来|sword, come (skill)|Ganjiang Moye has the skill "Sword, come".
纵横兵法|art of strategy (skill)|"Art of strategy" is one of Guiguzi's skills.
先知神隐|prophet: hiding (skill)|Watch out for Guiguzi's "Prophet: hiding"!
万物有灵|all things have spirit (skill)|Guiguzi used "All things have spirit".
先知雾隐|prophet: mist (skill)|I like Guiguzi's "Prophet: mist".
修罗之魂|asura's soul (skill)|Kai has the skill "Asura's soul".
回旋之刃|whirling blade (skill)|"Whirling blade" is one of Kai's skills.
极刃风暴|extreme blade storm (skill)|Watch out for Kai's "Extreme blade storm"!
不灭魔躯|immortal demon body (skill)|Kai used "Immortal demon body".
瞄准|to aim (skill)|I like Baili Shouyue's "To aim".
静谧之眼|eye of silence (skill)|Baili Shouyue has the skill "Eye of silence".
狂风之息|breath of the gale (skill)|"Breath of the gale" is one of Baili Shouyue's skills.
狂热序章|frenzied prologue (skill)|Watch out for Baili Xuance's "Frenzied prologue"!
神乎钩镰|miraculous hook scythe (skill)|Baili Xuance used "Miraculous hook scythe".
梦魇钩锁|nightmare hook chain (skill)|I like Baili Xuance's "Nightmare hook chain".
瞬镰闪|flash scythe (skill)|Baili Xuance has the skill "Flash scythe".
不屈铁壁|unyielding iron wall (skill)|"Unyielding iron wall" is one of Su Lie's skills.
烽烟踏破|trampling through war smoke (skill)|Watch out for Su Lie's "Trampling through war smoke"!
所向披靡|sweeping all before one (skill)|Su Lie used "Sweeping all before one".
豪烈万军|heroic against ten thousand (skill)|I like Su Lie's "Heroic against ten thousand".
食梦|dream eating (skill)|Mengqi has the skill "Dream eating".
梦境萦绕|lingering dream (skill)|"Lingering dream" is one of Mengqi's skills.
梦力泡泡|dream bubble (skill)|Watch out for Mengqi's "Dream bubble"!
梦境环游|dream journey (skill)|Mengqi used "Dream journey".
辉煌指引|glorious guidance (skill)|I like Nüwa's "Glorious guidance".
指令放射|command: radiate (skill)|Nüwa has the skill "Command: radiate".
指令创造|command: create (skill)|"Command: create" is one of Nüwa's skills.
指令迁跃|command: transfer (skill)|Watch out for Nüwa's "Command: transfer"!
指令毁灭|command: destroy (skill)|Nüwa used "Command: destroy".
临卦无忧|Lin hexagram: no worries (skill)|I like Ming Shiyin's "Lin hexagram: no worries".
师卦飞翼|Shi hexagram: flying wings (skill)|Ming Shiyin has the skill "Shi hexagram: flying wings".
泰卦长生|Tai hexagram: long life (skill)|"Tai hexagram: long life" is one of Ming Shiyin's skills.
晚云落|evening clouds fall (skill)|Watch out for Gongsun Li's "Evening clouds fall"!
岑中归月|moon returning to the hills (skill)|Gongsun Li used "Moon returning to the hills".
霜叶舞|dance of frosted leaves (skill)|I like Gongsun Li's "Dance of frosted leaves".
孤鹜断霞|lone duck in broken sunset clouds (skill)|Gongsun Li has the skill "Lone duck in broken sunset clouds".
惊鸿调|tune of the startled swan (skill)|"Tune of the startled swan" is one of Yang Yuhuan's skills.
霓裳曲|song of the rainbow skirt (skill)|Watch out for Yang Yuhuan's "Song of the rainbow skirt"!
胡旋乐|whirling Hu music (skill)|Yang Yuhuan used "Whirling Hu music".
长恨歌|Song of Everlasting Sorrow (poem)|I like Yang Yuhuan's "Song of Everlasting Sorrow".
寸劲|one-inch power (skill)|Pei Qinhu has the skill "One-inch power".
冲拳式|charging punch stance (skill)|"Charging punch stance" is one of Pei Qinhu's skills.
气守式|qi guard stance (skill)|Watch out for Pei Qinhu's "Qi guard stance"!
虎啸风生|tiger's roar raising the wind (skill)|Pei Qinhu used "Tiger's roar raising the wind".
气合|union of qi (skill)|I like Yi Xing's "Union of qi".
飞攻|flying attack (skill)|Yi Xing has the skill "Flying attack".
镇神|suppressing the spirit (skill)|"Suppressing the spirit" is one of Yi Xing's skills.
万变之局|ever-changing board (skill)|Watch out for Yi Xing's "Ever-changing board"!
无畏战车|fearless chariot (skill)|Kuangtie used "Fearless chariot".
碎裂之刃|shattering blade (skill)|I like Kuangtie's "Shattering blade".
强袭风暴|assault storm (skill)|Kuangtie has the skill "Assault storm".
力场压制|force field suppression (skill)|"Force field suppression" is one of Kuangtie's skills.
机械仆从|mechanical servant (skill)|Watch out for Milady's "Mechanical servant"!
空中力量|air power (skill)|Milady used "Air power".
强制入侵|forced invasion (skill)|I like Milady's "Forced invasion".
浩劫磁场|catastrophic magnetic field (skill)|Milady has the skill "Catastrophic magnetic field".
秘术操控|secret skill: control (skill)|"Secret skill: control" is one of Yuan Ge's skills.
秘术影|secret skill: shadow (skill)|Watch out for Yuan Ge's "Secret skill: shadow"!
秘术纸雏鸾|secret skill: paper phoenix chick (skill)|Yuan Ge used "Secret skill: paper phoenix chick".
秘术十字闪|secret skill: cross flash (skill)|I like Yuan Ge's "Secret skill: cross flash".
秘术散|secret skill: scatter (skill)|Yuan Ge has the skill "Secret skill: scatter".
怒潮|raging tide (skill)|"Raging tide" is one of Sun Ce's skills.
劈风斩浪|cleaving wind and waves (skill)|Watch out for Sun Ce's "Cleaving wind and waves"!
惊涛骇浪|terrifying waves (skill)|Sun Ce used "Terrifying waves".
长帆破浪|long sail breaking the waves (skill)|I like Sun Ce's "Long sail breaking the waves".
静默之语|words of silence (skill)|Sima Yi has the skill "Words of silence".
幽影之咬|bite of the dark shadow (skill)|"Bite of the dark shadow" is one of Sima Yi's skills.
荒芜之域|barren domain (skill)|Watch out for Sima Yi's "Barren domain"!
死神降临|death's arrival (skill)|Sima Yi used "Death's arrival".
天地化盾|heaven and earth become a shield (skill)|I like Dunshan's "Heaven and earth become a shield".
一夫当关|one man guards the pass (skill)|Dunshan has the skill "One man guards the pass".
万夫莫开|ten thousand cannot get through (skill)|"Ten thousand cannot get through" is one of Dunshan's skills.
不动如山|immovable as a mountain (skill)|Watch out for Dunshan's "Immovable as a mountain"!
困守成规|stuck in old rules (skill)|Dunshan used "Stuck in old rules".
破魔之箭|demon-breaking arrow (skill)|I like Jialuo's "Demon-breaking arrow".
渡灵之箭|soul-ferrying arrow (skill)|Jialuo has the skill "Soul-ferrying arrow".
静默之箭|silent arrow (skill)|"Silent arrow" is one of Jialuo's skills.
纯净之域|domain of purity (skill)|Watch out for Jialuo's "Domain of purity"!
暴躁节奏|irritable rhythm (skill)|Shen Mengxi used "Irritable rhythm".
猫咪炸弹|kitty bomb (skill)|I like Shen Mengxi's "Kitty bomb".
正常操作|normal operation (skill)|Shen Mengxi has the skill "Normal operation".
综合爆款|all-in-one bestseller (skill)|"All-in-one bestseller" is one of Shen Mengxi's skills.
灰暗利刃|gloomy blade (skill)|Watch out for Li Xin's "Gloomy blade"!
急速突进|rapid dash (skill)|Li Xin used "Rapid dash".
强力斩击|powerful slash (skill)|I like Li Xin's "Powerful slash".
力量觉醒光|awakened power: light (skill)|Li Xin has the skill "Awakened power: light".
力量觉醒暗|awakened power: dark (skill)|"Awakened power: dark" is one of Li Xin's skills.
笔阵|brush formation (skill)|Watch out for Shangguan Wan'er's "Brush formation"!
篆法疾势|seal script: swift stroke (skill)|Shangguan Wan'er used "Seal script: swift stroke".
飞白藏锋|flying white: hidden tip (skill)|I like Shangguan Wan'er's "Flying white: hidden tip".
章草横鳞|draft cursive: crossing scales (skill)|Shangguan Wan'er has the skill "Draft cursive: crossing scales".
月盈|waxing moon (skill)|"Waxing moon" is one of Chang'e's skills.
月辰|moon and stars (skill)|Watch out for Chang'e's "Moon and stars"!
月璇|jade moon (skill)|Chang'e used "Jade moon".
月芒|moon ray (skill)|I like Chang'e's "Moon ray".
毫发无伤|completely unharmed (skill)|Zhu Bajie has the skill "Completely unharmed".
肉弹蹦床|meatball trampoline (skill)|"Meatball trampoline" is one of Zhu Bajie's skills.
倒打一耙|turning the blame on others (skill)|Watch out for Zhu Bajie's "Turning the blame on others"!
圈养时刻|time to be penned (skill)|Zhu Bajie used "Time to be penned".
盘古斧|Pangu's axe (skill)|I like Pangu's "Pangu's axe".
狂怒突袭|furious raid (skill)|Pangu has the skill "Furious raid".
压制之握|suppressing grip (skill)|"Suppressing grip" is one of Pangu's skills.
开天辟地|creation of the world (skill)|Watch out for Pangu's "Creation of the world"!
山鬼白鹿|mountain spirit: white deer (skill)|Yao used "Mountain spirit: white deer".
若有人兮|as if someone is there (skill)|I like Yao's "As if someone is there".
风飒木萧|the wind rustles the trees (skill)|Yao has the skill "The wind rustles the trees".
独立兮山之上|standing alone on the mountain (skill)|"Standing alone on the mountain" is one of Yao's skills.
云间游|wandering among clouds (skill)|Watch out for Yunzhongjun's "Wandering among clouds"!
天隙鸣|cry from a rift in the sky (skill)|Yunzhongjun used "Cry from a rift in the sky".
若英华彩|flower-like splendor (skill)|I like Yunzhongjun's "Flower-like splendor".
风雷引|call of wind and thunder (skill)|Yunzhongjun has the skill "Call of wind and thunder".
星辰之赐|gift of the stars (skill)|"Gift of the stars" is one of Yao's skills.
裂空斩|sky-splitting slash (skill)|Watch out for Yao's "Sky-splitting slash"!
逐星|star chasing (skill)|Yao used "Star chasing".
归尘|return to dust (skill)|I like Yao's "Return to dust".
魔影突袭|demon shadow raid (skill)|Ma Chao has the skill "Demon shadow raid".
萧索之刃|desolate blade (skill)|"Desolate blade" is one of Ma Chao's skills.
日落孤枪|lone spear at sunset (skill)|Watch out for Ma Chao's "Lone spear at sunset"!
万刃归鞘|ten thousand blades sheathed (skill)|Ma Chao used "Ten thousand blades sheathed".
少女的把戏|girl's trick (skill)|I like Xishi's "Girl's trick".
纱缚之印|seal of binding gauze (skill)|Xishi has the skill "Seal of binding gauze".
幻纱之灵|spirit of the phantom gauze (skill)|"Spirit of the phantom gauze" is one of Xishi's skills.
心无旁骛|with undivided attention (skill)|Watch out for Xishi's "With undivided attention"!
稷下科技|Jixia technology (skill)|Luban Dashi used "Jixia technology".
助推跳跃|boosted jump (skill)|I like Luban Dashi's "Boosted jump".
助手驰援|assistant to the rescue (skill)|Luban Dashi has the skill "Assistant to the rescue".
强力收纳|powerful storage (skill)|"Powerful storage" is one of Luban Dashi's skills.
炽热浑天|blazing sky (skill)|Watch out for Meng Ya's "Blazing sky"!
狂轰火线|bombarding the line of fire (skill)|Meng Ya used "Bombarding the line of fire".
爆裂重炮|explosive heavy cannon (skill)|I like Meng Ya's "Explosive heavy cannon".
飞弹援袭|missile support (skill)|Meng Ya has the skill "Missile support".
铸镜|casting a mirror (skill)|"Casting a mirror" is one of Jing's skills.
开锋|sharpening the edge (skill)|Watch out for Jing's "Sharpening the edge"!
裂空|splitting the sky (skill)|Jing used "Splitting the sky".
见影|seeing the shadow (skill)|I like Jing's "Seeing the shadow".
玄雍防线|Xuanyong defense line (skill)|Meng Tian has the skill "Xuanyong defense line".
方阵突刺|phalanx thrust (skill)|"Phalanx thrust" is one of Meng Tian's skills.
以守为攻|defense as offense (skill)|Watch out for Meng Tian's "Defense as offense"!
玄雍众将|generals of Xuanyong (skill)|Meng Tian used "Generals of Xuanyong".
山林奇缘|magical encounter in the woods (skill)|I like Aguduo's "Magical encounter in the woods".
野蛮生长|wild growth (skill)|Aguduo has the skill "Wild growth".
翻滚吧球球|roll on, little ball (skill)|"Roll on, little ball" is one of Aguduo's skills.
峡谷总动员|the whole gorge mobilized (skill)|Watch out for Aguduo's "The whole gorge mobilized"!
七星光芒剑|seven-star radiant sword (skill)|Charlotte used "Seven-star radiant sword".
迅光三角剑|swift triangle sword (skill)|I like Charlotte's "Swift triangle sword".
前进喷泉|advancing fountain (skill)|Charlotte has the skill "Advancing fountain".
破空光剑|air-breaking light sword (skill)|"Air-breaking light sword" is one of Charlotte's skills.
狩猎|to hunt (skill)|Watch out for Lan's "To hunt"!
破浪|breaking the waves (skill)|Lan used "Breaking the waves".
断空|severing the sky (skill)|I like Lan's "Severing the sky".
处决|execution (skill)|Lan has the skill "Execution".
天雷引|calling heaven's thunder (skill)|"Calling heaven's thunder" is one of Sikong Zhen's skills.
奔雷疾|rushing thunder (skill)|Watch out for Sikong Zhen's "Rushing thunder"!
狂雷击|wild thunder strike (skill)|Sikong Zhen used "Wild thunder strike".
雷霆万钧|as powerful as a thunderbolt (skill)|I like Sikong Zhen's "As powerful as a thunderbolt".
精灵舞步|elf's dance steps (skill)|Erin has the skill "Elf's dance steps".
叶舞致意|leaf dance: greeting (skill)|"Leaf dance: greeting" is one of Erin's skills.
旋舞轻语|whirling dance: whisper (skill)|Watch out for Erin's "Whirling dance: whisper"!
月桂之舞盛放|laurel dance: full bloom (skill)|Erin used "Laurel dance: full bloom".
枪意掠火|spear intent: sweeping fire (skill)|I like Yun Ying's "Spear intent: sweeping fire".
断月|severing the moon (skill)|Yun Ying has the skill "Severing the moon".
追云|chasing clouds (skill)|"Chasing clouds" is one of Yun Ying's skills.
锦襕宝衣|precious brocade robe (skill)|Watch out for Jinchan's "Precious brocade robe"!
紧箍之咒|tightening-headband spell (skill)|Jinchan used "Tightening-headband spell".
九环之杖|nine-ringed staff (skill)|I like Jinchan's "Nine-ringed staff".
轮回之印|seal of reincarnation (skill)|Jinchan has the skill "Seal of reincarnation".
玉息星眸|jade breath, starry eyes (skill)|"Jade breath, starry eyes" is one of Fei's skills.
逐玉锋回|chasing jade, returning blade (skill)|Watch out for Fei's "Chasing jade, returning blade"!
踏玉飞檐|treading jade over the eaves (skill)|Fei used "Treading jade over the eaves".
凝玉之印|seal of condensed jade (skill)|I like Fei's "Seal of condensed jade".
萤火庇护|firefly shelter (skill)|Sang Qi has the skill "Firefly shelter".
桑木为引|guided by mulberry wood (skill)|"Guided by mulberry wood" is one of Sang Qi's skills.
乘风启程|setting off on the wind (skill)|Watch out for Sang Qi's "Setting off on the wind"!
萤火微光|faint light of fireflies (skill)|Sang Qi used "Faint light of fireflies".
漂移疾射|drifting rapid shot (skill)|I like Geya's "Drifting rapid shot".
弹射起步|launch start (skill)|Geya has the skill "Launch start".
逆转射击|reversal shot (skill)|"Reversal shot" is one of Geya's skills.
黑砂爆弹|black sand bomb (skill)|Watch out for Geya's "Black sand bomb"!
别月|farewell to the moon (skill)|Haiyue used "Farewell to the moon".
流光|flowing light (skill)|I like Haiyue's "Flowing light".
幻海映月|moon reflected in a phantom sea (skill)|Haiyue has the skill "Moon reflected in a phantom sea".
气随心动|qi follows the heart (skill)|"Qi follows the heart" is one of Zhao Huaizhen's skills.
拨云见明|parting clouds to see the light (skill)|Watch out for Zhao Huaizhen's "Parting clouds to see the light"!
气定神凝|calm and focused (skill)|Zhao Huaizhen used "Calm and focused".
阴阳逆转|yin and yang reversed (skill)|I like Zhao Huaizhen's "Yin and yang reversed".
不羁小火鹰|unruly little fire hawk (skill)|Laixi'ao has the skill "Unruly little fire hawk".
限定版强化弹|limited edition enhanced shell (skill)|"Limited edition enhanced shell" is one of Laixi'ao's skills.
传奇英雄登场|a legendary hero enters (skill)|Watch out for Laixi'ao's "A legendary hero enters"!
日落海烟花秀|Sunset Sea fireworks show (skill)|Laixi'ao used "Sunset Sea fireworks show".
稍微摸鱼一下|slacking off a little (skill)|I like Ji Xiaoman's "Slacking off a little".
随变一式|casual move one (skill)|Ji Xiaoman has the skill "Casual move one".
随变二式|casual move two (skill)|"Casual move two" is one of Ji Xiaoman's skills.
稍微认真一点|getting a little more serious (skill)|Watch out for Ji Xiaoman's "Getting a little more serious"!
剑啸|sword's howl (skill)|Allain used "Sword's howl".
流星斩|meteor slash (skill)|I like Allain's "Meteor slash".
逐月闪|moon-chasing dash (skill)|Allain has the skill "Moon-chasing dash".
落日斩|sunset slash (skill)|"Sunset slash" is one of Allain's skills.
人鱼之赐|mermaid's gift (skill)|Watch out for Dolia's "Mermaid's gift"!
欢歌|joyful song (skill)|Dolia used "Joyful song".
逐浪|chasing waves (skill)|I like Dolia's "Chasing waves".
天籁|heavenly sound (skill)|Dolia has the skill "Heavenly sound".
命运洞察|insight into fate (skill)|"Insight into fate" is one of Hainuo's skills.
命刃追芒|fate blade: chasing light (skill)|Watch out for Hainuo's "Fate blade: chasing light"!
命刃旋击|fate blade: spinning strike (skill)|Hainuo used "Fate blade: spinning strike".
命途行游|journey along the road of fate (skill)|I like Hainuo's "Journey along the road of fate".
命运回溯|rewinding fate (skill)|Hainuo has the skill "Rewinding fate".
隐介藏形|hiding scales and form (skill)|"Hiding scales and form" is one of Ao Yin's skills.
薄日掌火|nearing the sun, holding fire (skill)|Watch out for Ao Yin's "Nearing the sun, holding fire"!
擎天司雨|holding up the sky, commanding rain (skill)|Ao Yin used "Holding up the sky, commanding rain".
踏罡驾风|treading stars, riding the wind (skill)|I like Ao Yin's "Treading stars, riding the wind".
穷乎玄间|reaching the end of the mysterious realm (skill)|Ao Yin has the skill "Reaching the end of the mysterious realm".
鸣戈|ringing dagger-axe (skill)|"Ringing dagger-axe" is one of Dasiming's skills.
往生途|road to rebirth (skill)|Watch out for Dasiming's "Road to rebirth"!
寂无器|weapon of silence (skill)|Dasiming used "Weapon of silence".
魂归忘忧|soul returning to a place without sorrow (skill)|I like Dasiming's "Soul returning to a place without sorrow".
万物为流|all things become flow (skill)|Yuanliu Zhizi has the skill "All things become flow".
汇流为一|streams merging into one (skill)|"Streams merging into one" is one of Yuanliu Zhizi's skills.
引流为阵|guiding the flow into a formation (skill)|Watch out for Yuanliu Zhizi's "Guiding the flow into a formation"!
万妙之法|method of many wonders (skill)|Yuanliu Zhizi used "Method of many wonders".
以身为引|using oneself as bait (skill)|I like Yuanliu Zhizi's "Using oneself as bait".
倾注一击|all-out strike (skill)|Yuanliu Zhizi has the skill "All-out strike".
破釜之箭|arrow of no return (skill)|"Arrow of no return" is one of Yuanliu Zhizi's skills.
万箭齐发|ten thousand arrows at once (skill)|Watch out for Yuanliu Zhizi's "Ten thousand arrows at once"!
琴音相守|guarding each other with music (skill)|Yuanliu Zhizi used "Guarding each other with music".
余音绕梁|lingering melody (skill)|I like Yuanliu Zhizi's "Lingering melody".
爪舞流痕|claw dance leaving traces (skill)|Yuanliu Zhizi has the skill "Claw dance leaving traces".
断生双狩|deadly double hunt (skill)|"Deadly double hunt" is one of Yuanliu Zhizi's skills.
吟行|chanting while walking (skill)|Watch out for Shaosiyuan's "Chanting while walking"!
两同心|two hearts as one (skill)|Shaosiyuan used "Two hearts as one".
怨离别|lamenting separation (skill)|I like Shaosiyuan's "Lamenting separation".
因缘际会|brought together by fate (skill)|Shaosiyuan has the skill "Brought together by fate".
羽刃回旋|whirling feather blade (skill)|"Whirling feather blade" is one of Ying's skills.
狂热舞步|frenzied dance steps (skill)|Watch out for Ying's "Frenzied dance steps"!
翎羽风暴|feather storm (skill)|Ying used "Feather storm".
最后的狂舞|the last wild dance (skill)|I like Ying's "The last wild dance".
追猎|to hunt down (skill)|Cang has the skill "To hunt down".
鹰眼|eagle eye (skill)|"Eagle eye" is one of Cang's skills.
百兽陷阱|trap for all beasts (skill)|Watch out for Cang's "Trap for all beasts"!
可汗狂猎|the Khan's wild hunt (skill)|Cang used "The Khan's wild hunt".
盗亦有道|honor among thieves (skill)|I like Kongkong'er's "Honor among thieves".
瞒天|deceiving heaven (skill)|Kongkong'er has the skill "Deceiving heaven".
过海|crossing the sea (skill)|"Crossing the sea" is one of Kongkong'er's skills.
三洞藏仙|three caves hiding an immortal (skill)|Watch out for Kongkong'er's "Three caves hiding an immortal"!
坐断东南|holding the southeast (skill)|Sun Quan used "Holding the southeast".
麾召千锋|summoning a thousand blades (skill)|I like Sun Quan's "Summoning a thousand blades".
疾弦骤羽|rapid bowstring, sudden arrows (skill)|Sun Quan has the skill "Rapid bowstring, sudden arrows".
麾旌破阵|waving the banner to break the line (skill)|"Waving the banner to break the line" is one of Sun Quan's skills.
五兵传人|heir of the five weapons (skill)|Watch out for Chicha's "Heir of the five weapons"!
殳倾千山|pole weapon toppling a thousand mountains (skill)|Chicha used "Pole weapon toppling a thousand mountains".
矛碎六合|spear shattering the world (skill)|I like Chicha's "Spear shattering the world".
兵主再临|return of the lord of weapons (skill)|Chicha has the skill "Return of the lord of weapons".
九鼎齐鸣|nine cauldrons ringing together (skill)|"Nine cauldrons ringing together" is one of Da Yu's skills.
随山定势|following the mountains (skill)|Watch out for Da Yu's "Following the mountains"!
辟命狩天|called to hunt the heavens (skill)|Da Yu used "Called to hunt the heavens".
乾坤以同|heaven and earth united (skill)|I like Da Yu's "Heaven and earth united".
蛇焰使者|messenger of the snake flame (skill)|Luyana has the skill "Messenger of the snake flame".
致命獠牙|deadly fangs (skill)|"Deadly fangs" is one of Luyana's skills.
蛇吻突袭|snake kiss raid (skill)|Watch out for Luyana's "Snake kiss raid"!
焚火灼目|eye-burning fire (skill)|Luyana used "Eye-burning fire".
雾我无相|mist and self without form (skill)|I like Wang Wei's "Mist and self without form".
空山入障|empty mountain enters the veil (skill)|Wang Wei has the skill "Empty mountain enters the veil".
江流渺渺|vast flowing river (skill)|"Vast flowing river" is one of Wang Wei's skills.
天地一念|heaven and earth in one thought (skill)|Watch out for Wang Wei's "Heaven and earth in one thought"!
刺杀|to assassinate (skill)|Daofeng Baobei used "To assassinate".
半月斩|half-moon slash (skill)|I like Daofeng Baobei's "Half-moon slash".
掷刀术|knife throwing (skill)|Daofeng Baobei has the skill "Knife throwing".
暗杀术|assassination technique (skill)|"Assassination technique" is one of Daofeng Baobei's skills.
血吻|blood kiss (skill)|Watch out for Feilei's "Blood kiss"!
刺骨|piercing to the bone (skill)|Feilei used "Piercing to the bone".
缠魂|entangling the soul (skill)|I like Feilei's "Entangling the soul".
夺命|taking a life (skill)|Feilei has the skill "Taking a life".
龙祝|dragon's blessing (skill)|"Dragon's blessing" is one of Xingkui's skills.
龙刃斩|dragon blade slash (skill)|Watch out for Xingkui's "Dragon blade slash"!
龙魄爪|dragon spirit claw (skill)|Xingkui used "Dragon spirit claw".
龙吟落|dragon's cry descending (skill)|I like Xingkui's "Dragon's cry descending".
幽蓝|deep blue (skill)|Kafenni has the skill "Deep blue".
磁动脉冲炮|magnetic pulse cannon (skill)|"Magnetic pulse cannon" is one of Kafenni's skills.
磁动增速|magnetic acceleration (skill)|Watch out for Kafenni's "Magnetic acceleration"!
磁动弹幕|magnetic barrage (skill)|Kafenni used "Magnetic barrage".
恶魔法令|demon's decree (skill)|I like Suowen's "Demon's decree".
魔能子弹|magic energy bullet (skill)|Suowen has the skill "Magic energy bullet".
魔枪入魂|demon gun entering the soul (skill)|"Demon gun entering the soul" is one of Suowen's skills.
终焉之击|final strike (skill)|Watch out for Suowen's "Final strike"!
灵狐|spirit fox (skill)|Lilian used "Spirit fox".
闪耀之光|shining light (skill)|I like Lilian's "Shining light".
炫目之光|dazzling light (skill)|Lilian has the skill "Dazzling light".
变幻莫测|unpredictable (skill)|"Unpredictable" is one of Lilian's skills.
胖嘟嘟|chubby (skill)|Watch out for Pipi's "Chubby"!
恶狠狠|ferocious (skill)|Pipi used "Ferocious".
气吞吞|puffed up with air (skill)|I like Pipi's "Puffed up with air".
圆滚滚|round and plump (skill)|Pipi has the skill "Round and plump".
四方成象|four directions form images (skill)|"Four directions form images" is one of Fuhe's skills.
周流|flowing all around (skill)|Watch out for Fuhe's "Flowing all around"!
变通|to be flexible (skill)|Fuhe used "To be flexible".
八卦洞真|eight trigrams revealing the truth (skill)|I like Fuhe's "Eight trigrams revealing the truth".
`;
