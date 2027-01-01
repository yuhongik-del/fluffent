// 처음 만난 친구와: 어떻게 이야기할지 묻고(ask), 천천히 하고 싶은 사람에게는 진짜 대화와 똑같은 화면에서 세 번 연습하게 한다(open)
// 대답은 모두 준비된 말이라 바로 나오고 하루 대화 횟수를 쓰지 않는다. 연습에서 건넨 말은 기록하지도, 얼음을 녹이는 데 세지도 않는다
const First = ({ $, main, buddy, ko, esc, norm, IC, HAN, KOBTN, sayBtn, stage, show3D, paintMe }) => {
  const ASK = { pico: ['How do you want to talk?', '우리 어떻게 이야기할까?'], puff: ['We can go slow.', '우리 어떻게 이야기할까? 편한 대로~'], zap: ['You pick the style!', '우리 어떻게 이야기할까? 네가 골라!'], earl: ['How shall we talk?', '어떻게 이야기 나누면 좋을까요?'], momo: ['How does our story begin?', '우리 어떻게 이야기할까?'] };
  // 연습 세 번에서 친구가 하는 말과, 마지막 인사
  const TALK = {
    pico: [['Hi hi! How are you?', '안녕 안녕! 기분 어때?'], ['Thanks for telling me! What do you like?', '말해줘서 고마워! 넌 뭘 좋아해?'], ['Ooh, nice! What did you do today?', '오, 좋다! 오늘은 뭐 했어?'], ["Yay, you did it! Let's talk more!", '와, 해냈다! 우리 더 이야기하자!']],
    puff: [['Hi. How are you?', '안녕~ 기분 어때?'], ['Mm, I see. What do you like?', '음, 그렇구나~ 넌 뭘 좋아해?'], ['Mm, nice. What did you do today?', '음, 좋네~ 오늘은 뭐 했어?'], ["Good job. Let's talk more, slowly.", '잘했어~ 우리 천천히 더 이야기하자.']],
    zap: [['Yo! How are you?', '야! 기분 어때?'], ['Got it! What do you like?', '오케이! 넌 뭐 좋아해?'], ['Cool! What did you do today?', '좋은데! 오늘은 뭐 했어?'], ["Look at you! Let's talk for real!", '오, 좀 하는데! 이제 진짜로 이야기하자!']],
    earl: [['Good day. How are you?', '안녕하십니까. 기분은 어떠십니까?'], ['Thank you for telling me. What do you like?', '말씀해 주셔서 감사합니다. 무엇을 좋아하십니까?'], ['How nice. What did you do today?', '멋지군요. 오늘은 무엇을 하셨습니까?'], ['Well done. Shall we talk some more?', '훌륭하십니다. 조금 더 이야기 나눌까요?']],
    momo: [['Hello. How are you?', '안녕. 기분 어때?'], ["I'll write that down. What do you like?", '이야기에 적어둘게. 넌 뭘 좋아해?'], ['A lovely page! What did you do today?', '예쁜 한 쪽이 됐어! 오늘은 뭐 했어?'], ['That was page one. Shall we write more?', '첫 쪽을 다 썼어. 이어서 더 써볼까?']] };
  const FEEL = [["I'm good!", '좋아'], ["I'm okay.", '괜찮아'], ["I'm a little tired.", '조금 피곤해']], LIKE = [['coffee', '커피'], ['music', '음악'], ['dogs', '강아지'], ['pizza', '피자']], KOR = ['점심 먹었어', 'I had lunch.'];
  const words = t => norm(t).split(' ').filter(Boolean);

  // 실력을 묻지 않고, 원하는 방식을 고르게 한다
  function ask(b, { choose, back }) {
    main.innerHTML = `<div class="tale way" data-at="1" style="--c:var(--hue-${b.id},${Brand.HEX[b.id]});--mate:var(--mate-${b.id});--warm:.3"><div class="tell"><h1 tabindex="-1">어떻게 <br>이야기할까요?</h1><p>편한 쪽을 골라주세요. 언제든 바꿀 수 있어요.</p></div>
      <div class="scene"><div class="hero1 look" aria-hidden="true"><span class="floor"></span></div><p class="line2"><b lang="en">${ASK[b.id][0]}</b><small>${ASK[b.id][1]}</small></p></div>
      <div class="ways3">${LEVELS.map(l => `<button type="button" data-way="${l[0]}"><b>${l[1]}</b><small>${l[2]}</small></button>`).join('')}</div><button type="button" class="pill mild" data-back>다른 친구 고르기</button></div>`;
    stage($('.hero1')); show3D(b, 1); scrollTo(0, 0); $('.tell h1').focus({ preventScroll: true });
    main.oninput = main.onmousedown = null; main.onclick = e => { const w = e.target.closest('[data-way]'); if (w) choose(w.dataset.way); else if (e.target.closest('[data-back]')) back(); };
  }

  function open() {
    const b = buddy(), T = TALK[b.id], yo = b.id === 'earl' ? '요' : '', go = () => location.hash = 'chat'; let n = 0, busy = false, help = '', slip = 0, tip = '', on = '';
    const L = [{ r: 'b', x: T[0] }];
    document.body.className = 'v-chat v-try';
    main.innerHTML = `<div class="chat" style="--hue:${Brand.hue(b.id)}"><div class="who w-${b.id}"><a class="ico back" href="#home" aria-label="홈으로 나가기">${IC.down}</a><h1>${Brand.word(b.id)}</h1><p class="kind"><b>${b.type}</b></p><p class="warm"></p><div id="nowset"><span><b>${b.name}</b><small>대화 연습</small></span></div><button class="hit look" aria-label="${b.name} 쓰다듬기"></button></div>
      <section class="talk" aria-label="${b.name}${ko(b)}의 대화 연습"><div class="logbox"><div class="log" id="log" role="log"></div></div><div id="aid"></div><form class="type"><textarea id="say" rows="1" maxlength="200" aria-label="말 건네기" placeholder="막히면 한국어로 써도 돼요"></textarea><button class="btn" id="send" aria-label="보내기">${IC.send}</button></form></section></div>`;
    stage($('.hit')); show3D(); $('.hit').onclick = () => Buddy.hop();
    const ta = $('#say'), root = $('.chat');
    const log = () => { const l = $('#log'); l.innerHTML = L.map(m => m.r === 'b' ? `<div class="m b"><div class="tx" lang="en">${esc(m.x[0])}</div><p class="ko">${esc(m.x[1])}</p><div class="under">${sayBtn(m.x[0])}</div></div>` : `<div class="m u"><div class="mebub"><div class="tx" lang="en">${esc(m.x)}</div><canvas data-me aria-hidden="true"></canvas></div></div>`).join(''); paintMe(); l.scrollTop = l.scrollHeight; Motion.said(l); };
    const ready = () => { const v = ta.value.trim(), k = HAN.test(v), s = $('#send'); s.innerHTML = k ? KOBTN : IC.send; s.setAttribute('aria-label', k ? KOBTN : '보내기'); s.classList.toggle('cue', !!v && !busy); };
    const fill = t => { ta.value = t; ready(); };
    const chip = (v, en, k, lang = 'en') => `<button type="button" data-v="${esc(v)}" aria-pressed="${on === v}"><b lang="${lang}">${esc(en)}</b><small>${esc(k)}</small></button>`;
    const LAST = [() => on ? '이제 화살표를 눌러 보내보세요' : '하고 싶은 말을 눌러보세요', () => on && on !== 'coffee' ? '단어 하나만 바꿔도 내 말이 돼요. 보내보세요' : 'coffee를 내가 좋아하는 것으로 바꿔보세요', () => help ? '이 문장을 따라 써서 보내보세요' : on ? '‘영어로 바꾸기’를 눌러보세요' : '영어가 안 떠오르면 한국어로 써보세요'];
    function aid(focus) {
      $('.warm').textContent = n < 3 ? `세 번 중 ${['첫', '두', '세'][n]} 번째 연습` : '연습을 마쳤어요';
      if (busy) { $('#aid').innerHTML = ''; return; }
      if (n === 3) { $('.type').hidden = true; $('#aid').innerHTML = `<div class="start noted ended"><p><span role="status">연습 끝! 이제 진짜로 이야기해볼까요?</span></p><button type="button" class="btn" data-go>${b.name}${ko(b)} 이야기하기</button></div>`; $('#log').scrollTop = 1e6; if (focus) $('[data-go]').focus({ preventScroll: true }); return; }
      const list = n === 0 ? FEEL.map(([en, k]) => chip(en, en, k + yo)) : n === 1 ? LIKE.map(([en, k]) => chip(en, en, k)) : help ? [] : [chip(KOR[0] + yo, KOR[0] + yo, '눌러서 써보기', 'ko')];
      $('#aid').innerHTML = `<div class="start noted whole guide"><p><span role="status">${tip || LAST[n]()}</span><button type="button" class="pill mild" data-go>건너뛰기</button></p>${help ? `<p class="en" lang="en">${esc(help)}</p>` : `<div class="opens">${list.join('')}</div>`}</div>`;
      ta.placeholder = help ? '위 문장을 그대로 써보세요' : '막히면 한국어로 써도 돼요'; const l = $('#log'); l.scrollTop = l.scrollHeight;
    }
    function next(t) { // 말을 건네면 준비된 대답이 돌아오고 다음 연습으로 넘어간다
      L.push({ r: 'u', x: t }); busy = true; help = tip = on = ''; slip = 0; fill(''); log(); aid(); Buddy.hop();
      setTimeout(() => { if (!root.isConnected) return; busy = false; n++; L.push({ r: 'b', x: n === 2 && /n['’]?t\b|\b(not|hate|no)\b/i.test(t) ? [T[n][0].replace(/^.*?[.!](?= )/, 'I see.'), T[n][1].replace(/^.*?[.!~](?= )/, yo ? '그렇군요.' : '그렇구나.')] : T[n] }); Buddy.talk(); if (n === 1) fill('I like coffee.'); log(); aid(n === 3); ready(); }, 700);
    }
    function send() {
      const raw = ta.value.trim(); if (!raw || busy || n > 2) return; const say = m => { tip = m; aid(); };
      if (Mild.hurts(raw)) return say('다른 말로 연습해볼까요?'); const t = Mild.hide(raw);
      if (HAN.test(t)) {
        if (n < 2) return say(n ? '한국어로 쓰는 연습은 바로 다음이에요. 지금은 아래 단어를 눌러보세요' : '한국어로 쓰는 연습도 곧 나와요. 지금은 아래 말을 하나 눌러보세요');
        const same = x => x.replace(/[^가-힣]/g, '').replace(/요$/, ''), en = same(t) === same(KOR[0]) ? KOR[1] : Ko.exact(t); help = en || KOR[1]; tip = en ? '' : `연습이라 준비된 문장으로 해볼게요. ‘${KOR[0] + yo}’는 이렇게 말해요`; on = ''; fill(''); aid(); return;
      }
      if (!/[a-z]/i.test(t)) return say('영어 단어로 써보세요. 짧아도 괜찮아요');
      if (n === 1 && words(t).length < 3 && !/^i\b/i.test(t)) { on = ''; fill(`I like ${t.replace(/[.!?]+$/, '')}.`); return say('앞에 I like를 붙이면 한 문장이 돼요. 화살표를 눌러보세요'); }
      if (help && !slip) { const a = words(t), z = words(help); if (z.filter(w => a.includes(w)).length / z.length < .75) { slip = 1; return say('조금 달라요. 이 문장을 보고 한 번 더 써볼까요?'); } } // 두 번째부터는 달라도 넘어간다
      next(t);
    }
    ta.oninput = () => { ready(); if (tip) { tip = ''; aid(); } }; ta.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(); } };
    $('.type').onsubmit = e => { e.preventDefault(); send(); };
    main.onclick = e => {
      if (e.target.closest('[data-go]')) return go(); const x = e.target.closest('[data-v]'); if (!x || busy) return;
      on = x.dataset.v; tip = ''; fill(n === 1 ? `I like ${on}.` : on); aid(); $('#aid [aria-pressed=true]')?.focus({ preventScroll: true }); // 눌러서 채운 말은 자판을 올리지 않는다
    };
    log(); aid(); ready();
  }
  return { ask, open };
};
