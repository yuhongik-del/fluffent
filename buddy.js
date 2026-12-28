// 3D furry buddies: one WebGL canvas, moved between views. Needs window.THREE (r128).
const Buddy3D = (() => {
  const T = window.THREE, TAU = Math.PI * 2;
  let ren, scene, cam, canvas, root, env, shadow, host = null, ro, raf = 0, ok = false;
  let cur = null, fur = .05, furTo = .05, outfit = {}, hopT = -9, talkT = -9, look = { x: 0, y: 0 }, lookTo = { x: 0, y: 0 };
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const made = {};

  // ---- silhouettes: r(angle), angle 0 = right, PI/2 = up
  const fromCircles = cs => a => {
    const dx = Math.cos(a), dy = Math.sin(a); let s = 0;
    for (const [x, y, r] of cs) { const b = x * dx + y * dy, d = b * b - (x * x + y * y - r * r); if (d > 0) s += Math.exp(14 * (b + Math.sqrt(d))); }
    return Math.log(s + 1) / 14;
  };
  const fromPoly = ps => a => {
    const dx = Math.cos(a), dy = Math.sin(a); let best = 0;
    ps.forEach(([x1, y1], i) => {
      const [x2, y2] = ps[(i + 1) % ps.length], ex = x2 - x1, ey = y2 - y1, k = dx * ey - dy * ex;
      if (Math.abs(k) < 1e-6) return;
      const t = (x1 * ey - y1 * ex) / k, u = (x1 * dy - y1 * dx) / k;
      if (t > 0 && u >= 0 && u <= 1) best = Math.max(best, t);
    });
    return best;
  };
  const SHAPES = {
    star: { f: a => .98 + .2 * Math.cos(5 * (a - Math.PI / 2)), blur: 5 },
    cloud: { f: fromCircles([[0, -.12, .8], [-.66, -.16, .5], [.68, -.18, .47], [-.34, .42, .52], [.36, .34, .48]]), blur: 4 },
    bolt: { f: (p => a => p(a) * .84 + .16)(fromPoly([[-.42, 1.28], [.7, 1.28], [.42, .4], [1.16, .4], [.3, -.98], [-.25, -.98], [-.3, -.42], [-1.12, -.42]])), blur: 5 },
    drop: { f: fromCircles([[0, -.14, .88], [.02, .4, .56], [.06, .78, .3], [.13, 1.08, .13]]), blur: 5 },
    flower: { f: fromCircles([[0, 0, .72], ...[0, 1, 2, 3, 4, 5].map(i => [Math.cos(i * TAU / 6) * .7, Math.sin(i * TAU / 6) * .7, .4])]), blur: 3 }
  };
  const table = {};
  function radius(shape) {
    if (table[shape]) return table[shape];
    const N = 360, { f, blur } = SHAPES[shape], raw = Array.from({ length: N }, (_, i) => f(i / N * TAU)), out = raw.map((_, i) => {
      let s = 0, w = 0; for (let k = -blur * 3; k <= blur * 3; k++) { const g = Math.exp(-(k * k) / (2 * blur * blur)); s += g * raw[(i + k + N * 2) % N]; w += g; } return s / w;
    });
    const mean = out.reduce((a, b) => a + b) / N;
    const r = a => { const t = ((a / TAU) % 1 + 1) % 1 * N, i = Math.floor(t), k = t - i; return out[i % N] * (1 - k) + out[(i + 1) % N] * k; };
    return table[shape] = { r, mean };
  }
  function outline(shape, scale = 100) {
    const { r } = radius(shape); let d = '';
    for (let i = 0; i < 120; i++) { const a = i / 120 * TAU, q = r(a) * scale; d += (i ? 'L' : 'M') + (Math.cos(a) * q).toFixed(1) + ' ' + (-Math.sin(a) * q).toFixed(1); }
    return d + 'Z';
  }

  function bodyGeo(shape) {
    const { r, mean } = radius(shape), depth = .78, v = new T.Vector3();
    const at = (x, y, z, o) => {
      const p = Math.hypot(x, y), a = Math.atan2(y, x), k = p * p * (3 - 2 * p), s = mean * (1 - k) + r(a) * k;
      return o.set(x * s, y * s, z * depth);
    };
    const g = new T.SphereGeometry(1, 110, 76), P = g.attributes.position, N = g.attributes.normal;
    const t1 = new T.Vector3(), t2 = new T.Vector3(), d = new T.Vector3(), a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), e = new T.Vector3();
    const E = .03;
    for (let i = 0; i < P.count; i++) {
      d.fromBufferAttribute(P, i).normalize();
      t1.set(Math.abs(d.x) > .9 ? 0 : 1, Math.abs(d.x) > .9 ? 1 : 0, 0).cross(d).normalize(); t2.copy(d).cross(t1);
      const pt = (t, s, o) => { v.copy(d).addScaledVector(t, s).normalize(); return at(v.x, v.y, v.z, o); };
      pt(t1, E, a).sub(pt(t1, -E, b)); pt(t2, E, c).sub(pt(t2, -E, e));
      a.cross(c).normalize(); if (a.dot(d) < 0) a.negate();
      N.setXYZ(i, a.x, a.y, a.z);
    }
    for (let i = 0; i < P.count; i++) { d.fromBufferAttribute(P, i).normalize(); at(d.x, d.y, d.z, v); P.setXYZ(i, v.x, v.y, v.z); }
    return g;
  }

  const SHELLS = 40;
  function furMesh(geo, col) {
    const g = new T.InstancedBufferGeometry(); g.index = geo.index; g.setAttribute('position', geo.attributes.position); g.setAttribute('normal', geo.attributes.normal);
    g.setAttribute('aH', new T.InstancedBufferAttribute(new Float32Array(Array.from({ length: SHELLS }, (_, i) => i / (SHELLS - 1))), 1));
    g.instanceCount = SHELLS;
    const m = new T.ShaderMaterial({
      uniforms: { len: { value: .05 }, time: { value: 0 }, sway: { value: new T.Vector2() }, col: { value: new T.Color(col.fur) }, deep: { value: new T.Color(col.limb) } },
      vertexShader: `attribute float aH; uniform float len,time; uniform vec2 sway; varying vec3 vP,vN,vB; varying float vH; varying vec3 vV;
        void main(){ vH=aH; vP=position; vB=normal; vec3 n=normal; float l=len*aH; float b=aH*aH;
          vec3 p=position+n*l; p.y-=b*len*.32; p.xy+=sway*b*len*1.6; p.x+=sin(time*1.4+position.y*3.)*b*len*.05;
          vec4 w=modelViewMatrix*vec4(p,1.); vV=normalize(-w.xyz); vN=normalize(normalMatrix*n); gl_Position=projectionMatrix*w; }`,
      fragmentShader: `uniform vec3 col,deep; uniform float len; varying vec3 vP,vN,vV,vB; varying float vH;
        float h1(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
        void main(){
          vec3 curl=vec3(sin(vP.y*21.+vP.z*9.),sin(vP.z*19.+vP.x*11.),sin(vP.x*23.+vP.y*7.));
          vec3 ab=abs(vB); vec3 sp=vP*50.+curl*vH*vH*(.5+len*3.);
          vec3 q=ab.z>.5?vec3(sp.xy,1.5):(ab.x>ab.y?vec3(sp.zy,5.5):vec3(sp.xz,9.5));
          q.xy=mat2(.8,.6,-.6,.8)*q.xy; q.x+=.5*mod(floor(q.y),2.);
          vec3 id=floor(q); vec3 f=vec3(fract(q.xy)-.5,0.); float r=h1(id), r2=h1(id+7.3);
          float top=mix(.45,1.,r); float a=1.;
          if(vH>.001){ float k=1.-vH/top; if(k<=0.) discard; float w=.56*pow(k,.55); float d=length(f.xy-(vec2(r2,fract(r*9.7))-.5)*.5); float e=fwidth(d)*.9; a=1.-smoothstep(w-e,w+e,d); if(a<.08) discard; }
          vec3 L=normalize(vec3(-.45,.8,.65)); float nl=dot(normalize(vN),L)*.5+.5; nl*=nl;
          float rim=pow(1.-max(dot(vN,vV),0.),2.4);
          float ao=mix(mix(.96,.8,smoothstep(.02,.12,len)),1.,pow(vH,.7));
          vec3 base=mix(mix(col,deep,.3),mix(col,vec3(1.),.16+.2*r2),smoothstep(0.,1.,vH));
          vec3 c=mix(mix(base,deep,.34)*.95,base*1.12,nl)*ao+col*rim*.22*vH; c+=vec3(1.,.95,.9)*pow(nl,4.)*.09*vH;
          gl_FragColor=vec4(pow(c,vec3(.96))*a,a); }`,
      extensions: { derivatives: true },
      blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor
    });
    m.alphaToCoverage = true;
    const mesh = new T.Mesh(g, m); mesh.frustumCulled = false; return mesh;
  }

  const mat = (c, o = {}) => new T.MeshPhysicalMaterial({ color: new T.Color(c).convertSRGBToLinear(), roughness: .34, clearcoat: .35, clearcoatRoughness: .3, envMapIntensity: .75, ...o });
  const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); return o; };
  function capsule(r, l) { // vertical, centred
    const pts = []; for (let i = 0; i <= 12; i++) { const a = -Math.PI / 2 + i / 12 * Math.PI / 2; pts.push(new T.Vector2(Math.cos(a) * r, -l / 2 + Math.sin(a) * r)); }
    for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI / 2; pts.push(new T.Vector2(Math.max(0, Math.cos(a) * r), l / 2 + Math.sin(a) * r)); }
    return new T.LatheGeometry(pts, 28);
  }

  // ---- wearable things. `s` carries measurements of the body
  const WEAR = {
    sprout: () => { const g = new T.Group(), m = mat('#3fa34d'), stem = mesh(new T.CylinderGeometry(.03, .045, .34, 12), m, 0, .16);
      const leaf = sx => { const l = mesh(new T.SphereGeometry(.2, 24, 16), m, sx * .19, .36); l.scale.set(1, .34, .6); l.rotation.z = sx * .5; return l; };
      g.add(stem, leaf(1), leaf(-1)); return g; },
    beanie: () => { const g = new T.Group(), a = mat('#2f6fd6', { roughness: .85, clearcoat: 0 }), b = mat('#f4f1e8', { roughness: .9, clearcoat: 0 });
      const dome = mesh(new T.SphereGeometry(.46, 32, 18, 0, TAU, 0, Math.PI / 2), a, 0, .02); dome.scale.y = .95;
      const cuff = mesh(new T.TorusGeometry(.44, .1, 14, 40), b, 0, .02); cuff.rotation.x = Math.PI / 2; g.add(dome, cuff, mesh(new T.SphereGeometry(.13, 20, 14), b, 0, .5)); return g; },
    party: () => { const g = new T.Group(); g.add(mesh(new T.ConeGeometry(.3, .72, 36), mat('#8a5cf0'), 0, .3));
      const cs = ['#ffd84d', '#ff7d92', '#7fe0c8']; for (let i = 0; i < 14; i++) { const y = .06 + (i % 5) * .11, r = .3 * (1 - (y + .06) / .72), a = i * 2.4; g.add(mesh(new T.SphereGeometry(.035, 12, 8), mat(cs[i % 3]), Math.cos(a) * r, y, Math.sin(a) * r)); }
      g.add(mesh(new T.SphereGeometry(.09, 20, 14), mat('#ffd84d'), 0, .68)); g.rotation.z = -.14; return g; },
    tophat: () => { const g = new T.Group(), m = mat('#23222b', { roughness: .45 }); g.add(mesh(new T.CylinderGeometry(.35, .31, .52, 40), m, 0, .28), mesh(new T.CylinderGeometry(.54, .54, .045, 48), m, 0, .02), mesh(new T.CylinderGeometry(.322, .316, .11, 40), mat('#d8324a'), 0, .1)); g.rotation.z = .1; return g; },
    crown: () => { const g = new T.Group(), m = mat('#ffc22e', { metalness: .55, roughness: .22 }); g.add(mesh(new T.CylinderGeometry(.37, .34, .2, 40, 1, true), Object.assign(m.clone(), { side: 2 }), 0, .1));
      for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + .52, x = Math.cos(a) * .36, z = Math.sin(a) * .36, c = mesh(new T.ConeGeometry(.12, .26, 4), m, x, .3, z); g.add(c, mesh(new T.SphereGeometry(.05, 14, 10), mat(['#ff5c72', '#48b6ff'][i % 2]), x, .45, z)); } return g; },
    antenna: () => { const g = new T.Group(); for (const s of [-1, 1]) { const st = mesh(new T.CylinderGeometry(.02, .02, .42, 8), mat('#33313c'), s * .16, .2); st.rotation.z = -s * .3; g.add(st);
        const sh = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + Math.PI / 2, r = i % 2 ? .07 : .15; sh[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
        g.add(mesh(new T.ExtrudeGeometry(sh, { depth: .05, bevelSize: .02, bevelThickness: .02, bevelSegments: 3 }), mat('#ffd34a'), s * .24, .46, -.03)); } return g; },
    headphones: s => { const g = new T.Group(), y = .12, w = s.half(y) + s.fur * .55, h = s.top - y + s.fur * .7, m = mat('#f5f3ee');
      const pts = []; for (let i = 0; i <= 30; i++) { const a = i / 30 * Math.PI; pts.push(new T.Vector3(Math.cos(a) * w, y + Math.sin(a) * h, 0)); }
      g.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 60, .055, 12), m)); for (const q of [-1, 1]) { const c = mesh(new T.CylinderGeometry(.25, .25, .17, 36), m, q * w, y); c.rotation.z = Math.PI / 2; const p = mesh(new T.TorusGeometry(.2, .075, 14, 36), mat('#33313c', { roughness: .8 }), q * (w - .08), y); p.rotation.y = Math.PI / 2; g.add(c, p); } g.userData.abs = 1; return g; },
    glasses: s => { const g = new T.Group(), m = mat('#3a2a20', { roughness: .25 }); for (const q of [-1, 1]) g.add(mesh(new T.TorusGeometry(.15, .022, 12, 40), m, q * s.ex, 0), mesh(new T.CircleGeometry(.145, 36), new T.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: .16, roughness: .05 }), q * s.ex));
      const b = mesh(new T.CylinderGeometry(.018, .018, s.ex * 2 - .3, 8), m); b.rotation.z = Math.PI / 2; g.add(b); return g; },
    shades: s => { const g = new T.Group(), m = mat('#17161c', { roughness: .08, clearcoat: 1 }); for (const q of [-1, 1]) { const l = mesh(new T.CylinderGeometry(.18, .18, .05, 40, 1, false), m, q * s.ex, -.01); l.rotation.x = Math.PI / 2; l.scale.z = .78; g.add(l); }
      const b = mesh(new T.BoxGeometry(s.ex * 2 + .3, .05, .05), m, 0, .1); g.add(b); return g; },
    bowtie: () => { const g = new T.Group(), m = mat('#1d2a57', { roughness: .5 }); for (const q of [-1, 1]) { const c = mesh(new T.ConeGeometry(.15, .26, 28), m, q * .14); c.rotation.z = q * Math.PI / 2; c.scale.z = .5; g.add(c); } g.add(mesh(new T.SphereGeometry(.07, 18, 12), mat('#ffd34a'))); g.userData.front = -.3; return g; },
    scarf: s => { const g = new T.Group(), a = mat('#f6f2e6', { roughness: .95, clearcoat: 0 }), b = mat('#e2513f', { roughness: .95, clearcoat: 0 }), y = -.36, w = s.half(y) + s.fur * .5, d = s.z(0, y) + s.fur * .5;
      class C extends T.Curve { getPoint(t) { const q = t * TAU; return new T.Vector3(Math.cos(q) * w, y + Math.sin(q) * -.05, Math.sin(q) * d); } }
      g.add(mesh(new T.TubeGeometry(new C(), 120, .13, 14, true), b)); const tail = mesh(new T.BoxGeometry(.2, .46, .07), b, .3, y - .27, d * .94 + .1); tail.rotation.z = .12; g.add(tail);
      for (const k of [-.12, -.36]) { const st = mesh(new T.BoxGeometry(.206, .05, .076), a, .3 + (k + .27) * -.12, y - .06 + k, d * .94 + .1); st.rotation.z = .12; g.add(st); } g.userData.abs = 1; return g; }
  };
  const SLOT = { sprout: 'head', beanie: 'head', party: 'head', tophat: 'head', crown: 'head', antenna: 'head', headphones: 'head', glasses: 'face', shades: 'face', bowtie: 'neck', scarf: 'neck', boots: 'feet' };

  function make(b) {
    if (made[b.id]) return made[b.id];
    const g = new T.Group(), geo = bodyGeo(b.shape), P = geo.attributes.position, { r } = radius(b.shape);
    const z = (x, y) => { let best = 9, bz = 0; for (let i = 0; i < P.count; i++) { const pz = P.getZ(i); if (pz < 0) continue; const d = Math.hypot(P.getX(i) - x, P.getY(i) - y); if (d < best) { best = d; bz = pz; } } return bz; };
    const half = y => { let m = 0; for (let i = 0; i < P.count; i++) if (Math.abs(P.getY(i) - y) < .05) m = Math.max(m, P.getX(i)); return m; };
    const low = x => { let m = 0; for (let i = 0; i < P.count; i++) if (Math.abs(P.getX(i) - x) < .06) m = Math.min(m, P.getY(i)); return m; };
    const body = furMesh(geo, b), limb = mat(b.limb), dark = mat('#17131a', { roughness: .15, clearcoat: 1 });
    const upper = new T.Group(); upper.add(body);
    const ex = .25, ey = .13, eyes = new T.Group(), face = new T.Group();
    for (const s of [-1, 1]) { const e = mesh(new T.SphereGeometry(.062, 24, 18), dark, s * ex, 0); e.scale.y = 1.15; eyes.add(e); e.add(mesh(new T.SphereGeometry(.017, 10, 8), new T.MeshBasicMaterial({ color: '#fff' }), -.02, .025, .053)); }
    const smile = mesh(new T.TorusGeometry(.075, .015, 10, 24, Math.PI * .8), dark, 0, -.03); smile.rotation.z = Math.PI * 1.1;
    face.add(eyes, smile); upper.add(face);
    const arms = [-1, 1].map(s => { const p = new T.Group(), a = mesh(capsule(.125, .3), limb, 0, -.2); p.add(a); p.position.set(s * (half(-.2) - .1), -.14, .3); upper.add(p); return p; });
    const legs = [-1, 1].map(s => { const l = mesh(capsule(.21, .26), limb, s * .34, low(.34) - .1, .02); g.add(l); return l; });
    const boots = legs.map(l => { const c = new T.Group(), m = mat('#ffcb2e'); const f = mesh(new T.SphereGeometry(.235, 28, 18), m, 0, -.16, .09); f.scale.set(1, .8, 1.25); c.add(mesh(new T.CylinderGeometry(.225, .215, .3, 32), m, 0, -.02), f, (t => (t.rotation.x = Math.PI / 2, t))(mesh(new T.TorusGeometry(.22, .035, 12, 32), mat('#fff1b8'), 0, .13))); c.visible = false; l.add(c); return c; });
    g.add(upper);
    const o = { b, g, upper, body, face, eyes, smile, arms, legs, boots, z, half, top: r(Math.PI / 2), ex, ey, floor: low(.34) - .1 - .33, fz: z(0, ey), bow: z(0, -.3), worn: {}, key: '' };
    o.g.position.y = -(o.floor + 1.38);
    return made[b.id] = o;
  }

  function dress(o, fit, len) {
    const key = JSON.stringify(fit) + (len * 60 | 0); if (o.key === key) return; o.key = key;
    Object.values(o.worn).forEach(w => { o.upper.remove(w); w.traverse(m => { m.geometry && m.geometry.dispose(); m.material && m.material.dispose(); }); }); o.worn = {};
    for (const [slot, id] of Object.entries(fit || {})) {
      if (!WEAR[id]) continue;
      const w = WEAR[id]({ fur: len, half: o.half, top: o.top, z: o.z, ex: o.ex }); o.worn[slot] = w; o.upper.add(w);
      if (slot === 'head' && !w.userData.abs) w.position.set(0, o.top + len * .55 - .12, 0);
      if (slot === 'face') w.position.set(0, o.ey, o.fz + len * .75 + .09);
      if (w.userData.front) w.position.set(0, w.userData.front, o.bow + len * .8 + .06);
    }
    o.boots.forEach(b => b.visible = (fit || {}).feet === 'boots');
  }
  function settle(o, len) { // things that sit on the fur
    o.body.material.uniforms.len.value = len; o.face.position.set(0, o.ey, o.fz + len * .78 + .005);
    o.arms.forEach((a, i) => a.position.x = (i ? 1 : -1) * (o.half(-.2) - .06 + len * .45));
  }

  function init() {
    if (!T) return false;
    try {
      canvas = document.createElement('canvas'); canvas.className = 'buddy-canvas'; canvas.setAttribute('aria-hidden', 'true');
      ren = new T.WebGLRenderer({ canvas, antialias: true, alpha: true }); ren.outputEncoding = T.sRGBEncoding; ren.toneMapping = T.NoToneMapping; ren.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
      scene = new T.Scene(); cam = new T.PerspectiveCamera(24, 1, .1, 50); root = new T.Group(); scene.add(root);
      const es = new T.Scene(), box = (c, i, x, y, z, w, h) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); es.add(m); };
      es.background = new T.Color('#8d8582'); box('#fff', 5, -4, 5, 4, 4, 3); box('#ffe9dc', 2, 5, 1, 3, 2, 5); box('#fff', 1.4, 0, 6, -4, 8, 3);
      const pm = new T.PMREMGenerator(ren); env = pm.fromScene(es, .04).texture; scene.environment = env;
      const key = new T.DirectionalLight('#fff4ea', 1.5); key.position.set(-3, 5, 5); scene.add(key, new T.HemisphereLight('#ffffff', '#b98a80', .55));
      const c2 = document.createElement('canvas'); c2.width = c2.height = 128; const x = c2.getContext('2d'), gr = x.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(0,0,0,.62)'); gr.addColorStop(.35, 'rgba(0,0,0,.3)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
      shadow = new T.Mesh(new T.PlaneGeometry(3.4, 1.9), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c2), transparent: true, depthWrite: false, opacity: .6 })); shadow.rotation.x = -Math.PI / 2; shadow.position.set(.12, -1.39, .1); scene.add(shadow);
      ro = new ResizeObserver(() => { size(); draw(performance.now()); });
      addEventListener('pointermove', e => { if (!host) return; const r = canvas.getBoundingClientRect(); lookTo = { x: Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / innerWidth * 2)), y: Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / innerHeight * 2)) }; }, { passive: true });
      document.addEventListener('visibilitychange', run); still.addEventListener('change', run);
      canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); cancelAnimationFrame(raf); raf = 0; });
      canvas.addEventListener('webglcontextrestored', run);
      ok = true;
    } catch (e) { ok = false; }
    return ok;
  }
  function frame(w, h) { cam.aspect = w / h; const need = Math.max(4, 3.5 / cam.aspect); cam.position.set(0, .5, need / 2 / Math.tan(12 * Math.PI / 180)); cam.lookAt(0, .22, 0); cam.updateProjectionMatrix(); }
  function size() { if (!host) return; const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; ren.setSize(w, h, false); frame(w, h); }
  function draw(t) {
    if (!cur || !host) return;
    const s = t / 1000, o = cur, calm = still.matches;
    fur += (furTo - fur) * (calm ? 1 : .05); if (Math.abs(furTo - fur) < .0004) fur = furTo;
    dress(o, outfit, fur); settle(o, fur);
    look.x += (lookTo.x - look.x) * .06; look.y += (lookTo.y - look.y) * .06;
    const h = calm ? 9 : s - hopT, talk = !calm && s - talkT < .4, up = h < .62 ? Math.sin(h / .62 * Math.PI) * .42 : 0, land = h > .62 && h < 1.1 ? Math.sin((h - .62) / .48 * Math.PI) * .1 * (1.1 - h) * 2 : 0, br = calm ? 0 : Math.sin(s * 1.9) * .012;
    root.rotation.y = calm ? -.12 : look.x * .42; root.rotation.x = calm ? 0 : look.y * .09; root.position.y = up; root.scale.set(1 + land - up * .06, 1 - land * 1.4 + up * .07, 1 + land);
    o.upper.scale.set(1 - br * .5, 1 + br, 1); o.upper.rotation.z = talk ? Math.sin(s * 9) * .025 : 0;
    o.body.material.uniforms.time.value = calm ? 0 : s; o.body.material.uniforms.sway.value.set(-look.x * .12, -up * .9);
    const bl = calm ? 9 : s % 4.3; o.eyes.scale.y = bl < .13 ? Math.max(.1, Math.abs(bl - .065) / .065) : 1; o.smile.scale.setScalar(talk ? 1 + Math.abs(Math.sin(s * 11)) * .5 : 1);
    o.arms.forEach((a, i) => { const q = i ? 1 : -1; a.rotation.z = q * (.55 + up * 4 + (calm ? 0 : Math.sin(s * 1.9 + i) * .04)); a.rotation.x = -.35; });
    shadow.material.opacity = .6 - up * .7; ren.render(scene, cam);
  }
  function run() { cancelAnimationFrame(raf); raf = 0; if (!ok || !host) return; if (still.matches) { draw(performance.now()); return; } if (document.hidden) return; const f = t => { draw(t); raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); }
  function set(b, len, fit) { furTo = len; outfit = fit || {}; if (!ok) return; const o = make(b); if (cur !== o) { root.clear(); root.add(o.g); cur = o; hopT = performance.now() / 1000; } if (still.matches) run(); }
  function mount(el) { if (!ok) return; if (host === el) return; if (host) ro.unobserve(host); host = el; if (!el) { cancelAnimationFrame(raf); raf = 0; return; } el.appendChild(canvas); ro.observe(el); size(); run(); }
  function thumb(b, len, fit, px = 200) {
    if (!ok) return fallback(b);
    const o = make(b), was = root.children[0], rs = [root.rotation.x, root.rotation.y, root.position.y, root.scale.clone()], pr = ren.getPixelRatio();
    root.clear(); root.add(o.g); root.rotation.set(0, -.14, 0); root.position.y = 0; root.scale.set(1, 1, 1); o.key = ''; dress(o, fit, len); settle(o, len); o.eyes.scale.y = 1; o.upper.scale.set(1, 1, 1); o.body.material.uniforms.sway.value.set(0, 0);
    o.arms.forEach((a, i) => { a.rotation.z = (i ? 1 : -1) * .55; a.rotation.x = -.35; });
    ren.setPixelRatio(1); ren.setSize(px, px, false); frame(1, 1); shadow.material.opacity = .5; ren.render(scene, cam); const u = canvas.toDataURL('image/png');
    ren.setPixelRatio(pr); root.clear(); if (was) root.add(was); root.rotation.x = rs[0]; root.rotation.y = rs[1]; root.position.y = rs[2]; root.scale.copy(rs[3]); o.key = ''; size(); if (host) draw(performance.now()); return u;
  }
  function fallback(b) { return 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-140 -145 280 290"><rect x="-52" y="60" width="38" height="72" rx="19" fill="${b.limb}"/><rect x="14" y="60" width="38" height="72" rx="19" fill="${b.limb}"/><path d="${outline(b.shape)}" fill="${b.fur}"/><circle cx="-25" cy="-13" r="6"/><circle cx="25" cy="-13" r="6"/><path d="M-8-8q8 9 16 0" fill="none" stroke="#000" stroke-width="3" stroke-linecap="round"/></svg>`); }
  return { init, set, mount, thumb, fallback, SLOT, hop: () => { hopT = performance.now() / 1000; }, talk: () => { talkT = performance.now() / 1000; }, get ok() { return ok; } };
})();
