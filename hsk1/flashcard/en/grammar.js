// Tiếng Anh cho grammar.js. Mỗi dòng: từ | cách dùng | mẫu câu | nghĩa câu ví dụ | lưu ý (có thể để trống)
const GRAMMAR_EN = `
什么|Asks "what". It stays where the answer would be. It does not move to the front of the sentence.|Subject + verb + 什么 (+ noun)?|What do you want to eat?|With 什么 in the question, do not add 吗 at the end.
谁|Asks "who". It stands where the person would be in the answer. Add 的 to ask "whose".|谁 + verb? / Subject + 是 + 谁?|Who is your teacher?|Also pronounced shuí.
哪|Asks "which" when choosing from several. It usually needs a measure word before the noun.|哪 + measure word + noun|Which book do you want?|哪 (nǎ, 3rd tone) means "which". 那 (nà, 4th tone) means "that".
哪个|Asks "which one" when choosing one person or thing.|哪个 (+ noun)|Which cup is yours?|To ask about more than one, use 哪些.
哪些|Asks "which ones". The answer is two or more.|哪些 + noun|Which books did you buy?|Do not add 个 after 哪些.
哪儿|Asks "where". It means the same as 哪里 and is common in northern China.|Subject + 在 / 去 + 哪儿?|Where are you going?|
哪里|Asks "where". It is used in both speech and writing.|Subject + 在 / 去 + 哪里?|Where do you work?|When praised, Chinese speakers may answer 哪里哪里 to be modest.
几|Asks "how many" for small numbers, usually under 10. Also used to ask the hour, date, month and day of the week.|几 + measure word + noun|What time is it now?|For large numbers, use 多少.
多少|Asks "how many" or "how much" for any number, a price or a phone number. The measure word can be left out.|多少 (+ measure word) + noun|How many students does your school have?|几 needs a measure word. 多少 does not.
怎么|Before a verb, it asks how to do something. It can also ask why, with a feeling of surprise.|Subject + 怎么 + verb?|How do you read this character?|你怎么没来？ means "How come you didn't come?". It does not ask about a method.
怎么样|Asks for an opinion or how something is. It usually comes at the end of the sentence.|Subject + 怎么样?|Let's go and see a movie, how about it?|怎么 goes with a verb. 怎么样 usually stands alone at the end.
这|"This". Points to a person or thing nearby.|这 + 是 … / 这 + measure word + noun|This book is very good.|Before a noun you usually need a measure word: say 这本书, not 这书, as a beginner.
这个|"This one". Points to one thing nearby. Used alone or before a noun.|这个 (+ noun)|I don't know this character.|
这些|"These". Points to several things nearby.|这些 + noun|These clothes are all very cheap.|The noun after it does not need 们 or 个.
这儿|"Here". A place near the speaker. Common in speech.|在 + 这儿 / 这儿 + 有, 是 …|Please sit here.|Put it after a person to make a place: 我这儿 means "my place" or "here where I am".
这里|"Here". A place near the speaker. Used in both speech and writing.|在 + 这里 / 这里 + 有, 是 …|Is there anyone here?|
那|"That". Points to a person or thing far away. At the start of a sentence it can also mean "in that case" or "then".|那 + 是 … / 那 + measure word + noun|Then let's go tomorrow.|
那个|"That one". Points to one thing far away.|那个 (+ noun)|That one is very expensive.|In speech, people often say a long 那个… while thinking, like "um…" in English.
那些|"Those". Points to several things far away.|那些 + noun|Who are those people?|
那儿|"There". A place far away. Common in speech.|在 + 那儿 / person + 那儿|I'm going to my friend's place.|
那里|"There". A place far away.|在 + 那里 / 那里 + 有, 是 …|I want to go there and have a look.|
有的|"Some". Talks about part of a group. Often repeated to compare.|有的 (+ noun) …，有的 …|Some people drink tea, and some people drink coffee.|It usually comes before the verb. Do not put it after the verb as an object.
有些|"Some". Talks about some of a group, with no exact number.|有些 + noun + …|There are some dishes I don't like to eat.|
不|"Not". Makes the present, the future, a habit or a wish negative.|不 + verb / adjective|I'm not going to work tomorrow.|Before a 4th tone, 不 is read bú. For past actions and for the verb 有, use 没.
没有|"Not have", or "did not" for past actions. Also used to say "not as … as".|没有 + noun / A + 没有 + B + adjective|I don't have an older brother.|Before a verb it is often shortened to 没, and 了 is dropped: 我昨天没去. 他没有我高 means "He is not as tall as me".
很|"Very". It also links a subject to an adjective, and then its meaning is very weak.|Subject + 很 + adjective|It's cold today.|Do not use 是 before an adjective like "am" or "is" in English: say 我很忙, not 我是忙.
太|"Too" or "so". Used for complaints or praise, often with 了 at the end.|太 + adjective + 了|This is too expensive!|不太 means "not very". Do not use 了 with it.
真|"Really". Shows the speaker's feeling.|真 + adjective|It's really hot today!|For a plain description, use 很. 真 is for exclamations.
非常|"Extremely" or "very much". Stronger than 很.|非常 + adjective / verb of feeling|I like Chinese food very much.|
有点儿|"A bit", usually about something you are not happy with.|有点儿 + adjective|This piece of clothing is a bit big.|有点儿 goes before the adjective. 一点儿 goes after it: 大一点儿 means "a little bigger".
一点儿|"A little", for a small amount. It goes after a verb or an adjective.|verb + 一点儿 + noun / adjective + 一点儿|I can speak a little Chinese.|To complain that something is "a bit …", use 有点儿 before the adjective.
都|"All" or "both". It covers everything that comes before it.|Plural subject + 都 + verb|They have all come.|都不 means "none". 不都 means "not all".
也|"Also" or "too". It goes after the subject and before the verb.|Subject + 也 + verb / adjective|I'm busy too.|With 都, 也 comes first: 我们也都去.
还|"Still", for something that has not changed. It also means "also" or "more".|Subject + 还 + verb|I still want to drink another cup.|还没 … 呢 means "still not … yet". Read as huán, it means "to return something".
再|"Again" for something that has not happened yet. Often used in requests and plans.|再 + verb + 一次 / 一下|Let's talk about it tomorrow.|If the action has already happened again, use 又 (yòu), not 再.
正在|Stresses that an action is happening right now, like "be doing".|Subject + 正在 + verb (+ 呢)|He is making a phone call.|在 alone before a verb can also mean "be doing". Do not add 了.
在|Before a place it means "at" or "in". Before a verb it means "be doing".|在 + place + verb / 在 + verb|I read at home.|The place comes before the verb. In English it usually comes after.
和|"And" or "with". Joins nouns or pronouns.|A + 和 + B|My younger sister and I both like cats.|Unlike "and", 和 does not join two sentences.
跟|"With" someone.|A + 跟 + B + 一起 + verb|He eats with his friends.|A 跟 B 一样 means "A is the same as B".
一起|"Together". It goes before the verb.|(A 和 / 跟 B +) 一起 + verb|Let's study together.|English says "go together". Chinese says 一起去.
的|Links a description or an owner to a noun. The main noun always comes last.|person / adjective + 的 + noun|She is my younger sister's teacher.|For close relationships you can drop 的: 我妈妈, 我朋友. Three characters are read de: 的 before a noun, 地 before a verb, 得 after a verb.
得|Goes after a verb to say how well or in what way it is done.|verb + 得 + 很 + adjective|He runs very fast.|If there is an object, repeat the verb: 他说汉语说得很好.
地|Turns an adjective into an adverb, like "-ly" in English. It goes before the verb.|adjective + 地 + verb|The children sing happily.|Read as dì, it means "ground" or "land".
了|After a verb: the action is completed. At the end of a sentence: the situation has changed.|verb + 了 + (number) noun / sentence + 了|I bought two books.|To make it negative, use 没 and drop 了. 了 is not a past tense: 下雨了 means "It's raining now", a new situation.
着|Shows a state that continues.|verb + 着|He sits reading a book.|正在 is for an action in progress. 着 is for a state that stays the same.
过|After a verb: you have had this experience before.|verb + 过 + object|I have eaten Chinese food before.|Negative: 没 + verb + 过 (keep 过), as in 我没去过.
吗|Turns a statement into a yes-or-no question. Just add it to the end.|Statement + 吗？|Do you like drinking tea?|Do not use it with 什么, 谁, 哪, or with forms like 是不是 and 有没有.
呢|Asks the same question back ("And you?") or asks where something is. At the end of a sentence it can also show that an action is in progress.|Noun / pronoun + 呢？|Where is my phone?|
吧|Makes a suggestion, gives soft advice, or shows a guess.|Sentence + 吧|You're a student, right?|吗 asks because you don't know. 吧 means you have a guess and want to check it.
啊|Makes a sentence softer or shows feeling.|Sentence + 啊|You speak really well!|
为什么|Asks "why". It goes before the verb, and either before or after the subject.|Subject + 为什么 + verb?|Why are you learning Chinese?|Answer with 因为 …
因为|"Because". Gives a reason. Often paired with 所以.|因为 + reason，所以 + result|He was sick, so he didn't come to class.|English uses only "because" or "so". Chinese can use both words together, or just one.
所以|"So". Gives a result. It starts the second part.|(因为 …，) 所以 + result|There is a test tomorrow, so I have to study.|
虽然|"Although". The second part usually has 但是 or 也.|虽然 …，但是 …|Although there are many Chinese characters, they are very interesting.|English uses "although" or "but", not both. Chinese keeps both 虽然 and 但是 in one sentence.
但是|"But". It starts the second part.|Clause 1，但是 + clause 2|This piece of clothing is very pretty, but it's too expensive.|
但|"But". Shorter than 但是 and common in writing.|Clause 1，但 + clause 2|I want to buy it, but I have no money.|
还是|In a question: "or", to choose. In a statement: "still".|A + 还是 + B？|Are you going today or tomorrow?|With 还是 for a choice, do not add 吗.
这么|"So" or "like this". Shows a degree or a way of doing something in front of you.|这么 + adjective / verb|So many dishes!|
那么|"So" or "that". Shows a degree that is far away or already mentioned. At the start of a sentence it means "in that case".|(没有) + 那么 + adjective|Today is not as hot as yesterday.|
这样|"Like this". Used alone or before a verb.|这样 + verb / 这样 + 的 + noun|I like this kind of room.|这么 goes before an adjective. 这样 can stand alone.
那样|"Like that".|那样 + verb / 那样 + 的 + noun|I don't have a phone like that.|
最|"Most" or "-est". It goes before an adjective or a verb of feeling.|最 + adjective / verb|He is my best friend.|Chinese has no special forms like "best" or "biggest". Just put 最 in front: 最好, 最大.
比|"Than". Used to compare. 比 goes between the two things.|A + 比 + B + adjective|My older brother is taller than me.|Do not add 很 before the adjective: 比我很高 is wrong.
别|"Don't". Tells someone not to do something.|别 + verb (+ 了)|Don't forget your phone.|Same as 不要, but shorter.
可能|"Maybe" or "might". It usually goes after the subject and before the verb.|Subject + 可能 + verb|It might rain tomorrow.|
不好意思|"Excuse me" or a light "sorry". Also used to start talking when you bother someone.|不好意思，+ sentence|Excuse me, where is the subway station?|For a serious mistake, use 对不起.
是|"To be". Links two nouns: A is B.|A + 是 + B (noun)|He is not a teacher.|Before an adjective, use 很, not 是.
有|"To have", or "there is / there are" for a place.|person / place + 有 + noun|There is a glass of water on the table.|The negative is 没有. Never say 不有.
会|"Can", for a skill you learned. Also "will", for something likely to happen.|会 + verb|I can't drive.|会 is knowing how, 能 is being able to, 可以 is being allowed to.
能|"Can". You have the ability or the conditions to do something.|能 + verb|I can't go today.|If you can't go because you are busy today, say 不能, not 不会.
可以|"May" or "can". Something is allowed or possible.|可以 + verb|May I sit here?|
想|"Would like to" or "want to". Before a person or place it means "to miss".|想 + verb / 想 + person|I miss my mom.|想 is softer than 要. 要 means you have decided or you need it.
要|"Want" (firmly), "need", or "be going to".|要 + verb / noun|I want a cup of coffee.|不要 means "don't". For "don't want to", say 不想.
从|"From" a place or a time.|从 + start point + 到 + end point|I work from Monday to Friday.|
给|"To give" someone something. Before a verb it means "to" or "for" someone.|给 + person + verb / 给 + person + thing|I'm calling my mom.|给 and the person go before the verb. In English, "to someone" or "for someone" comes after it.
就|"Then" or "already". Shows that something happens early or quickly.|time + 就 + verb|I was already up at six.|
已经|"Already". Often with 了 at the end of the sentence.|已经 + verb + 了|I have already eaten.|已 (already) and 己 (self) look alike. The difference is in the last stroke.
离|"Away from". Gives the distance between two places.|A + 离 + B + 远 / 近|My home is very close to the school.|Do not use 从 in this pattern.
两|"Two" when counting people or things.|两 + measure word + noun|I have two younger sisters.|For reading numbers and for "second", use 二: 第二, 十二.
二|"Two" in numbers, order and dates.|number + 二 / 第 + 二|Today is February 2nd.|Before a measure word, use 两: 两个人.
个|The most common measure word. Used for people and many things.|number / 这 / 那 + 个 + noun|There are three people in my family.|A measure word is always needed between a number and a noun.
一下|Shows a quick, short action. It makes a request more polite.|verb + 一下|Please wait a moment.|
觉得|"To think" or "to feel". Gives a feeling or an opinion.|Subject + 觉得 + sentence|I think Chinese is very interesting.|The negative usually goes first, like "I don't think": 我不觉得冷.
每|"Every" or "each". Often used with 都.|每 + measure word + noun + 都 …|I study Chinese every day.|天 and 年 do not need a measure word: 每天, 每年.
时候|"When" or "the time".|… + 的时候，+ sentence|Don't look at your phone when you are eating.|的时候 goes at the end of its part. In English, "when" goes at the start.
让|"To tell", "to let" or "to make" someone do something.|A + 让 + B + verb|Mom told me to go to bed early.|
把|Moves the thing affected to before the verb. It stresses what happens to that thing.|Subject + 把 + thing + verb + result|I finished my homework.|Something must follow the verb (完, 了, 在…). Put 不, 没 and 别 before 把.
被|Makes a passive sentence: something is affected by someone or something.|Thing + 被 (+ doer) + verb + result|My phone was taken away by him.|You can leave out the doer: 手机被拿走了.
比较|Before an adjective it means "fairly" or "rather". As a verb it means "to compare".|比较 + adjective|It's rather cold today.|If you already compare with 比, do not use 比较 before the adjective.
必须|"Must". Stronger than 应该.|Subject + 必须 + verb|We must arrive at eight.|For "don't have to", say 不用, not 不必须.
应该|"Should", for advice or for a guess ("probably").|Subject + 应该 + verb|He should be home by now.|
该|It is time to do something, or it is someone's turn.|该 + person / verb (+ 了)|It's your turn.|
不但|"Not only". The second part usually has 而且.|不但 …，而且 …|He not only speaks Chinese, but also speaks it very well.|If both parts have the same subject, put the subject before 不但.
而且|"And also" or "moreover". Adds a stronger point.|(不但 …，) 而且 …|This piece of clothing looks nice, and it's not expensive either.|
才|"Not until". Something happens later or slower than expected. Before a number it means "only".|time + 才 + verb|I didn't go to sleep until twelve last night.|The opposite of 就 (early, quick). Sentences with 才 usually have no 了.
除了|"Except" when used with 都. "Besides" when used with 还 or 也.|除了 … (以外)，都 / 还 / 也 …|Besides Chinese, I can also speak other foreign languages.|With 都, the thing after 除了 is not included. With 还 or 也, it is included.
的话|"If". It goes at the end of the condition.|(如果) … 的话，就 …|If you're busy, come again tomorrow.|
如果|"If". The second part usually has 就.|如果 …，(subject +) 就 …|If you like it, I'll buy it.|就 goes after the subject: say 我就去, not 就我去.
只要|"As long as". This condition is enough.|只要 …，就 …|As long as you work hard, you can learn it well.|只要 goes with 就. 只有 goes with 才.
只有|"Only". For the one condition that works, use it with 才.|只有 …，才 …|Only by practicing a lot can you speak well.|
只是|"It's just that". Makes something sound less serious or adds a small point.|…，只是 …|This room is very nice, it's just a bit small.|
只能|"Can only". There is no other way.|只能 + verb|There's no car, so we can only walk.|
可是|"But". Common in speech.|Clause 1，可是 + clause 2|He works very hard, but his grades are not good.|Same meaning as 但是.
或者|"Or" in statements.|A + 或者 + B|On weekends I read or listen to music.|In a question with a choice, use 还是.
刚|"Just". It goes right before the verb.|Subject + 刚 + verb|He just left.|刚 is an adverb and goes after the subject. 刚才 means "a moment ago" and can start a sentence.
刚才|"Just now" or "a moment ago". Names a time that has just passed.|刚才 + sentence|Where did you go just now?|
更|"Even more". The degree is higher.|A + 比 + B + 更 + adjective|He is even taller than me.|In a sentence with 比 you can use 更 or 还, but not 很.
关于|"About" a topic.|关于 + noun (+ 的 + noun)|About this matter, I don't know.|
根据|"According to" or "based on". It goes at the start of the sentence.|根据 + source，+ sentence|According to what he said, this is not true.|
几乎|"Almost". Very close to complete.|几乎 + 都 / 每 …|Almost everyone came.|
极|"Extremely". Often goes after an adjective, together with 了.|adjective + 极了|It's extremely hot today.|
为了|"In order to". Gives a purpose, usually at the start of the sentence.|为了 + purpose，+ action|He came to China to learn Chinese.|为了 gives a purpose. 因为 gives a reason.
为|"For" someone.|为 + person + verb|Mom cooks for us.|Read as wèi (4th tone).
先|"First". Often paired with 然后 or 再.|先 …，然后 / 再 …|Let's eat first, then go and see a movie.|先 always goes before the verb. In English, "first" can come at the end: "Let's eat first".
然后|"Then" or "after that". Introduces the next action.|(先) …，然后 …|He takes a shower first, then goes to bed.|后来 is only for the past. 然后 can also be used for the future.
后来|"Later" or "afterwards". Only for things in the past.|(以前) …，后来 …|He used to live in Beijing, but later he moved.|
以前|After an event it means "before". Alone it means "in the past".|… + 以前，+ sentence|Don't look at your phone before going to sleep.|以前 goes after the event. In English, "before" goes in front of it.
以后|After an event it means "after". Alone it means "later" or "in the future".|… + 以后，+ sentence|After we eat, we'll go to the park.|
以为|"To think" something that turns out to be wrong.|以为 + mistaken idea|I thought today was Sunday.|认为 gives your opinion. 以为 means you were wrong.
认为|"To believe" or "to think". Gives an opinion in a more formal way.|Subject + 认为 + sentence|Everyone thinks he is very smart.|In daily speech, 觉得 is more common.
向|"Towards". Shows the direction of an action.|向 + direction / person + verb|He is walking towards me.|
像|"Like" or "similar to".|A + 像 + B (+ 一样 + adjective)|He is as tall as his dad.|
一样|"The same" or "as … as".|A + 跟 / 和 + B + 一样 (+ adjective)|I'm the same age as him.|Negative: 不一样.
一边|"While". Two actions happen at the same time.|一边 + action 1 + 一边 + action 2|Don't watch TV while you eat.|Only for verbs. For adjectives, use 又 … 又 ….
又|"Again", for something that has already happened again. The pair 又 … 又 … means "both … and …".|又 + verb + 了 / 又 + adjective + 又 + adjective|This apple is both big and sweet.|For something that has not happened yet, use 再: 明天再来.
越|"More and more". The degree keeps growing.|越 … 越 … / 越来越 + adjective|The weather is getting colder and colder.|Do not use 很 after 越来越.
一定|"Definitely" or "must".|一定 (+ 要 / 会) + verb|You must come!|不一定 means "not necessarily".
一直|"All the time" or "without stopping". Also "straight ahead".|一直 + verb|It rained for three days without stopping.|一直走 means "go straight ahead".
终于|"Finally". Something you have waited for happens at last.|Subject + 终于 + verb + 了|You're finally here!|最后 only means last in order. It does not show that you were waiting.
总是|"Always". Often used to complain.|Subject + 总是 + verb|He is always late.|
最好|"Had better" or "it's best to". Gives advice.|Subject + 最好 + verb|You had better ask the teacher first.|
其实|"Actually". Says something different from what the listener thinks.|其实 + sentence|Actually, Chinese is not very hard.|
挺|"Quite" or "pretty". Common in speech, often with 的 at the end.|挺 + adjective + 的|He is quite a nice person.|
不用|"No need to" or "don't have to".|不用 + verb|You don't need to worry.|
差|"To" when telling the time, as in "ten to nine". Also "to be short of".|差 + minutes + hour|It's ten to nine.|
借|Means both "borrow" and "lend". The pattern shows which one.|跟 / 向 + person + 借 / 借给 + person|I lent him a book.|借 alone usually means "borrow". 借给 means "lend to".
感兴趣|"To be interested in". The topic comes first, after 对.|Subject + 对 + topic + 感兴趣|He is very interested in history.|Do not say 感兴趣历史.
见面|"To meet". No object can follow it.|A + 跟 / 和 + B + 见面|I'm meeting him tomorrow.|English says "meet him", but 见面他 is wrong. You can say 见他.
结婚|"To get married". No object can follow it.|A + 跟 / 和 + B + 结婚|She married a coworker.|English says "marry him", but 结婚他 is wrong. Say 跟他结婚.
比如|"For example" or "such as".|…，比如 A、B|I like sports, such as swimming and running.|
别的|"Other" or "something else", not the one you are talking about.|别的 (+ noun)|Do you have any other colors?|Negative: 没有别的了 means "there is nothing else".
其他|"Other" or "the others". The rest of a group.|其他 (+ 的) + noun|The other classmates have all left.|
差不多|"Almost" or "about the same". It goes before a verb, an adjective or an amount.|差不多 + amount / adjective|We are about the same height.|
常|"Often". The negative is 不常.|Subject + 常 + verb|He doesn't often watch TV.|
常常|"Often".|Subject + 常常 + verb|I often go to the library.|For the negative, say 不常, not 不常常.
大概|"About" or "probably".|大概 + amount / verb|It takes about an hour.|
当然|"Of course". It can also be a full answer by itself.|(Subject +) 当然 + verb|Of course I'm willing.|
到处|"Everywhere". Often used with 都.|到处 + 都 + verb|There are people everywhere in the park.|
刚刚|"Just now". Same as 刚, but a little stronger.|Subject + 刚刚 + verb|I just got home.|
或|"Or". Shorter than 或者 and common in writing.|A + 或 + B|Please come tomorrow or the day after tomorrow.|Do not use it in a question with a choice. Use 还是 there.
可|Adds emphasis in speech, like "really".|Subject + 可 + adjective / verb|This is really not easy.|Sometimes 可 is short for 可是 (but).
马上|"Right away". Often used with 就.|Subject + 马上 (+ 就) + verb|I'll be right there.|
一共|"In total". It goes before a verb or an amount.|一共 (+ verb) + amount|How much is it in total?|
一块儿|"Together". Same as 一起. Common in speech.|A + 跟 / 和 + B + 一块儿 + verb|Let's go together.|
怎么办|Asks "what should I do?" or "what can be done?".|… + 怎么办?|I lost my phone. What should I do?|It goes at the end of the sentence. No object can follow it.
怎样|"How". Same as 怎么, but common in writing.|怎样 + verb|How can you learn Chinese well?|
直到|"Until" or "not until". The second part often has 才.|直到 + time (+ 才) + verb|He didn't go home until the evening.|
总|"Always". Shorter than 总是.|Subject + 总 + verb|He always says he is very busy.|
`;
