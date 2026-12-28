// 문장부호 친구들. Blender로 미리 렌더링한 몸(a/<id>-<단계>.webp) 위에 표정과 옷을 얹는다.
// 단계는 data.js의 STAGES 순서와 같다: 0 얼음, 1~5 점점 길어지는 털.
const Buddy3D = (() => {
  const eye = (x, y, rx, ry) => `<g class="eye"><ellipse class="f" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/><circle class="w" cx="${x + rx * .3}" cy="${y - ry * .42}" r="${rx * .3}"/></g>`;
  const COLDFACE = '<g class="c"><circle class="f" cx="28" cy="34" r="6"/><circle class="f" cx="92" cy="34" r="6"/><path d="M40 62q5-7 10 0t10 0 10 0 10 0" stroke-width="5"/></g>';
  // f: 얼굴 [왼쪽%, 위%, 너비%, 기울기, 120x80 안의 그림]. sh: 그림자 높이. head/face/neck: 옷 자리 [가로%, 세로%, 크기, 기울기]
  const LOOK = {
    pico: { sh: '3%', head: [49.5, 19.5, 1, 0], face: [49.8, 27, 1, 0], neck: [48.5, 61, 1, 0], f: [[34.5, 19, 31, 0, eye(26, 38, 11, 13) + eye(94, 34, 14, 17) + '<path d="M82 6q11-7 22 0" stroke-width="6"/><ellipse class="f" cx="60" cy="66" rx="7" ry="9"/>']] },
    puff: { sh: '20%', head: [32, 34, .86, -14], face: [30.5, 45.5, .9, -8], neck: [44, 58, .8, 28], f: [[17, 37, 28, -8, '<path d="M14 34q13 13 26 0M80 34q13 13 26 0"/><path d="M50 60q10 8 20 0" stroke-width="6"/>']] },
    zap: { sh: '3%', head: [51.5, 19, .98, 0], face: [51, 30.5, .95, 0], neck: [49, 62, .9, 0], f: [[37, 22, 28, 0, '<g class="eye"><path d="M16 20l26 5M104 14l-26 8" stroke-width="9"/><circle class="f" cx="30" cy="42" r="8"/><circle class="f" cx="90" cy="42" r="8"/></g><path class="f" d="M40 58h40q-2 20-20 20t-20-20z"/>']] },
    earl: { sh: '8%', head: [49, 25, 1.1, 0], face: [50, 41, 1.02, 0], neck: [55, 62, 1, -14], f: [[35, 32, 30, 0, '<g class="eye"><path class="f" d="M11 30h32v8a16 16 0 0 1-32 0zM77 30h32v8a16 16 0 0 1-32 0z"/><circle class="w" cx="33" cy="37" r="4"/><circle class="w" cx="99" cy="37" r="4"/></g><path d="M7 29q20-7 40 0M73 29q20-7 40 0" stroke-width="6"/><path d="M48 66q13 8 26-2" stroke-width="6"/>']] },
    momo: { sh: '17%', head: [40.5, 26, .6, 14], ears: [30, 50, .72, -5], face: [29.5, 55.5, .7, -5], neck: [48.5, 72, .72, 0], f: [[19, 50, 21, -5, eye(28, 34, 13, 16) + eye(92, 34, 13, 16) + '<path d="M44 62q16 18 32 0" stroke-width="8"/>'], [54, 50, 21, 5, '<path d="M12 38q15-14 30 0M78 38q15-14 30 0" stroke-width="9"/><path d="M50 62q10 7 20 0" stroke-width="8"/>']] }
  };
  const SLOT = { sprout: 'head', beanie: 'head', party: 'head', tophat: 'head', crown: 'head', antenna: 'head', headphones: 'head', earmuffs: 'head', glasses: 'face', shades: 'face', bowtie: 'neck', scarf: 'neck' };
  // 옷 그림의 [너비%, 기준점 가로%, 기준점 세로%, 자리에서 내리기%]
  const CUT = { sprout: [21, 50, 92, -7], beanie: [36, 50, 100, 0], party: [19, 50, 96, -5], tophat: [32, 50, 88, -3], crown: [25, 50, 92, -4], antenna: [30, 50, 92, -4], headphones: [46, 50, 62, 5], earmuffs: [46, 50, 66, 5], glasses: [36, 50, 50, 0], shades: [36, 50, 50, 0], bowtie: [27, 50, 50, 0], scarf: [27, 50, 25, -2] };
  const still = matchMedia('(prefers-reduced-motion:reduce)');
  let host = null, box = null, cur = null;
  const src = (id, k) => `a/${id}-${k}.webp`;
  function wearing(id, fit) {
    return ['neck', 'face', 'head'].map(s => { const it = fit?.[s]; if (!CUT[it]) return ''; const [x, y, z, r] = (/^(headphones|earmuffs)$/.test(it) && LOOK[id].ears) || LOOK[id][s], [w, ax, ay, dy] = CUT[it];
      return `<img class="item" src="a/${it}.webp" alt="" style="left:${x}%;top:${y + dy * z}%;width:${w * z}%;transform:translate(-${ax}%,-${ay}%) rotate(${r}deg);transform-origin:${ax}% ${ay}%">`; }).join('');
  }
  const faces = id => LOOK[id].f.map(([x, y, w, r, s]) => `<svg class="face" viewBox="0 0 120 80" style="left:${x}%;top:${y}%;width:${w}%;rotate:${r}deg" aria-hidden="true"><g class="h">${s}</g>${COLDFACE}</svg>`).join('');
  // cold: 떨고 있는 표정. both: 얼음과 털을 함께 두고 .cold 로 오간다
  function html(b, k = 4, fit = {}, { cold = false, both = false } = {}) {
    return `<span class="bd${cold ? ' cold' : ''}${both ? ' both' : ''}" style="--sh:${LOOK[b.id].sh}">${both ? `<img class="body ice" src="${src(b.id, 0)}" alt="">` : ''}<img class="body fur" src="${src(b.id, k)}" alt="">${faces(b.id)}${wearing(b.id, fit)}</span>`;
  }
  function set(b, k, fit = {}, cold = false) {
    const next = { b, k, fit, cold, key: [b.id, k, cold, JSON.stringify(fit || {})].join() }; if (cur?.key === next.key && box?.firstChild) return;
    const old = cur; cur = next; if (!box) return;
    const was = old && old.b.id === b.id && old.k !== k && box.querySelector('.body');
    box.innerHTML = html(b, k, fit, { cold });
    if (was && !still.matches) { was.classList.add('gone'); box.firstChild.prepend(was); setTimeout(() => was.remove(), 700); }
  }
  function mount(el) { host = el; box = null; if (!el) return; box = document.createElement('span'); box.className = 'alive'; el.prepend(box); if (cur) { const c = cur; cur = null; set(c.b, c.k, c.fit, c.cold); } }
  function kick(name, ms) { const e = box?.firstChild; if (!e) return; e.classList.remove(name); void e.offsetWidth; e.classList.add(name); setTimeout(() => e.classList.remove(name), ms); }
  let talkT = 0;
  // 눈길이 마우스를 따라간다
  let aim = 0; addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || still.matches || aim) return; aim = requestAnimationFrame(() => { aim = 0; document.querySelectorAll('.look .face').forEach(f => { const r = f.getBoundingClientRect(), x = e.clientX - r.x - r.width / 2, y = e.clientY - r.y - r.height / 2, d = Math.hypot(x, y) + 200; f.style.transform = `translate(${x / d * 5}%,${y / d * 7}%)`; }); }); }, { passive: true });
  return { html, set, mount, SLOT, CUT, hop: () => kick('hop', 600), talk() { const n = Date.now(); if (n - talkT > 450) { talkT = n; kick('talk', 420); } } };
})();
