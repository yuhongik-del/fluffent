// Fluffent 아이덴티티: 동그란 친구들과 같은 원에서 나온 글자와 심볼.
// 글자 규칙: 굵기 W인 둥근 선 하나, 중심선 반지름 R인 원 하나. 소문자 높이는 늘 100, 대문자와 숫자는 140.
const Brand = (() => {
  const W = 30, R = 35, a = W / 2, b = a + 2 * R, m = a + R, k = R * Math.SQRT1_2;
  const ring = x => `M${x} ${m}a${R} ${R} 0 1 1 ${2 * R} 0a${R} ${R} 0 1 1 ${-2 * R} 0`;
  const bold = (w, d) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`, dot = (x, y, r = 16) => `<circle cx="${x}" cy="${y}" r="${r}"/>`;
  const A = {
    o: [100, ring(a)], a: [100, ring(a) + `M${b} ${m}V${b}`], p: [100, ring(a) + `M${a} ${m}V${b + 38}`],
    c: [90, `M${m + k} ${m - k}A${R} ${R} 0 1 0 ${m + k} ${m + k}`],
    e: [100, '', bold(24, 'M12 49H88A38 38 0 1 0 65.500 84.700')], // 가로획까지 세 줄이 겹쳐서 처음부터 끝까지 같은 굵기로 조금 얇게
    u: [100, `M${a} ${a}V${m}a${R} ${R} 0 0 0 ${2 * R} 0V${a}`], n: [100, `M${a} ${b}V${m}a${R} ${R} 0 0 1 ${2 * R} 0V${b}`],
    m: [148, `M${a} ${b}V${a + 29.5}a29.500 29.500 0 0 1 59 0V${b}M${a + 59} ${a + 29.5}a29.500 29.500 0 0 1 59 0V${b}`],
    l: [W, `M${a} ${a - 40}V${b}`], i: [32, `M16 ${a}V${b}`, `<circle cx="16" cy="-24" r="16"/>`],
    // f와 t는 서로 뒤집은 모양이고 가로획은 오른쪽으로만 뻗는다. 나란한 f 둘은 가로획 하나로 손을 잡는다(ﬀ)
    f: [62, 'M15 85V10a35 35 0 0 1 32 -34.900M15 21H46'], t: [62, 'M15 -14V50a35 35 0 0 0 32 34.900M15 21H46'],
    ﬀ: [127, 'M15 85V10a35 35 0 0 1 32 -34.900M80 85V10a35 35 0 0 1 32 -34.900M15 21H111'],
    r: [66, `M${a} ${b}V${m}a${R} ${R} 0 0 1 ${R} ${-R}`], z: [90, `M${a} ${a}H72L${a} ${b}H75`]
  };
  // 유저 이름까지 쓸 수 있게 채운 나머지 소문자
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
  // 대문자와 숫자: 키는 l과 같은 140. 원은 소문자 원과 같은 방식으로 더 크게 그린다
  Object.assign(A, {
    A: [116, 'M15 85V18a43 43 0 0 1 86 0V85M15 46H101'], B: [100, 'M15 -25V85H55a29.500 29.500 0 0 0 0 -59H15M15 -25H50a25.500 25.500 0 0 1 0 51'],
    C: [124, 'M108.900 -8.900A55 55 0 1 0 108.900 68.900'], D: [118, 'M15 -25V85H48a55 55 0 0 0 0 -110z'],
    E: [88, 'M73 -25H15V85H73M15 30H66'], F: [86, 'M71 -25H15V85M15 32H64'], G: [138, 'M108.900 -8.900A55 55 0 1 0 123 38H82'],
    H: [112, 'M15 -25V85M97 -25V85M15 30H97'], I: [W, 'M15 -25V85'], J: [86, 'M71 -25V53a29 29 0 0 1 -56 10'],
    K: [100, 'M15 -25V85M81 -25L15 42M41 17L85 85'], L: [86, 'M15 -25V85H71'], M: [136, 'M15 85V-25L68 42L121 -25V85'], N: [112, 'M15 85V-25L97 85V-25'],
    O: [140, 'M15 30a55 55 0 1 1 110 0a55 55 0 1 1 -110 0'], P: [100, 'M15 85V-25H51a34 34 0 0 1 0 68H15'], Q: [140, 'M15 30a55 55 0 1 1 110 0a55 55 0 1 1 -110 0M88 48L124 84'],
    R: [102, 'M15 85V-25H52a32 32 0 0 1 0 64H15M52 39L87 85'], S: [98, '', bold(28, 'M77 -11A34 27.750 0 1 0 49 30.250A34 27.750 0 1 1 20 72.500')],
    T: [108, 'M15 -25H93M54 -25V85'], U: [114, 'M15 -25V43a42 42 0 0 0 84 0V-25'], V: [116, 'M15 -25L58 85L101 -25'], W: [166, 'M15 -25L49 85L83 -16L117 85L151 -25'],
    X: [104, 'M15 -25L89 85M89 -25L15 85'], Y: [112, 'M15 -25L56 34V85M97 -25L56 34'], Z: [100, 'M17 -25H83L15 85H85'],
    0: [108, 'M54 -25a39 39 0 0 1 39 39V46a39 39 0 0 1 -78 0V14a39 39 0 0 1 39 -39z'], 1: [58, 'M15 -6L43 -25V85'], 2: [96, 'M17 4A32.500 32.500 0 1 1 72 31L16 85H81'],
    3: [94, 'M19 -11A28 26 0 1 1 46 28A30 28.500 0 1 1 16 67'], 4: [104, 'M70 85V-25L15 48H89'], 5: [96, 'M77 -25H27L22 24A34 34 0 1 1 17 70'],
    6: [100, ring(a) + 'M15 50C15 12 36 -14 62 -25'], 7: [98, 'M15 -25H83L40 85'], 8: [94, '', bold(27, 'M47 27.500a25 26 0 1 1 0 -52a25 26 0 1 1 0 52a31.500 29.500 0 1 1 0 59a31.500 29.500 0 1 1 0 -59')],
    9: [100, 'M15 10a35 35 0 1 1 70 0a35 35 0 1 1 -70 0M85 10C85 48 64 74 38 85']
  });
  // 문장부호와 기호
  Object.assign(A, {
    '.': [32, '', dot(16, 84)], ',': [34, '', dot(18, 84) + bold(18, 'M24 88L15 108')], ':': [32, '', dot(16, 26) + dot(16, 84)], ';': [34, '', dot(18, 26) + dot(18, 84) + bold(18, 'M24 88L15 108')],
    '!': [32, 'M16 -25V38', dot(16, 84)], '?': [90, 'M15 1A30 30 0 1 1 61 27Q43 35 43 41', dot(43, 84)], "'": [26, '', bold(26, 'M13 -27V-4')], '"': [66, '', bold(26, 'M13 -27V-4M53 -27V-4')],
    '-': [68, 'M15 46H53'], _: [90, 'M15 85H75'], '+': [88, 'M15 46H73M44 17V75'], '=': [84, 'M15 25H69M15 67H69'], '~': [96, 'M15 54C27 32 39 34 48 46S69 60 81 38'],
    '/': [80, 'M65 -25L15 85'], '(': [54, 'M39 -25A84 84 0 0 0 39 85'], ')': [54, 'M15 -25A84 84 0 0 1 15 85'], '*': [78, '', bold(22, 'M39 -26V24M17.300 -13.500L60.700 11.500M60.700 -13.500L17.300 11.500')],
    '&': [112, '', bold(26, 'M97 85L32 8A21.500 21.500 0 1 1 65 6C54 26 14 30 14 57A28 28 0 0 0 63 75C76 67 84 56 88 42')], '#': [112, '', bold(21, 'M44 -26L30 86M82 -26L68 86M14 10H101M11 52H98')],
    '@': [146, '', bold(19, 'M94 30a21 21 0 1 1 -42 0a21 21 0 1 1 42 0V37a21.500 21.500 0 0 0 43 -7A64 64 0 1 0 108 82')], '%': [126, '', bold(20, 'M95 -26L31 86M50 -4a20 20 0 1 1 -40 0a20 20 0 1 1 40 0M116 64a20 20 0 1 1 -40 0a20 20 0 1 1 40 0')]
  });
  // 있는 글자로 바꾼다: 휜 따옴표는 곧게, é는 e로. 그래도 없으면 비워둔다
  const LIKE = { '’': "'", '‘': "'", '“': '"', '”': '"', '–': '-', '—': '-', '…': '...' }, fit = t => [...String(t).replace(/[’‘“”–—…]/g, c => LIKE[c]).normalize('NFD').replace(/[\u0300-\u036f]/g, '')].filter(c => A[c]).join('');
  const GAP = 9, KERN = { AV: -6, VA: -6, AT: -10, TA: -14, LT: -18, LY: -16, To: -16, Ta: -16, Te: -16, Ty: -10, Va: -10, Ve: -10, Vo: -10, Yo: -14, Ya: -14, Ye: -14, Pa: -8, 'L\'': -20, 'r.': -10, ﬀe: -8, fe: -8, rl: -6, za: -4 };
  // p의 꼬리는 상자 아래로 내려간다. 그래야 모든 이름이 같은 크기로 나온다
  function word(t, cls = '') {
    let x = 0, out = ''; t = fit(t);
    const row = [...t.replace(/ff/g, 'ﬀ')]; row.forEach((c, i) => { const g = A[c]; if (!g) return;
      out += `<g transform="translate(${x} 0)">${g[1] ? `<path d="${g[1]}" fill="none" stroke="currentColor" stroke-width="${W}" stroke-linecap="round" stroke-linejoin="round"/>` : ''}${g[2] || ''}</g>`;
      x += g[0] + GAP + (KERN[c + (row[i + 1] || '')] || 0);
    });
    return `<svg class="word ${cls}" viewBox="0 -40 ${x - GAP} 140" role="img" aria-label="${t.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"><g fill="currentColor" stroke="none">${out}</g></svg>`;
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
  return { word, fit, mark, HEX, hue, ids: Object.keys(M) };
})();
