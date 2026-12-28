// 유저 캐릭터: 친구들과 같은 크기의 털공(a/me). 한마디마다 그 친구의 색으로 털이 한 자리씩 물든다.
const Me = (() => {
  const C = { pico: '#ff2fa3', puff: '#a4ec2c', zap: '#ffdf00', earl: '#1f62f0', momo: '#7f1ff0' }, img = {}, FUR = .2515, X = .08, Y = .02, CUT = .84; // 원 반지름, 그림에서 보여줄 정사각형(모두 이미지 폭의 비율)
  const PLAIN = { eyes: 'pill', shape: 'plain', prop: 'none', tone: 'white' };
  const PICK = { eyes: [['pill', '또렷'], ['dot', '콕'], ['smile', '방긋'], ['wink', '찡긋'], ['sleepy', '멍']], shape: [['plain', '동그라미'], ['bear', '곰 귀'], ['bunny', '토끼 귀'], ['sprout', '새싹'], ['tuft', '사과머리'], ['cloud', '꽃']], prop: [['none', '없음'], ['phones', '헤드폰'], ['bow', '리본'], ['pencil', '연필'], ['mug', '머그컵']], tone: [['white', '크림'], ['grey', '회색'], ['black', '먹색']] };
  const load = n => img[n] ||= new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => { delete img[n]; no(new Error(n)); }; i.src = `a/me/${n}.webp`; });
  const rnd = s => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  const SPOT = (() => { // 서로 밀어내 고르게 퍼진 50자리. 눈 자리는 비우고, 채우는 순서는 섞는다
    const f = rnd(5), P = Array.from({ length: 50 }, (_, i) => { const r = Math.sqrt((i + .5) / 50) * .95, a = i * 2.39996; return [r * Math.cos(a), r * Math.sin(a)]; });
    for (let t = 0; t < 160; t++) for (const p of P) { let x = 0, y = 0; for (const q of P) { const dx = p[0] - q[0], dy = p[1] - q[1], d = Math.hypot(dx, dy); if (d && d < .3) { x += dx / d * (.3 - d) * .12; y += dy / d * (.3 - d) * .12; } }
      for (const e of [-.23, .37]) { const dx = p[0] - e, dy = (p[1] - .2) * .85, d = Math.hypot(dx, dy) || .01; if (d < .27) { x += dx / d * (.27 - d) * .6; y += dy / d * (.27 - d) * .6; } }
      p[0] += x; p[1] += y; const d = Math.hypot(...p); if (d > .93) { p[0] *= .93 / d; p[1] *= .93 / d; } }
    for (let i = 49; i > 0; i--) { const k = Math.floor(f() * (i + 1)); [P[i], P[k]] = [P[k], P[i]]; } return P;
  })();
  // 한마디의 크기와 기울기. d: [친구, 말 길이 0~1, 외운 표현을 썼는지]
  const flat = ([x, y]) => Math.max(.42, Math.sqrt(1 - Math.min(.95, x * x + y * y))), size = d => .068 + .05 * d[1];
  function spots(S, dots, white, rim) {
    const c = document.createElement('canvas'), m = document.createElement('canvas'); c.width = c.height = m.width = m.height = S; const g = m.getContext('2d'), R = S * FUR; g.lineCap = 'round';
    const at = (g, i, f) => { const p = SPOT[i]; g.save(); g.translate(S / 2 + p[0] * R, S / 2 + p[1] * R); g.rotate(Math.atan2(p[1], p[0])); g.scale(flat(p), 1); f(); g.restore(); };
    dots.forEach((d, i) => { const f = rnd(i * 977 + 13), r = R * size(d); at(g, i, () => { g.fillStyle = g.strokeStyle = C[d[0]]; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill();
      g.lineWidth = Math.max(.5, R * .008); g.globalAlpha = .75; for (let k = 0; k < 150; k++) { const a = f() * 6.283, s = r * .93, l = s + R * .026 * (.3 + f()), b = a + (f() - .5) * .16; g.beginPath(); g.moveTo(Math.cos(a) * s, Math.sin(a) * s); g.lineTo(Math.cos(b) * l, Math.sin(b) * l); g.stroke(); } }); });
    const h = c.getContext('2d'); h.drawImage(white, 0, 0, S, S); h.globalCompositeOperation = 'screen'; h.fillStyle = '#2b2b2b'; h.fillRect(0, 0, S, S); h.globalCompositeOperation = 'multiply'; h.drawImage(m, 0, 0); h.globalCompositeOperation = 'destination-in'; h.drawImage(m, 0, 0);
    h.globalCompositeOperation = 'source-over'; dots.forEach((d, i) => { if (d[2]) at(h, i, () => { h.strokeStyle = rim; h.lineWidth = R * .02; h.beginPath(); h.arc(0, 0, R * size(d) * 1.02, 0, 7); h.stroke(); }); });
    return c;
  }
  function eyes(g, S, kind, ink) {
    g.save(); g.translate(S / 2, S / 2); g.scale(S * FUR / 50, S * FUR / 50); g.fillStyle = g.strokeStyle = ink; g.lineWidth = 4.4; g.lineCap = 'round';
    const pill = x => { g.lineWidth = 9.4; g.beginPath(); g.moveTo(x, 6.2); g.lineTo(x, 13.8); g.stroke(); g.lineWidth = 4.4; }, up = x => { g.beginPath(); g.arc(x, 14, 7.5, Math.PI * 1.08, Math.PI * 1.92); g.stroke(); };
    if (kind === 'pill') { pill(-11.5); pill(18.5); } if (kind === 'smile') { up(-11.5); up(18.5); } if (kind === 'wink') { pill(-11.5); up(18.5); }
    if (kind === 'dot') for (const x of [-11.5, 18.5]) { g.beginPath(); g.arc(x, 10, 4.2, 0, 7); g.fill(); }
    if (kind === 'sleepy') for (const x of [-11.5, 18.5]) { g.beginPath(); g.moveTo(x - 5.5, 12); g.lineTo(x + 5.5, 12); g.stroke(); }
    g.restore();
  }
  async function draw(cv, look, dots, w) {
    const t = cv.turn = (cv.turn || 0) + 1, o = { ...PLAIN, ...look }, S = Math.round(w * Math.min(2, devicePixelRatio || 1)), F = S / CUT;
    let L; try { L = await Promise.all([load(`${o.shape}-${o.tone}`), load('plain-white'), o.prop === 'none' ? 0 : load(o.prop)]); } catch { return false; } if (cv.turn !== t) return false; const [fur, white, prop] = L, dark = o.tone === 'black' ? '#fff' : '#111';
    cv.width = cv.height = S; const g = cv.getContext('2d'), sh = g.createRadialGradient(0, 0, 0, 0, 0, 1); sh.addColorStop(0, 'rgba(20,20,30,.17)'); sh.addColorStop(1, 'rgba(20,20,30,0)'); g.translate(-X * F, -Y * F);
    g.save(); g.translate(F / 2, F * .765); g.scale(F * .19, F * .035); g.fillStyle = sh; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore();
    g.drawImage(fur, 0, 0, F, F); if (dots.length) g.drawImage(spots(Math.round(F), dots, white, dark), 0, 0, F, F); eyes(g, F, o.eyes, dark); if (prop) g.drawImage(prop, 0, 0, F, F); return true;
  }
  // 무늬를 눌러 그때 한 말을 찾는 자리
  const hits = (dots, hue) => `<svg viewBox="${X * 200} ${Y * 200} ${CUT * 200} ${CUT * 200}" aria-hidden="true">${dots.map((d, i) => { const p = SPOT[i], r = 200 * FUR; return `<g transform="translate(${(100 + p[0] * r).toFixed(1)} ${(100 + p[1] * r).toFixed(1)}) rotate(${(Math.atan2(p[1], p[0]) * 57.296).toFixed(0)}) scale(${flat(p).toFixed(2)} 1)"><circle data-n="${i}" r="${(size(d) * r + .8).toFixed(1)}" fill="${hue(d)}"/></g>${d[3] ? `<circle class="gl" cx="${(100 + p[0] * r - size(d) * r * .28).toFixed(1)}" cy="${(100 + p[1] * r - size(d) * r * .34).toFixed(1)}" r="${(size(d) * r * .4).toFixed(1)}" fill="#fff"/>` : ''}`; }).join('')}</svg>`;
  return { draw, hits, PICK, PLAIN };
})();
