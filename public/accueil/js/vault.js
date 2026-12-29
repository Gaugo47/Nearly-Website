/* Two folders, Spicy then Party: each opens in beams of light, a scan turns its content into cipher, a padlock drops on it.
   At the end both stand locked side by side. Emoji: Fluent Emoji 3D, (c) Microsoft Corporation, MIT licence. */
{
const EN = document.documentElement.lang === 'en', BASE = document.currentScript.src.replace(/js\/[^/]*$/, '');
const btn = document.getElementById('vault'), cv = btn.querySelector('canvas'), c = cv.getContext('2d');
const words = [...document.querySelectorAll('#securite h2 .mode')], pills = [...document.querySelectorAll('.modes button')];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MODES = [
  { name: 'Spicy', word: '#FF5478', hi: '#FF6A86', mid: '#F62E56', lo: '#C90F3A', back: '#8E0628', light: ['#FF2A5F', '#FF7A1F', '#FFE07A', '#FF45C8', '#8A5BFF', '#FFF6E8'], art: ['peche', 'flamme', 'aubergine', 'baiser', 'cerises', 'diablotin', 'coeur', 'piment'] },
  { name: 'Party', word: '#A98BFF', hi: '#9C7BFF', mid: '#7440F5', lo: '#4F1AD0', back: '#32109A', light: ['#2BC8FF', '#5A5BFF', '#FF3FD2', '#FFE66B', '#38F0C0', '#F4FAFF'], art: ['boule', 'cotillons', 'ballon', 'micro', 'fete', 'de', 'couronne', 'casque'] }
];
// One chapter, in seconds
const PART = 8.4, CLICK = 1.25, OPEN = 1.38, SCAN = 4.35, PULL = 5.25, SHUT = 6.1, DROP = 6.3, SNAP = 6.95, DUO = PART * 2, TRY = DUO + 2, FREE = DUO + 3.5, LOOP = DUO + 4.1;
const clamp = (x) => Math.max(0, Math.min(1, x)), seg = (t, a, b) => clamp((t - a) / (b - a)), mix = (a, b, k) => a + (b - a) * k;
const inn = (x) => x * x * x, out = (x) => 1 - (1 - x) ** 3, ease = (x) => x < .5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2;
const spring = (s, bounce = 7, speed = 15) => s <= 0 ? 0 : 1 - Math.exp(-bounce * s) * Math.cos(speed * s); // settles on 1
const layer = (w, h) => { const l = document.createElement('canvas'); l.width = w; l.height = h; return l; };

const load = (n) => { const i = new Image(); i.src = `${BASE}img/emoji/${n}.webp`; return i; };
const lockShut = load('ferme'), lockOpen = load('ouvert');
const GRID = 14;
MODES.forEach((m) => { m.pics = m.art.map(load); m.cells = []; });
// An emoji as a grid of colours, so that its cipher keeps its shape
const cellsOf = (m, i) => {
  if (m.cells[i] || !m.pics[i].naturalWidth) return m.cells[i];
  const l = layer(GRID, GRID), x = l.getContext('2d', { willReadFrequently: true }), list = []; x.imageSmoothingQuality = 'high'; x.drawImage(m.pics[i], 0, 0, GRID, GRID);
  let d = null; try { d = x.getImageData(0, 0, GRID, GRID).data; } catch (e) {}
  for (let k = 0; k < GRID * GRID; k++) { if (!d || d[k * 4 + 3] > 90) { const lift = (v) => Math.min(255, Math.round(v * .75 + 95)); list.push([k % GRID, Math.floor(k / GRID), d ? `rgb(${lift(d[k * 4])},${lift(d[k * 4 + 1])},${lift(d[k * 4 + 2])})` : '#fff']); } }
  return (m.cells[i] = list);
};
// [lane across the fan, height, size, leaves after, tilt]
const SEATS = [[-.46, .47, 136, 0, -.18], [.42, .5, 130, .1, .16], [-.02, .68, 142, .2, .08], [.86, .7, 116, .32, .24], [-.88, .71, 120, .4, -.26], [-.46, .8, 94, .56, .14], [.44, .8, 98, .66, -.12], [.02, .33, 88, .8, -.1]];
const GLYPH = [...'0123456789ABCDEF#$%&*+=?/<>{}@§'];
const noise = (a, b, t) => GLYPH[Math.abs(Math.floor(Math.sin(a * 12.99 + b * 78.23 + Math.floor(t * 10 + a * 3.7 + b * 1.9) * 3.17) * 43758.5)) % GLYPH.length];
const MONO = 'ui-monospace, Menlo, Consolas, monospace';

let W = 0, H = 0, ratio = 1, start = performance.now(), on = false, frame = 0, told = -1;
const meshes = [0, 1, 2].map(() => layer(72, 72)), glow = layer(8, 8), fan = layer(8, 8);
const size = () => { const r = cv.getBoundingClientRect(); ratio = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; cv.width = W * ratio; cv.height = H * ratio; fan.width = W * ratio; fan.height = H * ratio; glow.width = Math.ceil(W / 14); glow.height = Math.ceil(H / 14); };

// Soft moving colour, like light through silk
function mesh(l, m, seed, t) {
  const x = l.getContext('2d'), n = m.light.length; x.globalCompositeOperation = 'source-over'; x.fillStyle = m.light[seed % 5]; x.fillRect(0, 0, 72, 72);
  for (let i = 0; i < 5; i++) {
    const a = t * (.9 + i * .23) + seed * 2.1 + i * 1.7, px = 36 + Math.cos(a) * 34, py = ((i * 19 + seed * 23 - t * 26) % 100 + 100) % 100 - 14, r = 30 + 10 * Math.sin(a * 1.3), g = x.createRadialGradient(px, py, 0, px, py, r), col = m.light[(seed + i + 1) % n];
    g.addColorStop(0, col); g.addColorStop(.35, col + 'C8'); g.addColorStop(1, col + '00'); x.fillStyle = g; x.fillRect(0, 0, 72, 72);
  }
}

const curve = (x, pts, r) => { x.beginPath(); const n = pts.length; for (let i = 0; i < n; i++) { const a = pts[(i + n - 1) % n], b = pts[i], d = pts[(i + 1) % n], R = b[2] ?? r, u = Math.hypot(a[0] - b[0], a[1] - b[1]), v = Math.hypot(d[0] - b[0], d[1] - b[1]), p = Math.min(R, u / 2) / u, q = Math.min(R, v / 2) / v; x[i ? 'lineTo' : 'moveTo'](mix(b[0], a[0], p), mix(b[1], a[1], p)); x.quadraticCurveTo(b[0], b[1], mix(b[0], d[0], q), mix(b[1], d[1], q)); } x.closePath(); };

function folderBack(m, w, h, open) {
  const g = c.createLinearGradient(0, -h - w * .09, 0, 0); g.addColorStop(0, m.lo); g.addColorStop(.5, m.back); c.fillStyle = g;
  curve(c, [[-w / 2, 0], [-w / 2, -h - w * .09], [-w * .16, -h - w * .09, w * .05], [-w * .06, -h, w * .05], [w / 2, -h], [w / 2, 0]], w * .065); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 1; c.stroke();
  if (open > .02) { const k = c.createLinearGradient(0, -h, 0, -h * .4); k.addColorStop(0, 'rgba(0,0,0,0)'); k.addColorStop(1, `rgba(0,0,0,${.45 * Math.min(1, open)})`); c.fillStyle = k; c.fillRect(-w * .47, -h * .96, w * .94, h * .7); }
}
function folderFront(m, w, h, open, lit) {
  const top = -h * .9 + open * h * .25, lean = open * w * .045, g = c.createLinearGradient(0, top, 0, 0); g.addColorStop(0, m.hi); g.addColorStop(.45, m.mid); g.addColorStop(1, m.lo);
  const path = () => curve(c, [[-w / 2, 0], [-w / 2 - lean, top], [w / 2 + lean, top], [w / 2, 0]], w * .065);
  c.save(); c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 16; c.shadowOffsetY = -3; path(); c.fillStyle = g; c.fill(); c.restore();
  c.save(); path(); c.clip();
  if (lit > .01) { const l = c.createLinearGradient(0, top, 0, top + h * .5); l.addColorStop(0, `rgba(255,255,255,${.55 * lit})`); l.addColorStop(.25, `rgba(255,225,200,${.2 * lit})`); l.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = l; c.fillRect(-w, top, w * 2, h); }
  path(); const e = c.createLinearGradient(0, top, 0, 0); e.addColorStop(0, 'rgba(255,255,255,.85)'); e.addColorStop(.12, 'rgba(255,255,255,.2)'); e.addColorStop(1, 'rgba(255,255,255,.06)'); c.strokeStyle = e; c.lineWidth = 2.5; c.stroke(); c.restore();
}
const cursor = (x, y, press) => { c.save(); c.translate(x, y); const s = 1.55 - press * .3; c.scale(s, s); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 8; c.shadowOffsetY = 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 23); c.lineTo(6, 17.7); c.lineTo(10, 27); c.lineTo(14.3, 25.1); c.lineTo(10.3, 16); c.lineTo(18, 15.7); c.closePath(); c.lineJoin = 'round'; c.lineWidth = 3; c.strokeStyle = '#fff'; c.stroke(); c.shadowColor = 'transparent'; c.fillStyle = '#0B0710'; c.fill(); c.restore(); };

// Where each folder stands: [x in folder widths, scale, presence]
const side = 1.3, POSE = { mid: [0, 1, 1], left: [-side, .56, .5], right: [side, .56, .5], duoL: [-.68, 1.06, 1, .42], duoR: [.68, 1.06, 1, .42] };
const pose = (i, t) => { const tight = W < 560; POSE.duoL = [tight ? -.56 : -.68, tight ? .86 : 1.06, 1, .42]; POSE.duoR = [-POSE.duoL[0], ...POSE.duoL.slice(1)]; const keys = i ? [[0, 'right'], [PART, 'mid'], [DUO, 'duoR'], [FREE + .1, 'right']] : [[0, 'mid'], [PART, 'left'], [DUO, 'duoL'], [FREE + .1, 'mid']]; let a = POSE[keys[0][1]], b = a, k = 1; for (let n = 1; n < 4; n++) if (t >= keys[n][0]) { a = POSE[keys[n - 1][1]]; b = POSE[keys[n][1]]; k = ease(seg(t, keys[n][0], keys[n][0] + (n === 3 ? .5 : .75))); } return [0, 1, 2, 3].map((j) => mix(a[j] || 0, b[j] || 0, k)); };

function draw(t) {
  c.setTransform(ratio, 0, 0, ratio, 0, 0); c.clearRect(0, 0, W, H); c.imageSmoothingQuality = 'high';
  const act = t < PART ? 0 : t < DUO ? 1 : -1, u = act < 0 ? 0 : t - act * PART, m = MODES[Math.max(0, act)];
  const fw = Math.min(262, W * .44, H * .44), fh = fw * .7, base = H - 78, cx = W / 2, mouth = base - fh * .8, limit = W / 2 - fw * .34;
  const gone = seg(u, SHUT - .42, SHUT - .02), beam = act < 0 ? 0 : clamp(out(seg(u, OPEN, OPEN + .5)) * (1 - inn(gone))), wide = act < 0 ? 0 : spring(u - OPEN, 6, 9) * (1 - ease(gone));
  const open = act < 0 ? 0 : spring(u - OPEN + .06, 8, 13) * (1 - inn(seg(u, SHUT - .14, SHUT + .08)));
  const scan = act < 0 ? 0 : ease(seg(u, SCAN, SCAN + 1.05)), scanY = mix(-10, mouth + 8, scan), refuse = seg(t, TRY, TRY + .6);

  const folder = (i, front) => {
    const [px, s, seen, lift] = pose(i, t), foot = base - lift * fh, me = act === i, local = t - i * PART, x = cx + Math.max(-limit, Math.min(limit, px * fw)), md = MODES[i];
    const press = me ? Math.max(0, 1 - Math.abs(u - CLICK) / .13) : 0, thud = Math.exp(-7 * Math.max(0, local - SHUT - .06)) * Math.sin(Math.max(0, local - SHUT - .06) * 24) * (local > SHUT ? 1 : 0), land = local > DROP + .3 ? Math.exp(-9 * (local - DROP - .3)) * Math.sin((local - DROP - .3) * 26) : 0;
    const sq = press * .06 + thud * .05 + land * .055, no = i && refuse > 0 && refuse < 1 ? Math.sin(refuse * 30) * 10 * (1 - refuse) : 0;
    c.save(); c.translate(x + no, foot); c.scale(s * (1 + sq), s * (1 - sq)); c.globalAlpha = mix(.35, 1, seen);
    const o = me ? open : 0;
    if (!front) folderBack(md, fw, fh, o); else {
      if (!me) folderBack(md, fw, fh, 0); folderFront(md, fw, fh, o, me ? beam * (1 - scan * .5) : 0);
      const fall = seg(local, DROP, DROP + .3), away = seg(t, FREE - .25, FREE + .2);
      if (fall > 0 && away < 1) { // padlock: falls open, bounces, snaps shut
        const q = local - DROP - .3, hop = q > 0 ? Math.abs(Math.sin(q * 9)) * Math.exp(-6.5 * q) * 34 : 0, shut = local >= SNAP && t < FREE - .25, ls = fw * .5, kick = shut ? Math.exp(-9 * (local - SNAP)) * Math.cos((local - SNAP) * 22) : 0;
        c.save(); c.globalAlpha *= Math.min(1, fall * 3) * (1 - inn(away)); c.translate(no * .6, -fh * .43 - (1 - inn(fall)) * H * .62 - hop + inn(away) * 30); c.rotate((1 - fall) * -.35 + no * .012); c.scale(1 + kick * .13, 1 - kick * .1); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 22 * ratio; c.shadowOffsetY = 9 * ratio; const im = shut ? lockShut : lockOpen; if (im.naturalWidth) c.drawImage(im, -ls / 2, -ls / 2, ls, ls); c.restore();
        const ring = seg(local, SNAP, SNAP + .6); if (ring > 0 && ring < 1) { c.strokeStyle = `rgba(255,214,102,${(1 - ring) * .9})`; c.lineWidth = 7 * (1 - ring) + .5; c.beginPath(); c.arc(0, -fh * .43, fw * .22 + out(ring) * fw * .62, 0, 7); c.stroke(); for (let a = 0; a < 10; a++) { const A = a / 10 * Math.PI * 2 + .3, r0 = fw * (.3 + out(ring) * .3), r1 = r0 + fw * .09 * (1 - ring); c.beginPath(); c.moveTo(Math.cos(A) * r0, -fh * .43 + Math.sin(A) * r0); c.lineTo(Math.cos(A) * r1, -fh * .43 + Math.sin(A) * r1); c.lineWidth = 4 * (1 - ring); c.stroke(); } }
      }
    }
    c.restore();
    if (front) { // label
      const done = EN ? 'Encrypted and locked' : 'Chiffré et verrouillé', from = EN ? md.name + ' folder' : 'Dossier ' + md.name, go = me ? seg(u, SCAN + .2, SNAP + .35) : 0, len = Math.round(mix(from.length, done.length, go)); let s0 = !me && local > SNAP && t < FREE ? md.name + (EN ? ' locked' : ' verrouillé') : from;
      if (go > 0) { s0 = ''; for (let k = 0; k < len; k++) { const at = k / len; s0 += go >= .5 + at * .5 ? done[k] : go > at * .4 ? noise(k, 3, t) : from[k] || noise(k, 5, t); } }
      c.globalAlpha = mix(.45, 1, seg(seen, .5, 1)) * (me || seen > .9 || W > 620 ? 1 : 0); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.font = `700 ${Math.round(mix(15, W < 480 ? 18 : 24, seg(s, .56, 1)))}px Inter, sans-serif`; c.fillText(s0, x, foot + 44); c.globalAlpha = 1;
    }
  };

  [0, 1].filter((i) => i !== act).forEach((i) => folder(i, true));
  if (act >= 0) {
    folder(act, false);
    if (beam > .03) {
      const f = fan.getContext('2d'), half = Math.min(W * .47, 470, mouth * 1.25), foot = fw * .43, sway = Math.sin(u * 1.5) * .05, cuts = [-1, -.34 + sway, .3 + Math.sin(u * 1.1 + 1) * .06, 1], reach = mouth * beam;
      const at = (l, k) => [cx + mix(l * foot * Math.min(1, wide * 1.4), l * half * wide, k), mouth - reach * k];
      f.setTransform(ratio, 0, 0, ratio, 0, 0); f.globalCompositeOperation = 'source-over'; f.clearRect(0, 0, W, H);
      const wedge = (x, a, b) => { x.beginPath(); x.moveTo(...at(a, 0)); x.lineTo(...at(b, 0)); x.lineTo(...at(b, 1)); x.lineTo(...at(a, 1)); x.closePath(); };
      meshes.forEach((l, i) => { mesh(l, m, i, u); const x0 = Math.min(at(cuts[i], 0)[0], at(cuts[i], 1)[0]), x1 = Math.max(at(cuts[i + 1], 0)[0], at(cuts[i + 1], 1)[0]); f.save(); wedge(f, cuts[i], cuts[i + 1]); f.clip(); f.drawImage(l, x0, mouth - reach, x1 - x0, reach + 1); f.restore(); });
      const hot = f.createRadialGradient(cx, mouth, 0, cx, mouth, fw * .85); hot.addColorStop(0, 'rgba(255,255,255,.95)'); hot.addColorStop(.4, 'rgba(255,250,235,.45)'); hot.addColorStop(1, 'rgba(255,255,255,0)'); f.globalCompositeOperation = 'source-atop'; f.fillStyle = hot; f.fillRect(0, 0, W, H); f.globalCompositeOperation = 'source-over';
      const edge = f.createLinearGradient(0, mouth, 0, mouth - reach); edge.addColorStop(0, 'rgba(255,255,255,1)'); edge.addColorStop(1, 'rgba(255,255,255,.55)'); f.strokeStyle = edge; f.lineWidth = 1.4; cuts.forEach((l) => { f.beginPath(); f.moveTo(...at(l, 0)); f.lineTo(...at(l, 1)); f.stroke(); });
      // the scan: above it, light turns into text
      if (scan > 0) {
        f.globalCompositeOperation = 'destination-out'; f.fillStyle = 'rgba(0,0,0,.84)'; f.fillRect(0, 0, W, scanY); f.globalCompositeOperation = 'source-over';
        f.save(); f.beginPath(); f.rect(0, 0, W, scanY); f.clip(); f.font = `600 15px ${MONO}`; f.textAlign = 'center'; f.textBaseline = 'middle';
        meshes.forEach((l, i) => { f.save(); wedge(f, cuts[i], cuts[i + 1]); f.clip(); const x0 = Math.min(at(cuts[i], 0)[0], at(cuts[i], 1)[0]), x1 = Math.max(at(cuts[i + 1], 0)[0], at(cuts[i + 1], 1)[0]), g = f.createLinearGradient(x0, 0, x1, mouth); g.addColorStop(0, m.light[i % 5]); g.addColorStop(.5, m.light[(i + 2) % 5]); g.addColorStop(1, m.light[(i + 3) % 5]); f.fillStyle = g;
          for (let x = Math.floor(x0 / 17) * 17; x < x1; x += 17) for (let r = 0; r * 20 < scanY; r++) { f.globalAlpha = .14 + .42 * Math.abs(Math.sin(x * 1.7 + r * 2.3 + Math.floor(t * 5) * .6)); f.fillText(noise(x, r, t), x, r * 20 + 10); } f.restore(); });
        f.restore(); f.globalAlpha = 1;
      }
      // fade under the title, then a wide soft halo behind the crisp fan
      const tip = Math.max(0, mouth - reach), top = f.createLinearGradient(0, tip, 0, tip + H * .24); top.addColorStop(0, 'rgba(0,0,0,1)'); top.addColorStop(1, 'rgba(0,0,0,0)'); f.globalCompositeOperation = 'destination-out'; f.fillStyle = top; f.fillRect(0, 0, W, tip + H * .24); f.globalCompositeOperation = 'source-over';
      const q = glow.getContext('2d'); q.clearRect(0, 0, glow.width, glow.height); q.imageSmoothingQuality = 'high'; q.drawImage(fan, 0, 0, glow.width, glow.height);
      c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .085 * (1 - scan * .5); for (let a = 0; a < 12; a++) { const A = a / 12 * Math.PI * 2, r = a % 2 ? 40 : 20; c.drawImage(glow, Math.cos(A) * r, Math.sin(A) * r, W, H); } c.restore();
      c.save(); c.globalCompositeOperation = 'destination-out'; const veil = c.createLinearGradient(0, 0, 0, 90); veil.addColorStop(0, '#000'); veil.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = veil; c.fillRect(0, 0, W, 90); c.restore();
      c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(fan, 0, 0); c.restore();
      if (scan > 0 && scan < 1) { const k = clamp((mouth - scanY) / Math.max(1, reach)), a = at(-1, k)[0] - 16, b = at(1, k)[0] + 16, g = c.createLinearGradient(a, 0, b, 0); ['0', '1', '1', '0'].forEach((v, i) => g.addColorStop([0, .12, .88, 1][i], `rgba(255,255,255,${v})`)); const s = c.createLinearGradient(0, scanY - 34, 0, scanY); s.addColorStop(0, 'rgba(255,255,255,0)'); s.addColorStop(1, 'rgba(255,255,255,.26)'); c.fillStyle = s; c.fillRect(a + 16, scanY - 34, b - a - 32, 34); c.fillStyle = g; c.fillRect(a, scanY - 1.5, b - a, 3); }

      const es = Math.max(.56, Math.min(1, W / 900, mouth / 420));
      [7, 0, 1, 2, 3, 4, 5, 6].forEach((n) => {
        const [lane, high, px, wait, tilt] = SEATS[n], age = u - OPEN - .08 - wait; if (age <= 0) return;
        const pull = inn(seg(u, PULL + n * .045, PULL + .55 + n * .045)); if (pull >= 1) return;
        const rise = spring(age, 4.2, 5.2), k = mix(high * rise, 0, pull), [x, y0] = at(lane * .8 * mix(1, .5, pull), clamp(k)), y = y0 - Math.max(0, k - 1) * reach + Math.sin(u * 1.7 + n * 1.3) * 7, s = px * es * Math.min(1.1, .2 + rise * .8) * mix(1, .25, pull), rot = tilt + Math.sin(u * 1.25 + n * 2) * .11 + (1 - Math.min(1, rise)) * tilt * 5 + pull * tilt * 4;
        const pic = m.pics[n], shape = cellsOf(m, n), cut = y - s * .75 < scanY && scan > 0;
        const body = () => { c.translate(x, y); c.rotate(rot); };
        if (pic.naturalWidth && (scan < 1 || !cut)) { c.save(); if (cut) { c.beginPath(); c.rect(0, scanY, W, H); c.clip(); } body(); c.shadowColor = 'rgba(20,0,30,.38)'; c.shadowBlur = 20 * ratio; c.shadowOffsetY = 10 * ratio; c.drawImage(pic, -s / 2, -s / 2, s, s); c.restore(); }
        if (cut && shape) { c.save(); c.beginPath(); c.rect(0, 0, W, scanY); c.clip(); body(); const q0 = s / GRID; c.font = `800 ${q0 * 1.28}px ${MONO}`; c.textAlign = 'center'; c.textBaseline = 'middle'; shape.forEach(([gx, gy, col]) => { c.fillStyle = col; c.fillText(noise(gx + n * 13, gy, t), (gx + .5) * q0 - s / 2, (gy + .5) * q0 - s / 2); }); c.restore(); }
      });
    }
    folder(act, true);
  }

  // the hand
  const hand = (a, b, from, seat, bye, press) => { const k = ease(seg(t, a, b)), z = inn(seg(t, bye, bye + .6)); if (t < a || z >= 1) return; c.globalAlpha = Math.min(1, k * 4) * (1 - z); cursor(mix(from[0], seat[0], k) + z * 90, mix(from[1], seat[1], k) + z * 60, press); c.globalAlpha = 1; };
  if (act >= 0) { const o = act * PART; hand(o + .45, o + 1.12, [cx + fw * 1.1, base + 30], [cx + fw * .17, base - fh * .34], o + CLICK + .22, Math.max(0, 1 - Math.abs(u - CLICK) / .13)); }
  else { const sx = cx + POSE.duoR[0] * fw; hand(TRY - .75, TRY - .08, [sx + fw * .7, base + 10], [sx + fw * .17, base - fh * .66], TRY + .85, Math.max(0, 1 - Math.abs(t - TRY) / .13)); }

  const now = t < PART || t > FREE + .1 ? 0 : 1; if (now !== told) { const first = told < 0; told = now; pills.forEach((p, i) => p.setAttribute('aria-pressed', i === now)); words.forEach((w) => { w.textContent = MODES[now].name; w.style.color = MODES[now].word; if (!first && !calm) w.animate([{ transform: 'translateY(.35em) rotate(5deg)', opacity: 0 }, { transform: 'translateY(-.05em) rotate(-1deg)', opacity: 1, offset: .65 }, { transform: 'none' }], { duration: 420, easing: 'ease-out' }); }); }
}

const tick = (now) => { if (!on) return; draw(((now - start) / 1000) % LOOP); frame = requestAnimationFrame(tick); };
const jump = (t) => { start = performance.now() - t * 1000; cancelAnimationFrame(frame); if (calm) return; on = true; cv.animate([{ opacity: 0 }, { opacity: 1 }], 260); frame = requestAnimationFrame(tick); };
window.vaultAt = (t) => { on = false; cancelAnimationFrame(frame); draw(t); }; // hold one moment, for checks
const still = () => draw(calm ? DUO + 1 : ((performance.now() - start) / 1000) % LOOP);
size(); new ResizeObserver(() => { size(); still(); }).observe(cv);
if (calm) [lockShut, lockOpen].forEach((i) => { i.onload = still; });
else {
  new IntersectionObserver((es) => { const was = on; on = es.at(-1).isIntersecting; if (on && !was) { start = performance.now(); cancelAnimationFrame(frame); frame = requestAnimationFrame(tick); } }, { threshold: .3 }).observe(cv);
  btn.addEventListener('click', () => jump((told > 0 ? PART : 0) + CLICK - .1));
}
pills.forEach((p, i) => p.addEventListener('click', () => { if (calm) return; jump(i * PART + (i ? 0 : .3)); }));
}
