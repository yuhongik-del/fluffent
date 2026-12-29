// 자유 대화: AI 없이도 어떤 영어에든 친구가 자기 성격대로 대답한다. 뜻을 이해하는 것이 아니라 기분과 이야깃거리가 되는 낱말을 찾는다
// 반응 = [영어, 해석, 담을 표현, 표현의 뜻]. 담을 표현은 늘 대답 안에 들어 있다
const Free = (() => {
  const SAY = {
    pico: {
      bad: [['Oh no, that sounds rough!', '어떡해, 힘들었겠다!', 'that sounds rough', '힘들었겠다'], ["Aw, I'm sorry to hear that!", '에고, 그 말 들으니 속상해!', "I'm sorry to hear that", '안타까워요, 속상하네요'], ["Ugh, that's no fun at all!", '으, 진짜 별로다!', 'no fun', '재미없는, 괴로운']],
      good: [['Yay, good for you!', '야호, 잘됐다!', 'good for you', '잘됐다'], ['Ooh, you made my day!', '오, 네 덕분에 나까지 신나!', 'make my day', '하루를 기분 좋게 만들다'], ["Wow, I'm so happy for you!", '와, 내가 다 기뻐!', 'happy for you', '네 일로 기쁜']],
      so: [['Ooh, tell me more!', '오, 더 얘기해줘!', 'tell me more', '더 얘기해줘'], ["Wait, really? I'm all ears!", '잠깐, 정말? 귀 쫑긋했어!', 'all ears', '귀 기울여 듣는'], ["Oh, now I'm curious!", '아, 이제 궁금해졌어!', 'curious', '궁금한']],
      sad: [["Oh, I'm so sorry. I'm staying right here with you.", '아, 정말 마음 아프다. 나 여기 같이 있을게.', 'right here with you', '바로 여기 네 곁에']],
      ask: [['How did you feel about it?', '그때 기분이 어땠어?'], ['What happened next?', '그다음엔 어떻게 됐어?'], ['Who would you tell first?', '누구한테 제일 먼저 말할 거야?'], ['What are you doing this weekend?', '이번 주말엔 뭐 해?']],
      me: ["Me? I'm great! I asked questions all day.", '나? 완전 좋아! 하루 종일 질문했거든.'], like: ['Do I? Of course! I like almost everything!', '나? 당연하지! 난 거의 다 좋아해!'], help: ["Sure! Let's do it together!", '그럼! 같이 해보자!'], unk: ["Ooh, good question! I don't know that one!", '오, 좋은 질문! 그건 나도 모르겠어!']
    },
    puff: {
      bad: [["Mm, that's a lot. Take it easy.", '음, 벅찼겠다. 쉬엄쉬엄해.', 'take it easy', '무리하지 마, 편히 쉬어'], ['Oh... hang in there.', '아... 조금만 힘내.', 'hang in there', '조금만 버텨, 힘내'], ["That's tough. I'm here for you.", '힘들겠다. 내가 곁에 있을게.', "I'm here for you", '내가 곁에 있을게']],
      good: [['Mm, nice. That warms my heart.', '음, 좋다. 마음이 따뜻해져.', 'warm my heart', '마음을 따뜻하게 하다'], ['Oh, lovely. Enjoy the moment.', '아, 참 좋다. 이 순간을 누려.', 'enjoy the moment', '이 순간을 즐기다'], ["I'm glad. You deserve it.", '다행이야. 넌 그럴 자격 있어.', 'you deserve it', '넌 그럴 자격이 있어']],
      so: [['Mm, I see. Take your time.', '음, 그렇구나. 천천히 해.', 'take your time', '천천히 해'], ["Oh, okay. I'm listening.", '아, 응. 듣고 있어.', "I'm listening", '듣고 있어'], ['Mm-hm. No rush.', '으응. 서두르지 않아도 돼.', 'no rush', '급할 것 없어']],
      sad: [["I'm so sorry. We can just sit together for a while.", '정말 마음 아프다. 잠깐 그냥 같이 앉아 있자.', 'for a while', '잠깐, 한동안']],
      ask: [['How do you feel now?', '지금은 기분이 어때?'], ['What made you smile this week?', '이번 주에 널 웃게 한 건 뭐야?'], ['What sounds nice right now?', '지금 뭘 하면 좋을 것 같아?'], ['Do you like mornings or nights?', '아침이 좋아, 밤이 좋아?']],
      me: ["Me? I'm fine. I just float around.", '나? 난 괜찮아. 그냥 둥둥 떠다녀.'], like: ['Mm, I think so. Slowly, though.', '음, 그런 것 같아. 천천히지만.'], help: ['Of course. One small step at a time.', '그럼. 한 번에 조금씩 하자.'], unk: ["Hmm, I'm not sure. That's okay too.", '음, 잘 모르겠어. 그래도 괜찮아.']
    },
    zap: {
      bad: [['Oof, that sucks.', '으, 진짜 별로다.', 'that sucks', '진짜 별로다, 짜증 나겠다'], ["Nah, that's not cool.", '아니, 그건 좀 아니지.', 'not cool', '너무하네, 별로야'], ['Dang, I feel you.', '와, 그 마음 알아.', 'I feel you', '그 마음 알아']],
      good: [["Let's go! Love that for you.", '좋았어! 잘됐다.', 'love that for you', '너한테 잘된 일이다'], ["Yo, that's fire!", '야, 끝내준다!', "that's fire", '끝내준다'], ['Okay, I see you!', '오, 좀 하는데!', 'I see you', '오, 좀 하는데']],
      so: [['Gotcha.', '알겠어.', 'gotcha', '알겠어'], ['No way, for real?', '말도 안 돼, 진짜?', 'for real', '진짜로'], ['Fair enough.', '그럴 만하네.', 'fair enough', '그럴 만하네, 인정']],
      sad: [["Man, I'm really sorry. That's heavy.", '야, 정말 마음이 안 좋다. 많이 무겁겠다.', "that's heavy", '마음이 무거운 일이다']],
      ask: [["So what's next?", '그래서 다음은 뭐야?'], ["How'd that feel, one to ten?", '기분은 1에서 10 중에 몇이야?'], ['What are you up to later?', '이따 뭐 해?'], ['Coffee or tea? Quick.', '커피야 차야? 빨리.']],
      me: ['Me? Just chilling. Shining a bit.', '나? 그냥 쉬는 중. 살짝 빛나면서.'], like: ['Oh, for sure.', '아, 당연하지.'], help: ["Yeah, I got you. Let's go.", '그럼, 나만 믿어. 가보자.'], unk: ['No clue, honestly.', '솔직히 전혀 모르겠어.']
    },
    earl: {
      bad: [['I am sorry to hear that. That must be difficult.', '안타깝습니다. 힘드시겠어요.', 'that must be difficult', '힘드시겠어요'], ['I understand. Please do not be too hard on yourself.', '이해합니다. 너무 자책하지는 마세요.', 'be hard on yourself', '스스로를 몰아세우다'], ['I see. That does sound challenging.', '그렇군요. 쉽지 않은 일이겠습니다.', 'challenging', '쉽지 않은, 까다로운']],
      good: [['How wonderful. I am delighted to hear it.', '정말 좋군요. 그 말씀을 들으니 기쁩니다.', 'I am delighted to hear it', '그 말씀을 들으니 기쁩니다'], ['Splendid. That is good to hear.', '훌륭합니다. 반가운 말씀이네요.', 'good to hear', '반가운 말이네요'], ['That is excellent news.', '아주 좋은 소식이군요.', 'excellent news', '아주 좋은 소식']],
      so: [['How interesting. Please go on.', '흥미롭군요. 계속 말씀해 주세요.', 'please go on', '계속 말씀해 주세요'], ['I see. Thank you for sharing that.', '그렇군요. 말씀해 주셔서 감사합니다.', 'thank you for sharing', '말씀해 주셔서 감사해요'], ['Indeed. I would love to hear more.', '그렇군요. 더 듣고 싶습니다.', 'I would love to hear more', '더 듣고 싶습니다']],
      sad: [['I am deeply sorry. Please take all the time you need.', '진심으로 마음이 아픕니다. 필요한 만큼 천천히 하세요.', 'take all the time you need', '필요한 만큼 시간을 가지세요']],
      ask: [['How do you feel about it?', '그 일에 대해 어떻게 느끼시나요?'], ['What would you like to do next?', '다음에는 무엇을 하고 싶으신가요?'], ['How do you usually spend your evenings?', '저녁은 보통 어떻게 보내시나요?'], ['Is there anything you are looking forward to?', '기대하고 계신 일이 있나요?']],
      me: ['I am very well, thank you for asking.', '아주 잘 지냅니다. 물어봐 주셔서 감사합니다.'], like: ['I do, very much.', '네, 아주 좋아합니다.'], help: ['Certainly. It would be my pleasure.', '물론입니다. 기꺼이 도와드리죠.'], unk: ['I am afraid I do not know the answer.', '아쉽지만 답을 잘 모르겠습니다.']
    },
    momo: {
      bad: [['Oh, a dark cloud in the story. It will pass.', '아, 이야기에 먹구름이 꼈네. 곧 지나갈 거야.', 'it will pass', '다 지나갈 거야'], ['Every hero has a hard chapter.', '모든 주인공에겐 힘든 장이 있지.', 'a hard chapter', '힘든 시기'], ['Poor hero. That takes courage.', '가엾은 주인공. 용기가 필요한 일이야.', 'take courage', '용기가 필요하다']],
      good: [["Now that's a story worth telling.", '그건 정말 들려줄 만한 이야기야.', 'worth telling', '들려줄 만한'], ['Oh, this page sparkles!', '아, 이 장은 반짝거려!', 'sparkle', '반짝이다'], ['What a sweet twist!', '정말 달콤한 반전이야!', 'twist', '반전']],
      so: [['Hm, the plot thickens.', '흠, 이야기가 점점 흥미로워지네.', 'the plot thickens', '이야기가 점점 흥미로워진다'], ['And so the story begins...', '그렇게 이야기가 시작되고...', 'and so', '그렇게, 그리하여'], ["I'm on the edge of my seat.", '손에 땀을 쥐고 듣는 중이야.', 'on the edge of my seat', '손에 땀을 쥐고']],
      sad: [["I'm so sorry. Some pages are heavy. We can turn this one slowly.", '정말 마음 아파. 무거운 장도 있지. 이 장은 천천히 넘기자.', 'turn the page', '넘기고 새로 시작하다']],
      ask: [['What happens in the next scene?', '다음 장면에선 무슨 일이 일어나?'], ['If this were a movie, what would the title be?', '이게 영화라면 제목은 뭘까?'], ['Who is the hero today?', '오늘의 주인공은 누구야?'], ['What would you whisper to your future self?', '미래의 너에게 뭐라고 속삭일래?']],
      me: ['Me? I was collecting stories in my candy jar.', '나? 사탕 병에 이야기를 모으고 있었어.'], like: ['I do. I keep it in my candy jar.', '응. 내 사탕 병에 넣어뒀지.'], help: ["Of course. Every hero needs a helper.", '물론이지. 주인공에겐 조력자가 필요하거든.'], unk: ['That is a mystery, even to me.', '그건 나한테도 수수께끼야.']
    }
  };
  // 이야깃거리 = [찾는 낱말, 친구별 질문, 말문 열기 둘]. 위에 있는 것부터 본다
  const TOPIC = {
    interview: [/\binterviews?\b/, { pico: ['What will they ask you first?', '제일 먼저 뭘 물어볼까?'], puff: ['What worries you the most? Just one thing.', '뭐가 제일 걱정돼? 딱 하나만.'], zap: ["What's the job? You ready?", '무슨 자리야? 준비됐어?'], earl: ['Which question would you like to practise first?', '어떤 질문부터 연습해 보시겠습니까?'], momo: ['You walk in like a hero. What is your first line?', '주인공처럼 걸어 들어가. 첫 대사는?'] }, [["I'm worried about", '이게 걱정돼'], ['I want to say', '이렇게 말하고 싶어']]],
    pet: [/\b(dogs?|cats?|pupp(y|ies)|kittens?|pets?|hamsters?|rabbits?)\b/, { pico: ["What's its name? Is it fluffy?", '이름이 뭐야? 복슬복슬해?'], puff: ['Does it sleep a lot too?', '걔도 잠이 많아?'], zap: ['Cats or dogs? Pick one.', '고양이야 강아지야? 하나만 골라.'], earl: ['What is it like to live with an animal?', '동물과 함께 사는 것은 어떤가요?'], momo: ['If it could talk, what would it say?', '걔가 말을 한다면 뭐라고 할까?'] }, [['Its name is', '이름은 이거야'], ['It always', '항상 이래']]],
    food: [/\b(food|eat|ate|eating|lunch|dinner|breakfast|hungry|cook(ed|ing)?|pizza|ramen|noodles?|chicken|coffee|tea|cake|bread|rice|kimchi|restaurants?|cafes?|snacks?|delicious|tasty|beer|meal)\b/, { pico: ["What's your favorite food? Can you cook it?", '제일 좋아하는 음식이 뭐야? 만들 줄 알아?'], puff: ["What do you eat when you're tired?", '지칠 땐 뭘 먹어?'], zap: ["What's your go-to order?", '늘 시키는 메뉴가 뭐야?'], earl: ['Which dish would you recommend to a guest?', '손님에게 어떤 요리를 추천하시겠어요?'], momo: ['If your favorite food had magic, what would it do?', '좋아하는 음식에 마법이 있다면 무슨 일이 생길까?'] }, [['My favorite food is', '제일 좋아하는 음식은'], ['I usually eat', '보통 이걸 먹어']]],
    study: [/\b(study|studied|studying|exams?|tests?|homework|school|class(es)?|university|college|professor|teachers?|essay|assignments?|english|learn(ed|ing)?|grades?)\b/, { pico: ['What are you studying? Is it hard?', '뭘 공부해? 어려워?'], puff: ['Do you want to take a little break?', '조금 쉬었다 할래?'], zap: ['Are you almost done?', '거의 끝났어?'], earl: ['Which subject do you find most interesting?', '어떤 과목이 가장 흥미로우신가요?'], momo: ['What is the strangest thing you have learned?', '배운 것 중에 제일 이상한 건 뭐야?'] }, [["I'm studying", '이걸 공부해'], ["It's hard because", '이래서 어려워']]],
    work: [/\b(work(ed|ing)?|boss|jobs?|office|meetings?|cowork(er|ers)|colleagues?|company|project|presentation|deadline|clients?|overtime|part-time)\b/, { pico: ['Who do you work with? Are they fun?', '누구랑 일해? 재밌는 사람들이야?'], puff: ['Did you get a little rest after work?', '일 끝나고 조금 쉬었어?'], zap: ['Is work always like that?', '일이 늘 그런 식이야?'], earl: ['What are you working on these days?', '요즘은 어떤 일을 하고 계신가요?'], momo: ['If your office were a story, who would be the villain?', '사무실이 이야기 속이라면 악당은 누구야?'] }, [["I'm working on", '요즘 이 일을 해'], ['My boss is', '우리 상사는 이래']]],
    trip: [/\b(trips?|travel(ed|ing|led|ling)?|vacation|holidays?|airport|flight|hotel|beach|sea|jeju|busan|japan|tokyo|paris|new york|abroad|mountains?)\b/, { pico: ['Where do you want to go next?', '다음엔 어디 가고 싶어?'], puff: ['Do you like busy trips or slow ones?', '바쁜 여행이 좋아, 느긋한 여행이 좋아?'], zap: ["Best place you've ever been?", '가본 곳 중 최고는?'], earl: ['Which city made the best impression on you?', '어느 도시가 가장 인상 깊으셨나요?'], momo: ['If a door could take you anywhere, where would it open?', '어디든 가는 문이 있다면 어디로 열릴까?'] }, [['I want to go to', '여기에 가고 싶어'], ['The best place was', '최고였던 곳은']]],
    watch: [/\b(movies?|films?|dramas?|netflix|youtube|music|songs?|sing(ing)?|concerts?|art|arts|paintings?|museums?|books?|read(ing)?|novels?|webtoons?|games?|gaming)\b/, { pico: ["What's your favorite one? Why do you like it?", '제일 좋아하는 건 뭐야? 왜 좋아?'], puff: ['Do you like quiet ones or loud ones?', '잔잔한 게 좋아, 신나는 게 좋아?'], zap: ['What should I check out first?', '나 뭐부터 봐야 돼?'], earl: ['What do you enjoy most about it?', '어떤 점이 가장 좋으신가요?'], momo: ['If you could step inside it, what would you do?', '그 안으로 들어갈 수 있다면 뭘 할래?'] }, [['My favorite is', '제일 좋아하는 건'], ['I like it because', '이래서 좋아']]],
    move: [/\b(gym|run|running|ran|exercis(e|ed|ing)|workout|yoga|swim(ming)?|soccer|football|baseball|basketball|tennis|hik(e|ed|ing)|bikes?|sports?|walk(ed|ing)?|pilates)\b/, { pico: ['How often do you go? Is it fun?', '얼마나 자주 해? 재밌어?'], puff: ['Do you like slow walks too?', '천천히 걷는 것도 좋아해?'], zap: ['Are you good at it, or just vibing?', '잘하는 편이야, 그냥 즐기는 편이야?'], earl: ['How did you get started?', '어떻게 시작하게 되셨나요?'], momo: ['If you trained with a dragon, what would you learn?', '용이랑 훈련한다면 뭘 배울래?'] }, [['I usually go', '보통 이때 가'], ['I started because', '이래서 시작했어']]],
    buy: [/\b(buy|bought|shopping|money|expensive|cheap|clothes|shoes|bag|sale|paid|pay|rent|gifts?|presents?)\b/, { pico: ["What's the best thing you bought this year?", '올해 산 것 중에 제일 좋은 건 뭐야?'], puff: ['Do you like getting gifts or giving them?', '선물 받는 게 좋아, 주는 게 좋아?'], zap: ['Worth it, or nah?', '돈값 했어, 못 했어?'], earl: ['Do you plan your purchases carefully?', '물건을 살 때 꼼꼼히 계획하시나요?'], momo: ['If candy were money, what would you buy first?', '사탕이 돈이라면 뭐부터 살래?'] }, [['I bought', '이걸 샀어'], ["I'm saving for", '이걸 사려고 모아']]],
    sky: [/\b(weather|rain(s|y|ed|ing)?|snow(s|y|ed|ing)?|sunny|cloudy|hot|cold|windy|summer|winter|spring|autumn)\b/, { pico: ['Do you like sunny days or rainy days?', '맑은 날이 좋아, 비 오는 날이 좋아?'], puff: ['Does the weather change your mood?', '날씨에 따라 기분이 달라져?'], zap: ['Too hot or too cold, which is worse?', '더운 거랑 추운 거, 뭐가 더 싫어?'], earl: ['Which season do you prefer?', '어느 계절을 더 좋아하시나요?'], momo: ['If it snowed candy, what would you do?', '하늘에서 사탕 눈이 내리면 뭘 할래?'] }, [['I like', '이런 날씨가 좋아'], ['When it rains, I', '비가 오면 나는']]],
    people: [/\b(friends?|mom|mother|dad|father|sisters?|brothers?|family|parents|grandma|grandpa|grandmother|grandfather|boyfriend|girlfriend|husband|wife|roommates?|son|daughter|baby)\b/, { pico: ['What are they like? Are you close?', '어떤 사람이야? 친해?'], puff: ['Do you feel comfortable together?', '같이 있으면 편해?'], zap: ['Are you two close?', '둘이 친해?'], earl: ['What do you admire about them?', '그분의 어떤 점을 존경하시나요?'], momo: ['If they were in a story, who would they be?', '그 사람이 이야기에 나온다면 어떤 역할일까?'] }, [['They are', '이런 사람이야'], ['We usually', '우린 보통 이래']]],
    rest: [/\b(sleep|slept|sleepy|nap|tired|exhausted|rest(ed|ing)?|relax(ed|ing)?|bed|dream(ed|s)?|insomnia)\b/, { pico: ['Did you have any fun dreams lately?', '요즘 재밌는 꿈 꿨어?'], puff: ['Did you sleep okay last night?', '어젯밤엔 잘 잤어?'], zap: ["What's the plan, nap or coffee?", '계획이 뭐야, 낮잠이야 커피야?'], earl: ['How do you usually recharge?', '보통 어떻게 재충전하시나요?'], momo: ['What was your last dream about?', '마지막으로 꾼 꿈은 무슨 이야기였어?'] }, [['I slept', '잠을 이렇게 잤어'], ['I usually relax by', '보통 이렇게 쉬어']]]
  };
  const OPEN = [['I feel', '기분이 이래'], ['I want to', '이걸 하고 싶어']], SOFT = { pico: ['Do you want to talk about it?', '이야기하고 싶어?'], puff: ['Do you want to talk, or just rest?', '이야기할래, 그냥 쉴래?'], zap: ['You wanna talk about it?', '얘기하고 싶어?'], earl: ['Would you like to talk about it?', '이야기를 나누고 싶으신가요?'], momo: ['Do you want to tell me about it?', '나한테 들려줄래?'] };
  const SAD = /\b((?<!phone |battery |laptop |computer )died|(?<!phone is |battery is |laptop is |computer is )dead(?! tired)|death|passed away|funeral|cancer|(?:is|was|are|were|been|he's|she's|mom's|dad's) in (?:the )?hospital|hospitali[sz]ed|broke up|break up|divorced?|miscarriage)\b/, CARE = /\b(kill(ing)? myself|suicid(e|al)|want(ed)? to die|wanna die|hurt(ing)? myself|self[- ]?harm|end(ing)? my life|(don't|do not) want to live)\b|자살|자해|죽고\s*싶|살고\s*싶지\s*않|살기\s*싫/i;
  const BAD = /^(tired|exhausted|sad|angry|mad|upset|bored|boring|nervous|worried|anxious|stressed|stressful|hate|hated|awful|terrible|horrible|bad|worst|difficult|sick|hurt|pain|lonely|failed|fail|yelled|cry|cried|crying|scared|afraid|quit|fired|disappointed|annoyed|annoying|fight|fought|argued|unfortunately|missed|rough|tough|depressed|sorry)$/, GOOD = /^(good|great|happy|fun|amazing|awesome|nice|best|excited|enjoy|enjoyed|glad|delicious|beautiful|won|passed|finished|finally|perfect|proud|cool|wonderful|fantastic|better|lucky|relaxed|succeeded)$/;
  const low = t => ' ' + t.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z0-9' -]+/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  function mood(t) { // but 뒤의 말이 진짜 마음이다. not good, not bad처럼 뒤집힌 말도 본다
    if (SAD.test(low(t))) return 'sad'; const W = low(t.split(/\bbut\b/i).at(-1)).trim().split(' '); let n = 0;
    W.forEach((w, i) => { let v = GOOD.test(w) ? 1 : BAD.test(w) || (w === 'hard' && /^(is|was|so|very|too|really|it's|be)$/.test(W[i - 1])) ? -1 : 0; if (v && W.slice(Math.max(0, i - 3), i).some(x => /^(not|never|no|cannot)$|n't$/.test(x))) v = v > 0 ? -1 : 0; n += v; });
    return n > 0 ? 'good' : n < 0 ? 'bad' : 'so';
  }
  const topic = t => Object.keys(TOPIC).find(k => TOPIC[k][0].test(low(t)));
  const mash = t => { const W = low(t).trim().split(' ').filter(w => /[a-z]/.test(w)); return !W.length || W.filter(w => /asdf|sdfg|qwer|zxcv|hjkl|(.)\1{3}/.test(w) || /[bcdfghjklmnpqrstvwxz]{5}/.test(w) || (w.length > 3 && !/[aeiouy]/.test(w))).length > W.length / 2; };
  // 확실한 실수만 고친다. 헷갈리면 아무 말도 하지 않는다
  const PAST = { go: 'went', eat: 'ate', meet: 'met', see: 'saw', buy: 'bought', drink: 'drank', watch: 'watched', play: 'played', study: 'studied', work: 'worked', cook: 'cooked', visit: 'visited', sleep: 'slept', make: 'made', take: 'took', talk: 'talked', get: 'got' }, BASE = { went: 'go', ate: 'eat', met: 'meet', saw: 'see', had: 'have', bought: 'buy', drank: 'drink', slept: 'sleep', made: 'make', took: 'take', got: 'get', watched: 'watch', played: 'play', studied: 'study', worked: 'work', liked: 'like', did: 'do', knew: 'know', came: 'come', finished: 'finish' };
  const key = o => Object.keys(o).join('|');
  // yesterday가 있는 그 문장, 그 마디 안에서만 동사를 지난 모양으로 바꾼다. 습관이나 지금 이야기면 건드리지 않는다
  const SUBJ = new RegExp(`^((?:because |but |and |so )?(?:yesterday,? )?(?:i|we|they)) (${key(PAST)})\\b`, 'i'), KEEP = /\b(every|usually|always|often|now|today|tomorrow|these days)\b|\b(from|of|about|than|since|like|until|before) yesterday\b|yesterday's/i;
  const past = t => { const x = pastly(t); return x === t.replace(/\s+/g, ' ') ? t : x; };
  const pastly = t => t.replace(/\s+/g, ' ').split(/(?<=[.!?])\s+/).map(s => {
    if (!/\byesterday\b/i.test(s) || KEEP.test(s)) return s; const lead = /^yesterday\b/i.test(s);
    return s.split(/\s+(?=(?:because|but|and|so) (?:yesterday,? )?(?:i|we|they|he|she|it|my|the)\b)/i).map(c => {
      const x = c.match(SUBJ); if (!x) return c; const rest = c.slice(x[0].length), gap = rest.split(/\byesterday\b/i)[0];
      if (!lead && !/\byesterday\b/i.test(c) || /,/.test(gap) || /\b(i|we|they|he|she|what|that|who|which)\b/i.test(gap)) return c;
      return `${x[1]} ${PAST[x[2].toLowerCase()]}${rest}`;
    }).join(' ');
  }).join(' ');
  const RULE = [
    [/^[^]*\byesterday\b[^]*$/i, past, 'yesterday처럼 지난 일을 말할 땐 동사도 지난 모양으로 써요.'],
    [/^[^]*\b(?:i|we|they|you) has\b[^]*\byesterday\b[^]*$/i, m => KEEP.test(m) ? m : m.replace(/\b(i|we|they|you) has\b/gi, '$1 had'), 'yesterday처럼 지난 일을 말할 땐 had를 써요.'],
    [/\b(i|we|they|you) has\b/gi, '$1 have', 'I, you, we, they 뒤에는 has가 아니라 have를 써요.'],
    [/(^|[,.] |(?<!\b(?:he|she|you|i|they) )\b(?:and|but|because) )(he|she|it) have\b/gi, '$1$2 has', 'he, she, it 뒤에는 have가 아니라 has를 써요.'],
    [/(^|[,.] |(?<!\b(?:he|she|you|i|they) )\b(?:and|but|because) )(he|she|it) don't\b/gi, "$1$2 doesn't", "he, she, it 뒤에는 don't가 아니라 doesn't를 써요."],
    [new RegExp(`\\b(didn't|did not) (${key(BASE)})\\b`, 'gi'), (m, a, v) => `${a} ${BASE[v.toLowerCase()]}`, "didn't가 이미 지난 일을 뜻해서, 뒤에는 원래 모양을 써요."],
    [/\b(listen|listened|listening) (music|songs|a song)\b/gi, '$1 to $2', 'listen 뒤에는 to가 꼭 붙어요.'],
    [/\b(go|goes|went|going|come|came|get|got) to home\b/gi, '$1 home', 'home 앞에는 to를 쓰지 않아요.'],
    [/\b(go|goes|went|going) to shopping\b(?! (?:malls?|cent(?:er|re)s?|streets?|districts?|areas?))/gi, '$1 shopping', '쇼핑하러 간다고 할 땐 to 없이 go shopping이에요.'],
    [/\b(discuss|discussed) about\b/gi, '$1', 'discuss에는 이미 “~에 대해”가 들어 있어서 about이 필요 없어요.'],
    [/\bi(?: am|'m) agree\b/gi, 'I agree', 'agree는 그 자체로 “동의하다”라서 am이 필요 없어요.'],
    [/\b(interested|interesting) (?:about|at)\b(?=.)|\b(am|was|'m) interesting in\b/gi, (m, a, b) => b ? `${b} interested in` : a.toLowerCase() === 'interested' ? 'interested in' : m, '관심이 있다고 할 땐 interested in이에요.'],
    [/\bmore better\b/gi, 'better', 'better에 이미 “더”가 들어 있어요.'],
    [/\bi very (like|love|want|enjoy)\b/gi, 'I really $1', '동사 앞에는 very 대신 really를 써요.'],
    [/(^|[.!?,] |\b(?:because|and|but|so|think) )((?:many|some|most|other|these|those|korean|young) )?people is\b/gi, '$1$2people are', 'people은 여러 명이라 are를 써요.'],
    [/\bdepends? of\b/gi, m => m.replace(/of$/i, 'on'), 'depend 뒤에는 on이 와요.'],
    [/\b(informations|advices|homeworks|furnitures)\b/gi, m => m.slice(0, -1), '셀 수 없는 말이라 s를 붙이지 않아요.']
  ];
  function fix(t) {
    t = t.trim().replace(/[’]/g, "'"); let out = t, whyKo = ''; for (const [re, to, w] of RULE) { const x = out.replace(re, to); if (x !== out) { out = x; whyKo ||= w; } }
    if (!whyKo) return null; out = out.replace(/\bi\b/g, 'I'); return { good: false, fix: true, better: out[0].toUpperCase() + out.slice(1), why: whyKo };
  }
  const small = v => [...v.ask.slice(3), ...v.ask.slice(0, 3)];
  const pick = (list, seen, n) => list.find(x => !seen.some(s => s.includes(x[0]))) || list[n % list.length];
  function reply(id, name, t, log) {
    const v = SAY[id], seen = log.filter(m => m.r === 'b').slice(-8).map(m => m.t), n = log.length, k = topic(t), l = low(t), coach = fix(t), done = (a, q, st, item) => ({ r: q ? a[0] + ' ' + q[0] : a[0], ko: q ? a[1] + ' ' + q[1] : a[1], items: item ? [{ en: item[2], ko: item[3], kind: 'expression', tone: id === 'zap' ? 'casual' : id === 'earl' ? 'polite' : 'neutral', ex: item[0] }] : [], starts: st.map(x => ({ en: x[0], ko: x[1] })), coach });
    if (/^ (thanks|thank you|thx|ok thanks|okay thanks)\b/.test(l) && l.length < 34) return done({ pico: ['Anytime! That was fun!', '언제든지! 재밌었어!'], puff: ['Mm, thank you too.', '음, 나도 고마워.'], zap: ['Anytime.', '언제든.'], earl: ['It was my pleasure.', '제가 더 즐거웠습니다.'], momo: ['Thank you for the story.', '이야기 고마워.'] }[id], pick(small(v), seen, 0), OPEN);
    if (/^ (bye|goodbye|good night|see you|gotta go|i have to go|i should go)\b/.test(l) && l.length < 34) return done({ pico: ['Bye! Come back soon, okay?', '안녕! 금방 또 와, 알겠지?'], puff: ['Good night. Rest well.', '잘 자. 푹 쉬어.'], zap: ['Later!', '나중에 봐!'], earl: ['Goodbye. I look forward to our next talk.', '안녕히 가세요. 다음 대화를 기다리겠습니다.'], momo: ['To be continued...', '다음 이야기에서 계속...'] }[id], null, []);
    if (/^ (hi|hello|hey|yo|good morning)( [a-z]+)? $/.test(l)) return done({ pico: ["Hi hi! I'm so glad you're here!", '안녕 안녕! 와줘서 너무 좋아!'], puff: ['Hi. Nice and slow today.', '안녕. 오늘은 느긋하게.'], zap: ["Yo, what's good?", '야, 별일 없지?'], earl: ['Good day to you.', '좋은 하루입니다.'], momo: ['Hello, storyteller.', '안녕, 이야기꾼.'] }[id], pick(small(v), seen, 0), OPEN);
    const T = k && TOPIC[k], q0 = (T && T[1][id]) || null, q = q0 && !seen.some(s => s.includes(q0[0])) ? q0 : pick(v.ask, seen, n), st = q === q0 ? T[2] : OPEN;
    if (/\?\s*$/.test(t) || /^ (do|does|did|what|what's|why|how|who|when|where|which|can|could|will|would|are|is) /.test(l)) {
      if (/ (ai|human|real person|a robot|a bot|chatgpt|a person) /.test(l) && / (you|u) /.test(l)) return done(["I'm not a person, and I'm not using AI right now. I choose from lines I already know.", '나는 사람이 아니고, 지금은 AI도 쓰지 않아요. 알고 있는 말 중에서 골라 대답해요.'], q, st);
      if (/ (your name|who are you) /.test(l)) return done([`I'm ${name}!`, `나는 ${name}!`], q, st);
      if (/ (help|teach|practice|practise) /.test(l)) return done(v.help, q, st);
      if (/ (how are you|how about you|what about you|and you|how's it going|what are you doing) /.test(l)) return done(v.me, q === q0 ? q : pick(small(v), seen, 0), st);
      if (/ do you (like|love|enjoy) /.test(l)) return done(v.like, q === q0 ? q : pick(small(v), seen, 0), st);
      return done(v.unk, k ? q : ['What do you think?', id === 'earl' ? '어떻게 생각하시나요?' : '넌 어떻게 생각해?'], k ? st : [['I think', '내 생각은 이래'], ["I'm not sure, but", '잘 모르지만']]);
    }
    const m = mood(t), a = pick(v[m], seen, n); return m === 'sad' || (m === 'bad' && !k && !seen.some(s => s.includes(SOFT[id][0]))) ? done(a, SOFT[id], m === 'sad' ? [['I feel', '마음이 이래'], ['I miss', '이게 그리워']] : [['It started when', '이렇게 시작됐어'], ["I'm okay, but", '괜찮은데, 그래도']], a) : done(a, q, st, a);
  }
  // 한국어로 쓰면 뜻이 가까운 쉬운 문장을 건넨다. 번역이 아니라 말문을 여는 것
  const KO = [[/면접/, 'I have an interview soon.'], [/회의/, 'I had a meeting today.'], [/상사|부장|팀장|사장/, 'My boss is hard to work with.'], [/퇴사|그만두/, 'I want to quit my job.'], [/야근|회사|출근|퇴근|알바/, 'I had a long day at work.'], [/시험/, 'I have an exam soon.'], [/과제|숙제/, 'I have a lot of homework.'], [/공부|학교|수업/, 'I was studying today.'], [/배고/, "I'm really hungry."], [/맛있|먹었|밥/, 'I ate something good today.'], [/피곤|힘들|지쳤|졸려|졸리/, "I'm so tired today."], [/잠|잤/, "I didn't sleep well."], [/아파|아프|감기/, "I don't feel well today."], [/긴장|떨려|불안|걱정/, "I'm a little nervous."], [/화나|화가|짜증|열받/, "I'm so annoyed right now."], [/싸웠|싸움/, 'I had a fight with a friend.'], [/외로/, 'I feel lonely these days.'], [/슬프|슬퍼|우울|속상/, 'I feel sad today.'], [/심심|지루/, "I'm bored."], [/바빠|바쁘|바빴/, "I'm really busy these days."], [/여행|휴가/, 'I want to go on a trip.'], [/영화|드라마|넷플/, 'I watched something fun.'], [/음악|노래|콘서트/, 'I love listening to music.'], [/게임/, 'I was playing games.'], [/운동|헬스|산책/, 'I want to exercise more.'], [/강아지|고양이/, 'I love cats and dogs.'], [/비가|비 와|비온/, "It's raining today."], [/춥|추워/, "It's so cold today."], [/덥|더워/, "It's so hot today."], [/친구/, 'I met a friend today.'], [/가족|엄마|아빠|부모/, 'I spent time with my family.'], [/샀|쇼핑/, 'I bought something new.'], [/행복|기뻐|기쁘|좋았|좋아|신나|재밌|재미있/, "I'm in a good mood today."], [/고마|감사/, 'Thank you so much.'], [/안녕/, "Hi! How are you?"]];
  const korean = t => /없|못 |못했|안 /.test(t) && !/못 잤|못잤/.test(t) ? null : KO.find(x => x[0].test(t))?.[1] || null;
  return { reply, korean, mash, care: t => CARE.test(t), fix, mood, topic, SAY, TOPIC };
})();
