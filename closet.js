// 옷장: 내 캐릭터를 꾸미는 창. 옷을 준 친구에게 말한 만큼 얼어 있던 옷이 녹아 열린다
// 화면을 여는 쪽(app.js)이 필요한 것을 건네준다. S와 view는 바뀌니 그때그때 A에서 읽는다
const Wardrobe = A => {
  const { $, $$, IC, pop, buddy, ko, ga, josa, saveS, casts, nowAt, paintMe } = A;
  const hue = id => Brand.hue(id), mate = id => `var(--mate-${id})`, tint = x => x.who ? `style="--c:${hue(x.who)};--mate:${mate(x.who)}"` : '', mark = id => Brand.mark(id, { color: hue(id), face: '#111', cut: 'var(--paper)' });
  // 이 친구에게 건넨 말 중 옷 선물에 세는 말. 추워하거나 언 친구를 녹인 첫마디는 세지 않는다
  const told = id => (A.S.met[id] || 0) - A.S.dots.filter(d => d[4] && BUDDIES[d[0]]?.id === id).length;
  const left = x => x.who ? Math.max(0, x.need - told(x.who)) : 0, own = x => !left(x);
  const all = () => [...Me.ITEMS, ...Me.OLD.filter(x => A.S.had?.includes(x.id))], mine = () => all().filter(own);
  // 가장 먼저 받을 옷. 같으면 지금 이야기하는 친구의 옷부터
  const next = who => Me.ITEMS.filter(x => !own(x) && (!who || x.who === who)).sort((a, b) => left(a) - left(b) || (b.who === A.S.buddy) - (a.who === A.S.buddy))[0];
  const got = id => Me.ITEMS.find(x => x.who === id && x.need === told(id)); // 방금 건넨 말로 받은 옷
  let tab = 'head', last = '';
  function open(want, i = nowAt()) {
    casts(); const look = A.S.looks[i], x0 = want && Me.item(want); let trial = null, thawed = '';
    if (x0) { tab = x0.slot; if (own(x0)) { look[x0.slot] = x0.id; last = x0.id; saveS(); } else trial = x0; }
    pop.innerHTML = `<div class="k"><h2 id="popt" class="sr">내 캐릭터 꾸미기</h2><div class="k-stage"><div class="k-top"><button class="k-name"></button><form class="k-form" hidden><input id="who" type="text" lang="en" maxlength="10" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="영어 이름" aria-describedby="whoh" placeholder="영어 이름"><button class="pill">정하기</button></form><p id="whoh" role="status"></p></div><button class="ico k-x" data-x aria-label="옷장 닫기">${IC.x}</button><div class="k-hill" aria-hidden="true"></div><button class="k-me" aria-label="내 캐릭터 쓰다듬기"></button>
      <div class="k-act"><button class="pill" data-mix><svg viewBox="0 0 24 24"><path d="M4 7h3c5 0 5 10 10 10h3M4 17h3c1.700 0 2.900-1.100 3.900-2.600M13.100 9.600C14.100 8.100 15.300 7 17 7h3M17.500 4.500 20 7l-2.500 2.500M17.500 14.500 20 17l-2.500 2.500"/></svg><span>섞<i>어 입</i>기</span></button><button class="pill" data-off><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.600-5.900M4 4v4.500h4.500"/></svg><span><i>다 </i>벗기</span></button></div></div>
      <div class="k-rack"><div class="k-tabs" role="tablist" aria-label="꾸밀 곳"></div><div class="k-grid" role="tabpanel" aria-label="고를 것" tabindex="-1"></div><div class="k-bar" aria-live="polite"></div></div></div>`;
    const pup = () => $('.k-me .pup'), grid = $('.k-grid'), bar = $('.k-bar');
    const paint = slot => { // 배경빛은 마지막에 고른 옷을 준 친구의 색
      const o = trial ? { ...look, [trial.slot]: trial.id } : look, on = Me.WEAR.map(s => o[s]), w = trial || (on.includes(last) && Me.item(last)) || on.map(Me.item).find(x => x?.who), st = $('.k-stage').style; $('.k-me').innerHTML = Me.doll(o);
      st.setProperty('--c', w?.who ? hue(w.who) : 'var(--ice)'); st.setProperty('--mate', w?.who ? mate(w.who) : 'var(--ice3)'); st.setProperty('--rich', w?.tier === 2 ? 1.35 : 1); if (slot === 'eyes') Me.kick(pup(), 'put', 700); else if (slot) Me.wear(pup(), slot); };
    const tabs = () => { const T = $('.k-tabs'); T.innerHTML = Me.SLOTS.map(([s, n]) => `<button role="tab" data-tab="${s}" aria-selected="${s === tab}" tabindex="${s === tab ? 0 : -1}">${n}</button>`).join(''); const on = $('[aria-selected=true]', T); T.scrollLeft = on.offsetLeft - T.clientWidth / 2 + on.offsetWidth / 2; };
    const tile = x => { const ok = own(x), t = trial === x, on = t || trial?.slot !== x.slot && look[x.slot] === x.id; return `<button class="k-it${ok ? '' : ' iced'}${x.tier === 2 ? ' best' : ''}${t ? ' try' : ''}" data-it="${x.id}" aria-pressed="${on}" ${tint(x)}><span class="pic"><img src="${Me.thumb(x.id)}" alt="">${ok ? '' : '<i class="snow"></i>'}</span><b>${x.name}</b><small>${ok ? x.who ? mark(x.who) + buddy(x.who).name : x.old ? '전부터 있던 옷' : '기본' : `${mark(x.who)}<span class="sr">${buddy(x.who).name}에게 </span>${left(x)}마디 더`}</small></button>`; };
    const rack = fresh => {
      if (tab === 'eyes') grid.innerHTML = Me.EYES.map(([v, n]) => `<button class="k-it" data-set="${v}" aria-pressed="${look.eyes === v}"><span class="pic"><img src="${Me.thumb('fur-' + look.tone)}" alt="">${Me.face({ eyes: v, tone: look.tone }, 54)}</span><b>${n}</b></button>`).join('');
      else if (tab === 'tone') grid.innerHTML = Me.TONES3.map(([v, n]) => `<button class="k-it" data-set="${v}" aria-pressed="${look.tone === v}"><span class="pic"><img src="${Me.thumb('fur-' + v)}" alt=""></span><b>${n}</b></button>`).join('');
      else grid.innerHTML = all().filter(x => x.slot === tab).sort((a, b) => own(b) - own(a) || left(a) - left(b)).map(tile).join('');
      if (!fresh) return; grid.scrollTop = 0; if (!Me.still.matches) [...grid.children].forEach((b, n) => b.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 260, delay: n * 30, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'backwards' })); };
    const foot = () => {
      const x = trial, w = Me.item(look[tab]), n = mine().length, N = all().length; bar.className = x ? 'k-bar lit' : 'k-bar'; bar.style.setProperty('--c', x ? hue(x.who) : '');
      if (x) { const b = buddy(x.who); bar.innerHTML = `<div class="tx"><b>${x.name}${josa(x.name, '을', '를')} 입어보는 중</b><span>${b.name}에게 ${left(x)}마디만 더 하면 열려요.</span><i class="pr" role="img" aria-label="${x.need}마디 중 ${told(x.who)}마디"><i style="width:${told(x.who) / x.need * 100}%"></i></i></div><button class="btn" data-talk="${x.who}">${b.name}${ko(b)} 이야기하기</button>`; return; }
      bar.innerHTML = `<div class="tx"><b>${w ? w.name : `옷장에 ${n}벌이 있어요`}</b><span>${w ? `${w.who ? `${ga(buddy(w.who))} ${w.need === THAW ? '녹으면서' : `${w.need}마디를 채운 날`} 준 선물이에요.` : '처음부터 있던 옷이에요.'} 한 번 더 누르면 벗어요.` : n < N ? `아직 얼어 있는 옷이 ${N - n}벌 남았어요.` : '모든 옷을 다 모았어요.'}</span></div><button class="btn" data-x>다 됐어요</button>`; };
    const show = (slot, fresh) => { paint(slot); rack(fresh); foot(); }, keep = () => { saveS(); paintMe(); };
    const nm = () => { const b = $('.k-name'); b.innerHTML = A.S.name.trim() ? Brand.word(A.S.name.trim()) + '<svg viewBox="0 0 24 24"><path d="M5 19h3.500L19 8.500 15.500 5 5 15.500zM13 7.500 16.500 11"/></svg>' : '이름 짓기'; b.classList.toggle('pill', !A.S.name.trim()); b.setAttribute('aria-label', A.S.name.trim() ? `이름 바꾸기, 지금은 ${A.S.name.trim()}` : '이름 짓기'); };
    const f = $('#who'), hint = $('#whoh'), clean = e => { if (e.isComposing) return; if (/[ㄱ-ㅎㅏ-ㅣ가-힣]/.test(f.value)) hint.textContent = '한/영 키를 눌러 영어로 바꿔주세요.'; const v = f.value.toLowerCase().replace(/[^a-z ]/g, ''); if (v !== f.value) f.value = v; A.S.name = v; saveS(); };
    f.oninput = clean; f.addEventListener('compositionend', () => setTimeout(() => clean({})));
    const done = back => { $('.k-form').hidden = true; $('.k-name').hidden = false; hint.textContent = ''; A.S.name = f.value.trim(); saveS(); nm(); if (back) $('.k-name').focus({ preventScroll: true }); };
    $('.k-form').onsubmit = e => { e.preventDefault(); done(true); Me.pat(pup()); };
    $('.k-tabs').onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); const L = Me.SLOTS; tab = L[(L.findIndex(s => s[0] === tab) + d + L.length) % L.length][0]; trial = null; tabs(); show('', true); $('.k-tabs [aria-selected=true]').focus(); };
    pop.onclick = e => {
      const q = s => e.target.closest(s); let x;
      if (q('[data-x]')) return pop.close();
      if (x = q('[data-talk]')) { A.S.buddy = x.dataset.talk; saveS(); pop.close(); A.talk(); return; }
      if (x = q('[data-tab]')) { tab = x.dataset.tab; const had = trial; trial = null; tabs(); if (had) paint(); rack(true); foot(); }
      else if (q('.k-name')) { $('.k-name').hidden = true; $('.k-form').hidden = false; f.value = A.S.name; hint.textContent = '영어 소문자로 열 글자까지 쓸 수 있어요.'; f.focus(); f.select(); }
      else if (q('.k-me')) Me.pat(pup());
      else if (q('[data-mix]')) { trial = null; for (const s of Me.WEAR) { const c = ['', ...mine().filter(y => y.slot === s).map(y => y.id)].filter(v => v !== look[s]); look[s] = c[Math.floor(Math.random() * c.length)] || ''; if (Me.item(look[s])?.who) last = look[s]; } keep(); show('head'); $$('.k-me [data-l]').forEach((l, n) => setTimeout(() => Me.kick(l, 'on', 650), n * 70)); }
      else if (q('[data-off]')) { trial = null; for (const s of Me.WEAR) look[s] = ''; keep(); show(); Me.kick(pup(), 'hop', 700); }
      else if (x = q('[data-set]')) { const v = x.dataset.set; look[tab] = v; keep(); show(tab); $(`[data-set="${v}"]`, grid)?.focus({ preventScroll: true }); }
      else if (x = q('[data-it]')) { const y = Me.item(x.dataset.it); if (!own(y)) { trial = trial === y ? null : y; show(trial ? y.slot : ''); } else { trial = null; const on = look[y.slot] !== y.id; look[y.slot] = on ? y.id : ''; if (on) last = y.id; keep(); show(on ? y.slot : ''); } $(`[data-it="${y.id}"]`, grid)?.focus({ preventScroll: true }); }
    };
    if (!pop.open) pop.showModal(); nm(); tabs(); show(x0?.slot, true); paintMe();
    if (x0) { const b = $(`[data-it="${x0.id}"]`, grid); if (own(x0)) Me.kick(b, 'melted', 1200); b?.scrollIntoView({ block: 'nearest' }); b?.focus({ preventScroll: true }); } else $('.k-tabs [aria-selected=true]').focus({ preventScroll: true });
    pop.addEventListener('close', () => { if (!$('.k-form')?.hidden) A.S.name = f.value.trim(); saveS(); pop.innerHTML = ''; if (A.view !== 'growth') return paintMe(); const y = scrollY; A.grown(); scrollTo(0, y); $('[data-dress]')?.focus({ preventScroll: true }); }, { once: true });
  }
  return { open, told, left, own, all, mine, next, got };
};
