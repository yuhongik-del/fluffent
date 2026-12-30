// Fluffent 아이덴티티: 동그란 친구들과 같은 원에서 나온 글자와 심볼.
// 글자 규칙: 굵기 W인 둥근 선 하나, 중심선 반지름 R인 원 하나. 소문자 높이는 늘 100.
const Brand = (() => {
  const W = 30, R = 35, a = W / 2, b = a + 2 * R, m = a + R, k = R * Math.SQRT1_2;
  const ring = x => `M${x} ${m}a${R} ${R} 0 1 1 ${2 * R} 0a${R} ${R} 0 1 1 ${-2 * R} 0`, q = 26;
  const A = {
    o: [100, ring(a)], a: [100, ring(a) + `M${b} ${m}V${b}`], p: [100, ring(a) + `M${a} ${m}V${b + 38}`],
    c: [90, `M${m + k} ${m - k}A${R} ${R} 0 1 0 ${m + k} ${m + k}`],
    e: [100, '', `<path d="M${b} ${m + 1}V${m}A${R} ${R} 0 1 0 ${m + k * .86} ${m + k * 1.11}" fill="none" stroke="currentColor" stroke-width="${W}"/><circle cx="${m + k * .86}" cy="${m + k * 1.11}" r="${W / 2}"/><path d="M${a} ${m - 8.5}H${b}V${m}H100V${m + .5}a8.5 8.5 0 0 1 -8.5 8.5H${a}z"/>`],
    u: [100, `M${a} ${a}V${m}a${R} ${R} 0 0 0 ${2 * R} 0V${a}`], n: [100, `M${a} ${b}V${m}a${R} ${R} 0 0 1 ${2 * R} 0V${b}`],
    m: [148, `M${a} ${b}V${a + 29.5}a29.500 29.500 0 0 1 59 0V${b}M${a + 59} ${a + 29.5}a29.500 29.500 0 0 1 59 0V${b}`],
    l: [W, `M${a} ${a - 40}V${b}`], i: [32, `M16 ${a}V${b}`, `<circle cx="16" cy="-24" r="16"/>`],
    f: [66, `M28 ${b}V${a - 40 + q}a${q} ${q} 0 0 1 ${q - 3} ${-q}M${a} ${a + 5}H51`], t: [66, `M28 ${a - 30}V${b - q}a${q} ${q} 0 0 0 ${q - 3} ${q}M${a} ${a + 5}H51`],
    r: [66, `M${a} ${b}V${m}a${R} ${R} 0 0 1 ${R} ${-R}`], z: [90, `M${a} ${a}H72L${a} ${b}H75`]
  };
  // 유저 이름까지 쓸 수 있게 채운 나머지 글자
  Object.assign(A, {
    ' ': [34, ''],
    b: [100, ring(a) + `M${a} ${a - 40}V${m}`], d: [100, ring(a) + `M${b} ${a - 40}V${b}`],
    g: [100, ring(a) + `M${b} ${m}V${b + 5}a${R} ${R} 0 0 1 ${-1.5 * R} ${R * .866}`], q: [100, ring(a) + `M${b} ${m}V${b + 38}`],
    h: [100, `M${a} ${a - 40}V${b}M${a} ${m}a${R} ${R} 0 0 1 ${2 * R} 0V${b}`],
    j: [50, `M34 ${a}V${b + 14}a24 24 0 0 1 -19 23.300`, `<circle cx="34" cy="-24" r="16"/>`],
    k: [88, `M${a} ${a - 40}V${b}M72 ${a}L${a} ${m + 10}M36 ${m - 7}L73 ${b}`],
    s: [82, '', `<path d="M61.700 19.200A27 18.750 0 1 0 41 50A27 18.750 0 1 1 20.300 80.800" fill="none" stroke="currentColor" stroke-width="25.500" stroke-linecap="round"/>`], // 세 줄이 겹치는 글자라 선을 조금 얇게
    v: [92, `M${a} ${a}L46 ${b}L77 ${a}`], w: [140, `M${a} ${a}L42.500 ${b}L70 ${a}L97.500 ${b}L125 ${a}`],
    x: [88, `M${a} ${a}L73 ${b}M73 ${a}L${a} ${b}`], y: [96, `M${a} ${a}V${m - 2}a33 33 0 0 0 66 0V${a}M81 ${m}V${b + 5}a${R} ${R} 0 0 1 ${-1.5 * R} ${R * .866}`]
  });
  const GAP = 9, KERN = { ff: -11, fe: -10, fl: -3, nt: -5, rl: -6, za: -4 };
  // p의 꼬리는 상자 아래로 내려간다. 그래야 모든 이름이 같은 크기로 나온다
  function word(t, cls = '') {
    let x = 0, out = ''; t = t.toLowerCase();
    [...t].forEach((c, i) => { const g = A[c]; if (!g) return;
      out += `<g transform="translate(${x} 0)">${g[1] ? `<path d="${g[1]}" fill="none" stroke="currentColor" stroke-width="${W}" stroke-linecap="round" stroke-linejoin="round"/>` : ''}${g[2] || ''}</g>`;
      x += g[0] + GAP + (KERN[c + (t[i + 1] || '')] || 0);
    });
    return `<svg class="word ${cls}" viewBox="0 -40 ${x - GAP} 140" role="img" aria-label="${t}"><g fill="currentColor" stroke="none">${out}</g></svg>`;
  }
  // 심볼: 200칸 격자, 원 중심 (100,104) 반지름 50
  const eye = (y = 114, c = '#fff') => `<rect x="86.500" y="${y - 8.500}" width="10" height="17" rx="5" fill="${c}"/><rect x="117" y="${y - 8.500}" width="10" height="17" rx="5" fill="${c}"/>`;
  const star = () => { let s = ''; for (let j = 0; j < 10; j++) { const r = j % 2 ? 41 : 64, a = j * Math.PI / 5 + .1; s += (j ? 'L' : 'M') + (100 + r * Math.sin(a)).toFixed(1) + ' ' + (104 - r * Math.cos(a)).toFixed(1); } return s + 'z'; };
  const HEX = { pico: '#ff2fa3', puff: '#aef03e', zap: '#ffe600', earl: '#1f62f0', momo: '#7f1ff0' };
  const M = {
    pico: ['<path d="M88 59 55 46 q-4-1-3.500 3L57 86zM112 59l33-13q4-1 3.500 3L143 86z" stroke-linejoin="round"/>', c => eye(114, c) + `<g fill="${c}"><circle cx="66" cy="124" r="1.900"/><circle cx="71" cy="120" r="1.900"/><circle cx="76" cy="124" r="1.900"/><circle cx="131" cy="124" r="1.900"/><circle cx="136" cy="120" r="1.900"/><circle cx="141" cy="124" r="1.900"/></g>`],
    puff: ['<circle cx="50" cy="107" r="18"/><circle cx="150" cy="107" r="18"/><g fill="none" stroke="currentColor" stroke-width="4"><circle cx="46" cy="132" r="7"/><circle cx="154" cy="132" r="7"/></g>', c => `<path d="M80 112q9 9 18 0M112 112q9 9 18 0" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`],
    zap: [`<path d="${star()}" stroke="currentColor" stroke-width="22" stroke-linejoin="round"/>`, c => `<path d="M69 102h64q4 0 3 6-2 16-16 16-12 0-15-13h-8q-3 13-15 13-14 0-16-16-1-6 3-6z" fill="${c}"/>`],
    earl: ['', c => `<path d="M84 58q28 0 44 28M84 58q16 4 26 26M84 58q-20 4-26 22" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><g fill="none" stroke="${c}" stroke-width="4"><rect x="77" y="102" width="26" height="22" rx="8"/><rect x="110" y="102" width="26" height="22" rx="8"/><path d="M103 111h7"/></g>`, null, bg => `<g transform="translate(6 6)"><rect x="128" y="128" width="42" height="30" rx="6" stroke="${bg}" stroke-width="9"/><path d="M141 129v-4q0-5 8-5t8 5v4" fill="none" stroke="currentColor" stroke-width="4"/><rect x="128" y="128" width="42" height="30" rx="6"/></g>`],
    momo: ['<path d="M60 66q4-16 20-18 18 4 21 20 2 12-4 21 -3 6 4 14 -18-2-25-13 -5-8-7-13z" transform="translate(200 0) scale(-1 1) translate(76 4)"/><path d="M60 66q4-16 20-18 18 4 21 20 2 12-4 21 -3 6 4 14 -18-2-25-13 -5-8-7-13z" transform="translate(76 4)"/>', c => eye(112, c) + `<circle cx="72" cy="126" r="6" fill="${c}" opacity=".55"/><circle cx="134" cy="124" r="6" fill="${c}" opacity=".55"/>`, null, bg => `<circle cx="154" cy="148" r="21" fill="${bg}"/><circle cx="154" cy="148" r="16.500"/><path d="M151 160l-6 24" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M154 148a4 4 0 0 1 4 4 9 9 0 0 1-13-4 10 10 0 0 1 10-9" fill="none" stroke="${bg}" stroke-width="3" stroke-linecap="round"/>`]
  };
  function mark(id, { color = 'currentColor', cut = '#fff', face = cut, cls = '' } = {}) {
    const m = M[id]; return `<svg class="mark ${cls}" viewBox="20 20 160 168" style="color:${color}" aria-hidden="true"><g fill="currentColor" stroke="none">${m[0]}${m[2] ? m[2](cut) : ''}<circle cx="100" cy="104" r="50"/>${m[1](face)}${m[3] ? m[3](cut) : ''}</g></svg>`;
  }
  const hue = id => HEX[id] && `var(--hex-${id},${HEX[id]})`; // 화면에 칠할 때 쓰는 색. 밤에는 남색 바탕에 묻히는 두 친구만 app.css에서 밝힌다
  return { word, mark, HEX, hue, ids: Object.keys(M) };
})();
