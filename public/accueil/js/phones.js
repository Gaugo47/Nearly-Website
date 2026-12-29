/* Two photographs of a hand holding a phone (path-traced, img/photo-*.webp, hand shape by Whorl Hand, Briton Baker, MIT licence) with a live screen behind the hole in the picture.
   #wstage: widgets lift off the screen as you scroll. #rstage: reels, then Nearly tidies them up. */
{
const EN = document.documentElement.lang === 'en', BASE = document.currentScript.src.replace(/js\/[^/]*$/, '');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (x) => Math.max(0, Math.min(1, x)), seg = (t, a, b) => clamp((t - a) / (b - a)), mix = (a, b, k) => a + (b - a) * k;
const smooth = (x) => x * x * (3 - 2 * x), inn = (x) => x ** 3, out = (x) => 1 - (1 - x) ** 3, back = (x) => 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2;
const image = (n) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = `${BASE}img/${n}.webp`; });
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const flat = (el) => el.classList.add('flat');
const stages = [document.getElementById('wstage'), document.getElementById('rstage')];
if (!window.THREE) stages.forEach(flat); else {
const T = THREE;
const texture = (src) => { const t = new T.Texture(src); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; return t; };
const paint = (o) => new T.MeshBasicMaterial({ toneMapped: false, transparent: true, depthWrite: false, ...o });

// Outline with Apple-like continuous corners (superellipse), r = how far the curve starts from the corner
const rounded = (w, h, r) => { const s = new T.Shape(), N = 22, e = 2 / 2.5; [[1, 1], [-1, 1], [-1, -1], [1, -1]].forEach(([sx, sy], q) => { for (let i = 0; i <= N; i++) { const a = (q % 2 ? N - i : i) / N * Math.PI / 2, x = sx * (w / 2 - r + r * Math.cos(a) ** e), y = sy * (h / 2 - r + r * Math.sin(a) ** e); q || i ? s.lineTo(x, y) : s.moveTo(x, y); } }); s.closePath(); return s; };
const sheet = (w, h, r) => { const g = new T.ShapeGeometry(rounded(w, h, r), 24), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5); return g; };
const SOFT = (() => { const c = canvas(256, 256), x = c.getContext('2d'); x.shadowBlur = 44; x.shadowColor = '#000'; x.shadowOffsetX = 600; x.fillStyle = '#000'; x.beginPath(); x.roundRect(50 - 600, 50, 156, 156, 34); x.fill(); return c; })();

const UNIT = 71.9 / 3.22, PT = 66.2 / UNIT / 402; // millimetres in one unit of the phone's own space, and the size of one screen point (402 x 874 pt)

/* The photo was taken 150 mm in front of the phone. The same lens is used here, whatever the size, so that the screen always fits the picture.
   at.mm = CSS px per millimetre, at.x / at.y = where the middle of the phone sits in the slot (px). frame(dt) runs only while the stage is on screen. */
function stage(el, { photo, turn }, build) {
  const cv = el.querySelector('canvas'), slot = el.querySelector('.slot'), LENS = 150, WINDOW = photo === 'photo-reels' ? [-195, 80] : [-80, 195], BASE = -140, TOP = 95; let renderer;
  try { renderer = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, powerPreference: 'high-performance' }); } catch (e) { flat(el); return; }
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(), p = new T.Group(); cam.position.z = LENS; cam.matrixAutoUpdate = false; cam.updateMatrix(); scene.add(p); p.rotation.set(...turn); p.scale.setScalar(UNIT);
  const at = { w: 0, h: 0, narrow: false, mx: 0, my: 0, mm: 4, x: 0, y: 0 }; let on = false, last = 0, box, hole;
  const measure = () => { const r = cv.getBoundingClientRect(), s = slot.getBoundingClientRect(); if (!r.width || !r.height) return; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.setSize(r.width, r.height, false); box = r; hole = { x: s.left + s.width / 2 - r.left, y: s.top + s.height / 2 - r.top }; at.w = s.width; at.h = s.height; at.narrow = s.width < 520; };
  const aim = () => { if (!box) return; const cx = hole.x + at.x, cy = hole.y + at.y, n = 10, k = n / LENS / at.mm; cam.projectionMatrix.makePerspective(-cx * k, (box.width - cx) * k, cy * k, (cy - box.height) * k, n, 900); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); };
  addEventListener('pointermove', (e) => { at.mx = e.clientX / innerWidth * 2 - 1; at.my = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  const screen = (map) => { // behind the photo, seen through its hole
    const m = new T.Mesh(sheet(402 * PT + .04, 874 * PT + .04, .42), new T.MeshBasicMaterial({ map, toneMapped: false, depthTest: false, depthWrite: false })); m.position.z = 4.14 / UNIT; m.renderOrder = 1; p.add(m);
    const g = canvas(64, 128), x = g.getContext('2d'), f = x.createLinearGradient(0, 0, 64, 110); f.addColorStop(0, 'rgba(255,255,255,.5)'); f.addColorStop(.42, 'rgba(255,255,255,.1)'); f.addColorStop(.43, 'rgba(255,255,255,0)'); x.fillStyle = f; x.fillRect(0, 0, 64, 128); // a soft window reflected in the glass
    const glass = new T.Mesh(m.geometry, paint({ map: texture(g), opacity: .1, depthTest: false })); glass.position.z = m.position.z; glass.renderOrder = 2; p.add(glass);
  };
  Promise.all([image(photo), build(p, at, screen)]).then(([pic, frame]) => {
    if (!pic) { flat(el); return; }
    const shot = new T.Mesh(new T.PlaneGeometry(WINDOW[1] - WINDOW[0], TOP - BASE), paint({ map: texture(pic), depthTest: false })); shot.position.set((WINDOW[0] + WINDOW[1]) / 2, (TOP + BASE) / 2, 0); shot.renderOrder = 5; scene.add(shot);
    const render = (dt) => { frame(dt); aim(); renderer.render(scene, cam); };
    const tick = (now) => { if (!on) return; render(Math.min(.05, (now - last) / 1000)); last = now; requestAnimationFrame(tick); };
    measure(); new ResizeObserver(() => { measure(); render(0); }).observe(cv); render(0);
    cv.addEventListener('webglcontextlost', () => flat(el));
    new IntersectionObserver((es) => { const was = on; on = es.at(-1).isIntersecting; if (on && !was) { last = performance.now(); requestAnimationFrame(tick); } }).observe(cv);
  });
}

/* ---------- Widgets ---------- */
stage(stages[0], { photo: 'photo-widgets', turn: [.44, 0, 0] }, async (p, at, screen) => {
  const [scr, reunion, dist, family, globe, bande] = await Promise.all(['ecran', 'w-reunion-new', 'w-distance-small', 'w-photo-family-small', 'w-globe-medium', 'w-photo-friend-medium'].map((n) => image(EN ? n + '-en' : n)));
  try { await document.fonts.load('700 40px Caveat'); } catch (e) {}
  screen(texture(scr));

  // The drawing draws itself: [path, colour, width, opacity, dash]
  const INK = '#1B1240', LINES = [
    ['M22 292l1-47 25-1 1 46M49 262l22-1M72 291l-1-73 29-2 2 74M86 216l-1-19M102 247l26-1 1 44M129 270l19-1 1 21', INK, 4.5], ['M14 293c50-4 100-1 150-2', INK, 4.5], ['M33 256h5M33 269h5M82 230h7M82 244h7M83 258h7M111 258h7M111 271h6', INK, 4.5],
    ['M216 291c12-26 18-58 21-98 4 40 11 71 24 97M224 270c9-4 19-4 28 0M230 240c5-2 10-2 15 0M237 193v-12', INK, 4.5], ['M209 291c30-4 74-3 134-1M276 290l1-31 26-1 1 31M286 270h7M304 289l-1-46 24-1 2 47M312 254h6M312 267h7', INK, 4.5],
    ['M287 52c-20 3-34 20-31 41 3 20 21 33 41 30M284 66c-13 6-18 18-14 30M297 60c-16 8-24 26-14 44', '#FFC83C', 13, .55], ['M292 44c-26 1-46 21-45 46 1 27 24 46 50 42 11-2 20-7 26-15-20 5-39-3-45-20-6-19 0-41 14-53z', INK, 4.5],
    ['M92 174l42-13-13 38-8-16zM113 183l21-22', '#FF3D7F', 5], ['M114 180c8-34 32-62 66-70 12-3 24-3 35 1', '#FF3D7F', 5, 1, 1], ['M52 92c-14-10-24-19-24-29 0-8 6-13 13-12 5 1 9 5 11 10 2-6 7-10 12-10 8 0 13 6 12 14-1 10-11 18-24 27z', '#7155CF', 5]
  ].map(([d, color, w, a = 1, dots]) => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'path'); e.setAttribute('d', d); return { path: new Path2D(d), len: e.getTotalLength(), color, w, a, dots }; });
  const sketch = canvas(728, 764), x = sketch.getContext('2d'), sketchT = texture(sketch); let drawn = -1;
  const sketchAt = (k) => {
    k = Math.round(k * 160) / 160; if (k === drawn) return; drawn = k;
    x.setTransform(2, 0, 0, 2, 0, 0); x.clearRect(0, 0, 364, 382); x.fillStyle = '#FFFDF8'; x.beginPath(); x.roundRect(0, 0, 364, 382, 22); x.fill(); x.lineCap = x.lineJoin = 'round';
    LINES.forEach((l, i) => { const q = clamp(k * (LINES.length + 2) - i); if (!q) return; x.globalAlpha = l.a; x.strokeStyle = l.color; x.lineWidth = l.w; if (l.dots) { const n = Math.floor(q * l.len / 11), ds = []; for (let j = 0; j < n; j++) ds.push(.01, 11); x.setLineDash([...ds, 0, 9999]); } else x.setLineDash([l.len * q, 9999]); x.stroke(l.path); });
    x.globalAlpha = 1; x.setLineDash([]); const q = clamp(k * (LINES.length + 2) - LINES.length) / 1; x.save(); x.beginPath(); x.rect(0, 300, 40 + 300 * q, 70); x.clip(); x.translate(182, 345); x.rotate(-.035); x.fillStyle = INK; x.font = '700 41px Caveat'; x.textAlign = 'center'; if (q) x.fillText(EN ? 'good night from Paris' : 'bonne nuit de Paris', 0, 0); x.restore();
    x.fillStyle = 'rgba(27,18,64,.72)'; x.font = '900 12px Inter'; x.fillText('Nearly', 13, 370); sketchT.needsUpdate = true;
  };
  sketchAt(0);

  const card = (map, w, h, order) => {
    const g = new T.Group(), sh = new T.Mesh(new T.PlaneGeometry(w * 1.64, h * 1.64), paint({ map: texture(SOFT), opacity: 0 })), m = new T.Mesh(new T.PlaneGeometry(w, h), paint({ map }));
    sh.renderOrder = order; m.renderOrder = order + 1; g.add(sh, m); p.add(g); return { g, sh, m };
  };
  // on the screen (from), then in the air (to); times are shares of the scroll. `n` is the phone layout.
  const Z = .2, at0 = (l, t, w, h) => [(l + w / 2 - 201) * PT, (437 - t - h / 2) * PT, Z], M = [350 * PT, 163.5 * PT], Q = 163.5 * PT;
  const items = [
    { ...card(texture(reunion), ...M, 10), from: at0(26, 74, 350, 163.5), to: [-.06, 1.93, .34], n: [0, 1.93, .34], a: .06, b: .4 },
    { ...card(texture(dist), Q, Q, 10), from: at0(26, 278, 163.5, 163.5), to: [-.74, .47, .4], n: [-.72, .47, .4], a: .12, b: .46 },
    { ...card(texture(family), Q, Q, 10), from: at0(212.5, 278, 163.5, 163.5), to: [.7, .47, .46], n: [.7, .47, .46], a: .18, b: .52 },
    { ...card(texture(globe), ...M, 10), from: at0(26, 482, 350, 163.5), to: [0, -.93, .3], n: [0, -.93, .3], a: .24, b: .58 },
    { ...card(sketchT, 2.6, 2.729, 20), from: [.75, .9, .5], to: [3.02, .95, .35], n: [.98, -2.35, 1.5], a: .34, b: .68, grow: 1, small: .56 },
    { ...card(texture(bande), 2.6, 1.215, 20), from: [.75, -1.1, .5], to: [3.02, -1.2, .7], n: [-.55, -3.02, 1.7], a: .44, b: .78, grow: 1, small: .7 }
  ];
  const track = document.getElementById('widgets'); let now = calm ? 1 : 0, time = 0;
  return (dt) => {
    const r = track.getBoundingClientRect(), goal = calm ? 1 : clamp((-r.top + innerHeight * .25) / Math.max(1, r.height - innerHeight * .95)); now += (goal - now) * (dt ? 1 - Math.exp(-dt * 7) : 1); if (!calm) time += dt;
    const go = smooth(now), push = mix(1.05, 1, go); // a slow step back while the widgets lift
    at.mm = (at.narrow ? Math.min(at.h / 178, at.w / 122) : Math.min(at.h / 192, at.w / 160)) * push;
    at.x = (at.narrow ? 0 : mix(-.07, -.15, smooth(seg(now, .25, .7))) * at.w) - at.mx * 7; at.y = (at.narrow ? 0 : .005) * at.h + Math.sin(time * .9) * 3 - at.my * 5;
    items.forEach((it, i) => {
      const k = seg(now, it.a, it.b), e = smooth(k), to = at.narrow ? it.n : it.to, lift = Math.sin(time * 1.3 + i * 1.4) * .045 * e;
      it.g.position.set(mix(it.from[0], to[0], e), mix(it.from[1], to[1], e) + lift, mix(it.from[2], to[2], e) + Math.sin(k * Math.PI) * (it.grow ? .55 : .15) + i * .002);
      it.g.scale.setScalar(it.grow ? Math.max(.001, mix(.12, at.narrow ? it.small || .74 : .86, out(k))) : 1); it.g.visible = !it.grow || k > 0; if (it.grow) it.g.rotation.set(-.4 * e, -.16 * e, (i % 2 ? .035 : -.05) * e); // turns to face you
      it.sh.position.set(.05, -.14 * e - .02, -.02); it.sh.material.opacity = .3 * e;
    });
    sketchAt(calm ? 1 : seg(now, .5, .88));
  };
});

/* ---------- Reels ----------
   All on the phone's screen: one reel alone, a cascade, then a downpour of blurred pictures funnelled into Nearly, which ends up alone and opens the shelf. */
stage(stages[1], { photo: 'photo-reels', turn: [.44, 0, 0] }, async (p, at, screen) => {
  const REELS = [['reel-couple', 'Reel', 'La plage où il faut aller une fois', 'The beach you have to see once'], ['photo-friend', 'Reel', 'Le bar de samedi', 'Saturday’s bar'], ['reel-family', 'TikTok', 'Feu de camp, vendredi ?', 'Campfire on Friday?'], ['photo-couple', 'Reel', 'La photo dans le miroir', 'The mirror photo'], ['reel-friend', 'Reel', 'Cinq jours en van', 'Five days in a van'], ['photo-family', 'TikTok', 'Offrir un jetable à mamie', 'A disposable camera for grandma'], ['lock-friend', 'TikTok', 'Dormir dans le coffre', 'Sleeping in the boot']].map(([pic, kind, fr, en]) => [pic, kind, EN ? en : fr]);
  const NAMES = ['Bali', 'Wishlist', 'Bucket list', EN ? 'To remember' : 'À retenir'], W = 402, H = 874;
  const pics = await Promise.all(REELS.map((r) => image('r-' + r[0]))), ends = await Promise.all(['fold-bali', 'iso-gift', 'iso-checklist', 'iso-notes'].map(image)), logo = await image('icon'), sheetOf = await image('averse');
  try { await document.fonts.load('900 40px Inter'); } catch (e) {}
  const wrap = (x, s, w) => { const L = ['']; for (const v of s.split(' ')) { const n = (L.at(-1) + ' ' + v).trim(); if (x.measureText(n).width > w && L.at(-1)) L.push(v); else L[L.length - 1] = n; } return L; };
  const reel = ([, kind, words], pic) => {
    const c = canvas(420, 640), x = c.getContext('2d'); x.beginPath(); x.roundRect(0, 0, 420, 640, 40); x.clip(); if (pic) x.drawImage(pic, 0, -30, 420, 700);
    const g = x.createLinearGradient(0, 330, 0, 640); g.addColorStop(0, 'rgba(10,5,25,0)'); g.addColorStop(1, 'rgba(10,5,25,.88)'); x.fillStyle = g; x.fillRect(0, 330, 420, 310);
    x.font = '900 36px Inter'; const w = x.measureText(kind).width; x.fillStyle = '#fff'; x.beginPath(); x.roundRect(26, 26, w + 40, 60, 18); x.fill(); x.fillStyle = '#17102B'; x.fillText(kind, 46, 69);
    x.fillStyle = '#fff'; x.font = '800 44px Inter'; const L = wrap(x, words, 350); L.forEach((l, i) => x.fillText(l, 30, 602 - (L.length - 1 - i) * 52)); return c;
  };
  const drops = Array.from({ length: 25 }, (_, i) => { const c = canvas(240, 300), x = c.getContext('2d'); x.beginPath(); x.roundRect(0, 0, 240, 300, 26); x.clip(); if (sheetOf) x.drawImage(sheetOf, i % 5 * 240, Math.floor(i / 5) * 300, 240, 300, 0, 0, 240, 300); return c; });
  const cards = REELS.map((r, i) => reel(r, pics[i]));
  // Out-of-focus copies, with room around for the soft edge (done by hand: Safari has no canvas blur)
  const PAD = .22, soften = (src, radius) => {
    const w = 210, h = 320, px = Math.round(w * PAD), CW = w + px * 2, CH = h + px * 2, c = canvas(CW, CH), x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(src, px, px, w, h);
    let d; try { d = x.getImageData(0, 0, CW, CH); } catch (e) { return c; }
    const n = CW * CH, a = new Float32Array(n * 4), b = new Float32Array(n * 4), k = []; let sum = 0; for (let i = -radius * 2; i <= radius * 2; i++) { const g = Math.exp(-(i * i) / (2 * (radius * .8) ** 2)); k.push(g); sum += g; }
    for (let i = 0; i < n; i++) { const al = d.data[i * 4 + 3] / 255; for (let q = 0; q < 3; q++) a[i * 4 + q] = d.data[i * 4 + q] * al; a[i * 4 + 3] = al * 255; }
    const pass = (from, to, step, size, lines, jump) => { for (let l = 0; l < lines; l++) for (let i = 0; i < size; i++) { const o = (l * jump + i * step) * 4; let R = 0, G = 0, B = 0, A = 0; for (let j = 0; j < k.length; j++) { const at = i + j - radius * 2; if (at < 0 || at >= size) continue; const m = (l * jump + at * step) * 4, g = k[j]; R += from[m] * g; G += from[m + 1] * g; B += from[m + 2] * g; A += from[m + 3] * g; } to[o] = R / sum; to[o + 1] = G / sum; to[o + 2] = B / sum; to[o + 3] = A / sum; } };
    pass(a, b, 1, CW, CH, CW); pass(b, a, CW, CH, CW, 1);
    for (let i = 0; i < n; i++) { const al = a[i * 4 + 3] / 255; for (let q = 0; q < 3; q++) d.data[i * 4 + q] = al ? a[i * 4 + q] / al : 0; d.data[i * 4 + 3] = a[i * 4 + 3]; }
    x.putImageData(d, 0, 0); return c;
  };
  const soft1 = cards.map((c) => soften(c, 5)), soft2 = cards.map((c) => soften(c, 11));
  // blur: 0 in focus, 1 far behind. Two copies cross-fade so that the focus slides.
  const focus = (i, X, Y, w, ratio, blur) => {
    const h = w * ratio, soft = (c, al) => { if (al <= 0) return; const e = w * PAD; x.globalAlpha = al; x.drawImage(c, X - w / 2 - e, Y - h / 2 - e, w + e * 2, h + e * 2); };
    soft(soft1[i], Math.min(1, blur * 4) * (1 - seg(blur, .8, 1))); soft(soft2[i], seg(blur, .5, .85));
    const al = 1 - seg(blur, .12, .5); if (al > 0) { x.globalAlpha = al; x.drawImage(cards[i], X - w / 2, Y - h / 2, w, h); } x.globalAlpha = 1;
  };
  const K = innerWidth < 700 ? 1.5 : 2, c = canvas(W * K, H * K), x = c.getContext('2d'), scr = texture(c); scr.generateMipmaps = false; scr.minFilter = T.LinearFilter;

  // Seconds: the reel alone, the cascade, Nearly shows up, the downpour, Nearly alone, the shelf
  const ONE = .5, MORE = 1.45, EVERY = .27, ICON = 3.35, RAIN = 4.2, DRY = 6.55, ALONE = 6.8, OPEN = 7.7, END = 11;
  const HOLE = [W / 2, 738];
  // where the seven settle: x, y (middle), width. Older ones shrink as new ones land lower down.
  const SPOT = [[142, 142, 112], [226, 214, 104], [104, 322, 116], [214, 344, 158], [92, 476, 138], [306, 462, 148], [204, 578, 132]];
  const rnd = (n) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.545; return v - Math.floor(v); };
  const RAINING = Array.from({ length: 54 }, (_, i) => { const u = i / 54, sharp = i % 4 === 1, side = rnd(i) < .5 ? -1 : 1; return { at: RAIN + .12 + u ** .9 * (DRY - RAIN - .8), life: (sharp ? 1.05 : .62) + rnd(i + 90) * .3, sharp, x: W / 2 + side * (30 + rnd(i + 40) * 300), y: -170 + rnd(i + 70) * 150, w: sharp ? 96 + rnd(i + 20) * 50 : 120 + rnd(i + 20) * 160, pic: (i * 7) % 25, bend: .5 + rnd(i + 55) * .5 }; }).sort((a, b) => a.sharp - b.sharp);
  // one place on the way down the funnel: q from 0 (above) to 1 (inside Nearly)
  const flow = (d, q) => { const y = mix(d.y, HOLE[1], q ** 1.9), down = clamp((y - d.y) / (HOLE[1] - d.y)), X = mix(d.x, HOLE[0], 1 - (1 - down) ** (1.1 + d.bend)), s = mix(1, .07, down ** .8); return [X, y, d.w * s]; };
  const smear = (pic, ratio, place, q, dq, solid = 1) => { // a real shutter: several exposures along the way
    const [x0, y0, w0] = place(q), [x1, y1] = place(Math.max(0, q - dq)), far = Math.hypot(x0 - x1, y0 - y1), n = Math.max(1, Math.min(16, Math.round(far / 5))), lean = Math.atan2(x1 - x0, y0 - y1 || 1) * .55, tall = 1 + Math.min(.9, far / 150);
    for (let i = n - 1; i >= 0; i--) { const [X, Y, w] = n > 1 ? place(Math.max(0, q - dq * i / n)) : [x0, y0, w0], ww = w / (1 + (tall - 1) * .35), hh = w * ratio * tall; x.globalAlpha = solid * (n > 1 ? Math.min(1, 2.3 / n) : 1); x.save(); x.translate(X, Y); if (n > 1) x.rotate(lean); x.drawImage(pic, -ww / 2, -hh / 2, ww, hh); x.restore(); }
    x.globalAlpha = 1;
  };
  const bar = (ink, home = true) => {
    x.fillStyle = ink; x.textAlign = 'left'; x.font = '600 17px Inter'; x.fillText('9:41', 51, 38); x.fillStyle = x.strokeStyle = ink;
    [4, 6.5, 9.2, 12].forEach((h, i) => { x.beginPath(); x.roundRect(296 + i * 5, 38.5 - h, 3.2, h, 1); x.fill(); }); x.lineWidth = 2.6; x.lineCap = 'butt'; [3.5, 7.2, 11].forEach((r) => { x.beginPath(); x.arc(329, 39, r, -Math.PI * .75, -Math.PI * .25); x.stroke(); });
    x.globalAlpha = .45; x.lineWidth = 1; x.beginPath(); x.roundRect(344.5, 26.5, 25, 12, 3.8); x.stroke(); x.globalAlpha = 1; x.beginPath(); x.roundRect(346, 28, 22, 9, 2.5); x.fill(); if (home) { x.beginPath(); x.roundRect(131, 861, 140, 5, 3); x.fill(); }
  };
  const island = () => { x.fillStyle = '#000'; x.beginPath(); x.roundRect(138, 14, 126, 37, 19); x.fill(); };
  const cover = (im, l, t, w, h, r) => { if (!im) return; const k = Math.max(w / im.width, h / im.height); x.save(); x.beginPath(); x.roundRect(l, t, w, h, r); x.clip(); x.drawImage(im, l + (w - im.width * k) / 2, t + (h - im.height * k) / 2, im.width * k, im.height * k); x.restore(); };
  const shelf = (pick) => {
    x.fillStyle = '#F5F2FB'; x.fillRect(0, 0, W, H); x.fillStyle = '#17102B'; x.textAlign = 'left'; x.strokeStyle = '#17102B'; x.lineWidth = 3; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(34, 80); x.lineTo(24, 90); x.lineTo(34, 100); x.stroke();
    x.letterSpacing = '-1.4px'; x.font = '900 40px Inter'; x.fillText(NAMES[pick], 22, 154); x.letterSpacing = '0px'; x.fillStyle = '#6A2CF5'; x.font = '700 16px Inter'; x.fillText(EN ? 'All tidied up' : 'Tout est rangé', 23, 181);
    for (let i = 0; i < 9; i++) cover(i < 7 ? pics[i] : drops[i * 2], 20 + (i % 3) * 124.5, 470 + Math.floor(i / 3) * 165, 113, 153, 16); const g = x.createLinearGradient(0, 780, 0, 874); g.addColorStop(0, 'rgba(245,242,251,0)'); g.addColorStop(1, '#F5F2FB'); x.fillStyle = g; x.fillRect(0, 780, W, 94); bar('#17102B');
  };
  const nearly = (X, Y, s) => { if (logo && s > 0) x.drawImage(logo, X - s / 2, Y - s / 2, s, s); };
  let held = '';
  const paint2 = (t, pick) => {
    if (t > OPEN + .75) { const id = 'end' + pick; if (held === id) return; held = id; } else held = '';
    x.setTransform(K, 0, 0, K, 0, 0); x.fillStyle = '#000'; x.fillRect(0, 0, W, H);
    if (t < ONE) { // Nearly fills the screen, then gives way
      x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); nearly(W / 2, H / 2, 230 * (1 + inn(seg(t, .22, ONE)) * 5) * back(seg(t, -.05, .22))); x.fillStyle = `rgba(0,0,0,${inn(seg(t, .3, ONE))})`; x.fillRect(0, 0, W, H); bar(t < .4 ? '#17102B' : '#fff');
    } else if (t < OPEN + .75) {
      const ratio = 640 / 420;
      RAINING.forEach((d) => { const q = (t - d.at) / d.life; if (q > 0 && q < 1.04) smear(drops[d.pic], 1.25, (v) => flow(d, Math.min(1, v)), q, (d.sharp ? .012 : .06) / d.life, Math.min(1, q * 6)); });
      cards.forEach((pic, i) => {
        const born = i ? MORE + (i - 1) * EVERY : ONE, age = t - born; if (age <= 0) return; const [X, Y, w] = SPOT[i], gone = RAIN + (6 - i) * .075, q = (t - gone) / .62; if (q >= 1.04) return;
        const grown = i ? w * (1 + .55 * Math.exp(-age * 2.6)) : mix(206, w, smooth(seg(t, MORE - .15, MORE + 1.1))), from = i ? [X, Y] : [mix(156, X, smooth(seg(t, MORE - .15, MORE + 1.1))), mix(210, Y, smooth(seg(t, MORE - .15, MORE + 1.1)))], pop = i ? back(clamp(age / .3)) : back(clamp(age / .34)), drift = 1 - .05 * seg(t, ICON, RAIN);
        const place = (v) => { if (v <= 0) return [from[0], from[1], grown * pop * drift]; const e = Math.min(1, v) ** 2.1; return [mix(from[0], HOLE[0], 1 - (1 - e) ** 1.5), mix(from[1], HOLE[1], e), grown * mix(1, .06, e ** .75)]; };
        let behind = 0; for (let n = i + 1; n < 7; n++) behind += smooth(seg(t, MORE + (n - 1) * EVERY, MORE + (n - 1) * EVERY + .28)); // each newcomer pushes it further out of focus
        const blur = Math.max(1 - .5 ** (behind * 1.15), i ? .7 * (1 - clamp(age / .2)) : 0);
        if (q > 0) smear(blur > .75 ? soft2[i] : blur > .4 ? soft1[i] : pic, blur > .4 ? (320 + 420 * PAD) / (210 * (1 + PAD * 2)) : ratio, blur > .4 ? (v) => { const [a, b, s] = place(v); return [a, b, s * (1 + PAD * 2)]; } : place, q, .11); else { const [a, b, s] = place(0); focus(i, a, b, s, ratio, blur); }
      });
      const up = back(seg(t, ICON, ICON + .35)), rain = seg(t, RAIN + .35, RAIN + .6) * (1 - seg(t, DRY - .1, DRY + .15)), mid = smooth(seg(t, ALONE, ALONE + .45)), open = inn(seg(t, OPEN, OPEN + .4));
      if (rain > 0) { const g = x.createRadialGradient(...HOLE, 0, ...HOLE, 150); g.addColorStop(0, `rgba(190,120,255,${.55 * rain})`); g.addColorStop(1, 'rgba(120,60,255,0)'); x.fillStyle = g; x.fillRect(0, HOLE[1] - 150, W, 290); }
      const size = up * mix(78, 118, mid) * (1 + rain * (.1 + Math.sin(t * 38) * .055 + Math.sin(t * 23) * .035)) * (1 + Math.sin(seg(t, ALONE + .4, ALONE + .75) * Math.PI) * .1);
      if (open > 0) { x.save(); x.beginPath(); x.arc(W / 2, H / 2, 20 + open * 560, 0, 7); x.clip(); shelf(pick); x.restore(); }
      nearly(W / 2, mix(HOLE[1] + rain * 5, H / 2, mid), size * (1 + open * 1.6) * (1 - seg(t, OPEN + .12, OPEN + .4))); if (!open) bar('#fff', t < RAIN);
    } else shelf(pick);
    island(); scr.needsUpdate = true;
  };
  screen(scr);
  const prize = new T.Mesh(new T.PlaneGeometry(1, 1), paint({})), maps = ends.map((e) => texture(e)); prize.renderOrder = 61; p.add(prize);
  let pick = 0, t = calm ? END - 1 : 0, float = 0;
  const btns = [...document.querySelectorAll('.shelves button')];
  btns.forEach((b, i) => b.addEventListener('click', () => { btns.forEach((o) => o.setAttribute('aria-pressed', o === b)); pick = i; if (!calm && (t > OPEN - .1 || t < ICON)) t = ICON + .3; }));
  window.reelsAt = (v) => { t = v; }; // jump to a moment of the loop, for checks
  return (dt) => {
    if (!calm) { t += dt; float += dt; if (t > END) t = 0; }
    at.mm = at.narrow ? Math.min(at.h / 178, at.w / 122) : Math.min(at.h / 192, at.w / 135);
    const after = smooth(seg(t, OPEN, OPEN + .8)) * (1 - smooth(seg(t, END - .5, END))), rain = seg(t, RAIN, RAIN + .4) * (1 - seg(t, DRY - .2, DRY + .1));
    at.mm *= 1 + after * .025; at.x = (at.narrow ? -.012 : .04) * at.w - at.mx * 7 + Math.sin(float * .5) * 3; at.y = (at.narrow ? 0 : .005) * at.h + Math.sin(float * .9) * 3 + rain * 1.5 * Math.sin(t * 41) - at.my * 5;
    paint2(t, pick);
    const won = back(seg(t, OPEN + .3, OPEN + .8)) * (1 - inn(seg(t, END - .35, END))), im = ends[pick]; prize.visible = won > 0;
    if (im && prize.visible) { if (prize.material.map !== maps[pick]) { prize.material.map = maps[pick]; prize.material.needsUpdate = true; } const w = pick ? 1.6 : 2.1, h = w * im.height / im.width; prize.position.set(0, mix(0, .72, won) + Math.sin(float * 1.4) * .04, mix(.3, .8, won)); prize.scale.set(Math.max(.001, w * won), Math.max(.001, h * won), 1); }
  };
});
}
}
