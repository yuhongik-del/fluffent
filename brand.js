// Fluffent 아이덴티티: 지름 100짜리 원 하나에서 시작하는 글자와 심볼.
// 규칙: 원(지름 100), 기둥(너비 34), 틈(12), 구멍(지름 24). 이 네 가지로만 그린다.
const Brand = (() => {
  const O = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0z`;
  const P = (x, y, w, h, r = Math.min(w, h) / 2) => `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}z`;
  const G = 12, H = 12; // 틈, 구멍 반지름
  // [너비, 채우기, 덜어내기]
  const A = {
    o: [100, O(50, 50, 50), O(50, 50, H)],
    c: [92, O(50, 50, 50), O(50, 50, H) + `M50 38H110V62H50z`],
    e: [100, O(50, 50, 50), O(50, 31, 8) + `M28 60a6 6 0 0 1 6 -6H102v${G}H34a6 6 0 0 1 -6 -6z`],
    u: [100, O(50, 50, 50), `M${50 - G / 2} -10V52a${G / 2} ${G / 2} 0 0 0 ${G} 0V-10z`],
    n: [100, O(50, 50, 50), `M${50 - G / 2} 110V48a${G / 2} ${G / 2} 0 0 1 ${G} 0V110z`],
    a: [104, O(50, 50, 50) + P(70, 0, 34, 100), O(46, 50, H)],
    p: [104, O(54, 50, 50) + P(0, 0, 34, 144), O(58, 50, H)],
    l: [34, P(0, -44, 34, 144), ''],
    i: [36, P(1, 0, 34, 100) + O(18, -26, 18), ''],
    f: [66, P(10, -44, 34, 144) + O(47, -26, 19) + P(0, 4, 64, 26), ''],
    t: [64, P(15, -34, 34, 134) + P(0, 4, 64, 26), ''],
    r: [68, P(0, 0, 34, 100) + O(46, 22, 22), ''],
    m: [162, O(50, 50, 50) + O(112, 50, 50), `M44 110V48a6 6 0 0 1 12 0V110zM106 110V48a6 6 0 0 1 12 0V110z`],
    z: [88, P(0, 0, 88, 28) + P(0, 72, 88, 28) + `M50 8H84L38 92H4z`, '']
  };
  let k = 0;
  function word(t, cls = '') {
    let x = 0, on = '', off = ''; const gap = 9;
    for (const ch of t.toLowerCase()) { const g = A[ch]; if (!g) continue; on += `<path transform="translate(${x})" d="${g[1]}"/>`; if (g[2]) off += `<path transform="translate(${x})" d="${g[2]}"/>`; x += g[0] + gap; }
    x -= gap; const id = 'bw' + k++, dip = /p/.test(t) ? 44 : 0;
    return `<svg class="word ${cls}" viewBox="0 -45 ${x} ${146 + dip}" role="img" aria-label="${t}"><mask id="${id}" maskUnits="userSpaceOnUse" x="-10" y="-60" width="${x + 20}" height="220"><rect x="-10" y="-60" width="${x + 20}" height="220" fill="#fff"/><g fill="#000">${off}</g></mask><g fill="currentColor" stroke="none" mask="url(#${id})">${on}</g></svg>`;
  }
  // 심볼: 200칸 격자, 원 중심 (100,104) 반지름 50
  const eye = (y = 114, c = '#fff') => `<rect x="86.500" y="${y - 8.500}" width="10" height="17" rx="5" fill="${c}"/><rect x="117" y="${y - 8.500}" width="10" height="17" rx="5" fill="${c}"/>`;
  const star = () => { let s = ''; for (let j = 0; j < 28; j++) { const r = j % 2 ? 52 : j % 4 === 0 ? 76 : 64, a = j * Math.PI / 14 + .11; s += (j ? 'L' : 'M') + (100 + r * Math.sin(a)).toFixed(1) + ' ' + (104 - r * Math.cos(a)).toFixed(1); } return s + 'z'; };
  const HEX = { pico: '#ff2fa3', puff: '#aef03e', zap: '#ffe600', earl: '#1f62f0', momo: '#7f1ff0' };
  const M = {
    pico: ['<path d="M88 59 55 46 q-4-1-3.500 3L57 86zM112 59l33-13q4-1 3.500 3L143 86z" stroke-linejoin="round"/>', c => eye(114, c) + `<g fill="${c}"><circle cx="66" cy="124" r="1.900"/><circle cx="71" cy="120" r="1.900"/><circle cx="76" cy="124" r="1.900"/><circle cx="131" cy="124" r="1.900"/><circle cx="136" cy="120" r="1.900"/><circle cx="141" cy="124" r="1.900"/></g>`],
    puff: ['<circle cx="50" cy="107" r="18"/><circle cx="150" cy="107" r="18"/><g fill="none" stroke="currentColor" stroke-width="4"><circle cx="46" cy="132" r="7"/><circle cx="154" cy="132" r="7"/></g>', c => `<path d="M80 112q9 9 18 0M112 112q9 9 18 0" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`],
    zap: [`<path d="${star()}"/>`, c => `<path d="M69 102h64q4 0 3 6-2 16-16 16-12 0-15-13h-8q-3 13-15 13-14 0-16-16-1-6 3-6z" fill="${c}"/>`, c => `<circle cx="100" cy="104" r="56" fill="${c}"/>`],
    earl: ['', c => `<path d="M84 58q28 0 44 28M84 58q16 4 26 26M84 58q-20 4-26 22" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><g fill="none" stroke="${c}" stroke-width="4"><rect x="77" y="102" width="26" height="22" rx="8"/><rect x="110" y="102" width="26" height="22" rx="8"/><path d="M103 111h7"/></g>`, null, bg => `<g transform="translate(6 6)"><rect x="128" y="128" width="42" height="30" rx="6" stroke="${bg}" stroke-width="9"/><path d="M141 129v-4q0-5 8-5t8 5v4" fill="none" stroke="currentColor" stroke-width="4"/><rect x="128" y="128" width="42" height="30" rx="6"/></g>`],
    momo: ['<path d="M60 66q4-16 20-18 18 4 21 20 2 12-4 21 -3 6 4 14 -18-2-25-13 -5-8-7-13z" transform="translate(200 0) scale(-1 1) translate(76 4)"/><path d="M60 66q4-16 20-18 18 4 21 20 2 12-4 21 -3 6 4 14 -18-2-25-13 -5-8-7-13z" transform="translate(76 4)"/>', c => eye(112, c) + `<circle cx="72" cy="126" r="6" fill="${c}" opacity=".55"/><circle cx="134" cy="124" r="6" fill="${c}" opacity=".55"/>`, null, bg => `<circle cx="154" cy="148" r="21" fill="${bg}"/><circle cx="154" cy="148" r="16.500"/><path d="M151 160l-6 24" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M154 148a4 4 0 0 1 4 4 9 9 0 0 1-13-4 10 10 0 0 1 10-9" fill="none" stroke="${bg}" stroke-width="3" stroke-linecap="round"/>`]
  };
  function mark(id, { color = 'currentColor', cut = '#fff', face = cut, cls = '' } = {}) {
    const m = M[id]; return `<svg class="mark ${cls}" viewBox="20 20 160 168" style="color:${color}" aria-hidden="true"><g fill="currentColor" stroke="none">${m[0]}${m[2] ? m[2](cut) : ''}<circle cx="100" cy="104" r="50"/>${m[1](face)}${m[3] ? m[3](cut) : ''}</g></svg>`;
  }
  return { word, mark, HEX, ids: Object.keys(M) };
})();
