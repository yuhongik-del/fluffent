// 원 친구들: 미리 렌더링한 털공(a/<id>.webp)과 얼음(a/<id>-ice.webp)을 겹치고, 표정은 SVG로 그 위에서 움직인다.
// 표정 좌표는 심볼과 같은 격자: 원의 중심이 (0,0), 반지름이 50.
const Buddy = (() => {
  const E = (x, y = 10) => `<g class="eye"><rect x="${x - 4.700}" y="${y - 8.500}" width="9.400" height="17" rx="4.700"/></g>`;
  const mouth = (x = 3.5, y = 27) => `<ellipse class="mo" cx="${x}" cy="${y}" rx="4.600" ry="5.600"/>`;
  const spots = s => [[-34, 21], [-30, 17.5], [-26, 21], [33, 21], [37, 17.5], [41, 21]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.700" fill="#fff"/>`).join('');
  const FACE = {
    pico: E(-11.5) + E(18.5) + spots() + mouth(),
    puff: '<path class="ln" d="M-20 9q8 8 16 0M11 9q8 8 16 0"/>' + mouth(3.5, 26),
    zap: '<path class="ln sm" d="M-3 27q8 5 15-2"/>' + mouth(4, 27),
    earl: E(-14.2, 9.5) + E(21.800, 9.5) + mouth(4, 31),
    momo: E(-11.5) + E(18.5) + mouth(3.5, 25)
  };
  const COLD = { zap: '', earl: '<circle cx="-14" cy="10" r="3.800"/><circle cx="22" cy="10" r="3.800"/>' }, DOTS = '<circle cx="-11.500" cy="10" r="3.800"/><circle cx="18.500" cy="10" r="3.800"/>';
  const still = matchMedia('(prefers-reduced-motion:reduce)');
  let box = null, cur = null, talkT = 0;
  // ice: 1 꽁꽁 ~ 0 다 녹음
  function html(b, ice = 0) {
    return `<span class="bd${ice > .5 ? ' cold' : ''}" style="--ice:${ice};--fur:${ice >= 1 ? 0 : 1}"><img class="body fur" src="a/${b.id}.webp" alt=""><img class="body ice" src="a/${b.id}-ice.webp" alt=""><svg class="face" viewBox="-100 -100 200 200" aria-hidden="true"><g class="h">${FACE[b.id]}</g><g class="c">${COLD[b.id] ?? DOTS}<path class="ln" d="M-8 28q4-5 8 0t8 0 8 0"/></g></svg></span>`;
  }
  function melt(el, ice) { if (!el) return; el.style.setProperty('--ice', ice); el.style.setProperty('--fur', ice >= 1 ? 0 : 1); el.classList.toggle('cold', ice > .5); }
  function set(b, ice = 0) {
    const same = cur?.b.id === b.id; if (same && cur.ice === ice && box?.firstChild) return; cur = { b, ice }; if (!box) return;
    if (same && box.firstChild) melt(box.firstChild, ice); else box.innerHTML = html(b, ice);
  }
  function mount(el) { box = null; if (!el) return; box = document.createElement('span'); box.className = 'alive'; el.prepend(box); if (cur) { const c = cur; cur = null; set(c.b, c.ice); } }
  function kick(name, ms) { const e = box?.firstChild; if (!e) return; e.classList.remove(name); void e.offsetWidth; e.classList.add(name); setTimeout(() => e.classList.remove(name), ms); }
  let aim = 0; addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || still.matches || aim) return; aim = requestAnimationFrame(() => { aim = 0; document.querySelectorAll('.look .face').forEach(f => { const r = f.getBoundingClientRect(), x = e.clientX - r.x - r.width / 2, y = e.clientY - r.y - r.height / 2, d = Math.hypot(x, y) + 200; f.style.transform = `translate(${x / d * 1.8}%,${y / d * 1.6}%)`; }); }); }, { passive: true });
  return { html, set, melt, mount, hop: () => kick('hop', 600), talk() { const n = Date.now(); if (n - talkT > 450) { talkT = n; kick('talk', 420); } } };
})();
