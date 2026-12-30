// 원 친구들: 같은 털공을 네 번 렌더링했다. 다 녹은 털(a/<id>.webp), 서리가 거의 걷힌 털(-thaw), 조금 걷힌 털(-mid), 서리 앉은 털(-frost). 겹쳐 두고 녹을 때 서서히 바꾼다. 표정은 SVG로 그 위에서 움직인다.
// 표정 좌표는 심볼과 같은 격자: 원의 중심이 (0,0), 반지름이 50.
const Buddy = (() => {
  const E = (x, y = 10) => `<g class="eye"><rect x="${x - 4.700}" y="${y - 8.500}" width="9.400" height="17" rx="4.700"/></g>`;
  const mouth = (x = 3.5, y = 27) => `<ellipse class="mo" cx="${x}" cy="${y}" rx="4.600" ry="5.600"/>`;
  const spots = s => [[-34, 21], [-30, 17.5], [-26, 21], [33, 21], [37, 17.5], [41, 21]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.700" fill="#fff"/>`).join('');
  const FACE = {
    pico: E(-11.5) + E(18.5) + spots() + mouth(),
    puff: '<path class="ln" d="M-20 9q8 8 16 0M11 9q8 8 16 0"/>' + mouth(3.5, 26),
    zap: '<path class="ln sm smile" d="M-3 27q8 5 15-2"/>' + mouth(4, 27),
    earl: E(-14.2, 9.5) + E(21.800, 9.5) + mouth(4, 31),
    momo: E(-11.5) + E(18.5) + mouth(3.5, 25)
  };
  // 언 얼굴: 녹을수록 물결 입이 풀려 웃는다.
  const D = (a, b, y = 10) => `<circle cx="${a}" cy="${y}" r="3.800"/><circle cx="${b}" cy="${y}" r="3.800"/>`;
  // 얼어 있어도 성격은 보인다: [눈, 꽁꽁 언 입, 조금 녹은 입, 거의 녹은 입]
  const COLDS = {
    pico: [D(-11.5, 18.5, 8), 'M3.500 21a5 6 0 1 0 .01 0', 'M3.500 22a4 4.500 0 1 0 .01 0', 'M-5 24q8.500 10 17 0'],
    puff: ['<path class="ln" d="M-20 9q8 8 16 0M11 9q8 8 16 0"/>', 'M-3 26q6.500 4 13 0', 'M-4 26q7.500 5 15 0', 'M-5 26q8.500 7 17 0'],
    zap: ['', 'M-6 30q9 1 18-6', 'M-5 28q9 3 17-4', 'M-3 26q8 6 15-2'],
    earl: [D(-14, 22), 'M-3 31h14', 'M-2 31q6 1.500 12 0', 'M-3 30q7 4 14 0'],
    momo: [D(-11.5, 18.5, 7), 'M-8 27q4-5 8 0t8 0 8 0', 'M-4 27q4-4 8 0t8 0', 'M-5 25q8.500 7 17 0']
  };
  const cold = b => COLDS[b.id][0] + COLDS[b.id].slice(1).map((d, i) => `<path class="ln l${i}" d="${d}"/>`).join('');
  const lv = ice => ice === 'chill' ? ' cold c1 chill' : ice <= 0 ? '' : ice > .9 ? ' cold c0' : ice > .5 ? ' cold c1' : ' cold c2';
  const CHIPS = [...Array(12)].map((_, i) => { const a = i / 12 * 2 * Math.PI + .2, r = i % 2 ? 92 : 76; return `<circle r="${i % 3 ? 5 : 8}" style="--x:${(r * Math.cos(a)).toFixed(0)}px;--y:${(r * Math.sin(a)).toFixed(0)}px"/>`; }).join('');
  const still = matchMedia('(prefers-reduced-motion:reduce)');
  const ORDER = ['pico', 'puff', 'zap', 'earl', 'momo'];
  let box = null, cur = null, talkT = 0;
  // ice: 1 꽁꽁 ~ 0 다 녹음, 'chill' 털은 그대로인데 추워함
  // all: 이 자리에서 녹거나 얼 수 있어서 모든 단계의 그림이 필요하다
  const STAGE = [['thaw', i => i === 'chill' || i > 0 && i <= .5], ['mid', i => i > .5 && i <= .9], ['frost', i => i > .9]];
  function html(b, ice = 0, all = false) {
    return `<span class="bd f-${b.id}${lv(ice)}"><span class="in"><img class="body fur" src="a/${b.id}.webp" alt="">${STAGE.filter(([, on]) => all || on(ice)).map(([k]) => `<img class="body ${k}" src="a/${b.id}-${k}.webp" alt="">`).join('')}<svg class="face" viewBox="-100 -100 200 200" aria-hidden="true"><g class="chips">${CHIPS}</g><g class="h">${FACE[b.id]}</g><g class="c">${cold(b)}</g></svg></span><span class="puffs" aria-hidden="true"><i></i><i></i><i></i></span></span>`;
  }
  function melt(el, ice) {
    if (!el) return; const was = el.classList.contains('cold') && !el.classList.contains('chill'); el.classList.remove('cold', 'chill', 'c0', 'c1', 'c2', 'pop'); lv(ice).trim().split(' ').filter(Boolean).forEach(c => el.classList.add(c));
    if (was && ice <= 0) { if (Motion.on()) { Motion.melt(el, Brand.HEX[cur?.b.id], cur?.b); return; } void el.offsetWidth; el.classList.add('pop'); setTimeout(() => el.classList.remove('pop'), 750); }
  }
  function set(b, ice = 0, quiet = false) { // quiet: 움직임 없이 바로 바뀐다
    const was0 = cur?.b.id, same = was0 === b.id; if (same && cur.ice === ice && box?.firstChild) return; cur = { b, ice }; if (!box) return;
    if (same && box.firstChild) melt(box.firstChild, ice); else { const out = box.firstChild, back = out && ORDER.indexOf(b.id) < ORDER.indexOf(was0); box.innerHTML = html(b, ice, true); if (out && !quiet) Motion.swap(box, out, box.firstChild, back ? -1 : 1); }
  }
  function mount(el) { box = null; if (!el) return; box = document.createElement('span'); box.className = 'alive'; el.prepend(box); if (cur) { const c = cur; cur = null; set(c.b, c.ice); } }
  // 말하는 입: 열려 있는 동안 웃는 입은 숨는다. 연달아 불러도 끊기지 않고 이어진다
  let shut = 0; function open(ms) { const e = box?.firstChild; if (!e) return; clearTimeout(shut); e.classList.add('yap'); shut = setTimeout(() => e.classList.remove('yap'), ms); }
  let aim = 0, back = 0; const gaze = e => { if (still.matches || aim) return; aim = requestAnimationFrame(() => { aim = 0; document.querySelectorAll('.look .face').forEach(f => { const r = f.getBoundingClientRect(), x = e.clientX - r.x - r.width / 2, y = e.clientY - r.y - r.height / 2, d = Math.hypot(x, y) + 200; f.style.transform = `translate(${x / d * 1.8}%,${y / d * 1.6}%)`; }); }); };
  // 마우스는 따라다니며 보고, 손가락은 누른 곳을 잠깐 바라본다
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') gaze(e); }, { passive: true });
  addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') return; gaze(e); clearTimeout(back); back = setTimeout(() => document.querySelectorAll('.look .face').forEach(f => f.style.transform = ''), 1100); }, { passive: true });
  return { html, set, melt, mount, hop() { open(300); Motion.poke(box?.firstChild); }, talk() { const n = Date.now(); if (n - talkT > 450) { talkT = n; open(220); } } };
})();
