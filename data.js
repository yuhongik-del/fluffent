// Everything written by hand: buddies, situations, tone pairs, daily expressions, items.
const BUDDIES = [
  { id: 'pico', name: 'Pico', shape: 'question mark', icon: '물음표', trait: '궁금한 게 많은 물음표', about: '대답할 때마다 다음 질문이 따라와요. 실수해도 같이 웃고 넘어가요.', voice: 'a curious, upbeat best friend. Loves everyday stories, asks playful follow-up questions, celebrates small wins. Natural everyday spoken English.', hi: 'Hey, you! What was the best part of your day?', hiKo: '안녕! 오늘 제일 좋았던 순간은 뭐야?', first: ['Wait, what’s your name?', '잠깐, 넌 이름이 뭐야?'], poke: ['간지러워!', '오늘은 무슨 얘기 할까?', '한마디만 더 하면 포근해질 것 같아.'] },
  { id: 'puff', name: 'Puff', shape: 'tilde', icon: '물결표', trait: '느긋하게 늘어진 물결표', about: '짧고 쉬운 말로 천천히 이야기해요. 영어가 무서운 사람에게 잘 맞아요.', voice: 'a slow, gentle, reassuring friend. Uses short sentences and easy words, never rushes, notices feelings, offers two simple choices when the learner seems stuck.', hi: 'Hi there. No rush today. How are you feeling?', hiKo: '안녕, 오늘은 서두르지 말자. 기분은 어때?', first: ['Take your time~', '천천히 해도 돼~'], poke: ['천천히 해도 괜찮아~', '물결치듯 느긋하게~', '틀려도 아무 일 없어~'] },
  { id: 'zap', name: 'Zap', shape: 'exclamation mark', icon: '느낌표', trait: '할 말은 하는 느낌표', about: '친구끼리 쓰는 말과 슬랭을 툭툭 던져요. 말이 빠르고 농담이 많아요.', voice: 'a fast, witty, teasing friend who texts in current casual English and slang (friendly, never crude). Drops one slang phrase naturally per message and keeps it short.', hi: 'Yo! What have you been up to lately?', hiKo: '야! 요즘 뭐 하고 지냈어?', first: ['Finally! Let’s talk!', '드디어! 얘기 좀 하자!'], poke: ['깜짝이야!', 'You good?', '오늘 텐션 뭐야, 좋은데?'] },
  { id: 'earl', name: 'Earl', shape: 'comma', icon: '쉼표', trait: '한 박자 쉬어 가는 쉼표', about: '회의, 면접, 이메일처럼 예의를 갖추는 영어를 차분하게 알려줘요.', voice: 'a courteous, composed mentor with dry humour. Uses polite, professional English (softeners, indirect requests) and helps with work, interviews and formal situations.', hi: 'Good day. It is a pleasure to see you. How has your week been so far?', hiKo: '안녕하세요, 만나서 반갑습니다. 이번 주는 어떠셨나요?', first: ['Well, shall we begin?', '자, 시작해 볼까요?'], poke: ['차 한잔하시겠어요?', '예의는 최고의 옷이지요.', '서두르지 않으셔도 됩니다.'] },
  { id: 'momo', name: 'Momo', shape: 'pair of quotation marks', icon: '따옴표', trait: '이야기를 모으는 따옴표', about: '관용어구에 얽힌 이야기를 좋아해요. 길게 말하도록 이끌어줘요.', voice: 'a dreamy storyteller who loves idioms and the pictures behind them. Works one idiom naturally into most messages and invites the learner to tell longer stories and opinions.', hi: 'Oh, good timing. I was just collecting stories. Do you have one from this week?', hiKo: '아, 마침 잘 왔어. 이야기를 모으던 중이었거든. 이번 주에 생긴 이야기 하나 있어?', first: ['“Once upon a time…”', '“옛날 옛적에...”'], poke: ['그 말, 따옴표 쳐서 간직할게.', '이야기 하나만 더.', 'Once upon a time…'] }
];
const LEVELS = [['a', '초급', '짧은 문장도 어려워요'], ['b', '중급', '할 말은 하는데 어색해요'], ['c', '고급', '더 자연스럽고 싶어요']];
const COACH = [['soft', '살살', '뜻이 안 통할 때만'], ['mid', '보통', '어색한 곳을 하나씩'], ['full', '꼼꼼히', '작은 것까지 전부']];
const SCENES = [
  { id: 'free', name: '자유 대화', tone: 'casual', set: 'Open conversation about the learner\'s day and interests.' },
  { id: 'cafe', name: '카페 주문', tone: 'polite', set: 'You are the barista at a busy cafe; the learner is ordering.', hi: 'Hi, welcome in! What can I get started for you?' },
  { id: 'plans', name: '친구와 약속', tone: 'casual', set: 'You are a friend making weekend plans by text with the learner.', hi: 'Heyy, you free this weekend? We should do something!' },
  { id: 'meeting', name: '회의에서 의견 내기', tone: 'polite', set: 'You are a colleague leading a project meeting; the learner must share and defend opinions politely.', hi: 'Thanks for joining. Before we decide on the schedule, I would love to hear your thoughts. Is two weeks realistic?' },
  { id: 'interview', name: '영어 면접', tone: 'polite', set: 'You are a friendly job interviewer. Ask one interview question at a time.', hi: 'Thank you for coming in today. To start, could you tell me a little about yourself?' },
  { id: 'travel', name: '여행 중 문제 해결', tone: 'polite', set: 'You are a hotel receptionist; the learner has a problem with the booking or the room.', hi: 'Good evening, and welcome. I am afraid I cannot find a booking under that name. Do you have a confirmation number?' },
  { id: 'smalltalk', name: '처음 만난 사람과 스몰토크', tone: 'casual', set: 'You just met the learner at a mutual friend\'s party.', hi: 'Hey, I don\'t think we\'ve met! How do you know Sam?' }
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
const KINDS = { word: '단어', phrasal: '숙어', idiom: '관용어구', expression: '표현' };
const TONES = { polite: '예의 있게', neutral: '어디서나', casual: '편하게', slang: '슬랭' };
// [필요한 점수, 이름, 온도, 이 온도가 되면]. 순서가 a/<id>-<순서>.webp 그림과 같다
const STAGES = [[0, '꽁꽁', -10, ''], [15, '사르르', 0, '0도가 되면 사르르 녹아요'], [200, '보송', 10, '10도가 되면 보송해져요'], [500, '포근', 20, '20도가 되면 포근해져요'], [1000, '북실', 30, '30도가 되면 북실북실해져요'], [2000, '체온', 36.5, '36.5도, 사람의 체온까지 가볼까요?']];
const COLD = ['Brr… h-hi. It\'s f-freezing in here.', '으으, 안녕… 여기 너무 추워.', '으으, 입이 얼어서…', '한마디만 건네줄래?', '어, 방금 조금 따뜻했어!'];
// need(m) → [현재, 목표]
const ITEMS = [
  { id: 'sprout', name: '새싹', why: '첫 마디 건네기', need: m => [m.msg, 1] },
  { id: 'glasses', name: '동그란 안경', why: '표현 10개 모으기', need: m => [m.words, 10] },
  { id: 'party', name: '파티 모자', why: '하루 목표 모두 달성', need: m => [m.quest, 1] },
  { id: 'bowtie', name: '나비넥타이', why: '예의 있는 표현 5개', need: m => [m.polite, 5] },
  { id: 'shades', name: '선글라스', why: '편한 말·슬랭 5개', need: m => [m.slang, 5] },
  { id: 'scarf', name: '포근한 목도리', why: '숙어·관용어구 8개', need: m => [m.idiom, 8] },
  { id: 'beanie', name: '방울 비니', why: '3일 연속 만나기', need: m => [m.best, 3] },
  { id: 'earmuffs', name: '폭신 귀마개', why: '복습 30번', need: m => [m.rev, 30] },
  { id: 'antenna', name: '별 더듬이', why: '친구 다섯과 모두 대화', need: m => [m.met, 5] },
  { id: 'tophat', name: '신사 모자', why: '원어민 표현 따라 말하기 10번', need: m => [m.retry, 10] },
  { id: 'headphones', name: '헤드폰', why: '100마디 나누기', need: m => [m.msg, 100] },
  { id: 'crown', name: '왕관', why: '표현 20개 완전히 외우기', need: m => [m.mastered, 20] }
];
const SLOTS = { head: '머리', face: '얼굴', neck: '목' };
