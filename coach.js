// 고친 까닭을 AI에게 맡기지 않고, 내가 쓴 문장과 고친 문장을 견주어 고른다. 무료 AI가 지어낸 설명은 자주 틀린다
//  why(한 말, 교정): 확실한 것만 말한다. 모르면 무엇이 무엇으로 바뀌었는지만 알린다
//  slip(한 말, 고친 말): 확실한 문법 실수가 있었나
//  ko(해석, 반말인가): 반말 친구의 해석에 섞인 존댓말과, 끝에 남은 영어 호칭을 다듬는다
const Coach = (() => {
  const set = s => new Set(s.split(' ')), HANGUL = /[가-힣ㄱ-ㅎㅏ-ㅣ]/;
  const SHORT = { "i'm": 'i am', "can't": 'can not', "won't": 'will not', "let's": 'let us', cannot: 'can not' }, TAIL = { "'re": ' are', "'ve": ' have', "'ll": ' will', "n't": ' not' };
  const IS = set('it that he she what there who where how here');
  const words = t => t.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/).map(w => w.replace(/^'+|'+$/g, '')).filter(Boolean).flatMap(w => {
    if (SHORT[w]) return SHORT[w].split(' ');
    for (const k in TAIL) if (w.endsWith(k) && w.length > k.length) return [w.slice(0, -k.length), TAIL[k].trim()];
    return w.endsWith("'s") && IS.has(w.slice(0, -2)) ? [w.slice(0, -2), 'is'] : [w];
  });
  // 동사: 원형 → [지난꼴, 과거분사]
  const IRR = {}; 'be was been|have had had|do did done|go went gone|come came come|get got gotten|make made made|take took taken|see saw seen|eat ate eaten|drink drank drunk|sleep slept slept|write wrote written|buy bought bought|think thought thought|say said said|tell told told|know knew known|give gave given|find found found|feel felt felt|leave left left|meet met met|lose lost lost|win won won|send sent sent|spend spent spent|teach taught taught|catch caught caught|bring brought brought|speak spoke spoken|break broke broken|choose chose chosen|drive drove driven|ride rode ridden|fall fell fallen|forget forgot forgotten|begin began begun|run ran run|sing sang sung|swim swam swum|sit sat sat|stand stood stood|hear heard heard|keep kept kept|wake woke woken|wear wore worn|grow grew grown|fly flew flown|pay paid paid|sell sold sold|understand understood understood|build built built|become became become|fight fought fought'.split('|').forEach(l => { const [a, b, c] = l.split(' '); IRR[a] = [b, c]; });
  const REG = set('study work play watch talk walk cook call try start finish want need like love enjoy live stay wait help use visit travel learn listen look clean open close move order plan prepare practice rest exercise hate hope agree disagree ask answer arrive cry laugh smile worry miss change decide invite join order pass believe remember turn wash shop chat post text email explain discuss happen rain snow cancel book check return share save seem sound');
  const isVerb = w => REG.has(w) || w in IRR, ed = w => /e$/.test(w) ? w + 'd' : /[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ied' : w === 'stop' || w === 'plan' || w === 'chat' || w === 'shop' ? w + w.at(-1) + 'ed' : w === 'travel' ? 'traveled' : w + 'ed';
  const past = w => IRR[w]?.[0] || (REG.has(w) ? ed(w) : ''), pp = w => IRR[w]?.[1] || (REG.has(w) ? ed(w) : ''), ALL = [...Object.keys(IRR), ...REG];
  const plus = w => /(s|sh|ch|x|o)$/.test(w) ? w + 'es' : /[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ies' : w + 's', third = w => w === 'have' ? 'has' : plus(w);
  const ings = w => [w + 'ing', w.replace(/e$/, '') + 'ing', w + w.at(-1) + 'ing'], isIng = (a, b) => ings(a).includes(b);
  const base = w => isVerb(w) ? w : ALL.find(v => past(v) === w || pp(v) === w || third(v) === w || isIng(v, w)) || '';
  const BE = set('am is are was were be been'), NOWBE = set('am is are'), WASBE = set('was were'), HAVE = set('have has had'), MODAL = set('can could will would should must may might'), ART = set('a an the');
  const PREP = set('in on at to for from with about of by into over under after before during through without since until'), ONE = set('he she it someone everyone everybody nobody'), WHOSE = set('my his her our your their the');
  const KIN = set('mom mother dad father friend sister brother boss teacher professor boyfriend girlfriend husband wife son daughter cat dog roommate grandmother grandfather');
  const DAY = set('monday tuesday wednesday thursday friday saturday sunday'), MONTH = set('january february march april may june july august september october november december'), UNIT = set('minute minutes hour hours day days week weeks month months year years'), NUM = /^(\d+|two|three|four|five|six|seven|eight|nine|ten|a|an|many|several|few)$/;
  const MANY = /^(\d+|two|three|four|five|six|seven|eight|nine|ten|many|several|few|some|these|those|both|all|of)$/, MASS = set('homework information advice furniture money equipment news luggage baggage traffic work knowledge bread rice water');
  const NEEDTO = set('want need hope plan decide wish promise learn agree forget'), NEEDING = set('enjoy finish keep mind avoid quit suggest practice'), PLACE = set('home there here abroad downtown upstairs downstairs');
  const FEEL = { bored: 'boring', excited: 'exciting', interested: 'interesting', tired: 'tiring', confused: 'confusing', surprised: 'surprising', relaxed: 'relaxing', disappointed: 'disappointing', embarrassed: 'embarrassing', annoyed: 'annoying', exhausted: 'exhausting', satisfied: 'satisfying', shocked: 'shocking', stressed: 'stressful' }, ROOT = { stress: 'stressed', bore: 'bored', excite: 'excited', interest: 'interested', tire: 'tired', confuse: 'confused', surprise: 'surprised', relax: 'relaxed', disappoint: 'disappointed', annoy: 'annoyed', shock: 'shocked' };
  // 뜻이 헷갈리는 짝: 어느 쪽으로 고쳤든 맞는 말만 적는다
  const TWO = [
    ['since', 'for', '‘since’ 뒤에는 시작한 때(since Monday), ‘for’ 뒤에는 걸린 시간(for 3 hours)이 와요.'], ['until', 'by', '‘by’는 그때까지 끝낸다는 뜻이고, ‘until’은 그때까지 쭉 계속한다는 뜻이에요.'],
    ['fun', 'funny', '‘fun’은 즐겁다는 뜻이고, ‘funny’는 웃기다는 뜻이에요.'], ['say', 'tell', '‘tell’ 뒤에는 듣는 사람이 바로 오고, ‘say’ 뒤에는 하는 말이 와요.'], ['said', 'told', '‘told’ 뒤에는 듣는 사람이 바로 오고, ‘said’ 뒤에는 하는 말이 와요.'],
    ['see', 'watch', '영화나 영상을 처음부터 끝까지 볼 때는 ‘watch’를 많이 써요.'], ['look', 'watch', '움직이는 것을 한동안 지켜볼 때는 ‘watch’를 써요.'], ['hear', 'listen', '‘hear’는 저절로 들리는 것, ‘listen’은 귀 기울여 듣는 것이에요.'],
    ['borrow', 'lend', '‘borrow’는 빌리는 쪽, ‘lend’는 빌려주는 쪽이 써요.'], ['much', 'many', '셀 수 있으면 ‘many’, 셀 수 없으면 ‘much’를 써요.'], ['good', 'well', '‘good’은 어떤 것이 좋다는 뜻이고, 동작을 잘한다고 할 때는 ‘well’을 써요.'],
    ['teach', 'learn', '‘teach’는 가르치는 것, ‘learn’은 배우는 것이에요.'], ['during', 'for', '‘for’ 뒤에는 걸린 시간(for two weeks), ‘during’ 뒤에는 무슨 때인지(during the vacation)가 와요.'], ['during', 'while', '‘while’ 뒤에는 문장이, ‘during’ 뒤에는 명사가 와요.'],
    ['before', 'ago', '지금부터 거슬러 셀 때는 ‘ago’를 써요.'], ['make', 'do', '‘make’는 없던 것을 만들 때, ‘do’는 할 일을 할 때 주로 써요. 짝이 정해진 말도 많아요.'], ['hardly', 'hard', '‘hard’는 열심히, ‘hardly’는 거의 안 한다는 뜻이에요.'], ['lately', 'late', '‘late’는 늦게, ‘lately’는 요즘이라는 뜻이에요.'],
    ['he', 'she', '남자는 ‘he’, 여자는 ‘she’로 받아요.'], ['his', 'her', '남자의 것은 ‘his’, 여자의 것은 ‘her’예요.'], ['other', 'another', '정해지지 않은 하나 더는 ‘another’, 여럿이면 ‘other’를 써요.'], ['too', 'either', '아니라는 말에 맞장구칠 때는 ‘too’ 대신 ‘either’를 써요.'],
    ['too', 'so', '‘too’는 지나쳐서 곤란하다는 느낌이에요. 그냥 강조할 때는 ‘so’나 ‘really’가 어울려요.'], ['too', 'really', '‘too’는 지나쳐서 곤란하다는 느낌이에요. 그냥 강조할 때는 ‘so’나 ‘really’가 어울려요.'], ['very', 'really', '편하게 말할 때는 ‘very’보다 ‘really’를 더 자주 써요.'], ['than', 'then', '‘than’은 견줄 때, ‘then’은 그다음이라는 뜻으로 써요.'], ['loose', 'lose', '‘lose’는 잃어버린다는 뜻이고, ‘loose’는 헐겁다는 뜻이에요.'], ['me', 'i', '동작을 하는 사람 자리에는 ‘I’, 받는 사람 자리에는 ‘me’를 써요.'], ['do', 'does', '!주어가 he, she, it처럼 한 사람이나 하나면 ‘do’ 대신 ‘does’를 써요.'], ['do', 'did', '지난 일을 묻거나 아니라고 할 때는 ‘do’ 대신 ‘did’를 써요.'], ['will', 'would', '‘would’는 ‘will’보다 조심스럽거나, 상상해서 하는 말이에요.'], ['can', 'could', '‘could’는 지난 일이거나, ‘can’보다 조심스러운 말이에요.']
  ];
  const quote = w => `‘${w}’`;

  // 겹치는 낱말을 빼고 달라진 자리만 모은다: x가 y로 바뀌었고, 앞에는 p, 뒤에는 n이 있다
  function parts(A, B) {
    const T = Array.from({ length: A.length + 1 }, () => Array(B.length + 1).fill(0));
    for (let a = A.length - 1; a >= 0; a--) for (let b = B.length - 1; b >= 0; b--) T[a][b] = A[a] === B[b] ? T[a + 1][b + 1] + 1 : Math.max(T[a + 1][b], T[a][b + 1]);
    const out = []; let a = 0, b = 0, h = null;
    const add = () => h ||= { x: [], y: [], at: b, B };
    while (a < A.length || b < B.length) {
      if (a < A.length && b < B.length && A[a] === B[b]) { if (h) out.push(h); h = null; a++; b++; }
      else if (b >= B.length || a < A.length && T[a + 1][b] >= T[a][b + 1]) add().x.push(A[a++]);
      else add().y.push(B[b++]);
    }
    if (h) out.push(h); out.same = T[0][0];
    // 붙어 있는 두 가지 고침(동사와 전치사)은 나누어 본다
    out.forEach((o, i) => { const x = o.x.at(-1), y = o.y.at(-1); if (o.x.length > 1 && o.y.length > 1 && PREP.has(x) && PREP.has(y)) { o.x.pop(); o.y.pop(); out.splice(i + 1, 0, { x: [x], y: [y], at: o.at + o.y.length, B }); } });
    out.forEach(o => { o.p = B[o.at - 1] || ''; o.pp = B[o.at - 2] || ''; o.n = B[o.at + o.y.length] || ''; o.nn = B[o.at + o.y.length + 1] || ''; });
    return out;
  }
  // 달라진 자리 하나를 설명한다. 확실하지 않으면 빈 글
  function rule(h) {
    const t = tell(h); return t || h.x[0] !== 'to' || !NEEDING.has(base(h.p) || h.p) ? t : tell({ ...h, x: h.x.slice(1) });
  }
  function tell({ x, y, p, pp: p2, n, nn, B }) {
    const X = x.join(' '), Y = y.join(' '), x0 = x[0] || '', y0 = y[0] || '', one = x.length === 1 && y.length === 1, dream = B.includes('if') || B.includes('wish');
    const put = !x.length, off = !y.length, subj = ONE.has(p) || KIN.has(p) && WHOSE.has(p2);
    if (one && X === 'very' && Y === 'really' && (isVerb(n) || n === 'like')) return '동사를 강조할 때는 앞에 ‘very’ 대신 ‘really’를 써요.';
    if (one && /^(gonna|wanna|gotta)$/.test(X) || x0 === 'gonna' && Y === 'going to' || x0 === 'wanna' && Y === 'want to') return `${quote(X)}, 이 말은 소리 나는 대로 줄인 말이라 편한 사이에서만 써요.`;
    const pair = one && TWO.find(t => t[0] === X && t[1] === Y || t[1] === X && t[0] === Y); if (pair) return pair[2];
    if (x0 === 'see' && y0 === 'watch') return TWO.find(t => t[0] === 'see')[2];
    // 기분
    for (const f in FEEL) if (one && (X === FEEL[f] && Y === f || X === f && Y === FEEL[f])) return `${quote(f)}는 내가 느끼는 기분에, ${quote(FEEL[f])}은 그런 기분이 들게 하는 것에 써요.`.replace('stressful’은', 'stressful’은');
    if (one && ROOT[X] === Y && !HAVE.has(p)) return `!내 기분이나 상태를 말할 때는 ${quote(X)} 대신 ${quote(Y)}처럼 -ed 꼴을 써요.`;
    // 관사
    if (put && (Y === 'a' || Y === 'an')) return n === 'lot' || n === 'few' || n === 'little' || n === 'bit' ? `${quote(Y + ' ' + n)}, 이렇게 통째로 쓰는 말이에요.` : '!셀 수 있는 것 하나를 말할 때는 앞에 ‘a’나 ‘an’을 붙여요.';
    if (put && Y === 'the') return '무엇을 말하는지 서로 알거나 하나로 정해진 것 앞에는 ‘the’를 붙여요.';
    if (off && ART.has(X)) return `여기서는 앞에 ${quote(X)} 없이 말해요.`;
    if (one && /^an?$/.test(X) && /^an?$/.test(Y)) return Y === 'an' ? '!모음 소리로 시작하는 말 앞에는 ‘a’ 대신 ‘an’을 써요.' : '!자음 소리로 시작하는 말 앞에는 ‘an’ 대신 ‘a’를 써요.';
    if (one && /^an?$/.test(X) && Y === 'the') return '무엇을 말하는지 서로 알거나 하나로 정해진 것 앞에는 ‘the’를 붙여요.';
    if (one && X === 'the' && /^an?$/.test(Y)) return '정해지지 않은 하나를 말할 때는 ‘the’ 대신 ‘a’나 ‘an’을 써요.';
    // 시간과 전치사
    if ((put || x0 === 'since' || x0 === 'during') && y0 === 'for' && ([...y.slice(1), n, nn].some(w => UNIT.has(w)) || Y === 'for a' && n === 'long')) return x0 === 'since' ? TWO[0][2] : '!얼마 동안이었는지 말할 때는 앞에 ‘for’를 붙여요.';
    if (PREP.has(Y) && (put || one && PREP.has(X))) {
      if (Y === 'on' && DAY.has(n)) return '요일 앞에는 ‘on’을 써요.';
      if (Y === 'in' && (MONTH.has(n) || /^(19|20)\d\d$/.test(n))) return '달이나 연도 앞에는 ‘in’을 써요.';
      if (Y === 'at' && (/^\d{1,2}$/.test(n) && !UNIT.has(nn) || /^(noon|midnight|night)$/.test(n))) return '몇 시인지 말할 때와 night, noon 앞에는 ‘at’을 써요.';
      if (Y === 'in' && n === 'the' && /^(morning|afternoon|evening)$/.test(nn)) return '아침, 오후, 저녁은 ‘in the morning’처럼 ‘in the’와 함께 써요.';
    }
    if (off && /^(in|on|at)$/.test(X) && /^(last|next|this|every|tomorrow|yesterday|today)$/.test(n)) return `${quote(n)} 앞에는 ${quote(X)} 같은 말을 붙이지 않아요.`;
    if (off && X === 'to' && PLACE.has(n)) return `${quote(n)}에는 이미 ‘~로’라는 뜻이 들어 있어서 앞에 ‘to’를 붙이지 않아요.`;
    if (off && X === 'to' && MODAL.has(p)) return `!${quote(p)} 뒤에는 ‘to’ 없이 동사를 바로 써요.`;
    if (off && PREP.has(X) && /^(discuss|marry|visit|reach|contact|enter|attend|call|answer|join)/.test(p)) return `${quote(p)} 뒤에는 ${quote(X)} 없이 바로 이어 말해요.`;
    if (Y === 'to' && put && NEEDTO.has(base(p) || p)) return `!${quote(p)} 뒤에 동사가 이어질 때는 사이에 ‘to’를 넣어요.`;
    if (Y === 'to' && put && base(p) === 'listen') return '듣는 대상을 말할 때는 ‘listen to’로 써요.';
    if (Y === 'to' && put && /^(go|come)$/.test(base(p))) return '가는 곳을 말할 때는 앞에 ‘to’를 붙여요.';
    // be동사
    if (put && y.length === 1 && BE.has(Y) && !HAVE.has(p)) return `!누가 어떻다고 말할 때는 사이에 be동사가 있어야 해요. 그래서 ${quote(Y)}, 이 말을 넣었어요.`;
    if (one === false && NOWBE.has(X) && /^(have|has) been$/.test(Y) && /ing$/.test(n)) return `전부터 지금까지 이어지는 일은 ${quote(Y + ' ' + n)}처럼 말해요.`;
    const odd = one && Object.keys(IRR).find(w => IRR[w][0] === Y && (w + 'ed' === X || w + 'd' === X)); if (odd) return `!${quote(odd)}, 이 동사는 -ed를 붙이지 않고 과거형이 ${quote(Y)}, 이렇게 바뀌어요.`;
    if (off && x.length === 1 && NOWBE.has(X) && isVerb(n)) return `${quote(n)} 자체가 동사라서 앞에 ${quote(X)} 같은 be동사를 쓰지 않아요.`;
    if (one && NOWBE.has(X) && NOWBE.has(Y) || one && WASBE.has(X) && WASBE.has(Y) && !dream) return `!주어에 맞춰 ${quote(X)} 대신 ${quote(Y)}를 써요.`.replace(/(am)’를/, '$1’을');
    if (one && NOWBE.has(X) && WASBE.has(Y) && !dream) return `지난 일이라서 ${quote(X)} 대신 ${quote(Y)}를 써요.`;
    // 동사의 꼴
    const v = base(x0) || x0, v0 = /^(am|is|are|was|were)$/.test(y0) && y[1] ? y[1] : '';
    if (v0 && isIng(v, v0)) return `${WASBE.has(y0) ? '그때 하고 있던 일' : '하고 있는 일'}은 ${quote(y0 + ' ' + v0)}처럼 be동사와 -ing를 함께 써요.`;
    if (/^(have|has)$/.test(y0) && y[1] === 'been' && y[2] && isIng(v, y[2])) return `전부터 지금까지 이어지는 일은 ${quote(y.slice(0, 3).join(' '))}처럼 말해요.`;
    if (/^(have|has)$/.test(y0) && y[1] && isVerb(v) && pp(v) === y[1]) return `해본 일이나 전부터 이어진 일은 ${quote(y[0] + ' ' + y[1])}처럼 말해요.`;
    if (y0 === 'will' && y[1] === v && isVerb(v)) return `앞으로 할 일은 ${quote('will ' + v)}처럼 말해요.`;
    if (y0 && x0 && x0 !== y0 && isVerb(v)) {
      if (isIng(v, y0) && !isIng(v, x0)) return p === 'is' && !ONE.has(p2) && !KIN.has(p2) || p === 'was' && !ONE.has(p2) && !KIN.has(p2) && p2 !== 'i' ? '‘~하는 것’이라고 말할 때는 동사를 -ing 꼴로 써요.' : BE.has(p) ? `!하고 있는 일은 ${quote(p + ' ' + y0)}처럼 be동사와 -ing를 함께 써요.` : NEEDING.has(base(p) || p) ? `!${quote(p)} 뒤에는 동사를 -ing 꼴로 써요.` : p === 'to' && p2 === 'forward' ? '!‘look forward to’ 뒤에는 동사를 -ing 꼴로 써요.' : PREP.has(p) && p !== 'to' ? `!${quote(p)} 같은 전치사 뒤에는 동사를 -ing 꼴로 써요.` : '';
      if (y0 === v) return MODAL.has(p) || MODAL.has(p2) && p === 'not' ? `!${quote(p === 'not' ? p2 + ' not' : p)} 뒤에는 동사 원형을 써요.` : /^(do|does|did)$/.test(p2) || /^(do|does|did)$/.test(B[B.indexOf(y0) - 3] || '') ? '!‘do, does, did’가 있으면 뒤의 동사는 원형으로 써요.' : p === 'to' ? '‘to’ 뒤에는 동사 원형을 써요.' : '';
      if (HAVE.has(p) && pp(v) === y0) return `!${quote(p)} 뒤에는 ${quote(y0)}처럼 과거분사를 써요.`;
      if (!BE.has(p) && !HAVE.has(p) && p !== 'to' && !dream && past(v) === y0 && (x0 === v || x0 === third(v) || isIng(v, x0))) return `지난 일이라서 ${quote(x0)} 대신 과거형 ${quote(y0)}, 이렇게 말해요.`;
      if (y0 === third(v) && x0 === v && subj) return '!주어가 he, she, it처럼 한 사람이나 하나면 동사에 -s를 붙여요.';
    }
    // 낱말
    if (one && plus(X) === Y && (!isVerb(X) || MANY.test(p))) return MANY.test(p) || MANY.test(p2) ? '둘 이상을 말할 때는 뒤에 -s를 붙여요.' : '여럿이거나 두루 말할 때는 뒤에 -s를 붙여요.';
    if (one && plus(Y) === X && MASS.has(Y)) return `${quote(Y)}는 하나씩 세지 않는 말이라 -s를 붙이지 않아요.`.replace(/(bread|equipment|information|homework|work)’는/, '$1’은');
    if (off && X === 'more' && /(er|better|worse)$/.test(n)) return `!${quote(n)}에 이미 ‘더’라는 뜻이 있어서 ‘more’를 붙이지 않아요.`;
    if (put && /^(it|them|him|her|me|us)$/.test(Y) && isVerb(base(p))) return `${quote(p)} 뒤에는 무엇을 하는지 가리키는 말이 필요해요. 그래서 ${quote(Y)}, 이 말을 넣었어요.`;
    if (put && PREP.has(Y)) return `여기에는 ${quote(Y)}, 이 말이 필요해요.`;
    return '';
  }
  // AI가 맞다고 해놓고 확실한 문법 실수를 고쳐줄 때가 있다. 틀린 말을 칭찬하지 않도록 잡아낸다
  function slip(mine, better) {
    if (HANGUL.test(mine) || !better) return false;
    const A = words(mine), B = words(better), P = parts(A, B); return P.same >= Math.max(A.length, B.length) * .6 && P.some(h => rule(h)[0] === '!');
  }
  function why(mine, c) {
    if (HANGUL.test(mine)) return '한국어로 쓴 부분까지 영어로 옮긴 문장이에요.';
    const A = words(mine), B = words(c.better || ''), as = {}; `${mine} ${c.better}`.replace(/[’‘]/g, "'").split(/[^A-Za-z0-9']+/).forEach(w => as[w.toLowerCase()] = /^[A-Z][a-z]+$/.test(w) && !DAY.has(w.toLowerCase()) && !MONTH.has(w.toLowerCase()) ? as[w.toLowerCase()] || w : w);
    const show = l => l.map(w => w === 'i' ? 'I' : as[w] || w).join(' ');
    if (c.good || !B.length || A.join(' ') === B.join(' ')) return '뜻이 잘 전해지는 문장이에요. 이대로 말해도 좋아요.';
    if ([...A].sort().join(' ') === [...B].sort().join(' ')) return c.fix === false ? '틀린 말은 아니에요. 낱말 순서만 바꾸면 더 자연스러워요.' : '낱말은 그대로 두고 순서만 바꿨어요.';
    const P = parts(A, B); if (P.same < Math.max(A.length, B.length) * .4) return c.fix === false ? '틀린 말은 아니에요. 같은 뜻을 보통은 이렇게 말해요.' : '낱말을 하나씩 고치기보다, 통째로 이렇게 말하면 뜻이 잘 전해져요.';
    const said = [...new Set(P.map(rule).filter(Boolean).map(t => t.replace('!', '')))].sort((a, z) => a.startsWith('편하게') - z.startsWith('편하게')).slice(0, 2); if (said.length) return said.join(' ');
    const h = P.find(o => o.x.length && o.y.length) || P[0], x = show(h.x), y = show(h.y);
    return (c.fix === false ? '틀린 말은 아니에요. ' : '') + (!h.x.length ? `${quote(y)}, 이 말을 더하면 더 자연스러워요.` : !h.y.length ? `${quote(x)}, 이 말은 빼는 편이 자연스러워요.` : `여기서는 ${quote(x)} 대신 ${quote(y)}, 이렇게 말해요.`);
  }

  const CALL = { nerd: '범생아', legend: '전설아', dude: '야', bro: '야', buddy: '친구야', champ: '챔피언' };
  function ko(t, plain) {
    t = t.replace(/;/g, ',').replace(/,\s*([A-Za-z]+)(?=\s*[.!?…]|$)/g, (m, w) => CALL[w.toLowerCase()] ? `, ${CALL[w.toLowerCase()]}` : /^[a-z]/.test(w) ? '' : m);
    if (!plain) return t;
    const E = '(?=[\\s.!?,…~”"\']|$)';
    return t.replace(new RegExp('이에요' + E, 'g'), '이야').replace(new RegExp('예요' + E, 'g'), '야').replace(new RegExp('주세요' + E, 'g'), '줘').replace(new RegExp('하세요' + E, 'g'), '해').replace(new RegExp('죠' + E, 'g'), '지')
      .replace(new RegExp('([어아해네까나데게래대봐져돼줘와워려여가자지고서걸군니셔걱왜말짜])요' + E, 'g'), '$1');
  }
  return { why, ko, slip };
})();
if (typeof module === 'object') module.exports = Coach;
