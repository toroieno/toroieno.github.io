// Tiếng Anh cho stories.js: tên bài, nghĩa của từ thêm, bản dịch từng câu và từng câu hỏi theo đúng thứ tự.
const STORIES_EN = {
  family: {
    title: 'My Family', extra: { 小明: 'Xiaoming (a person\'s name)' },
    text: [
      'Hello, my name is Xiaoming, and I\'m nine years old.',
      'There are four people in my family: my dad, my mom, my older sister and me.',
      'My dad is a doctor. He works at a hospital.',
      'My mom is a teacher. Her students all like her very much.',
      'My sister is a middle school student. She likes singing.',
      'We also have a little cat at home.',
      'It doesn\'t like to play. It likes to sleep.',
      'I love my family.'
    ],
    ask: ['Where does Xiaoming\'s dad work?', 'Who likes singing?', 'What does the little cat like to do?']
  },
  fruit: {
    title: 'Buying Fruit', extra: { 小红: 'Xiaohong (a person\'s name)' },
    text: [
      'Today is Saturday, and the weather is very nice.',
      'Xiaohong and her mom go to the supermarket to buy fruit.',
      'Xiaohong asks, "How much are the apples?"',
      'The person in the store says, "Three for five yuan."',
      'Mom says, "That\'s very cheap. Let\'s buy six."',
      'Xiaohong also wants to drink milk.',
      'Mom says, "OK, we\'ll buy milk too."',
      'On the way home, Xiaohong is very happy.',
      'She says, "Mom, this apple is really good!"'
    ],
    ask: ['Where do Xiaohong and her mom go?', 'How many apples do they buy?', 'What else does Xiaohong want to drink?']
  },
  rain: {
    title: 'It\'s Raining', extra: { 小明: 'Xiaoming (a person\'s name)' },
    text: [
      'In the morning the weather was nice, and Xiaoming went to school.',
      'In the afternoon, when class ended, it started to rain.',
      'The rain was very heavy, and Xiaoming couldn\'t go home.',
      'He called his mom: "Mom, I\'m still at school."',
      'Mom said, "It\'s OK, Dad is driving to the school."',
      'Twenty minutes later, Xiaoming saw his dad\'s car.',
      'Dad said, "It\'s cold outside. Let\'s go home and eat dumplings!"'
    ],
    ask: ['When did it start to rain?', 'Who did Xiaoming call?', 'What will they eat at home?']
  },
  friend: {
    title: 'My Chinese Friend', extra: { 小红: 'Xiaohong (a person\'s name)' },
    text: [
      'I am a college student, and I am learning Chinese.',
      'I have a Chinese friend. Her name is Xiaohong.',
      'She is a college student too. We met last year.',
      'On Wednesday afternoon, we went to a bookstore to read.',
      'When there were characters I didn\'t know, I asked Xiaohong.',
      'She said, "Your Chinese is very good!"',
      'Next year, I want to go to China with her.'
    ],
    ask: ['When did they meet?', 'Where did they go on Wednesday afternoon?', 'Where does "I" want to go next year?']
  },
  dog: {
    title: 'Where Is the Puppy?', extra: { 小红: 'Xiaohong (a person\'s name)', 豆豆: 'Doudou (the dog\'s name)' },
    text: [
      'Xiaohong\'s family has a puppy. Its name is Doudou.',
      'This morning, Xiaohong didn\'t see Doudou.',
      'She asked her mom, "Where is Doudou?"',
      'Mom said, "I don\'t know either."',
      'It wasn\'t under the table, and it wasn\'t under the chairs either.',
      'They went outside to look and asked many people.',
      'At noon, Xiaohong went back to her room to rest for a while.',
      'Doudou was sleeping in her clothes!'
    ],
    ask: ['What is Doudou?', 'Where did they go to look for Doudou?', 'Where was Doudou sleeping?']
  },
  birthday: {
    title: 'Grandma\'s Birthday', extra: {  },
    text: [
      'Yesterday was Grandma\'s birthday. She turned seventy.',
      'Mom got up at six in the morning, because she had to prepare a lot of dishes.',
      'Dad went to the mall and bought Grandma a watch.',
      'I didn\'t have much money, so I drew some flowers for Grandma.',
      'At noon, we ate and sang together, and we were very happy.',
      'Grandma looked at my picture and smiled.',
      'She said, "The watch is very pretty, but I like the flowers you drew the most."'
    ],
    ask: ['How old is Grandma this year?', 'What did Dad buy for Grandma?', 'What did Grandma like the most?']
  },
  bus: {
    title: 'On the Wrong Bus', extra: { 小明: 'Xiaoming (a person\'s name)' },
    text: [
      'On Sunday, Xiaoming was going to see a movie with a friend.',
      'The movie theater was far from his home, so he had to take a bus.',
      'When the bus came, Xiaoming was looking at his phone.',
      'He got on without checking the bus number.',
      'Ten minutes later, he felt that this was not the right way.',
      'He asked the person next to him, "Excuse me, does this bus go to the movie theater?"',
      'That person smiled and said, "No, this bus goes to the airport."',
      'Xiaoming got off the bus and took a taxi to the movie theater.',
      'When he arrived, the movie had already started.',
      'His friend said, "Next time you take a bus, don\'t look at your phone!"'
    ],
    ask: ['Where was Xiaoming going?', 'Why did he get on the wrong bus?', 'When Xiaoming arrived, what about the movie?']
  },
  swim: {
    title: 'Learning to Swim', extra: {  },
    text: [
      'When I was little, I didn\'t like water, and I couldn\'t swim.',
      'This July, my younger sister said to me, "Let\'s learn to swim together!"',
      'On the first day, I didn\'t want to get in the water.',
      'The teacher told me, "Don\'t think too much. Take it slowly."',
      'My sister learned very fast. She could swim after just two days.',
      'I learned very slowly, but I went every day.',
      'Two weeks later, I could swim too.',
      'Now, swimming is my favorite sport.'
    ],
    ask: ['Who learned very fast?', 'How long did "I" take to learn?', 'What does "I" think of swimming now?']
  },
  coffee: {
    title: 'First Day at Work', extra: { 小红: 'Xiaohong (a person\'s name)' },
    text: [
      'Today is Xiaohong\'s first day at work. She works at a coffee shop.',
      'At seven in the morning, there are already many people in the shop.',
      'A man says, "Black tea, please. Not too hot."',
      'Xiaohong is so busy that she gives him coffee.',
      'The man smiles and says, "Coffee is fine too. I\'ll drink it."',
      'Xiaohong feels very embarrassed, so she gives him some bread for free.',
      'When she finishes work, Xiaohong is very tired but very happy.',
      'She thinks, "Tomorrow I can\'t give people the wrong thing again!"'
    ],
    ask: ['Where does Xiaohong work?', 'What does the man want to drink?', 'What does Xiaohong give him for free?']
  },
  neighbor: {
    title: 'My New Neighbor', extra: {  },
    text: [
      'Last month, I moved to a new home.',
      'My old place was near my company. It was easy to get to work, but the place was small and old.',
      'The neighborhood I live in now is very nice, and there is even a small park inside.',
      'But I didn\'t know anyone, and I felt a little sad.',
      'One evening, I heard a sound at the door.',
      'I opened the door and saw an old lady holding a bowl of dumplings.',
      'She said, "I\'m your neighbor. I just made these. Try some."',
      'The dumplings were delicious, and I felt so happy inside.',
      'On the weekend, I made a cake and gave it to her.',
      'Now, we often go to the park together to chat.',
      'I finally feel that this place is my home too.'
    ],
    ask: ['What was the old place like?', 'What did the old lady give "me"?', 'Who is the old lady to "me"?']
  },
  phone: {
    title: 'The Lost Phone', extra: { 李: 'Li (a family name)' },
    text: [
      'Yesterday after work, Manager Li took the subway home.',
      'When he got home, he found that his phone was gone.',
      'He was very worried, because there were many important photos on the phone.',
      'He used his wife\'s phone to call his own number.',
      'A young voice said, "Hello, I found this phone on the subway. I was waiting for your call."',
      'They decided to meet at the entrance of the subway station.',
      'When Manager Li arrived, a middle school student had already been waiting for half an hour.',
      'He wanted to give the student some money, but the student didn\'t take it.',
      'The student said, "I\'ve lost a phone before too. I knew you must be very worried."',
      'Manager Li held his phone and said "thank you" many times.'
    ],
    ask: ['Where was the phone lost?', 'Why was Manager Li very worried?', 'Why did the student help him?']
  },
  photo: {
    title: 'Grandpa Learns to Take Photos', extra: { 只: 'only', 越来越: 'more and more' },
    text: [
      'Grandpa is seventy-five this year. Before, he only knew how to use his phone to make calls.',
      'This spring, he suddenly became interested in taking photos.',
      'He asked me, "Can you teach me to take photos with my phone?"',
      'At first, he always forgot things, and he had to ask the same question many times.',
      'But Grandpa was not in a hurry. He wrote down all the steps in a notebook.',
      'Every morning, he went to the park to practice. He took photos of flowers, birds, and the trees by the river.',
      'Two months later, his photos looked better and better.',
      'Last weekend, Grandpa entered a photo contest and won second place.',
      'He smiled and said to me, "It\'s OK to learn slowly. As long as you keep going, you will surely learn it well."'
    ],
    ask: ['What did Grandpa use his phone for before?', 'Where did Grandpa write down the steps?', 'What place did Grandpa win in the contest?']
  },
  snow: {
    title: 'Seeing Snow for the First Time', extra: { 越南: 'Vietnam', 北京: 'Beijing', 只: 'only' },
    text: [
      'I come from Vietnam, and now I am studying in Beijing.',
      'My city is hot all year round, so I had never seen snow before.',
      'When I first arrived, it was autumn and the weather was cool. I only brought one coat.',
      'One morning in December, a classmate suddenly called to me, "Quick, look outside!"',
      'I opened the door. There was snow on the trees, on the road and on the cars.',
      'I was so happy that I ran out right away to take photos.',
      'But I wasn\'t wearing my coat, and the next day I caught a cold.',
      'My classmates brought me medicine and fruit.',
      'The teacher smiled and said, "Before you go to see the snow, put on warm clothes first!"',
      'Although winter is very cold, with these friends, I don\'t feel cold inside at all.'
    ],
    ask: ['Why had "I" never seen snow before?', 'Why did "I" catch a cold?', 'What did the classmates bring "me"?']
  }
};
