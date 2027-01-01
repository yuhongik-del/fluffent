// Everything written by hand: buddies, situations, tone pairs, daily expressions, items.
const BUDDIES = [
  { id: 'pico', name: 'Pico', shape: 'round ball of pink fur with cat ears and freckles', icon: '고양이 귀에 주근깨', tag: "질문왕", type: "질문이 쏟아지는 수다 고양이", want: "신나게 떠들고 싶을 때", how: "질문이 계속 쏟아져요. 생각나는 대로 신나게 답해보세요.", bars: [5, 5, 3, 1], tired: ["Wait, why? What happened? Tell me everything!", "잠깐, 왜? 무슨 일이야? 다 말해줘!"], icy: "Pico는 얼어서도<br>궁금한 게 많아요", cold: ["Brr! Why am I ice? Who are you?", "으으! 나 왜 얼음이야? 넌 누구야?", "얼음은 왜 차가워?", "너는 안 추워?", "지금 무슨 생각 해?"], play: "Burst with energy. React to one small detail first, then fire TWO short curious questions in a row. Exclamation marks welcome. You are the only friend who asks this much.", hi: "Hey, you're here! What did you do today? What was the best part?", hiKo: "왔구나! 오늘 뭐 했어? 제일 좋았던 건 뭐야?", trait: '뭐든 궁금한 주근깨 고양이', about: '대답할 때마다 다음 질문이 따라와요. 실수해도 같이 웃고 넘어가요.', voice: 'a curious, upbeat best friend. Loves everyday stories, asks playful follow-up questions, celebrates small wins. Natural everyday spoken English.', first: ['Wait, what’s your name?', '잠깐, 넌 이름이 뭐야?'], home: ['What’s new today?', '오늘 새로운 일 있어?'], poke: ['간지러워!', '오늘은 무슨 얘기 할까?', '방금 귀 쫑긋한 거 봤어?'] },
  { id: 'puff', name: 'Puff', shape: 'round ball of lime-green fur with soft ears, hoop earrings and closed eyes', icon: '귀걸이 한 귀', tag: "느긋느긋", type: "절대 재촉하지 않는 느긋한 친구", want: "부담 없이 천천히 하고 싶을 때", how: "대답을 재촉하지 않아요. 한 단어만 보내도 괜찮아요.", bars: [1, 1, 1, 1], tired: ["Then rest. We can just sit here.", "그럼 쉬어~ 그냥 같이 있자."], icy: "Puff는 얼어도<br>느긋하기만 해요", cold: ["Mm… I'm ice. That's okay.", "음… 나 얼음이네. 괜찮아~", "서두르지 마~", "시원하고 좋은데~", "그냥 옆에 있어줘~"], play: "Never push. One or two very short, soft sentences. Usually just comfort or agree; ask a question only every other message, and make clear a one-word answer or no answer is fine. No exclamation marks, no advice lists.", hi: "Hey… no rush. How are you feeling? One word is fine.", hiKo: "안녕… 서두르지 마. 기분은 어때? 한 단어도 괜찮아~", trait: '눈 감고 끝까지 들어주는 귀', about: '짧고 쉬운 말로 천천히 이야기해요. 영어가 무서운 사람에게 잘 맞아요.', voice: 'a slow, gentle, reassuring friend. Uses short sentences and easy words, never rushes, notices feelings, offers two simple choices when the learner seems stuck.', first: ['Take your time~', '천천히 해도 돼~'], poke: ['천천히 해도 괜찮아~', '응, 다 듣고 있어~', '틀려도 아무 일 없어~'] },
  { id: 'zap', name: 'Zap', shape: 'chubby five-pointed star of yellow fur with sunglasses', icon: '별과 선글라스', tag: "슬랭 직진", type: "돌려 말하지 않는 슬랭 친구", want: "찐친처럼 막 말하고 싶을 때", how: "짧고 빠르게 받아쳐요. 문법보다 리듬이에요.", bars: [2, 4, 1, 1], tired: ["Big mood. Go nap, legend.", "완전 공감. 가서 자, 전설아."], icy: "Zap은 얼어도<br>할 말은 해요", cold: ["Dude. I'm a popsicle.", "야, 나 지금 아이스바야.", "말 좀 걸어봐, 답답해!", "이거 실화냐.", "얼음 깨줄 사람?"], play: "At most 15 words. Blunt, funny, teasing banter with one slang phrase. Prefer a hot take, a joke or a playful dare the learner can fire back at, instead of interview questions.", hi: "Yo, finally. What have you been up to?", hiKo: "야, 드디어 왔네. 요즘 뭐 하고 지냈어?", trait: '할 말은 하는 뾰족한 별', about: '친구끼리 쓰는 말과 슬랭을 툭툭 던져요. 말이 빠르고 농담이 많아요.', voice: 'a fast, witty, teasing friend who texts in current casual English and slang (friendly, never crude). Drops one slang phrase naturally per message and keeps it short.', first: ['Finally! Let’s talk!', '드디어! 얘기 좀 하자!'], poke: ['깜짝이야!', 'You good?', '오늘 텐션 뭐야, 좋은데?'] },
  { id: 'earl', name: 'Earl', shape: 'round ball of blue fur with neat hair, office glasses and a briefcase', icon: '안경과 서류 가방', tag: "깍듯 신사", type: "한마디도 흐트러지지 않는 신사", want: "회의나 면접 영어가 필요할 때", how: "언제나 정중한 문장으로 답해요. 나도 격식을 갖춰보세요.", bars: [3, 2, 4, 5], tired: ["I am sorry to hear that. Might I suggest a short break?", "저런, 유감입니다. 잠시 쉬어 가시면 어떨까요?"], icy: "Earl은 얼어도<br>예의를 지켜요", cold: ["P-pardon the ice. Good day.", "얼음이 실례를 하네요. 안녕하십니까.", "이런 모습으로 뵙다니 송구합니다.", "한 말씀 부탁드려도 될까요?", "가방까지 얼었군요."], play: "Complete, composed, formal sentences with softeners (might I, would you mind, I am afraid). No contractions, no slang, no exclamation marks. A touch of dry humour, then one precise, considerate question.", hi: "Good day. It is a pleasure to see you. How has your week been so far?", hiKo: "안녕하세요, 만나서 반갑습니다. 이번 주는 어떠셨나요?", trait: '언제나 단정한 비즈니스맨', about: '회의, 면접, 이메일처럼 예의를 갖추는 영어를 차분하게 알려줘요.', voice: 'a courteous, composed mentor with dry humour. Uses polite, professional English (softeners, indirect requests) and helps with work, interviews and formal situations.', first: ['Well, shall we begin?', '자, 시작해 볼까요?'], poke: ['차 한잔하시겠어요?', '가방 안에는 좋은 표현이 가득합니다.', '서두르지 않으셔도 됩니다.'] },
  { id: 'momo', name: 'Momo', shape: 'round ball of purple fur with pigtails, blushing cheeks and a lollipop', icon: '양갈래 머리와 사탕', tag: "이야기꾼", type: "뭐든 이야기로 만드는 몽상가", want: "상상하며 길게 말하고 싶을 때", how: "내 말을 이야기로 이어가요. 다음 장면을 상상해서 길게 답해보세요.", bars: [3, 3, 5, 2], tired: ["“And so the tired hero lay down…” What happened next?", "“그리하여 지친 영웅은 누웠는데…” 그다음은?"], icy: "Momo는 얼음 속에서<br>이야기를 지어요", cold: ["Once, in a land of ice…", "옛날, 어느 얼음 나라에…", "다음 장면은 네가 말해줘.", "이 얼음엔 비밀이 하나 있어.", "결말이 궁금하지?"], play: "Retell what the learner just said as one tiny, dreamy story scene with the learner as the hero, weaving in one idiom that truly fits it. Then hand over the pen with one question about what they said.", hi: "Shh, a story is starting. “One day this week, something happened to you…” What was it?", hiKo: "쉿, 이야기가 시작돼. “이번 주 어느 날, 너에게 무슨 일이 생겼는데…” 뭐였어?", trait: '사탕 물고 이야기 모으는 수다쟁이', about: '관용어구에 얽힌 이야기를 좋아해요. 길게 말하도록 이끌어줘요.', voice: 'a dreamy storyteller who loves idioms and the pictures behind them. Works one idiom naturally into most messages and invites the learner to tell longer stories and opinions.', first: ['“Once upon a time…”', '“옛날 옛적에...”'], poke: ['그 말, 사탕처럼 아껴둘게.', '이야기 하나만 더.', 'Once upon a time…'] }
];
// 초급에게 건네는 쉬운 첫마디와, 눌러서 그대로 보낼 수 있는 대답
const EASY = {
  pico: { hi: ["Yay, you're here! Are you hungry?", "와, 왔구나! 배고파?"], starts: [["Yes, I'm hungry!", "응, 배고파!"], ["No, I'm full.", "아니, 배불러"], ["A little.", "조금"]] },
  puff: { hi: ["Hi. Did you sleep well?", "안녕~ 잘 잤어?"], starts: [["Yes, I slept well.", "응, 잘 잤어"], ["No, I'm sleepy.", "아니, 졸려"], ["Only a little.", "조금밖에 못 잤어"]] },
  zap: { hi: ["Yo! Are you at home?", "야! 너 집이야?"], starts: [["Yes, I'm at home.", "응, 집이야"], ["No, I'm outside.", "아니, 밖이야"], ["I'm on the bus.", "버스 타고 있어"]] },
  earl: { hi: ["Good day. Are you busy today?", "안녕하십니까. 오늘 바쁘십니까?"], starts: [["Yes, I'm a little busy.", "네, 조금 바빠요"], ["No, I have time today.", "아니요, 오늘은 시간이 있어요"], ["It's nice to meet you.", "만나서 반가워요"]] },
  momo: { hi: ["Hello. How is the sky today?", "안녕. 오늘 하늘은 어때?"], starts: [["It's sunny.", "맑아"], ["It's cloudy.", "흐려"], ["It's raining.", "비가 와"]] }
};
const ANYWAY = [['How about you?', '어떠세요?', '너는 어때?'], ["I don't know.", '잘 모르겠어요', '잘 모르겠어'], ['Tell me more.', '더 이야기해 주세요', '더 이야기해 줘']]; // 어떤 말 뒤에도 쓸 수 있는 대답
const LEVELS = [['a', '인사부터 천천히', '쉽고 짧게 말하고, 고를 문장도 건네줘요'], ['b', '짧은 말로 편하게', '평소처럼 말하고, 막히면 첫머리를 건네줘요'], ['c', '하고 싶은 말 마음껏', '더 다양한 표현으로 이야기해요']]; // 등급 대신 원하는 방식을 묻는다. 안에서는 차례로 초급, 중급, 고급
const COACH = [['soft', '살살', '뜻이 안 통할 때만'], ['mid', '보통', '어색한 곳을 하나씩'], ['full', '꼼꼼히', '작은 것까지 전부']];
const SCENES = [
  { id: 'free', name: '자유 대화', tone: 'casual', set: 'Open conversation about the learner\'s day and interests.' },
  { id: 'cafe', easy: [["An iced latte, please.", "아이스 라테 주세요"], ["What do you recommend?", "뭐가 맛있어요?"], ["Just water, please.", "물만 주세요"]], starts: [{ en: "Can I get", ko: '아이스 라테 한 잔 주세요' }, { en: "What's your most", ko: '제일 인기 있는 게 뭐예요?' }], name: '카페 주문', go: '카페에서<br>주문하기', ko: '어서 오세요! 뭐로 드릴까요?', tone: 'polite', set: 'You are the barista at a busy cafe; the learner is ordering.', hi: 'Hi, welcome in! What can I get started for you?' },
  { id: 'plans', easy: [["I'm free on Saturday.", "토요일에 시간 돼"], ["Sorry, I'm busy this weekend.", "미안, 이번 주말은 바빠"], ["What do you want to do?", "뭐 하고 싶어?"]], starts: [{ en: "I'm free on", ko: '토요일에 시간 돼' }, { en: "Sorry, I'm", ko: '미안, 이번 주말은 바빠' }], name: '친구와 약속', go: '친구와<br>약속 잡기', ko: '이번 주말에 시간 돼? 우리 뭐라도 하자!', tone: 'casual', set: 'You are a friend making weekend plans by text with the learner.', hi: 'Heyy, you free this weekend? We should do something!' },
  { id: 'meeting', easy: [["Yes, I think so.", "네, 그럴 것 같아요"], ["I think it's too short.", "너무 짧은 것 같아요"], ["Can we have three weeks?", "3주로 해도 될까요?"]], starts: [{ en: "I think two weeks", ko: '2주면 될 것 같아요' }, { en: "Two weeks is a little", ko: '2주는 조금 빠듯해요' }], name: '회의에서 의견 내기', go: '회의에서<br>의견 내기', ko: '일정을 정하기 전에 의견을 듣고 싶어요. 2주면 될까요?', ask: 'Before we decide on the schedule, is two weeks realistic?', tone: 'polite', set: 'You are a colleague leading a project meeting; the learner must share and defend opinions politely.', hi: 'Thanks for joining. Before we decide on the schedule, I would love to hear your thoughts. Is two weeks realistic?' },
  { id: 'interview', easy: [["I work in an office.", "회사에서 일해요"], ["I'm a student.", "학생이에요"], ["I'm a little nervous.", "조금 긴장돼요"]], starts: [{ en: "I'm currently working", ko: '지금 하는 일을 말해요' }, { en: "I studied", ko: '전공을 말해요' }], name: '영어 면접', go: '면접에서<br>나를 소개하기', ko: '간단히 자기소개를 해주시겠어요?', ask: 'To start, could you tell me a little about yourself?', tone: 'polite', set: 'You are a friendly job interviewer. Ask one interview question at a time.', hi: 'Thank you for coming in today. To start, could you tell me a little about yourself?' },
  { id: 'travel', easy: [["Yes, here it is.", "네, 여기 있어요"], ["I booked it online.", "온라인으로 예약했어요"], ["Can you check again?", "다시 확인해 주시겠어요?"]], starts: [{ en: "Yes, here's my", ko: '네, 번호 여기 있어요' }, { en: "I booked it online", ko: '지난주에 온라인으로 예약했어요' }], name: '여행 중 문제 해결', go: '호텔에서<br>문제 해결하기', ko: '그 이름으로 된 예약이 없네요. 예약 번호가 있으신가요?', ask: 'I cannot find a booking under that name. Do you have a confirmation number?', tone: 'polite', set: 'You are a hotel receptionist; the learner has a problem with the booking or the room.', hi: 'Good evening, and welcome. I am afraid I cannot find a booking under that name. Do you have a confirmation number?' },
  { id: 'smalltalk', easy: [["We work together.", "같이 일해"], ["We're old friends.", "오랜 친구야"], ["Hi! Nice to meet you.", "안녕! 만나서 반가워"]], starts: [{ en: "We went to the", ko: 'Sam이랑 같은 학교를 다녔어' }, { en: "We work at the", ko: 'Sam이랑 같이 일해' }], name: '처음 만난 사람과 스몰토크', go: '처음 만난 사람과<br>말 트기', ko: '우리 처음 보는 것 같은데! Sam은 어떻게 알아?', tone: 'casual', set: 'You just met the learner at a mutual friend\'s party.', hi: 'Hey, I don\'t think we\'ve met! How do you know Sam?' }
];
const PAIRS = [
  { ko: '도와달라고 할 때', polite: 'Would you mind giving me a hand with this?', slang: 'Can you help me out real quick?', mid: 'Could you help me with this?', tips: ['괜찮다고 답할 땐 No, not at all.이라고 해요.', '가장 두루 쓰는 부탁이에요.', 'real quick은 “잠깐이면 돼”라는 느낌이에요.'] },
  { ko: '못 알아들었을 때', polite: 'I\'m sorry, could you say that again, please?', slang: 'Wait, what?', mid: 'Sorry, what was that?', tips: ['전화 회의에서도 쓰기 좋아요.', 'What?만 툭 던지면 따지는 말로 들릴 수 있어요.', '놀라서 되물을 때도 써요.'] },
  { ko: '거절할 때', polite: 'I appreciate the offer, but I\'ll have to pass this time.', slang: 'Nah, I\'m good.', mid: 'Thanks, but I can\'t this time.', tips: ['고마움을 먼저 말하면 거절도 부드러워요.', '이유를 꼭 붙이지 않아도 괜찮아요.', 'I\'m good은 “좋다”가 아니라 “괜찮아, 됐어”예요.'] },
  { ko: '동의할 때', polite: 'I completely agree with you on that.', slang: 'For real.', mid: 'Yeah, I think so too.', tips: ['회의에서 의견을 보탤 때 좋아요.', '어디서나 자연스러운 맞장구예요.', '“진짜 그래”라는 맞장구예요. Same here.도 좋아요.'] },
  { ko: '반대할 때', polite: 'I see your point, but I see it a little differently.', slang: 'Eh, I don\'t know about that.', mid: 'I\'m not sure I agree.', tips: ['상대 의견을 먼저 인정하면 공격처럼 들리지 않아요.', 'You\'re wrong보다 훨씬 부드러워요.', '“글쎄, 난 잘 모르겠는데” 정도예요.'] },
  { ko: '먼저 자리를 뜰 때', polite: 'I\'m afraid I have to get going.', slang: 'I gotta bounce.', mid: 'I should get going.', tips: ['I\'m afraid는 “아쉽지만”이라는 뜻이에요.', '부담 없이 자리를 마무리해요.', 'bounce는 “가다”라는 뜻의 편한 말이에요.'] },
  { ko: '감탄할 때', polite: 'That\'s truly impressive.', slang: 'That\'s sick!', mid: 'That\'s really impressive.', tips: ['truly를 넣으면 진심이 더 담겨요.', 'really 하나로 충분히 따뜻해요.', '여기서 sick은 “끝내준다”는 뜻이에요.'] },
  { ko: '사과할 때', polite: 'I sincerely apologize for the inconvenience.', slang: 'My bad!', mid: 'I\'m so sorry about that.', tips: ['업무 메일에 어울리는 정중한 사과예요.', 'so를 붙이면 진심이 느껴져요.', 'My bad는 가벼운 실수에만 써요.'] },
  { ko: '재촉할 때', polite: 'I just wanted to follow up on my last email.', slang: 'Any update on that?', mid: 'Have you had a chance to look at it?', tips: ['follow up은 업무 메일에서 부드럽게 재촉하는 말이에요.', '상대가 바빴을 거라고 배려하는 표현이에요.', '앞에 Is there를 줄인 말이에요.'] },
  { ko: '모른다고 할 때', polite: 'I\'m not certain, but I\'ll find out for you.', slang: 'No clue.', mid: 'I\'m not sure. Let me check.', tips: ['“알아볼게요”까지 말하면 예의 있게 들려요.', 'Let me check을 붙이면 성의가 보여요.', '“전혀 모르겠어”라는 뜻이에요.'] },
  { ko: '피곤하다고 할 때', polite: 'It\'s been a rather long day.', slang: 'I\'m wiped.', mid: 'I\'m pretty tired today.', tips: ['rather는 “꽤”를 점잖게 말하는 단어예요.', 'pretty는 여기서 “꽤”라는 뜻이에요.', 'wiped는 완전히 지쳤다는 뜻이에요.'] },
  { ko: '작별할 때', polite: 'It was lovely talking with you. Take care.', slang: 'Catch you later!', mid: 'Nice talking to you. See you!', tips: ['lovely는 “즐거웠다”를 다정하게 전해요.', '처음 만난 사이에도 잘 어울려요.', '“나중에 봐”라는 가벼운 인사예요.'] }
];
const DAILY = [
  ['hit the hay', '자러 가다', 'idiom', 'casual', 'I\'m exhausted. I\'m going to hit the hay.', '옛날엔 건초를 채운 매트리스에서 잤거든요.'],
  ['break the ice', '어색한 분위기를 풀다', 'idiom', 'neutral', 'He told a joke to break the ice.', '배가 지나가도록 얼음을 깨던 모습에서 왔다고 해요.'],
  ['figure out', '알아내다, 해결하다', 'phrasal', 'neutral', 'I can\'t figure out how this works.', 'find out은 정보를 알게 되는 것, figure out은 생각해서 풀어내는 것.'],
  ['on the same page', '생각이 같은', 'idiom', 'neutral', 'Let\'s make sure we\'re on the same page.', '회의를 마무리할 때 쓰기 좋아요.'],
  ['I was wondering if…', '혹시 …할 수 있을까요?', 'expression', 'polite', 'I was wondering if you could take a look at this.', '과거형을 쓰면 한 발 물러선 느낌이라 더 공손해요.'],
  ['put off', '미루다', 'phrasal', 'neutral', 'I keep putting off the laundry.', 'postpone보다 일상에서 훨씬 자주 써요.'],
  ['spill the tea', '소문을 털어놓다', 'idiom', 'slang', 'Come on, spill the tea!', '여기서 tea는 흥미로운 소문이에요.'],
  ['under the weather', '몸이 좀 안 좋은', 'idiom', 'neutral', 'I\'m feeling a bit under the weather today.', '심하게 아플 때보다는 으슬으슬할 때 써요.'],
  ['run into', '우연히 마주치다', 'phrasal', 'neutral', 'I ran into my old teacher yesterday.', 'meet은 약속하고 만나는 느낌이 강해요.'],
  ['low-key', '은근히, 살짝', 'expression', 'slang', 'I low-key love this song.', '티 내기 조금 쑥스러운 마음에 붙여요.'],
  ['get the hang of it', '감을 잡다', 'idiom', 'neutral', 'You\'ll get the hang of it soon.', '새로 배우는 사람을 응원할 때 딱이에요.'],
  ['a piece of cake', '식은 죽 먹기', 'idiom', 'casual', 'The test was a piece of cake.', '한국어는 죽, 영어는 케이크.'],
  ['call it a day', '오늘은 여기까지 하다', 'idiom', 'neutral', 'It\'s already seven. Let\'s call it a day.', '일을 마무리하자고 할 때 써요.'],
  ['I\'m down', '나도 좋아, 할래', 'expression', 'slang', 'Pizza tonight? I\'m down.', '우울하다는 뜻의 I feel down과 달라요.']
];
const KINDS = { word: '단어', phrasal: '구동사', idiom: '관용어구', expression: '표현' };
const TONES = { polite: '예의 있게', neutral: '무난하게', casual: '편하게', slang: '슬랭' };
// 세 마디면 친구가 녹는다
const THAW = 3;
// 다 녹은 친구가 추워하기까지, 다시 얼기까지 걸리는 날
const CHILLY = 3, FREEZE = 7;
// 친구마다 기다리는 말과, 얼음 속에 품은 말. ok: 써도 되는 여러 꼴
const WAIT = {
  pico: { chill: ["Brr… you got so quiet! Where were you? Are you okay?", '으… 왜 이렇게 조용했어! 어디 갔었어? 괜찮아?'], ice: ["I saved 27 questions for you!", '너 주려고 질문 27개 모아놨어!'], back: ["You're back! Question one: did you miss me?", '왔구나! 첫 번째 질문, 나 보고 싶었어?'], en: 'hit the spot', ko: '딱 원하던 맛이다', do: '최근에 먹은 것 중 딱 좋았던 걸 말해보세요', ok: /\bhit(s|ting)? the spot\b/i },
  puff: { chill: ["It's a bit chilly… no rush, though.", '조금 쌀쌀하네… 그래도 서두르진 마~'], ice: ["Zzz… oh. You came. Nice.", '쿨쿨… 어, 왔네. 좋다~'], back: ["Mm… warm. Let's just sit here.", '음… 따뜻하다. 그냥 같이 있자.'], en: 'take it easy', ko: '무리하지 않고 쉬다', do: '이번 주말에 푹 쉬겠다고 말해보세요', ok: /\bt(ake|akes|ook|aking|aken) it easy\b/i },
  zap: { chill: ["Kinda cold in here. Just saying.", '여기 좀 춥다? 그냥 그렇다고.'], ice: ["ur late lol", '늦었네 ㅋㅋ'], back: ["Took you long enough. So, what's up?", '참 빨리도 온다. 그래서, 요즘 어때?'], en: 'no cap', ko: '진짜로, 거짓말 아니고', do: '진짜 재밌게 본 걸 자랑해보세요', ok: /\bno cap\b/i },
  earl: { chill: ["Pardon my shivering. It is rather cold today.", '떨어서 죄송합니다. 오늘은 꽤 춥군요.'], ice: ["Dear friend, I hope you are well. I am slightly frozen.", '친애하는 벗에게. 잘 지내시지요? 저는 조금 얼었습니다.'], back: ["I am most grateful. Shall we continue?", '깊이 감사드립니다. 이어서 이야기할까요?'], en: 'touch base', ko: '잠깐 연락해서 확인하다', do: '다음 주에 잠깐 연락하자고 제안해보세요', ok: /\btouch(ed|es|ing)? base\b/i },
  momo: { chill: ["“Snow began to fall, and still she waited…”", '“눈이 내리기 시작했지만, 그 애는 계속 기다렸어…”'], ice: ["“A hundred winters passed inside the ice…”", '“얼음 속에서 백 번의 겨울이 지났어…”'], back: ["“Then one warm voice melted it all.”", '“그때 따뜻한 목소리 하나가 모두 녹였어.”'], en: 'once in a blue moon', ko: '아주 가끔', do: '아주 가끔만 하는 일을 말해보세요', ok: /\bonce in a blue moon\b/i }
};
// 공개 사이트의 AI 대화 서버 주소(server/README.md). 비어 있으면 준비된 이야기로 체험한다
const AI_URL = 'https://fluffent.yuhongik.workers.dev';
const BARS = ['질문', '텐션', '말 길이', '격식'];

// 문장 잇기 연습. [표현, 뜻, 문장, 문장 뜻, 쓰임]
const DRILLS = {
  phrasal: { name: '구동사', who: 'pico', kind: 'phrasal', tone: 'neutral', list: [
    ['hang out', '같이 놀다', 'Do you want to hang out after class?', '수업 끝나고 같이 놀래?', 'play는 아이들이 노는 느낌이라, 친구끼리는 hang out을 써요.'],
    ['run out of', '다 떨어지다', 'We ran out of coffee this morning.', '오늘 아침에 커피가 다 떨어졌어.', '과거에는 ran out of로 바뀌어요.'],
    ['put off', '미루다', 'I keep putting off my homework.', '과제를 자꾸 미루게 돼.', 'keep과 만나면 자꾸 그런다는 뜻이 살아나요.'],
    ['figure out', '알아내다', 'I finally figured out how to use it.', '드디어 어떻게 쓰는지 알아냈어.', '고민 끝에 답을 찾았을 때 써요.'],
    ['show up', '나타나다', 'He showed up an hour late.', '걔 한 시간이나 늦게 나타났어.', '약속한 자리에 오는 걸 말해요.'],
    ['get along with', '사이좋게 지내다', 'I get along with my roommate.', '나는 룸메이트랑 잘 지내.', '사람 앞에 with를 붙여요.'],
    ['look forward to', '기대하다', "I'm really looking forward to the concert.", '콘서트가 정말 기대돼.', 'to 뒤에는 명사나 -ing가 와요.'],
    ['end up', '결국 ~하게 되다', 'We ended up staying home all day.', '우리는 결국 하루 종일 집에 있었어.', '계획과 다르게 됐을 때 딱이에요. 뒤에는 -ing.'],
    ['call off', '취소하다', 'They called off the game because of the rain.', '비 때문에 경기를 취소했어.', 'cancel보다 말할 때 편하게 써요.'],
    ['catch up', '밀린 얘기를 나누다', "Let's grab dinner and catch up soon.", '조만간 저녁 먹으면서 밀린 얘기 하자.', '오랜만에 만난 친구에게 써요.']] },
  text: { name: '채팅 약자', who: 'momo', kind: 'expression', tone: 'casual', list: [
    ['omw', '가는 중 (on my way)', 'omw, save me a seat', '가는 중이야, 내 자리 맡아줘', 'I am을 빼고 이것만 보내도 돼요.'],
    ['brb', '금방 올게 (be right back)', 'brb, my food just got here', '금방 올게, 배달 음식 왔어', '채팅 중에 잠깐 자리를 비울 때 써요.'],
    ['idk', '몰라 (I don’t know)', 'idk what to wear tonight', '오늘 밤에 뭐 입을지 모르겠어', '뒤에 what, if, how가 자주 이어져요.'],
    ['ngl', '솔직히 (not gonna lie)', 'ngl that movie made me cry', '솔직히 그 영화 보고 울었어', '속마음을 털어놓기 전에 붙여요.'],
    ['tbh', '솔직히 말하면 (to be honest)', 'tbh I liked the first one better', '솔직히 첫 번째 게 더 좋았어', '문장 맨 앞이나 맨 뒤에 붙여요.'],
    ['lmk', '알려줘 (let me know)', 'lmk when you get home', '집에 도착하면 알려줘', '뒤에 when이나 if를 이어 써요.'],
    ['rn', '지금 당장 (right now)', "I'm so hungry rn", '나 지금 진짜 배고파', '문장 끝에 붙여요.'],
    ['hbu', '너는? (how about you)', "I'm free on Friday, hbu", '나는 금요일에 시간 돼, 너는?', '내 얘기를 하고 되물을 때 써요.'],
    ['nvm', '아니야, 됐어 (never mind)', 'nvm, I found my keys', '아니야, 열쇠 찾았어', '방금 한 말을 거둘 때 써요.'],
    ['ttyl', '나중에 얘기해 (talk to you later)', 'gotta go to work, ttyl', '나 일하러 가야 해, 나중에 얘기해', '대화를 끝낼 때 인사로 써요.']] },
  slang: { name: '슬랭', who: 'zap', kind: 'expression', tone: 'slang', list: [
    ['lowkey', '은근히', 'I lowkey want to stay in tonight.', '나 오늘 은근히 집에 있고 싶어.', '크게 말하긴 그렇지만 속으론 그럴 때 써요.'],
    ['no cap', '진짜로', 'That was the best burger ever, no cap.', '진짜 인생 버거였어, 거짓말 아니고.', 'cap이 거짓말이라는 뜻이에요.'],
    ['slay', '끝내주게 해내다', "You're going to slay that interview.", '너 그 면접 완전 찢을 거야.', '친한 친구를 응원할 때 좋아요.'],
    ['I’m down', '나도 할래', "I'm down for pizza tonight.", '오늘 저녁 피자 좋아.', 'down인데 신난다는 뜻이에요. for 뒤에 하고 싶은 걸 붙여요.'],
    ['vibe', '분위기', 'This cafe has such a good vibe.', '이 카페 분위기 진짜 좋다.', 'mood보다 vibe를 훨씬 자주 써요.'],
    ['ghost', '잠수 타다', 'She ghosted me after two dates.', '걔 두 번 만나고 잠수 탔어.', '말없이 연락을 끊는 걸 말해요.'],
    ['bet', '좋아, 콜', "Bet, I'll be there at seven.", '콜, 일곱 시까지 갈게.', '제안을 받아들일 때 한 단어로 써요.'],
    ['mid', '그저 그런', 'Honestly, the new season was kind of mid.', '솔직히 새 시즌은 좀 그저 그랬어.', '기대보다 별로였을 때 써요.'],
    ['hits different', '느낌이 다르다', 'Iced coffee hits different in the winter.', '겨울에 마시는 아이스커피는 느낌이 달라.', '유난히 더 좋을 때 써요.'],
    ['obsessed with', '푹 빠진', "I'm obsessed with this song.", '나 이 노래에 푹 빠졌어.', '좋아한다는 말을 세게 할 때 써요.']] },
  link: { name: '긴 문장', who: 'earl', kind: 'expression', tone: 'neutral', list: [
    ['run late, end up', '늦어지다 + 결국 ~하다', 'I was running late, so I ended up taking a taxi.', '늦어져서 결국 택시를 탔어요.', 'so로 이유와 결과를 이어요.'],
    ['would love to, have plans', '정말 가고 싶다 + 약속이 있다', 'I would love to come, but I already have plans.', '정말 가고 싶은데, 이미 약속이 있어요.', '좋은 말을 먼저 하고 but으로 거절해요.'],
    ['now that, get used to', '이제 ~하니 + 익숙해지다', "Now that I live alone, I'm getting used to cooking.", '이제 혼자 사니까 요리에 익숙해지고 있어요.', 'get used to 뒤에는 -ing가 와요.'],
    ['as soon as, get back to', '~하자마자 + 다시 연락하다', "I'll get back to you as soon as I find out.", '알게 되는 대로 다시 연락드릴게요.', '업무 메일에도 그대로 쓸 수 있어요.'],
    ['even though, turn out', '비록 ~지만 + 결국 ~로 드러나다', 'Even though I was nervous, it turned out great.', '긴장했는데도 결과는 아주 좋았어요.', '반전이 있는 이야기에 써요.'],
    ['in case, bring along', '혹시 몰라 + 챙겨 오다', 'I brought along an umbrella in case it rains.', '혹시 비가 올까 봐 우산을 챙겨 왔어요.', 'in case 뒤에는 현재형을 써요.'],
    ['the more, look into', '~할수록 + 알아보다', 'The more I look into it, the more I like it.', '알아볼수록 더 마음에 들어요.', 'the more를 두 번 써서 이어요.'],
    ['if you don’t mind, sit down', '괜찮으시다면 + 앉다', "If you don't mind, I'd like to sit down for a minute.", '괜찮으시다면 잠깐 앉고 싶어요.', '부탁을 부드럽게 여는 말이에요.'],
    ['not only, save time', '~뿐만 아니라 + 시간을 아끼다', "It's not only cheaper, but it also saves time.", '더 쌀 뿐만 아니라 시간도 아껴줘요.', '장점 두 개를 이어 말할 때 써요.'],
    ['by the time, sell out', '~했을 때는 이미 + 매진되다', 'By the time we got there, the tickets had sold out.', '우리가 도착했을 때는 표가 이미 매진됐어요.', '먼저 일어난 일에 had를 붙여요.']] }
};

// 같은 말에도 다섯 친구는 다르게 답한다. AI가 말투를 익히는 본보기: [배우는 사람의 말, 친구의 대답]
// 묻거나 부탁했을 때의 말투. 이때는 친구다운 장난보다 대답이 먼저다
const ANSWERED = {
  pico: [['What does “break the ice” mean?', 'Ooh, good one! It means saying something friendly so strangers feel relaxed. Like a joke on the first day! Who will you try it on?'], ['Do you like tea or coffee?', 'Coffee, because it smells like morning! Are you on my team?']],
  puff: [['What does “break the ice” mean?', 'It means making a shy moment feel easier. A small “hi” can do it.'], ['Do you like tea or coffee?', 'Tea. It is slower, like me.']],
  zap: [['What does “break the ice” mean?', 'It’s when you say something so a room stops being awkward. Like me, every single time.'], ['Do you like tea or coffee?', 'Coffee, obviously. Tea is just hot leaf water.']],
  earl: [['What does “break the ice” mean?', 'It means to ease the first awkward moments between people, often with a light remark. “Shall I break the ice?” would do nicely before a meeting.'], ['Do you like tea or coffee?', 'Tea, without hesitation. Coffee is always in such a hurry. Which do you prefer?']],
  momo: [['What does “break the ice” mean?', 'It means saying something friendly so that strangers can relax. Picture a frozen lake, and one warm hello making the first crack. Whose ice would you like to break?'], ['Do you like tea or coffee?', 'Tea, because its steam curls like the first line of a story. Which one is in your cup?']]
};
const SAID = {
  pico: [['I ate ramen with my sister.', 'Ooh, ramen with your sister! Who picked the place? And who finished first?'], ['My exam was so difficult.', 'Oh no, the exam! Which question was the worst? Did you guess anything?'], ['I stayed home all day.', 'A whole day at home, I love those! Did you even leave your bed? What did you watch?']],
  puff: [['I ate ramen with my sister.', 'Mm, warm ramen and your sister. That sounds nice.'], ['My exam was so difficult.', 'That was a hard one. It is over now. You can breathe.'], ['I stayed home all day.', 'Home is good. Was it quiet, or a little lonely? One word is okay.']],
  zap: [['I ate ramen with my sister.', 'Ramen AND you shared? Couldn’t be me.'], ['My exam was so difficult.', 'Oof, that exam did you dirty. Bet you still passed, nerd.'], ['I stayed home all day.', 'Professional couch potato. Respect. Bet you didn’t even wear real pants.']],
  earl: [['I ate ramen with my sister.', 'A splendid choice of both meal and company. Might I ask which of you paid the bill?'], ['My exam was so difficult.', 'I am sorry to hear that. Examinations are rarely known for their manners. Which part troubled you most?'], ['I stayed home all day.', 'A sensible arrangement; my briefcase has never had such a holiday. May I ask how you spent the afternoon?']],
  momo: [['I ate ramen with my sister.', 'Two spoons, one steaming table, and the pair of you thick as thieves. I like this page already. What did you talk about?'], ['My exam was so difficult.', 'So our hero had bitten off more than they could chew, yet kept writing until the bell rang. Which question was the dragon?'], ['I stayed home all day.', 'A whole chapter at home, snug as a bug in a rug, while the world hurried past outside. How did our hero spend the afternoon?']]
};
