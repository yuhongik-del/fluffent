// 공개 사이트의 한국어 도움말. AI가 아니라서 번역하는 척하지 않는다
//  exact: 모든 낱말을 알아들었을 때만 만든 영어 문장. 하나라도 모르면 null
//  near : 뜻이 가까운 문장들 [영어, 한국어 뜻]. 고르는 건 사람이 한다
//  who  : 다른 사람 이야기인데 못 알아들었을 때 건네는 첫머리
const Ko = (() => {
  const WHO = { 강아지: 'My dog', 개: 'My dog', 고양이: 'My cat', 엄마: 'My mom', 어머니: 'My mom', 아빠: 'My dad', 아버지: 'My dad', 부모님: 'My parents', 할머니: 'My grandma', 할아버지: 'My grandpa', 언니: 'My older sister', 누나: 'My older sister', 오빠: 'My older brother', 형: 'My older brother', 여동생: 'My younger sister', 남동생: 'My younger brother', 친구: 'My friend', 남자친구: 'My boyfriend', 남친: 'My boyfriend', 여자친구: 'My girlfriend', 여친: 'My girlfriend', 상사: 'My boss', 팀장님: 'My boss', 부장님: 'My boss', 사장님: 'My boss', 선생님: 'My teacher', 교수님: 'My professor', 룸메이트: 'My roommate' };
  const WHEN = { 오늘: ['today', 0], 어제: ['yesterday', -1], 어젯밤: ['last night', -1], 어젯밤에: ['last night', -1], 내일: ['tomorrow', 1], 요즘: ['these days', 0], 지금: ['right now', 0], 이번주말: ['this weekend', 0], 지난주말: ['last weekend', -1], 지난주: ['last week', -1], 다음주: ['next week', 1], 오늘아침: ['this morning', -1], 오늘밤: ['tonight', 0] };
  const VERY = { 너무: 'so', 진짜: 'really', 정말: 'really', 완전: 'really', 아주: 'very', 엄청: 'really', 매우: 'very', 많이: 'very', 조금: 'a little', 좀: 'a little' };
  const J = '(?:이|가|을|를|은|는|에|에서|으로|로)?', END = '(?:어|어요|다|습니다|네|네요|지|지요|죠|음)?', fill = s => s.replace(/~/g, J);
  // 상태: [영어, 지금 말꼴, 지난 말꼴]
  const BE = [['sick', '아파|아프다|아프네|아픕니다', '아팠'], ['tired', '피곤해|피곤하다|피곤하네|피곤합니다|지쳤어|지쳤다', '피곤했'], ['sleepy', '졸려|졸리다|졸리네|졸립다', '졸렸'], ['hungry', '배~고파|배~고프다|배~고프네|배~고픕니다', '배~고팠'], ['full', '배~불러|배~부르다|배~부르네', '배~불렀'], ['busy', '바빠|바쁘다|바쁘네|바쁩니다', '바빴'], ['sad', '슬퍼|슬프다|슬프네|슬픕니다', '슬펐'], ['happy', '행복해|행복하다|행복하네|행복합니다|기뻐|기쁘다|기쁘네', '행복했|기뻤'], ['bored', '심심해|심심하다|심심하네', '심심했'], ['lonely', '외로워|외롭다|외롭네', '외로웠'], ['nervous', '긴장돼|긴장된다|긴장되네|떨려|떨린다', '긴장됐|긴장했|떨렸'], ['angry', '화~나|화~났어|화~났다|화~난다', '화~났었'], ['annoyed', '짜증나|짜증난다|짜증나네', '짜증났'], ['excited', '신나|신난다|신나네', '신났'], ['upset', '속상해|속상하다|속상하네', '속상했'], ['okay', '괜찮아|괜찮다|괜찮네|괜찮습니다', '괜찮았'], ['in a good mood', '기분~좋아|기분~좋다|기분~좋네', '기분~좋았'], ['cute', '귀여워|귀엽다|귀엽네', '귀여웠', 1], ['kind', '착해|착하다|친절해|친절하다', '착했|친절했', 1], ['worried', '걱정돼|걱정된다|걱정되네|걱정이야|걱정이에요', '걱정됐|걱정했', -1], ['scared', '무서워|무섭다', '무서웠', -1]];
  // 가진 것: [낱말, 있다, 없다의 목적어, 많다]
  const HAVE = [['시험', 'an exam', 'any exams', 'a lot of exams'], ['면접', 'an interview', 'any interviews', 'a lot of interviews'], ['회의', 'a meeting', 'any meetings', 'a lot of meetings'], ['약속', 'plans', 'any plans', 'a lot of plans'], ['수업', 'class', 'class', 'a lot of classes'], ['발표', 'a presentation', 'any presentations', 'a lot of presentations'], ['과제|숙제', 'homework', 'any homework', 'a lot of homework'], ['데이트', 'a date', '', ''], ['시간', 'time', 'time', 'a lot of time'], ['돈', 'money', 'any money', 'a lot of money'], ['할일|일', '', '', 'a lot of work'], ['고민', 'something on {my} mind', '', 'a lot on {my} mind']];
  const FEEL = [['머리~', 'a headache'], ['배~', 'a stomachache'], ['목~', 'a sore throat'], ['이~|이빨~', 'a toothache']];
  // 하는 일: [원형, 지난꼴, ing, 한국어 지난꼴, -고, -야, -ㄹ, 함께할 수 있나]. 한국어가 하나뿐이면 -하다
  const DO = [
    ['study', 'studied', 'studying', '공부~', 1], ['study English', 'studied English', 'studying English', '영어공부~', 1], ['work', 'worked', 'working', '일~', 1], ['work overtime', 'worked overtime', 'working overtime', '야근~', 1], ['work out', 'worked out', 'working out', '운동~', 1], ['go for a walk', 'went for a walk', 'taking a walk', '산책~', 1], ['cook', 'cooked', 'cooking', '요리~', 1], ['play games', 'played games', 'playing games', '게임~', 1], ['go shopping', 'went shopping', 'shopping', '쇼핑~', 1], ['clean', 'cleaned', 'cleaning', '청소~', 1], ['do {my} homework', 'did {my} homework', 'doing {my} homework', '숙제~|과제~', 1], ['graduate', 'graduated', '', '졸업~'], ['quit {my} job', 'quit {my} job', '', '퇴사~'], ['pass the exam', 'passed the exam', '', '시험~합격'], ['be late', 'was late', '', '지각~'], ['give a presentation', 'gave a presentation', 'giving a presentation', '발표~', 1], ['move', 'moved', 'moving', '이사~', 1],
    ['quit {my} job', 'quit {my} job', '', '일~그만뒀|일~그만두었|회사~그만뒀', '일~그만두|회사~그만두', '일~그만둬|회사~그만둬', '일~그만둘|회사~그만둘'],
    ['pass the exam', 'passed the exam', '', '시험~붙었', '시험~붙', '시험~붙어', '시험~붙을'], ['fail the exam', 'failed the exam', '', '시험~떨어졌'], ['do badly on the exam', 'did badly on the exam', '', '시험~망쳤|시험~못봤'], ['do well on the exam', 'did well on the exam', '', '시험~잘봤', '시험~잘보', '시험~잘봐', '시험~잘볼'], ['take an exam', 'took an exam', 'taking an exam', '시험~봤', '시험~보', '시험~봐', '시험~볼'], ['have an interview', 'had an interview', '', '면접~봤', '', '면접~봐', '면접~볼'],
    ['watch a movie', 'watched a movie', 'watching a movie', '영화~봤', '영화~보', '영화~봐', '영화~볼', 1], ['watch a drama', 'watched a drama', 'watching a drama', '드라마~봤', '드라마~보', '드라마~봐', '드라마~볼', 1], ['read a book', 'read a book', 'reading a book', '책~읽었', '책~읽', '책~읽어', '책~읽을'], ['listen to music', 'listened to music', 'listening to music', '음악~들었|노래~들었', '음악~듣|노래~듣', '음악~들어', '음악~들을', 1],
    ['eat', 'ate', 'eating', '밥~먹었', '밥~먹', '밥~먹어', '밥~먹을', 1], ['go home', 'went home', 'going home', '집~갔', '집~가', '집~가', '집~갈'], ['come home', 'came home', '', '집~왔'], ['go to school', 'went to school', 'going to school', '학교~갔', '학교~가', '학교~가', '학교~갈', 1], ['go to work', 'went to work', 'going to work', '회사~갔|출근했', '회사~가', '회사~가', '회사~갈'], ['go to a cafe', 'went to a cafe', 'going to a cafe', '카페~갔', '카페~가', '카페~가', '카페~갈', 1], ['go to the hospital', 'went to the hospital', 'going to the hospital', '병원~갔', '병원~가', '병원~가', '병원~갈', 1], ['go on a trip', 'went on a trip', '', '여행~갔|여행했', '여행~가|여행하', '여행~가', '여행~갈', 1],
    ['sleep', 'slept', 'sleeping', '잤|잠~잤', '자|잠~자', '자|잠~자', '잘|잠~잘'], ['sleep well', 'slept well', '', '잘잤|잠~잘잤', '잘자'], ['oversleep', 'overslept', '', '늦잠~잤'], ['cry', 'cried', 'crying', '울었', '울', '울어', '울'], ['rest', 'rested', 'resting', '쉬었', '쉬', '쉬어', '쉴'], ['rest at home', 'rested at home', 'resting at home', '집~쉬었', '집~쉬', '집~쉬어', '집~쉴'], ['fall', 'fell', '', '넘어졌'], ['be late', 'was late', '', '늦었'], ['catch a cold', 'caught a cold', '', '감기~걸렸'], ['drink', 'drank', 'drinking', '술~마셨|술~먹었', '술~마시', '술~마셔', '술~마실', 1], ['take the day off', 'took the day off', '', '연차썼|휴가냈'],
    ['have a fight', 'had a fight', '', '싸웠', '', '', '', 2], ['break up', 'broke up', '', '헤어졌', '헤어지', '', '', 2], ['hang out', 'hung out', 'hanging out', '놀았', '놀', '놀아', '놀', 2], ['meet up', 'met up', '', '만났', '만나', '만나', '만날', 2],
    ...[['점심', 'lunch'], ['저녁', 'dinner'], ['아침', 'breakfast'], ['라면', 'ramen'], ['피자', 'pizza'], ['치킨', 'fried chicken'], ['떡볶이', 'tteokbokki'], ['김밥', 'gimbap'], ['삼겹살', 'pork belly'], ['초밥', 'sushi'], ['파스타', 'pasta'], ['햄버거', 'a burger'], ['빵', 'some bread']].map(([k, e]) => [`have ${e}`, `had ${e}`, `having ${e}`, `${k}~먹었`, `${k}~먹`, `${k}~먹어`, `${k}~먹을`, 1]), ['have coffee', 'had coffee', 'having coffee', '커피~마셨', '커피~마시', '커피~마셔', '커피~마실', 1]
  ].map(v => { if (v.length > 5 || !v[3].split('|').every(k => /~$|합격$/.test(k))) return v; const h = x => v[3].split('|').map(k => k + x).join('|'); return [v[0], v[1], v[2], h('했') + (v[3] === '발표~' || v[3] === '시험~합격' ? '' : ''), h('하'), h('해'), h('할'), v[4]]; });
  const FIX = [[/^몸(이|은)?안좋(아|아요|다|네|네요)$/, 'don’t feel well', 'doesn’t feel well'], [/^(잠(을|이)?)?(잘)?못잤(어|어요|다|습니다|네|네요)$/, 'didn’t sleep well', 'didn’t sleep well', -1], [/^(잠(이)?)안(와|와요|온다|오네|오네요)$/, 'can’t sleep', 'can’t sleep'], [/^(하나도|잘)?모르겠(어|어요|다|습니다|네|네요)$/, 'don’t know', 'doesn’t know'], [/^집에있(어|어요|다|습니다)$/, 'am at home', 'is at home']];
  const is = (re, s) => new RegExp(`^(?:${fill(re)})$`).test(s);
  function tidy(t) { return t.replace(/(이번|다음|지난)\s*(주말|주)(?:에는|에)?(?=\s|$)/g, '$1$2').replace(/오늘\s*(아침|밤)(?:에는|에)?(?=\s|$)/g, '오늘$1').replace(/어제\s*밤에?(?=\s|$)/g, '어젯밤').replace(/할\s+일/g, '할일').replace(/(남자|여자)\s*친구/g, '$1친구').replace(/[ㅋㅎㅠㅜ~.!…^,]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  // 낱말을 역할별로 나눈다
  function read(t) {
    const r = { who: null, mate: null, at: null, very: null, too: false, rest: [], mine: false };
    if (/(^|\s)전 (?:남자|여자)?(?:친구|남친|여친)/.test(tidy(t)) || /(^|\s)전 (?:남친|여친)/.test(tidy(t))) r.odd = 1; // 전 여자친구
    for (const w of tidy(t).split(' ')) {
      if (!w || /^(우리|내|제|같이|함께)$/.test(w)) { if (/^(같이|함께)$/.test(w)) r.together = 1; continue; }
      if (/^(나는|난|저는|전|내가|제가|나|저)$/.test(w)) { r.mine = true; continue; } if (/^(나도|저도)$/.test(w)) { r.mine = r.too = true; continue; }
      const day = w.replace(/(?:은|는|에)$/, ''); if (WHEN[w] || WHEN[day]) { if (r.at) r.odd = 1; r.at = WHEN[w] || WHEN[day]; continue; }
      const m = w.match(/^(.+?)(이랑|랑|하고|와|과|이|가|은|는|도|을|를)?$/), n = m && (WHO[w] ? [w] : WHO[m[1]] ? [m[1], m[2]] : null);
      if (n) { if (/랑|하고|와|과|을|를/.test(n[1] || '')) { if (r.mate) r.odd = 1; r.mate = WHO[n[0]]; r.obj = /을|를/.test(n[1]); } else { if (r.who) r.odd = 1; r.who = WHO[n[0]]; r.bare = !n[1]; r.mark = n[1]; if (n[1] === '도') r.too = true; } continue; }
      if (VERY[w]) { r.very = VERY[w]; continue; } r.rest.push(w);
    }
    return r;
  }
  function exact(t) {
    if (/[?？]/.test(t)) return null; const r = read(t); if (r.odd || !r.rest.length) return null;
    const full = r.rest.join(''), neg = r.rest.find(w => w === '안' || w === '못'), s = r.rest.filter(w => w !== '안' && w !== '못').join('');
    if (r.who && /^보고싶(어|어요|다|습니다|네|네요)$/.test(full) && !r.mine) return done('I', 'miss ' + low(r.who), 0);
    if (r.who && is('(?:걱정돼|걱정된다|걱정되네)요?', full) && r.mark !== '도' && !r.mine) return done('I', 'am worried about ' + low(r.who), 0);
    if (r.who && r.bare && !r.mate && /^(만나|만났|만날)/.test(full)) { r.mate = r.who; r.who = null; }
    if (r.who && r.mine) return null; const S = r.who || 'I', I = S === 'I', many = S === 'My parents', am = I ? 'am' : many ? 'are' : 'is', was = many ? 'were' : 'was', base = I || many; if (r.mate && !I) return null;
    const own = x => x.replace('{my}', I ? 'my' : 'their');
    function done(who, verb, tense) {
      if (r.at && (tense < 0 && r.at[1] > 0 || tense >= 0 && r.at[1] < 0 || tense === 0 && r.at[1] > 0 && !/^(have|has) /.test(verb))) return null; if (r.at && (r.too || tense < 0 && /these days|right now|tonight/.test(r.at[0]))) return null;
      let e = `${who} ${verb}`.replace(/^I am /, "I'm ").replace(/^(My .+?) is /, '$1 is ').replace(/’/g, "'"); return `${e}${r.too ? ' too' : ''}${r.at ? ' ' + r.at[0] : ''}.`;
    }
    for (const [re, a, b, tense = 0] of FIX) if (re.test(full) && !r.very && !r.mate) return done(S, a.startsWith('am ') ? am + a.slice(2) : base ? a : b, tense);
    for (const [k, e] of FEEL) for (const [now, past] of [['아파|아프다|아프네|아픕니다', '아팠']]) if (!neg && !r.very && !r.mate && !many) { if (is(`(?:${k})(?:${now})요?`, s)) return done(S, `${I ? 'have' : 'has'} ${e}`, 0); if (is(`(?:${k})(?:${past})${END}`, s)) return done(S, `had ${e}`, -1); }
    for (const [e, now, past, only] of BE) {
      const p = is(`(?:${past})${END}`, s), n = is(`(?:${now})요?`, s); if (!p && !n) continue; if (neg === '못' || r.mate || only === 1 && I || only === -1 && !I || neg && r.very || /mood/.test(e) && r.very) return null;
      return done(S, `${p ? was : am} ${neg ? 'not ' : ''}${r.very ? r.very + ' ' : ''}${e}`, p && !n ? -1 : 0);
    }
    if (!neg && !r.very && !r.mate) for (const [k, yes, no, lots] of HAVE) {
      const n = `(?:${k})${J}`, a = base ? 'have' : 'has', d = base ? "don't have" : "doesn't have"; let v = null, te = 0;
      if (is(`${n}있(?:어|어요|다|습니다|네|네요)`, s)) v = yes && `${a} ${yes}`; else if (is(`${n}없(?:어|어요|다|습니다|네|네요)`, s)) v = no && `${d} ${no}`; else if (is(`${n}많(?:아|아요|다|습니다|네|네요)`, s)) v = lots && `${a} ${lots}`;
      else if (is(`${n}있었${END}`, s)) { v = yes && `had ${yes}`; te = -1; } else if (is(`${n}없었${END}`, s)) { v = no && `didn't have ${no}`; te = -1; } else if (is(`${n}많았${END}`, s)) { v = lots && `had ${lots}`; te = -1; } if (v) return done(S, own(v), te);
    }
    if (r.very) return null;
    for (const [b0, past, ing, kp, kg, ky, kl, social] of DO) {
      let v = null, te = 0; const go = kg && `(?:${kg})고`, b1 = own(b0);
      if (kp && is(`(?:${kp})${END}`, s)) { te = -1; v = !neg ? own(past) : (neg === '못' ? "couldn't " : "didn't ") + b1; if (/^was /.test(v)) v = was + v.slice(3); }
      else if (neg) continue;
      else if (go && is(`${go}싶(?:어|어요|다|습니다|네|네요)`, s)) { if (!I) return null; v = `want to ${b1}`; te = .5; }
      else if (ky && is(`(?:${ky})야(?:돼요?|되요?|해요?|한다|된다|합니다|됩니다)`, s)) { v = `${base ? 'have' : 'has'} to ${b1}`; te = 1; }
      else if (kl && is(`(?:${kl})(?:거야|거예요|거에요|거다|겁니다|게|게요|예정이야|예정이에요)`, s)) { v = `${am} going to ${b1}`; te = 1; }
      else if (go && ing && is(`${go}있(?:어|어요|다|습니다|네|네요)`, s)) { v = `${am} ${own(ing)}`; te = 0; }
      if (!v) continue; if (r.mate && !social || r.obj && !/^meet/.test(b0) || !r.mate && /^meet|^have a fight/.test(b0) || r.together && !r.mate) return null;
      return done(S, v + (r.mate ? ' with ' + low(r.mate) : ''), te);
    }
    return null;
  }
  const low = w => w[0].toLowerCase() + w.slice(1);
  // 뜻이 가까운 문장: [찾는 말, 한국어 뜻, 영어]
  const NEAR = [
    [/면접/, '곧 면접이 있어요', 'I have an interview soon.'], [/면접/, '면접 때문에 떨려요', "I'm nervous about my interview."], [/회의/, '오늘 회의가 있었어요', 'I had a meeting today.'], [/회의/, '회의가 길었어요', 'The meeting was long.'], [/상사|부장|팀장|사장/, '상사랑 일하기 힘들어요', 'My boss is hard to work with.'], [/퇴사|그만/, '일을 그만두고 싶어요', 'I want to quit my job.'], [/야근|회사|출근|퇴근|알바|일이|일을/, '일이 많았어요', 'I had a lot of work.'], [/야근|회사|퇴근|알바/, '일하느라 긴 하루였어요', 'I had a long day at work.'],
    [/시험/, '곧 시험이 있어요', 'I have an exam soon.'], [/시험/, '시험이 어려웠어요', 'The exam was hard.'], [/과제|숙제/, '과제가 많아요', 'I have a lot of homework.'], [/공부/, '오늘 공부했어요', 'I studied today.'], [/공부/, '공부하기 싫어요', "I don't want to study.", 1], [/학교|수업/, '오늘 학교에 갔어요', 'I went to school today.'], [/영어/, '영어를 잘하고 싶어요', 'I want to be good at English.'], [/영어/, '영어로 말하기 어려워요', 'Speaking English is hard for me.'],
    [/배고|배가고/, '배고파요', "I'm hungry."], [/맛있|먹|밥|점심|저녁|맛집/, '맛있는 걸 먹었어요', 'I ate something good.'], [/맛있|먹|밥|배고/, '맛있는 걸 먹고 싶어요', 'I want to eat something good.'], [/커피|카페/, '카페에 갔어요', 'I went to a cafe.'], [/피곤|힘들|지쳤|지친/, '너무 피곤해요', "I'm so tired."], [/힘들|힘든/, '힘든 하루였어요', 'I had a hard day.'], [/졸려|졸리|잠|잤/, '잠을 잘 못 잤어요', "I didn't sleep well.", 1], [/졸려|졸리|자고/, '자고 싶어요', 'I want to sleep.'], [/쉬고|쉬는|쉬었|쉴|휴식/, '집에서 쉬고 싶어요', 'I want to rest at home.'],
    [/아파|아프|감기|아팠/, '몸이 안 좋아요', "I don't feel well.", 2], [/긴장|떨려|불안|걱정/, '조금 긴장돼요', "I'm a little nervous."], [/걱정|고민/, '걱정되는 일이 있어요', 'Something is worrying me.'], [/화나|화가|짜증|열받/, '짜증이 나요', "I'm annoyed."], [/싸웠|싸움|다퉜/, '친구랑 싸웠어요', 'I had a fight with my friend.'], [/외로/, '요즘 외로워요', 'I feel lonely these days.'], [/슬프|슬퍼|우울|속상/, '슬퍼요', 'I feel sad.'], [/심심|지루/, '심심해요', "I'm bored."], [/바빠|바쁘|바빴/, '요즘 바빠요', "I'm busy these days."],
    [/여행|휴가/, '여행 가고 싶어요', 'I want to go on a trip.'], [/여행|휴가/, '여행을 다녀왔어요', 'I went on a trip.'], [/영화|드라마|넷플|유튜브/, '재밌는 걸 봤어요', 'I watched something fun.'], [/음악|노래|콘서트/, '음악 듣는 걸 좋아해요', 'I like listening to music.'], [/콘서트|공연/, '콘서트에 갔어요', 'I went to a concert.'], [/게임/, '게임을 했어요', 'I played games.'], [/운동|헬스/, '운동을 더 하고 싶어요', 'I want to exercise more.'], [/산책/, '산책했어요', 'I went for a walk.'], [/강아지|고양이/, '동물을 좋아해요', 'I love animals.'],
    [/비가|비와|비 와|비 오|비온/, '비가 와요', "It's raining."], [/눈이? ?(와|오|온|왔|내)/, '눈이 와요', "It's snowing."], [/춥|추워|추웠/, '오늘 추워요', "It's cold today."], [/덥|더워|더웠/, '오늘 더워요', "It's hot today."], [/날씨/, '날씨가 좋아요', 'The weather is nice.'], [/친구/, '친구를 만났어요', 'I met up with a friend.'], [/가족|엄마|아빠|부모/, '가족이랑 시간을 보냈어요', 'I spent time with my family.'], [/샀|쇼핑|사고 싶/, '새로 산 게 있어요', 'I bought something new.'], [/돈/, '돈을 모으고 있어요', "I'm saving money."],
    [/행복|기뻐|기쁘|좋았|신나|재밌|재미/, '오늘 즐거웠어요', 'I had fun today.'], [/행복|기뻐|기쁘|기분/, '기분이 좋아요', "I'm in a good mood."], [/고마|감사/, '정말 고마워요', 'Thank you so much.'], [/미안|죄송/, '미안해요', "I'm sorry."], [/안녕/, '안녕하세요, 잘 지내요?', 'Hi! How are you?'], [/생일/, '곧 제 생일이에요', 'My birthday is coming soon.'], [/모르/, '잘 모르겠어요', "I'm not sure.", 1], [/주말/, '주말에 쉬었어요', 'I rested on the weekend.'], [/사랑|좋아하는 사람|썸/, '좋아하는 사람이 있어요', 'There is someone I like.']
  ];
  const no = t => /(없|않|싫|모르|못\s?[가-힣]|(^|\s)안\s)/.test(t), ABOUT = /^(좋|싫|부럽|부러|무서|무섭|그리|그립|필요|있|없|보고)/;
  // 준비된 이야기의 선택지도 함께 견준다: more = [[한국어 뜻, 영어, 점수]]
  function find(t, more = []) {
    const en = exact(t); if (en) return { en }; const r = read(t); if (r.who && !r.bare && !ABOUT.test(r.rest.join(''))) return { who: r.who };
    const L = [...more.filter(m => no(m[0]) === no(t)).map(m => ({ ko: m[0], en: m[1] })), ...NEAR.filter(x => x[0].test(t) && (x[3] === 2 || !!x[3] === no(t))).map(x => ({ ko: x[1], en: x[2] }))];
    return { list: L.filter((x, i) => L.findIndex(y => y.en === x.en) === i).slice(0, 3) };
  }
  return { find, exact };
})();
