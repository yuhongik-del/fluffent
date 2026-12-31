// 움직임. 모두 transform과 opacity만 쓴다. html.go 가 없으면 아무 일도 하지 않는다
const Motion = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion:reduce)'), set = () => root.classList.toggle('go', !still.matches); set(); still.addEventListener?.('change', set); // 기기에서 움직임 줄이기를 켠 사람에게는 움직이지 않는다
  const on = () => root.classList.contains('go'), OUT = 'cubic-bezier(.23,1,.32,1)', SP = getComputedStyle(root).getPropertyValue('--spring').trim() || OUT;
  const box = e => e.getBoundingClientRect(), run = (e, k, o) => e && on() ? e.animate(k, { fill: 'backwards', ...o }) : null;
  const spring = (e, from, ms = 700, delay = 0) => run(e, [{ transform: from, opacity: 0 }, { opacity: 1, offset: .18 }, { transform: 'none', opacity: 1 }], { duration: ms, delay, easing: SP });
  const seen = (e, fn) => { if (!e || !on()) return; const io = new IntersectionObserver(x => { if (x.some(y => y.isIntersecting)) { io.disconnect(); fn(); } }, { threshold: .35 }); io.observe(e); };
  function letters(e, sel) { // 글자를 하나씩 나눈다. 읽어주는 이름은 그대로 둔다
    if (e.dataset.cut) return $$('.h1ch', e); e.dataset.cut = 1; const label = e.innerText.replace(/\s+/g, ' ').trim(), r = document.createElement('span'); r.className = 'sr'; r.style.cssText = 'left:0;top:0'; e.style.position = 'relative'; r.textContent = label;
    const w = document.createElement('span'); w.setAttribute('aria-hidden', 'true'); w.append(...e.childNodes); const walk = n => { if (n.nodeType === 3) { const f = document.createDocumentFragment(); n.data.split(/( )/).forEach(t => { if (t === ' ') return f.append(' '); if (!t) return; const g = document.createElement('span'); g.style.whiteSpace = 'nowrap'; for (const c of t) { const s = document.createElement('span'); s.className = 'h1ch'; s.textContent = c; g.append(s); } f.append(g); }); n.replaceWith(f); } else [...n.childNodes].forEach(walk); };
    [...w.childNodes].forEach(walk); e.append(w, r); return $$('.h1ch', w);
  }
  // 나타나기: 옆에서 살짝 미끄러져 와 앉는다. 구르지 않는다
  const settle = (bd, dir = 1, delay = 0) => run(bd, [{ transform: `translateX(${-dir * 7}%) rotate(${-dir * 3}deg)`, opacity: 0 }, { opacity: 1, offset: .5 }, { transform: 'none', opacity: 1 }], { duration: 420, delay, easing: OUT });
  function swap(host, out, inn, dir) { // 친구 바꾸기: 앞 친구는 옅어지고 새 친구가 그 자리에 앉는다
    if (!on()) return; const c = getComputedStyle(out), from = { transform: c.transform, opacity: c.opacity }; out.getAnimations().forEach(a => a.cancel()); out.classList.add('ghosted'); host.append(out);
    out.animate([from, { transform: `translateX(${dir * 5}%)`, opacity: 0 }], { duration: 150, easing: 'ease-out', fill: 'forwards' }).onfinish = () => out.remove(); settle(inn, dir, 70);
  }
  const pokes = new WeakMap(); function poke(bd) { // 누르면 바로 눌렸다가 통 튄다. 또 누르면 지금 자세에서 이어진다. 언 친구는 튀지 못하고 바르르 떤다
    if (!on() || !bd) return; const p = pokes.get(bd), from = p?.playState === 'running' ? getComputedStyle(bd).transform : 'none'; p?.cancel(); const ice = bd.classList.contains('cold') && !bd.classList.contains('chill');
    pokes.set(bd, run(bd, ice ? [{ transform: from }, { transform: 'translateX(-1.4%) rotate(-1.6deg)' }, { transform: 'translateX(1.3%) rotate(1.5deg)' }, { transform: 'translateX(-.9%) rotate(-1deg)' }, { transform: 'translateX(.5%) rotate(.5deg)' }, { transform: 'none' }] : [{ transform: from }, { transform: 'translateY(1.5%) scale(1.045,.945)', offset: .2 }, { transform: 'translateY(-5%) scale(.985,1.02)', offset: .55 }, { transform: 'translateY(.4%) scale(1.012,.988)', offset: .82 }, { transform: 'none' }], { duration: ice ? 380 : 460, easing: 'ease-in-out' }));
  }
  const bits = (x, y, n, size, color, far) => { for (let i = 0; i < n; i++) { const b = document.createElement('span'), a = i / n * 6.283 + Math.random() * .5, d = far * (.65 + Math.random() * .5), s = size * (.5 + Math.random() * .8); b.className = 'bit'; b.style.cssText = `width:${s}px;height:${s}px;background:${color}`; document.body.append(b); const X = x - s / 2, Y = y - s / 2, dx = Math.cos(a) * d, dy = Math.sin(a) * d;
    b.animate([{ transform: `translate(${X}px,${Y}px)` }, { transform: `translate(${X + dx * .8}px,${Y + dy - far * .3}px)`, offset: .4, easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: `translate(${X + dx}px,${Y + dy + far * .8}px) scale(.3)`, opacity: .9 }], { duration: 750 + Math.random() * 250, easing: OUT }).onfinish = () => b.remove(); } };
  const from = (bd, d) => run(bd, [{ transform: `translateX(${d * 34}%) scale(.72)`, opacity: .4 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: OUT });
  // 폰의 대화 화면에서는 친구가 작으니, 녹는 순간만 화면 가운데로 크게 나왔다가 제자리로 돌아간다
  function moment(bd, hue, b) {
    const w = bd.closest('.who'), al = bd.parentNode, r = box(al), H = window.visualViewport?.height || innerHeight, k = Math.min(innerWidth * 1.25, H * .8) / r.width, x = innerWidth / 2 - r.x - r.width / 2, y = H * .44 - r.y - r.height / 2, at = `translate(${x}px,${y}px) scale(${k})`;
    const v = document.createElement('div'); v.className = 'veil'; v.setAttribute('aria-hidden', 'true'); v.style.setProperty('--h', hue); v.style.setProperty('--mate', `var(--mate-${b.id})`); v.innerHTML = `<b>${window.Brand ? Brand.word(b.id) : b.name}</b><span>다 녹았어요!</span>`; w.prepend(v); w.classList.add('moment');
    const T = 2300; al.animate([{ transform: 'none', easing: OUT }, { transform: at, offset: .17 }, { transform: at, offset: .82, easing: 'cubic-bezier(.77,0,.175,1)' }, { transform: 'none' }], { duration: T, composite: 'replace' }); bd.classList.add('cold', 'c2');
    setTimeout(() => { bd.classList.remove('cold', 'c2'); if (bd.isConnected) burst(bd, hue); }, T * .24);
    v.animate([{ opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: 1, offset: .82 }, { opacity: 0 }], { duration: T, fill: 'forwards' }).onfinish = () => { v.remove(); w.classList.remove('moment'); };
  }
  function melt(bd, hue, b) { // 다 녹는 순간: 얼음 조각이 튀고 털공이 통통 튄다
    if (!on() || !bd) return; if (b && innerWidth < 861 && bd.closest('.who')) return moment(bd, hue, b); burst(bd, hue);
  }
  function burst(bd, hue) {
    if (!on() || !bd) return; const r = box(bd), x = r.x + r.width / 2, y = r.y + r.height / 2; bits(x, y, 18, r.width * .055, '#b9d8ee', r.width * .42);
    const h = document.createElement('span'); h.className = 'halo'; h.style.background = hue; bd.append(h); h.animate([{ transform: 'scale(.6)', opacity: .5 }, { transform: 'scale(3.4)', opacity: 0 }], { duration: 900, easing: OUT }).onfinish = () => h.remove();
    bd.animate([{ transform: 'scale(.8,.86)' }, { transform: 'none' }], { duration: 900, easing: SP });
  }
  function gift(hue) { // 건넨 말이 온기 한 점이 되어 내 캐릭터로 날아간다
    if (!on()) return; setTimeout(() => { const from = $('.gave>b i') || $$('.m.u .tx').at(-1), to = [$('.tally canvas'), $('#count canvas'), $('#nav [href="#closet"] svg')].find(e => e && box(e).width && box(e).bottom > 0 && box(e).top < innerHeight); if (!from || !to) return; const a = box(from), z = box(to), s = 26, b = document.createElement('span'); b.className = 'bit'; b.style.cssText = `width:${s}px;height:${s}px;background:${hue}`; document.body.append(b);
      const x0 = a.x + a.width / 2 - s / 2, y0 = a.y + a.height / 2 - s / 2, x1 = z.x + z.width / 2 - s / 2, y1 = z.y + z.height / 2 - s / 2, K = []; for (let i = 0; i <= 14; i++) { const t = i / 14, up = Math.sin(t * Math.PI) * 90; K.push({ transform: `translate(${x0 + (x1 - x0) * t}px,${y0 + (y1 - y0) * t - up}px) scale(${.4 + Math.sin(Math.min(1, t * 1.5) * Math.PI * .72) * .9})` }); }
      b.animate(K, { duration: 780, easing: 'cubic-bezier(.5,.05,.4,1)' }).onfinish = () => { b.remove(); if (!to.isConnected) return; bits(x1 + s / 2, y1 + s / 2, 7, 9, hue, 34); to.animate([{ transform: 'scale(1.35,.72)' }, { transform: 'none' }], { duration: 650, easing: SP }); to.parentNode.animate([{ transform: 'scale(1.12)' }, { transform: 'none' }], { duration: 500, easing: SP }); }; }, 120);
  }
  const kick = (bd, name) => { const K = { hop: [{ transform: 'none' }, { transform: 'scale(1.03,.965)', offset: .18 }, { transform: 'translateY(-4%) scale(.985,1.02)', offset: .5 }, { transform: 'scale(1.015,.985)', offset: .8 }, { transform: 'none' }], no: [{ transform: 'none' }, { transform: 'translateX(-1.6%)' }, { transform: 'translateX(1.6%)' }, { transform: 'translateX(-1%)' }, { transform: 'none' }], jump: [{ transform: 'none' }, { transform: 'scale(1.06,.92)', offset: .16 }, { transform: 'translateY(-11%) scale(.97,1.04)', offset: .5 }, { transform: 'scale(1.04,.95)', offset: .8 }, { transform: 'none' }] }; run(bd, K[name], { duration: { hop: 420, no: 320, jump: 640 }[name], easing: 'ease-in-out' }); };
  // 한 무리가 차례로 톡톡 튄다
  const wave = (list, gap = 70) => list.forEach((e, i) => run(e, [{ transform: 'none' }, { transform: 'translateY(-6%) scale(.985,1.02)', offset: .4 }, { transform: 'scale(1.02,.98)', offset: .72 }, { transform: 'none' }], { duration: 560, delay: i * gap, easing: OUT }));
  const say = p => letters(p).forEach((c, i) => run(c, [{ transform: 'none' }, { transform: 'translateY(-.2em)', offset: .35 }, { transform: 'none' }], { duration: 460, delay: i * 26, easing: OUT }));
  let lapT = 0, lapW = 0; const stopLap = () => { clearInterval(lapT); clearTimeout(lapW); lapT = lapW = 0; };
  ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(k => addEventListener(k, stopLap, { passive: true })); addEventListener('pointermove', e => { if (lapT && e.target.closest?.('.join,.picks')) stopLap(); }, { passive: true });
  function lap(ids, go) { stopLap(); if (!on()) return; let i = 0; lapW = setTimeout(() => { if (document.body.className !== 'v-meet' || lapT) return; lapT = setInterval(() => { if (document.body.className !== 'v-meet' || document.hidden) return; i++; go(ids[i % ids.length]); if (i >= ids.length) stopLap(); }, 2300); }, 900); }
  const V = {
    meet() {
      const h = $('.intro h1'), L = letters(h), cut = 6; L.forEach((c, i) => i < cut ? run(c, [{ transform: 'translateY(-1.5em) rotate(8deg)', opacity: 0, easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: 'none', opacity: 1, offset: .6 }, { transform: 'translateY(-.06em)', offset: .78 }, { transform: 'none' }], { duration: 520, delay: i * 45 }) : spring(c, 'translateY(.5em) scale(1.25,.2)', 900, 300 + (i - cut) * 45));
      const drop = (e, i) => run(e, [{ translate: '0 -9%', opacity: 0 }, { translate: '0 0', opacity: 1 }], { duration: 520, delay: 60 + i * 60, easing: OUT });
      $$('.picks .bd').forEach(drop); $$('.solo .bd').forEach(e => drop(e, 1)); $$('.picks .cap').forEach((e, i) => spring(e, 'scale(.6)', 500, 640 + i * 95)); $$('.picks [aria-checked=true] .ne,.solo .ne').forEach(e => spring(e, 'translateY(14px) scale(.7)', 650, 980)); spring($('.join'), 'translateY(70%)', 900, 260); run($('.intro p'), [{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 300 });
    },
    home(first) {
      const bd = $('.orb .alive>.bd'); if (first) { spring($('.big1 h1'), 'translateY(16px)', 500, 40); settle(bd, 1); $$('.orb .ring circle').forEach((c, i, a) => { c.style.transformBox = 'fill-box'; c.style.transformOrigin = 'center'; run(c, [{ transform: 'scale(0.01)' }, { transform: 'none' }], { duration: 520, delay: 380 + i / a.length * 620, easing: SP }); }); run($('.host'), [{ transform: 'translateY(16%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 480, delay: 260, easing: OUT }); }
      const s = $('.big1 .say'); if (s) { s.style.transformOrigin = '50% 100%'; spring(s, 'translateY(10px) scale(.92)', 560, first ? 180 : 60); }
      if (first) { seen($('.pals'), () => wave($$('.pals .rn'))); } const p = $('.today .phrase'); if (p && first) { const L = letters(p); L.forEach(c => c.style.opacity = on() ? 0 : ''); seen(p, () => L.forEach((c, i) => { c.style.opacity = ''; spring(c, 'translateY(.55em) scale(1.2,.3)', 800, i * 34); })); }
    },
    chat() { const bd = $('.who .alive>.bd'); if (bd) settle(bd, 1); $$('.log .m,.log .vibe').slice(-3).forEach((e, i) => { e.style.transformOrigin = e.classList.contains('u') ? '100% 100%' : '0 100%'; spring(e, 'translateY(10px) scale(.95)', 520, 30 + i * 60); }); $$('.opens button').forEach((e, i) => spring(e, 'translateY(12px) scale(.95)', 520, 140 + i * 50)); },
    practice() { drill(); }, words() { $$('.list li').slice(0, 8).forEach((e, i) => run(e, [{ transform: 'translateY(12px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, delay: i * 45, easing: OUT })); $$('.list li .lv').slice(0, 8).forEach((e, i) => [...e.children].forEach((d, k) => run(d, [{ transform: 'scale(.2)' }, { transform: 'none' }], { duration: 480, delay: 260 + i * 45 + k * 60, easing: SP }))); },
    growth(first) {
      const d = $('.doll'); if (d && first) run(d, [{ transform: 'translateY(6%) scale(.96)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 480, easing: OUT });
      seen($('.days'), () => $$('.days div').forEach((c, k) => { const b = $$('i', c), n = b.length; b.reverse().forEach((e, i) => run(e, [{ transform: 'translateY(-260px)', opacity: 0, easing: 'cubic-bezier(.5,0,.9,.6)' }, { opacity: 1, offset: .2 }, { transform: 'none', opacity: 1, offset: .62, easing: OUT }, { transform: `translateY(${-14 / (i + 1)}px) scale(.98,1.02)`, offset: .8, easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: 'none' }], { duration: 760, delay: k * 34 + i * 75 })); }));
      seen($('.crew'), () => wave($$('.crew .bd'), 90));
    }
  };
  function drill() { const p = $('.drill .pal .bd'); if (p) settle(p, -1); soft($$('.drill>.to,.drill>.foot')); $$('.slots i').forEach((e, i) => { e.style.setProperty('--n', i); run(e, [{ transform: 'scale(.5)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, delay: 30 + i * 8, easing: SP }); }); $$('.drill .got li').forEach((e, i) => spring(e, 'translateY(24px)', 650, 120 + i * 80)); if ($('.drill .fin')) { letters($('.drill .fin')).forEach((c, i) => spring(c, 'translateY(.6em) scale(1.2,.3)', 800, i * 28)); } }
  // 화면 넘기기: 폰에서는 앞 화면이 옅어지면서 다음 화면이 겹쳐 나온다. 뚝 바뀌지 않는다
  const turn = fn => { if (!on() || innerWidth > 860 || !document.startViewTransition || document.hidden) return fn(); const t = document.startViewTransition(fn); [t.ready, t.finished].forEach(p => p.catch(() => {})); };
  // 같은 자리에서 글만 바뀔 때는 새 글이 배어 나온다
  const soft = (list, ms = 280) => list.forEach(e => run(e, [{ opacity: 0 }, { opacity: 1 }], { duration: ms, easing: 'ease' }));
  // 펼치고 접기: 아래에 있던 것들이 순간이동하지 않고 새 자리로 미끄러진다. 새로 나온 것은 배어 나온다
  function shift(host, fn, fresh) {
    const key = e => e.dataset.i ?? e, pos = new Map([...host.children].map(e => [key(e), box(e).top])); fn(); if (!on()) return;
    [...host.children].forEach(e => { const y = pos.get(key(e)), d = y === undefined ? 0 : y - box(e).top; if (Math.abs(d) > 1 && Math.abs(d) < innerHeight) run(e, [{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 260, easing: OUT }); }); soft($$(fresh, host));
  }
  let was = '', wasN = null;
  function enter(view) { const first = view !== was; was = view; V[view]?.(first); // 지금 있는 자리의 밑줄이 미끄러진다
    const n = $('#nav a[aria-current]'); if (n && on() && innerWidth > 860) { const r = box(n); if (wasN && wasN.x !== r.x && r.width) n.animate([{ transform: `translateX(${wasN.x - r.x}px) scaleX(${(wasN.width - 34) / (r.width - 34)})` }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.3,1.25,.4,1)', pseudoElement: '::after' }); if (r.width) wasN = r; } }
  let had = 0, hadOf = null; function said(log) { const m = $$('.m', log), k = m.length, u = m.at(-1); if (hadOf === log && k > had) m.slice(had).forEach((e, i) => { const me = e.classList.contains('u'); e.style.transformOrigin = me ? '100% 100%' : '0 100%'; spring(e, me ? 'translateY(70px) scale(.7)' : 'translateY(10px) scale(.6)', 620, i * 90); }); else if (hadOf === log && u && u.classList.contains('b') && !$('.dots', u)) { const t = $('.tx', u); t.style.transformOrigin = '0 50%'; run(t, [{ transform: 'scale(.55,.8)' }, { transform: 'none' }], { duration: 620, easing: SP }); } had = k; hadOf = log; }
  document.addEventListener('click', e => { if (e.target.closest('[data-say]')) { const p = e.target.closest('.today')?.querySelector('.phrase'); if (p && on()) say(p); } });
  return { turn, soft, shift, enter, from, swap, poke, melt, gift, lap, said, drill, kick, wave, on };
})();
