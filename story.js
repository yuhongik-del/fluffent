// 프롤로그: 이 사이트의 이야기를 직접 녹여보며 만나는 네 장면. 여기서 건넨 말은 기록에 남지 않는다
const Story = (() => {
  const SAY = ['Hi!', 'How are you?', 'I’m glad you’re here.']; // 아래는 말을 건넬 때마다 돌아오는 대답과, 오래 쉬었을 때의 말. 친구마다 말투가 다르다
  const ICY = {
    pico: [['Brr! Why am I ice?', '으으! 나 왜 얼음이야?'], ['Hi! Wait, who are you?', '안녕! 잠깐, 넌 누구야?'], ['Ooh, is it getting warm? Is it you?', '오, 따뜻해지는 거야? 네 덕분이야?']],
    puff: [['Mm… I’m ice. That’s okay.', '음… 나 얼음이네. 괜찮아~'], ['Hi… no rush.', '안녕… 서두르지 마~'], ['Mm… that’s warm.', '음… 따뜻하다~']],
    zap: [['Dude. I’m a popsicle.', '야, 나 지금 아이스바야.'], ['Yo. Keep talking.', '어, 계속 말해봐.'], ['Okay, now we’re cooking!', '오케이, 이제 좀 되는데!']],
    earl: [['P-pardon the ice. Good day.', '얼음이 실례를 하네요. 안녕하십니까.'], ['Good day. How very kind of you.', '안녕하십니까. 참 친절하시군요.'], ['I am feeling rather warmer, thank you.', '한결 따뜻해졌습니다. 감사합니다.']],
    momo: [['Once, in a land of ice…', '옛날, 어느 얼음 나라에…'], ['…a small voice said hi.', '…작은 목소리가 인사를 건넸어.'], ['And the ice began to sing.', '그러자 얼음이 노래하기 시작했지.']] };
  const LONE = { pico: ['Hello? Where did you go?', '여보세요? 어디 갔어?'], puff: ['Take your time… I’ll wait.', '천천히 와… 기다릴게~'], zap: ['Bro. You ghosted me.', '야, 나 잠수 탄 거야?'], earl: ['I do hope you are well.', '별일 없으신지요.'], momo: ['And then… silence.', '그리고… 아무 소리도 없었어.'] };
  const WARM = { pico: ['Hi hi hi! What’s your name?', '안녕 안녕! 넌 이름이 뭐야?'], puff: ['Mm… so warm. Hi.', '음… 참 따뜻하다. 안녕~'], zap: ['Yo! I’m back!', '야! 나 돌아왔어!'], earl: ['How do you do? What a pleasure.', '처음 뵙겠습니다. 정말 반갑습니다.'], momo: ['And so, spring came.', '그렇게, 봄이 왔어.'] };
  const $ = s => document.querySelector(s), OUT = 'cubic-bezier(.23,1,.32,1)';
  // at: 장면, id: 고른 친구, left: 아직 건네지 않은 말
  function open(main, { ga, bars, round, exit, pick }) {
    const END = pick ? '이야기하러 가기' : '친구 고르러 가기'; let at = 0, met = false, id = pick || 'pico', said = [], far = 0, busy = false; const B = () => BUDDIES.find(b => b.id === id), hue = () => Brand.HEX[id];
    main.innerHTML = `<div class="tale" data-at="0"><div class="tell"><h1 tabindex="-1"></h1><p></p><div class="stat"></div></div>
      <div class="scene"><div class="five">${BUDDIES.map((b, i) => `<button type="button" class="look" data-pick="${b.id}" style="--i:${i}" aria-label="${b.name} ${b.tag}, 어떤 친구인지 보기"><span class="half"><b>${b.name}</b> ${b.tag}</span>${Buddy.html(b, 1)}</button>`).join('')}</div>
        <div class="hero1 look" aria-hidden="true"><span class="floor"></span></div><p class="line2" role="status"></p><div class="doll1" aria-hidden="true"><canvas></canvas></div></div>
      <div class="ctl"><div class="acts"></div><div class="path" role="img"></div><button type="button" class="pill mild" data-skip>${pick ? '홈으로' : '건너뛰기'}</button></div></div>`;
    const T = $('.tale'), tell = (h, p, name) => { const t = $('.tell h1'); t.innerHTML = h; name ? t.setAttribute('aria-label', name) : t.removeAttribute('aria-label'); $('.stat').innerHTML = ''; $('.tell p').innerHTML = p; }, line = (x, ask) => { $('.line2').innerHTML = x ? `${ask ? `<small class="when">${ask}</small>` : ''}<b lang="en">${x[0]}</b><small>${x[1]}</small>` : ''; if (x && Motion.on()) $('.line2').animate([{ transform: 'translateY(10px) scale(.9)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: OUT }); };
    const acts = h => { $('.acts').innerHTML = h; }, next = t => `<button type="button" class="btn" data-next>${t}</button>`, seg = (name, list, on) => `<div class="seg" role="radiogroup" aria-label="${name}">${list.map(([v, t]) => `<button type="button" role="radio" data-v="${v}" aria-checked="${v === on}">${t}</button>`).join('')}</div>`;
    const chips = list => `<div class="chips2">${list.map(t => `<button type="button" class="chip2" data-say2="${t}" lang="en" ${said.includes(t) ? 'disabled' : ''}>${t}</button>`).join('')}</div>`;
    const warmth = n => T.style.setProperty('--warm', n);
    function doll(n) { // 세 마디: 방금 만난 친구의 색. 다 모으면: 다섯 친구의 색
      const cv = $('.doll1 canvas'), dots = Array.from({ length: n }, (_, i) => [n > 3 ? BUDDIES[i * 2 % 5].id : id, (i * 37 % 10) / 10, 0]); return Me.draw(cv, n > 3 ? { eyes: 'smile', shape: 'bear', prop: 'phones' } : {}, dots, cv.getBoundingClientRect().width || 300);
    }
    function show(focus) {
      T.dataset.at = at || !met ? at : 'who'; T.style.setProperty('--c', `var(--hue-${id},${hue()})`); T.style.setProperty('--mate', `var(--mate-${id})`); $('.path').innerHTML = [0, 1, 2, 3].map(i => `<i class="${i <= at ? 'on' : ''}"></i>`).join(''); $('.path').setAttribute('aria-label', `네 장면 중 ${at + 1}번째`); $('[data-skip]').hidden = false;
      if (at === 0 && !met) { warmth(0); tell('영어로 말할수록<br>친구도 나도 자라요', '꽁꽁 언 다섯 친구에게 영어로 말을 건네보세요.<br>친구는 따뜻하게 녹고, 내 영어 실력도 함께 늘어요.'); line(null); acts('<p class="hint">궁금한 친구를 눌러보세요</p>'); }
      if (at === 0 && met) { const b = B(); warmth(.45); Buddy.set(b, 1, true); tell(Brand.word(id), `<b>${b.type}</b><br>${b.want} 잘 맞아요.`, b.name); $('.stat').innerHTML = `${bars(b)}<p class="how">${b.how}</p>`; line(b.tired, '“I’m tired.”라고 하면');
        acts(`<div class="swap" role="radiogroup" aria-label="다른 친구 보기">${BUDDIES.map(x => `<button type="button" role="radio" class="look" data-see="${x.id}" aria-checked="${x.id === id}" aria-label="${x.name}, ${x.tag}" style="--h:${Brand.HEX[x.id]}">${Buddy.html(x, 1)}</button>`).join('')}</div>${next(`${b.name} 녹이러 가기`)}`); }
      if (at === 1) { said = []; warmth(.15); Buddy.set(B(), 1, true); tell('세 마디면<br>얼음이 녹아요', '아래 말을 하나씩 눌러 건네보세요.'); line(ICY[id][0]); acts(chips(SAY)); }
      if (at === 2) { warmth(1); line(null); tell('건넨 말은<br>내 무늬가 돼요', '말 한마디에 무늬 하나, 이야기한 친구의 색으로 물들어요.'); acts(seg('모은 마디', [['3', '세 마디'], [String(round), `${round}마디`]], '3') + next('다음')); doll(0).then(() => gift()); }
      if (at === 3) { far = 0; warmth(1); Buddy.set(B(), 0, true); tell('오래 쉬면<br>친구도 추워져요', '날짜를 넘겨보세요.'); line(WARM[id]); acts(seg('쉰 날', [['0', '오늘'], [String(CHILLY), `${CHILLY}일 뒤`], [String(FREEZE), `${FREEZE}일 뒤`]], '0')); }
      if (focus) $('.tell h1').focus({ preventScroll: true });
      if (Motion.on()) [...document.querySelectorAll('.tell>*')].forEach((e, i) => e.animate([{ transform: 'translateY(14px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 360, delay: i * 60, easing: OUT, fill: 'backwards' }));
    }
    // 건넨 말이 온기가 되어 친구에게 닿는다
    async function fly(from, to, ms = 520) {
      if (!Motion.on() || !from || !to) return; const a = from.getBoundingClientRect(), z = to.getBoundingClientRect(), g = from.cloneNode(true); g.removeAttribute('data-say2'); g.className += ' going'; g.setAttribute('aria-hidden', 'true'); g.style.cssText = `left:${a.x}px;top:${a.y}px;width:${a.width}px;height:${a.height}px;background:${hue()}`; document.body.append(g);
      const x = z.x + z.width / 2 - a.x - a.width / 2, y = z.y + z.height / 2 - a.y - a.height / 2; await g.animate([{ transform: 'none' }, { transform: `translate(${x * .55}px,${y * .8}px) scale(.8)`, offset: .6 }, { transform: `translate(${x}px,${y}px) scale(.15)`, opacity: .6 }], { duration: ms, easing: 'cubic-bezier(.5,.05,.4,1)' }).finished.catch(() => {}); g.remove();
    }
    async function speak(b) {
      if (busy) return; busy = true; const t = b.dataset.say2, stay = at; b.disabled = true; await fly(b, $('.hero1')); if (!T.isConnected || at !== stay) return void (busy = false); busy = false; Buddy.hop();
      if (at === 3) { far = 0; Buddy.set(B(), 0, true); warmth(1); line(WARM[id]); tell('한 마디면<br>다시 따뜻해져요', `${ga(B())} 다시 얼어도 모아둔 무늬는 사라지지 않아요.<br>이제 진짜 말을 건네러 가볼까요?`); acts(next(END)); $('[data-skip]').hidden = true; $('[data-next]').focus({ preventScroll: true }); return; }
      said.push(t); const n = said.length; warmth(.15 + n * .28); Buddy.set(B(), n === 3 ? 0 : 1 - n / 3, true);
      if (n < 3) { line(ICY[id][n]); $('.tell p').textContent = n === 1 ? '조금 녹았어요. 두 마디 남았어요.' : '거의 다 녹았어요. 마지막 한 마디!'; $('.chip2:not(:disabled)')?.focus({ preventScroll: true }); }
      else { line(WARM[id]); tell(`${ga(B())}<br>녹았어요!`, '완벽한 문장이 아니어도 괜찮아요.<br>말을 건넨 만큼 친구는 따뜻해지고, 영어는 편해져요.'); acts(next('다음')); $('[data-next]').focus({ preventScroll: true }); }
    }
    async function gift() { // 세 마디가 무늬 세 점이 된다
      const cv = $('.doll1 canvas'); if (Motion.on()) { const r = cv.getBoundingClientRect(); await Promise.all([0, 1, 2].map(i => { const d = document.createElement('span'); d.className = 'bit'; d.style.cssText = `width:26px;height:26px;background:${hue()}`; document.body.append(d); const x = r.x + r.width * (.4 + i * .1), y = r.y + r.height * .45; return d.animate([{ transform: `translate(${x + (i - 1) * 150}px,${innerHeight + 20}px)` }, { transform: `translate(${x + (i - 1) * 60}px,${y - 60}px)`, offset: .65 }, { transform: `translate(${x}px,${y}px) scale(.7)` }], { duration: 760, delay: 250 + i * 150, easing: 'cubic-bezier(.4,0,.3,1)', fill: 'backwards' }).finished.catch(() => {}).then(() => d.remove()); })); }
      if (at !== 2 || !cv.isConnected || $('.seg [data-v="3"]')?.getAttribute('aria-checked') !== 'true') return; await doll(3); if (Motion.on()) cv.animate([{ transform: 'scale(1.1,.86)' }, { transform: 'none' }], { duration: 600, easing: OUT });
    }
    // 누른 자리에서 그 친구가 커지며 앞으로 나온다
    function grow(a) { if (!Motion.on()) return; const h = $('.hero1'), z = h.getBoundingClientRect(); h.animate([{ transform: `translate(${a.x + a.width / 2 - z.x - z.width / 2}px,${a.y + a.height / 2 - z.y - z.height / 2}px) scale(${a.width * 1.3 / z.width})` }, { transform: 'none' }], { duration: 460, easing: OUT }); document.querySelectorAll('.stat .on').forEach((e, i) => e.animate([{ transform: 'scale(.3)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, delay: 160 + i * 28, easing: OUT, fill: 'backwards' })); }
    function turn(v) {
      document.querySelectorAll('.acts [data-v]').forEach(x => x.setAttribute('aria-checked', x.dataset.v === v));
      if (at === 2) { doll(+v); $('.tell p').textContent = v === '3' ? '말 한마디에 무늬 하나, 이야기한 친구의 색으로 물들어요.' : '눈, 모양, 소품도 하나씩 열려요. 세상에 하나뿐인 내 캐릭터가 완성돼요.'; }
      if (at === 3) { far = +v; Buddy.set(B(), far >= FREEZE ? 1 : far >= CHILLY ? 'chill' : 0, true); warmth(far >= FREEZE ? 0 : far ? .4 : 1); line(far >= FREEZE ? ICY[id][0] : far ? LONE[id] : WARM[id]); $('.tell p').textContent = far >= FREEZE ? `${ga(B())} 다시 얼었어요. 말을 건네볼까요?` : far ? `${ga(B())} 추워하기 시작했어요.` : '날짜를 넘겨보세요.';
        $('.chips2')?.remove(); if (far >= FREEZE) { said = []; $('.acts .seg').insertAdjacentHTML('afterend', chips(['I’m back!'])); } }
    }
    main.onclick = e => { const q = s => e.target.closest(s); let x;
      if (x = q('[data-pick]')) { if (busy) return; const from = x.getBoundingClientRect(); id = x.dataset.pick; met = true; show(true); grow(from); }
      else if (x = q('[data-see]')) { if (x.dataset.see === id) return; const from = x.getBoundingClientRect(); id = x.dataset.see; show(); $(`[data-see="${id}"]`).focus({ preventScroll: true }); grow(from); } else if (x = q('[data-say2]')) speak(x); else if (x = q('.acts [data-v]')) turn(x.dataset.v);
      else if (q('[data-next]')) { if (at === 3) exit(id, true); else { at++; show(true); } } else if (q('[data-skip]')) exit(id, met || at > 0); };
    main.oninput = main.onmousedown = null; Buddy.mount($('.hero1')); Buddy.set(B(), 1, true); show();
  }
  return { open };
})();
