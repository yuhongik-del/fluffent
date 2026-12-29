// 체험판 대화: AI에 연결되지 않은 곳(GitHub Pages 등)에서 쓰는, 미리 써둔 대사.
// 한 차례 = [이어지는 질문, 질문 해석, 선택지 2개]
// 선택지 = [내 문장, 원어민 문장('' = 이미 자연스러움), 뜻, 이유, 예의 있게, 편하게, 친구의 답, 답 해석, [표현들]]
const it = (en, ko, kind, tone, ex, tip = '') => ({ en, ko, kind, tone, ex, tip });
// 체험판에서 친구마다 나누는 이야기
const DEMO_GO = { pico: '오늘 있었던 일<br>들려주기', puff: '하루가 어땠는지<br>말하기', zap: '친구와<br>수다 떨기', earl: '요즘 하는 일<br>소개하기', momo: '뜻밖의 일<br>이야기하기' };
const DEMO_TALK = {
  pico: [
    ['Wait, who were you with? Anyone fun?', '잠깐, 누구랑 있었어? 재밌는 사람?', [
      ['I ate delicious ramen with my friend.', 'I had some really good ramen with a friend.', '친구랑 진짜 맛있는 라멘을 먹었어.', '식사 이야기에는 ate보다 had를 자주 써요. 처음 꺼내는 친구는 a friend가 자연스러워요.', 'I had some excellent ramen with a friend of mine.', 'Got some amazing ramen with a friend!', 'Ooh, ramen always hits the spot! Was it spicy?', '오, 라멘은 언제나 딱이지! 매웠어?', [it('hit the spot', '딱 원하던 맛이다', 'idiom', 'casual', 'That soup really hit the spot.', '배고플 때 먹은 음식이 딱 좋을 때 써요.')]],
      ['I finished my homework, so I was free.', 'I finished my homework, so I got to relax.', '과제를 끝내서 쉴 수 있었어.', '문법은 맞아요. got to를 쓰면 "드디어 쉬게 됐다"는 기쁨이 살아나요.', 'I completed my assignment, so I was able to relax.', 'Finally done with homework, so I just chilled.', 'Yay, that must be a weight off your shoulders! Was it hard?', '야호, 한시름 놨겠다! 어려웠어?', [it('a weight off your shoulders', '한시름 놓임', 'idiom', 'neutral', 'Passing the test was a weight off my shoulders.', '걱정거리가 사라졌을 때 써요.')]]]],
    ['Okay, next question! What should we celebrate?', '좋아, 다음 질문! 우리 뭘 축하할까?', [
      ['With my friend. We know each other for ten years.', "With my friend. We've known each other for ten years.", '친구랑. 우린 알고 지낸 지 10년 됐어.', '예전부터 지금까지 이어지는 일이라 have known을 써요.', 'I was with a friend whom I have known for ten years.', 'My friend. We go way back.', 'Ten years?! You two go way back! How did you meet?', '10년?! 정말 오래된 사이네! 어떻게 만났어?', [it('go way back', '오래 알고 지낸 사이다', 'idiom', 'casual', 'We go way back.', '친한 사이를 소개할 때 좋아요.')]],
      ['I was alone, but I enjoyed it.', '', '혼자였지만 즐거웠어.', '짧고 자연스러워요. but으로 이어서 마음까지 잘 전했어요.', 'I was on my own, but I quite enjoyed it.', 'Just me, and honestly, it was great.', 'I love that! Me time is the best! What did you do?', '너무 좋다! 나만의 시간이 최고지! 뭐 했어?', [it('me time', '나만의 시간', 'expression', 'casual', 'I need some me time.', '혼자 쉬는 시간을 말해요.')]]]],
    ['I feel warmer already! Can I ask more tomorrow?', '벌써 따뜻해졌어! 내일 더 물어봐도 돼?', [
      ['I will have a birthday next week!', "It's my birthday next week!", '다음 주가 내 생일이야!', '생일은 have보다 It\'s my birthday라고 말해요.', 'My birthday is coming up next week.', "My birthday's next week!", "No way! I can't wait! Will there be cake?", '정말? 너무 기대돼! 케이크도 있어?', [it("I can't wait", '너무 기대돼', 'expression', 'casual', "I can't wait to see you.", '못 기다린다는 말로 설렘을 표현해요.')]],
      ['I want to celebrate a small thing, like waking up early.', 'I want to celebrate the little things, like waking up early.', '일찍 일어난 것 같은 작은 일을 축하하고 싶어.', '"소소한 일들"은 the little things라고 묶어 말하면 훨씬 자연스러워요.', 'I would like to celebrate small achievements, such as waking up early.', "Let's celebrate the little stuff, like getting up early.", "Yes! It's the little things that count.", '맞아! 작은 것들이 중요하지.', [it('the little things', '소소한 것들', 'expression', 'neutral', 'Enjoy the little things.', '')]]]]
  ],
  puff: [
    ['Rest, or talk a little? Either is fine.', '쉴래, 조금 이야기할래? 둘 다 좋아~', [
      ['I am tired because I worked many hours.', "I'm tired because I worked long hours.", '오래 일해서 피곤해.', '오래 일했다고 할 땐 many hours보다 long hours를 써요.', 'I am rather tired, as I worked long hours today.', "I'm beat. Work was so long.", 'Mm, long day. Take it easy.', '힘들었겠다. 편히 쉬어.', [it('take it easy', '무리하지 마, 편히 쉬어', 'idiom', 'casual', 'Take it easy tonight.', '헤어질 때 인사로도 써요.')]],
      ['I feel good today.', '', '오늘 기분 좋아.', '완벽해요. 짧은 문장도 충분히 좋은 대화예요.', 'I am feeling very well today, thank you.', "I'm feeling good today!", "I'm glad. That makes me happy.", '다행이다. 나도 행복해.', [it("I'm glad", '다행이야, 기뻐', 'expression', 'neutral', "I'm glad you came.", '')]]]],
    ['What helps you relax? No need to think hard.', '뭘 하면 편해져? 깊이 생각 안 해도 돼~', [
      ['I want to talk little bit.', 'I want to talk a little bit.', '조금 이야기하고 싶어.', 'a little bit은 한 덩어리예요. a를 빼면 "거의 없는" 느낌이 돼요.', 'I would like to talk for a little while.', "Let's chat for a bit.", 'Sure. I have all the time in the world.', '그럼. 난 시간이 아주 많아.', [it('a little bit', '조금', 'expression', 'neutral', "I'm a little bit nervous.", '')]],
      ['I want to rest at home.', '', '집에서 쉬고 싶어.', '자연스러워요. 원하는 것을 want to로 분명하게 말했어요.', 'I would like to rest at home.', 'I just wanna stay in.', 'Good idea. Home is cozy.', '좋은 생각이야. 집은 아늑해.', [it('cozy', '아늑한', 'word', 'neutral', 'This room is so cozy.', '')]]]],
    ['You did well today. That is enough.', '오늘 잘했어. 그걸로 충분해~', [
      ['I listen music in my bed.', 'I listen to music in bed.', '침대에서 음악을 들어.', 'listen 뒤에는 to가 꼭 붙어요. 누워 있을 땐 my 없이 in bed라고 해요.', 'I enjoy listening to music in bed.', 'I just lie in bed with some music on.', 'That sounds lovely. Sweet dreams later.', '참 좋다. 이따 좋은 꿈 꿔.', [it('listen to', '~을 듣다', 'phrasal', 'neutral', 'I listen to podcasts.', '')]],
      ['I walk with my dog every evening.', 'I walk my dog every evening.', '매일 저녁 개를 산책시켜.', '반려견 산책은 with 없이 walk my dog라고 해요.', 'I take my dog for a walk every evening.', 'I walk my dog every night.', 'Lucky dog. Fresh air helps.', '강아지 좋겠다. 맑은 공기는 도움이 돼.', [it('fresh air', '맑은 공기', 'word', 'neutral', "Let's get some fresh air.", '')]]]]
  ],
  zap: [
    ['You free this weekend or what?', '이번 주말 한가해, 어때?', [
      ['Nothing special. Just work and home.', 'Not much. Just work and home.', '별거 없어. 일하고 집이지 뭐.', '근황을 물으면 Nothing special보다 Not much가 제일 흔한 대답이에요.', 'Nothing in particular, just the usual routine.', 'Not much, same old.', 'Same old, same old. I feel you.', '늘 똑같지 뭐. 공감해.', [it('same old', '늘 똑같지 뭐', 'expression', 'slang', "What's up? Same old.", '근황을 가볍게 넘길 때 써요.'), it('I feel you', '그 마음 알아', 'expression', 'slang', 'Mondays, right? I feel you.', '')]],
      ['I am watching a drama. It is very fun.', "I've been watching this show. It's so good.", '요즘 어떤 드라마 보는데 진짜 재밌어.', '요즘 계속하는 일은 have been -ing로, TV 드라마는 보통 show라고 해요.', 'I have been watching a very enjoyable series.', "I've been binging this show. It slaps.", 'Ooh, no spoilers! I might binge it too.', '오, 스포 금지! 나도 정주행할지도.', [it('binge', '몰아 보다, 정주행하다', 'word', 'casual', 'I binged the whole season.', '')]]]],
    ['Real question. What are we eating?', '진짜 중요한 질문. 우리 뭐 먹어?', [
      ['Yes, I have a time this weekend.', "Yeah, I'm free this weekend.", '응, 이번 주말 한가해.', 'have a time은 다른 뜻이 돼요. 시간이 있다고 할 땐 I\'m free가 가장 편해요.', 'Yes, I am available this weekend.', "Yeah, I'm down!", "Bet. Let's hang out!", '콜. 같이 놀자!', [it('bet', '콜, 알겠어', 'expression', 'slang', 'Meet at six? Bet.', '친구 사이 문자에서만 써요.'), it('hang out', '어울려 놀다', 'phrasal', 'casual', "Let's hang out soon.", '')]],
      ['Sorry, I have an appointment with my friend.', 'Sorry, I have plans with a friend.', '미안, 친구랑 약속 있어.', 'appointment는 병원이나 업무 예약이에요. 친구와의 약속은 plans라고 해요.', 'I am sorry, but I already have plans.', "Can't, got plans. Rain check?", 'All good, rain check then!', '괜찮아, 그럼 다음에!', [it('rain check', '다음 기회로 미루기', 'idiom', 'casual', 'Can I take a rain check?', '비로 취소된 경기의 재입장권에서 온 말이에요.')]]]],
    ['Look at you, talking like a local.', '이야, 현지인 다 됐네.', [
      ['Pizza is good. I like it so much.', "Pizza sounds good. I'm a big fan.", '피자 좋지. 나 완전 좋아해.', '제안에 답할 땐 sounds good이 딱이에요.', 'Pizza would be lovely.', "Pizza. Always. I'm obsessed.", 'Pizza it is. No cap, best choice.', '피자로 결정. 진심 최고의 선택.', [it('no cap', '진심으로, 거짓말 아니고', 'expression', 'slang', "That's the best burger, no cap.", '')]],
      ['Anything is okay to me.', "I'm good with anything.", '난 아무거나 괜찮아.', 'okay to me보다 I\'m good with anything이 편하고 자연스러워요.', 'I am happy with whatever you prefer.', "I'm easy, you pick.", 'Easygoing, I like it!', '성격 좋네, 맘에 들어!', [it("I'm easy", '난 다 좋아', 'expression', 'casual', "Tacos or pizza? I'm easy.", '음식이나 일정을 고를 때만 써요.')]]]]
  ],
  earl: [
    ['May I ask what you are working on?', '어떤 일을 하고 계신지 여쭤봐도 될까요?', [
      ['It was so busy week.', "It's been a very busy week.", '아주 바쁜 한 주였어요.', '아직 끝나지 않은 한 주라 It\'s been을 쓰고, 명사 앞에는 a very busy를 써요.', 'It has been quite a busy week, thank you for asking.', "It's been hectic.", 'I see. I hope things settle down soon.', '그렇군요. 곧 여유로워지시길 바랍니다.', [it('settle down', '진정되다, 안정되다', 'phrasal', 'neutral', 'Things will settle down next month.', '')]],
      ['It has been good, thank you. How about you?', '', '잘 지냈어요, 감사합니다. 어떠셨어요?', '감사 인사와 되묻는 질문까지, 비즈니스 스몰토크의 정석이에요.', 'It has been going well, thank you. How about yourself?', 'Pretty good! You?', 'Very well, thank you. How kind of you to ask.', '아주 좋습니다. 물어봐 주셔서 감사해요.', [it('How kind of you', '정말 친절하시네요', 'expression', 'polite', 'How kind of you to help.', '')]]]],
    ['Could you tell me when you expect to finish?', '언제쯤 마무리될지 알려주시겠어요?', [
      ['I am making a presentation document.', "I'm putting together a presentation.", '발표 자료를 만들고 있어요.', '자료를 모아 만들 땐 put together를 써요. presentation에 이미 자료라는 뜻이 있어요.', 'I am currently preparing a presentation.', 'Just throwing together some slides.', 'Splendid. Do let me know if I can help.', '훌륭합니다. 도울 일이 있으면 알려주세요.', [it('put together', '준비하다, 모아서 만들다', 'phrasal', 'neutral', 'I put together a report.', '')]],
      ['I am preparing for a job interview.', '', '면접을 준비하고 있어요.', '정확해요. prepare for를 잘 썼어요.', 'I am currently preparing for a job interview.', "I've got an interview coming up.", 'How exciting. I will keep my fingers crossed.', '설레는 일이네요. 행운을 빌게요.', [it('keep my fingers crossed', '행운을 빌다', 'idiom', 'neutral', "I'll keep my fingers crossed for you.", '')]]]],
    ['It was a pleasure speaking with you.', '말씀 나눌 수 있어 즐거웠습니다.', [
      ['I will finish until Friday.', "I'll finish it by Friday.", '금요일까지 끝낼게요.', '마감은 by, 그때까지 계속되는 일은 until이에요. 업무에서 정말 자주 헷갈려요.', 'I expect to have it completed by Friday.', "I'll be done by Friday.", 'By Friday. Thank you for keeping me in the loop.', '금요일까지군요. 상황을 알려주셔서 감사합니다.', [it('keep someone in the loop', '진행 상황을 계속 알려주다', 'idiom', 'neutral', 'Please keep me in the loop.', '업무 메일에서 자주 써요.')]],
      ['I am not sure. I will tell you later.', "I'm not sure yet, but I'll let you know.", '아직 확실하지 않지만 알려드릴게요.', 'I will tell you later는 미루는 말로 들릴 수 있어요. let you know가 부드러워요.', "I'm not certain yet, but I will keep you updated.", "Not sure yet. I'll keep you posted.", 'Of course. Please take your time.', '물론입니다. 천천히 하세요.', [it('take your time', '천천히 하세요', 'expression', 'polite', 'Take your time. There is no rush.', '')]]]]
  ],
  momo: [
    ['And how did our hero feel?', '그래서 우리 주인공은 기분이 어땠을까?', [
      ['I met my old friend by accident.', 'I ran into an old friend.', '옛 친구를 우연히 만났어.', '우연히 마주친 건 run into 하나로 말할 수 있어요.', 'I happened to meet an old friend.', 'Bumped into an old friend!', 'Small world. And so two old friends met again, under the same sky…', '세상 참 좁아. 그렇게 두 옛 친구는 같은 하늘 아래 다시 만났는데…', [it('Small world', '세상 참 좁다', 'idiom', 'casual', 'You know Sam too? Small world!', '')]],
      ['I was lost in a new neighborhood.', 'I got lost in a new neighborhood.', '낯선 동네에서 길을 잃었어.', '길을 잃게 된 순간을 말할 땐 got lost가 생생해요.', 'I lost my way in an unfamiliar neighborhood.', 'I got so lost in this new area.', 'Sometimes a wrong turn is a blessing in disguise.', '가끔은 잘못 든 길이 뜻밖의 행운이지.', [it('a blessing in disguise', '뜻밖의 행운', 'idiom', 'neutral', 'Losing that job was a blessing in disguise.', '축복이 변장하고 온 모습이에요.')]]]],
    ['Every story needs a title. What is yours?', '이야기엔 제목이 필요해. 네 이야기의 제목은?', [
      ['I was very surprised and happy.', 'I was so surprised, but in a good way.', '정말 놀랐는데, 좋은 쪽으로.', 'in a good way를 붙이면 어떤 놀라움인지 한 번에 전해져요.', 'It was a truly pleasant surprise.', 'I was shook, but happy!', 'Your heart must have skipped a beat. I can almost hear it.', '심장이 두근했겠다. 그 소리가 들리는 것 같아.', [it('skip a beat', '심장이 철렁하다, 두근하다', 'idiom', 'neutral', 'My heart skipped a beat.', '')]],
      ['I had butterflies in my stomach.', '', '가슴이 두근두근했어.', '관용어구를 딱 맞게 썼어요. 뱃속에 나비가 나는 듯한 설렘이에요.', 'I felt rather nervous and excited.', 'I had major butterflies.', 'Butterflies! They always arrive just before something good.', '나비라니! 좋은 일 바로 전에 꼭 찾아오지.', [it('butterflies in my stomach', '긴장되고 설레는 마음', 'idiom', 'neutral', 'I had butterflies in my stomach before the show.', '')]]]],
    ['I will save this one like my last candy. The end… for now.', '이건 마지막 사탕처럼 아껴둘게. 끝… 아직은.', [
      ['The title is "Lucky Day".', "I'd call it \"Lucky Day.\"", '"운수 좋은 날"이라고 부를래.', 'would를 넣으면 상상해서 말하는 느낌이 살아요.', 'I would title it "Lucky Day."', '"Lucky Day," for sure.', 'Lovely. Every cloud has a silver lining.', '멋지다. 먹구름에도 은빛 테두리가 있지.', [it('every cloud has a silver lining', '나쁜 일에도 좋은 면이 있다', 'idiom', 'neutral', "Don't worry. Every cloud has a silver lining.", '')]],
      ['I cannot think a good title.', "I can't think of a good title.", '좋은 제목이 안 떠올라.', '떠올린다고 할 땐 think of예요. of를 꼭 챙겨주세요.', "I'm afraid I can't think of a suitable title.", 'Ugh, my mind is blank.', "That's fine. Let's leave it a mystery.", '괜찮아. 비밀로 남겨두자.', [it('think of', '떠올리다', 'phrasal', 'neutral', "I can't think of his name.", '')]]]]
  ]
};
// 틀리지는 않았지만 더 자연스러운 말이 있는 문장. 나머지는 고칠 곳이 있는 문장이다
const NICER = new Set(['I ate delicious ramen with my friend.', 'I finished my homework, so I was free.', 'I want to celebrate a small thing, like waking up early.', 'I am tired because I worked many hours.', 'I walk with my dog every evening.', 'Nothing special. Just work and home.', 'I am watching a drama. It is very fun.', 'Pizza is good. I like it so much.', 'I am making a presentation document.', 'I am not sure. I will tell you later.', 'I met my old friend by accident.', 'I was lost in a new neighborhood.', 'I was very surprised and happy.', 'The title is "Lucky Day".']);

// 그 선택지를 말한 것이 맞는지 가르는 낱말. 이게 없으면 비슷해 보여도 다른 말이다 (라면과 피자, 금요일과 월요일)
const DEMO_KEY = {
  pico: [[/\bramen\b/, /\b(homework|assignments?)\b/], [/\b(ten|10) years|go way back/, /\b(alone|on my own|by myself|just me)\b/], [/\bbirthday\b/, /\b(little|small)\b|waking up early|getting up early/]],
  puff: [[/^(?=.*\b(tired|beat|exhausted)\b).*\bwork/, /\b(good|great|well|fine)\b/], [/\b(talk|chat)\b/, /^(?=.*\bhome\b).*\b(rest|relax|stay)\b|\bstay in\b/], [/\bmusic\b/, /^(?=.*\bdog\b).*\bwalk/]],
  zap: [[/\b(nothing|not much|same old|usual)\b/, /\b(drama|show|series)\b/], [/\b(free|time|available|down)\b/, /\b(appointment|plans?)\b/], [/\bpizza\b/, /\b(anything|whatever|you pick)\b/]],
  earl: [[/\b(busy|hectic)\b/, /\b(good|well|great)\b/], [/\b(presentation|slides)\b/, /\binterview\b/], [/\bfriday\b/, /\bnot (sure|certain)\b/]],
  momo: [[/\bfriend\b/, /\blost\b/], [/\b(surprised?|shook)\b/, /\b(butterfl|nervous)/], [/\blucky day\b/, /\b(can't|cannot|blank)\b/]]
};
// 말문 열기에 보여줄 앞말의 낱말 수. DEMO_TALK와 같은 차례
const DEMO_HEAD = { pico: [[3, 3], [4, 4], [3, 4]], puff: [[3, 2], [4, 4], [3, 3]], zap: [[3, 3], [3, 3], [2, 3]], earl: [[3, 4], [3, 4], [3, 5]], momo: [[3, 3], [3, 3], [3, 4]] };
