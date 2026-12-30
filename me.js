// 내 캐릭터: 친구들과 같은 크기의 털공(a/me)에 옷(a/wear)을 겹쳐 입힌다. 그림은 모두 같은 틀에서 렌더링해서 그대로 겹치면 맞는다
const Me = (() => {
  const PLAIN = { eyes: 'pill', tone: 'white', head: '', eye: '', ear: '', neck: '', hand: '' }, WEAR = ['head', 'eye', 'ear', 'neck', 'hand'];
  const SLOTS = [['head', '머리'], ['eye', '안경'], ['ear', '귀'], ['neck', '목'], ['hand', '손'], ['eyes', '표정'], ['tone', '털색']];
  const EYES = [['pill', '또렷'], ['dot', '콕'], ['smile', '방긋'], ['wink', '찡긋'], ['sleepy', '멍']], TONES3 = [['white', '크림'], ['grey', '회색'], ['black', '먹색']];
  // [그림 이름, 자리, 이름, 준 친구, 몇 번째 선물(0 녹을 때, 1 친해지면, 2 단짝이 되면)]. 친구가 없으면 처음부터 있는 옷
  const ITEMS = [
    ['beanie', 'head', '방울 비니'], ['bear', 'head', '곰 귀'], ['bunny', 'head', '토끼 귀'], ['catband', 'head', '고양이 귀 머리띠', 'pico', 0], ['mask', 'head', '낮잠 안대', 'puff', 1], ['cap', 'head', '거꾸로 쓴 캡', 'zap', 1], ['tophat', 'head', '실크 모자', 'earl', 2], ['tiara', 'head', '별 티아라', 'momo', 2],
    ['specs', 'eye', '동그란 안경'], ['shades', 'eye', '선글라스', 'zap', 0], ['hearts', 'eye', '하트 안경', 'pico', 1],
    ['pearls', 'ear', '진주 귀걸이'], ['hoops', 'ear', '금 링 귀걸이', 'puff', 0], ['pompoms', 'ear', '방울 머리끈', 'momo', 1],
    ['scarf', 'neck', '털목도리'], ['bowtie', 'neck', '나비넥타이', 'earl', 1], ['jade', 'neck', '옥구슬 목걸이', 'puff', 2], ['chain', 'neck', '금 별 목걸이', 'zap', 2],
    ['mug', 'hand', '코코아 한 잔'], ['pen', 'hand', '비즈니스 만년필', 'earl', 0], ['lolly', 'hand', '막대사탕', 'momo', 0], ['mic', 'hand', '반짝이 마이크', 'pico', 2]
  ].map(([id, slot, name, who, tier]) => ({ id, slot, name, who, tier }));
  // 옷장이 생기기 전에 고를 수 있던 것. 그때 열어둔 사람의 옷장에만 있다
  const OLD = [['sprout', 'head', '새싹'], ['tuft', 'head', '사과머리'], ['cloud', 'head', '꽃'], ['phones', 'ear', '헤드폰'], ['bow', 'ear', '리본'], ['pencil', 'hand', '연필']].map(([id, slot, name]) => ({ id, slot, name, old: 1 }));
  const item = id => ITEMS.find(x => x.id === id) || OLD.find(x => x.id === id), BODY = ['bear', 'bunny', 'sprout', 'tuft', 'cloud'], WHOLE = ['pompoms', 'phones', 'bow'];
  const body = o => `a/me/${BODY.includes(o.head) ? o.head : 'plain'}-${o.tone}.webp`, src = id => `a/wear/${id}.webp`, thumb = id => `a/wear/${id}-t.webp`;
  // 예전 모습을 새 옷장의 옷으로 옮긴다
  function renew(o) { if ('head' in o) return o; const { eyes, tone, shape, prop } = o, n = { ...PLAIN, eyes: eyes || 'pill', tone: tone || 'white' }; if (BODY.includes(shape)) n.head = shape; const p = item(prop); if (p) n[p.slot] = prop; return n; }
  const pill = x => `<rect x="${x - 4.7}" y="1.5" width="9.4" height="17" rx="4.7"/>`, up = x => `<path d="M${x - 7} 12.5q7-9 14 0"/>`, dot = x => `<circle cx="${x}" cy="10" r="4.2"/>`;
  const EYE = { pill: pill(-11.5) + pill(18.5), dot: dot(-11.5) + dot(18.5), smile: up(-11.5) + up(18.5), wink: pill(-11.5) + up(18.5), sleepy: '<path d="M-17 11h11M13 11h11"/>' };
  // 몸 → 목 → 귀 → 눈 → 안경 → 머리 → 손. 겹마다 따로 움직인다
  const layer = (s, id) => !id ? '' : s === 'ear' && !WHOLE.includes(id) ? `<span class="pl ear" data-l="ear"><img class="el" src="${src(id)}" alt=""><img class="er" src="${src(id)}" alt=""></span>` : `<img class="pl ${s}" data-l="${s}" src="${src(id)}" alt="">`;
  const face = (o, box = 99.4) => `<svg class="ey${o.tone === 'black' ? ' w' : ''}" viewBox="${-box} ${-box} ${box * 2} ${box * 2}"><g class="now">${EYE[o.eyes] || EYE.pill}</g><g class="joy">${EYE.smile}</g></svg>`;
  function doll(look) { const o = { ...PLAIN, ...look }; return `<span class="pup" aria-hidden="true"><i class="ps"></i><span class="pb"><img class="pl" src="${body(o)}" alt="">${layer('neck', o.neck)}${layer('ear', o.ear)}${face(o)}${layer('eye', o.eye)}${BODY.includes(o.head) ? '' : layer('head', o.head)}${layer('hand', o.hand)}</span></span>`; }
  const still = matchMedia('(prefers-reduced-motion:reduce)');
  const kick = (el, k, ms) => { if (!el || still.matches) return; el.classList.remove(k); void el.offsetWidth; el.classList.add(k); clearTimeout(el['t' + k]); el['t' + k] = setTimeout(() => el.classList.remove(k), ms); };
  const pat = p => { kick(p, 'joyful', 1100); kick(p, 'hop', 700); }, wear = (p, slot) => { kick(p, 'joyful', 1100); kick(p, 'put', 700); kick(p?.querySelector(`[data-l=${slot}]`), 'on', 650); };
  // 눈이 따라오고, 가끔 깜빡이고, 가끔 갸웃한다
  let aim = 0; addEventListener('pointermove', e => { if (still.matches || aim) return; aim = requestAnimationFrame(() => { aim = 0; document.querySelectorAll('.pup .ey').forEach(s => { const r = s.getBoundingClientRect(), x = e.clientX - r.x - r.width / 2, y = e.clientY - r.y - r.height / 2, d = Math.hypot(x, y) + 180; s.style.translate = `${x / d * 1.7}% ${y / d * 1.5}%`; }); }); }, { passive: true });
  const life = () => { if (!still.matches && !document.hidden) document.querySelectorAll('.pup').forEach(p => { const r = Math.random(); kick(p, 'blink', 200); if (r < .3) setTimeout(() => kick(p, 'blink', 200), 260); else if (r < .5) kick(p, 'tilt', 1500); }); setTimeout(life, 2600 + Math.random() * 2600); }; setTimeout(life, 1800);
  // 말풍선 옆처럼 작은 자리에는 한 장으로 합쳐 그린다
  const img = {}, load = u => img[u] ||= new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => { delete img[u]; no(new Error(u)); }; i.src = u; });
  async function draw(cv, look, w) {
    const t = cv.turn = (cv.turn || 0) + 1, o = { ...PLAIN, ...look }, S = Math.round(w * Math.min(2, devicePixelRatio || 1)), get = s => o[s] && !BODY.includes(o[s]) ? load(src(o[s])) : null;
    let L; try { L = await Promise.all([load(body(o)), ...['neck', 'ear', 'eye', 'head', 'hand'].map(get)]); } catch { return false; } if (cv.turn !== t) return false;
    cv.width = cv.height = S; const g = cv.getContext('2d'), put = i => i && g.drawImage(i, 0, 0, S, S); put(L[0]); put(L[1]); put(L[2]);
    g.save(); g.translate(S / 2, S / 2); g.scale(S / 198.8, S / 198.8); g.fillStyle = g.strokeStyle = o.tone === 'black' ? '#fff' : '#111'; g.lineWidth = 4.4; g.lineCap = 'round';
    const P = x => { g.beginPath(); g.roundRect(x - 4.7, 1.5, 9.4, 17, 4.7); g.fill(); }, U = x => { g.beginPath(); g.moveTo(x - 7, 12.5); g.quadraticCurveTo(x, 3.5, x + 7, 12.5); g.stroke(); }, D = x => { g.beginPath(); g.arc(x, 10, 4.2, 0, 7); g.fill(); }, Z = x => { g.beginPath(); g.moveTo(x - 5.5, 11); g.lineTo(x + 5.5, 11); g.stroke(); };
    const [a, b] = { dot: [D, D], smile: [U, U], wink: [P, U], sleepy: [Z, Z] }[o.eyes] || [P, P]; a(-11.5); b(18.5); g.restore(); L.slice(3).forEach(put); return true;
  }
  return { PLAIN, WEAR, SLOTS, EYES, TONES3, ITEMS, OLD, item, thumb, renew, doll, face, draw, pat, wear, kick, still };
})();
