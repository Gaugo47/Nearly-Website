/* The road of levels, as the app draws it (progression/LevelJourney.tsx, art/RoadArt.tsx), climbed by the companion on its own.
   What each level opens comes from backend/progression.py, for a couple's space. Reward drawings: img/route. */
{
const EN = document.documentElement.lang === 'en', BASE = document.currentScript.src.replace(/js\/[^/]*$/, '');
const $ = (s) => document.querySelector('#niveaux ' + s), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const LEVELS = EN ? [
  [['iso-guess', 'Closeness question', 'Guess each other’s answer'], ['iso-tictactoe', 'Tic-tac-toe', 'A quick game'], ['iso-rps', 'Rock paper scissors', 'An instant duel']],
  [['iso-hat', 'Surprise activity', 'Chance picks your outing'], ['home-podium', 'Leaderboard', 'Who keeps the space going']],
  [['iso-drawguess', 'Draw and guess', 'One draws, the other guesses'], ['route/capy-3', 'Sunglasses', 'For your companion']],
  [['iso-checklist', 'Bucket list', 'What you want to do together'], ['iso-bulb', 'Date ideas', 'To save or to plan']],
  [['iso-stopchrono', 'Stop the clock', 'Stop it on the right second'], ['iso-colorguess', 'Colour from memory', 'Find the right shade']],
  [['iso-notes', 'Little things to remember', 'Tastes, wishes and stories'], ['iso-gift', 'Wishlist', 'Everyone’s gift ideas']],
  [['iso-hourglass', 'Time capsules', 'Messages that open later'], ['route/capy-7', 'Your companion is all grown up', 'A flower behind the ear']],
  [['iso-deck', 'Quiz', 'How well do you know each other?'], ['iso-portraits', 'Love languages', 'What matters to each of you']],
  [['terre', 'Memory map', 'Your moments on a map'], ['iso-plane', 'Places to discover', 'The places you dream of']],
  [['iso-target', 'Shared goals', 'Step by step, together'], ['iso-clock', 'Find a time', 'When everyone is free']],
  [['iso-chart', 'Stats', 'Your story in numbers'], ['home-easel', 'Shared board', 'Draw together']],
  [['home-coins', 'Shared expenses', 'Who paid for what'], ['iso-talk', 'Coach', 'For the conversations that matter']],
  [['iso-camera', 'Recaps', 'Your month and your year as a story']],
  [['route/medaille-14.svg', 'Amethyst medal', 'Every tool and game is open']]
] : [
  [['iso-guess', 'Question complice', 'Devinez la réponse de l’autre'], ['iso-tictactoe', 'Morpion', 'Une partie rapide'], ['iso-rps', 'Pierre-feuille-ciseaux', 'Un duel instantané']],
  [['iso-hat', 'Activité surprise', 'Le hasard choisit votre sortie'], ['home-podium', 'Classement', 'Qui fait vivre l’espace le plus']],
  [['iso-drawguess', 'Dessine et devine', 'L’un dessine, l’autre devine'], ['route/capy-3', 'Des lunettes de soleil', 'Pour votre compagnon']],
  [['iso-checklist', 'Bucket list', 'Ce que vous voulez vivre ensemble'], ['iso-bulb', 'Idées de sorties', 'À garder ou à planifier']],
  [['iso-stopchrono', 'Stop chrono', 'Arrêtez-le à la bonne seconde'], ['iso-colorguess', 'Couleur de mémoire', 'Retrouvez la bonne teinte']],
  [['iso-notes', 'Petits détails à retenir', 'Goûts, envies et anecdotes'], ['iso-gift', 'Wishlist', 'Les idées cadeaux de chacun']],
  [['iso-hourglass', 'Capsules temporelles', 'Des messages qui s’ouvrent plus tard'], ['route/capy-7', 'Votre compagnon est grand', 'Une fleur à l’oreille']],
  [['iso-deck', 'Quiz', 'Vous vous connaissez à quel point ?'], ['iso-portraits', 'Langages de l’amour', 'Ce qui compte pour chacun']],
  [['terre', 'Carte des souvenirs', 'Vos moments sur une carte'], ['iso-plane', 'Lieux à découvrir', 'Les endroits dont vous rêvez']],
  [['iso-target', 'Objectifs communs', 'Étape par étape, ensemble'], ['iso-clock', 'Trouver un moment', 'Quand tout le monde est libre']],
  [['iso-chart', 'Statistiques', 'Votre histoire en chiffres'], ['home-easel', 'Tableau partagé', 'Dessinez à plusieurs']],
  [['home-coins', 'Dépenses partagées', 'Qui a payé quoi'], ['iso-talk', 'Coach', 'Pour les discussions importantes']],
  [['iso-camera', 'Rétrospectives', 'Votre mois et votre année en story']],
  [['route/medaille-14.svg', 'Médaille d’améthyste', 'Tous les outils et les jeux sont ouverts']]
];
const last = LEVELS.length, drawn = last + 2, ROW = 150, MEDAL = { 3: 2, 6: 3, 10: 4, 14: 5 };
const tierOf = (l) => l >= 14 ? 5 : l >= 10 ? 4 : l >= 6 ? 3 : l >= 3 ? 2 : 1, xpToNext = (l) => 80 + (l - 1) * 40;
const TOP = ['', '#AEB7EA', '#1DEB8A', '#FFC83C', '#7FA9FF', '#B79BFF'], SIDE = ['', '#6974B4', '#0BA861', '#D18507', '#1A47C6', '#5929C8'], WELL = ['', '#7681C4', '#0AA35C', '#DE8F0C', '#1D4DD6', '#6330DA'], GROUND = ['', '#201D2F', '#12291F', '#33260F', '#111D42', '#251643'];

// Isometric drawing, from progression/art/iso.ts
const diamond = (h, y = 0, r = .24) => { const c = [[0, -.577], [1, 0], [0, .577], [-1, 0]].map(([a, b]) => [a * h, y + b * h]), on = (a, b) => `${a[0] + (b[0] - a[0]) * r} ${a[1] + (b[1] - a[1]) * r}`; return c.map((p, i) => `${i ? 'L' : 'M'}${on(p, c[(i + 3) % 4])}Q${p} ${on(p, c[(i + 1) % 4])}`).join('') + 'Z'; };
const slab = (h, k) => { const w = h * .88; return `${diamond(h, k)}M${-w} 0H${w}V${k}H${-w}Z`; };
const FLOWER = Array.from({ length: 60 }, (_, i) => { const a = i / 30 * Math.PI, r = 12.2 + 1.7 * Math.cos(a * 6); return `${i ? 'L' : 'M'}${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`; }).join('') + 'Z', FLAT = 'matrix(.866 -.5 .866 .5 0 0)';
document.querySelectorAll('#niveaux .fl').forEach((p) => p.setAttribute('d', FLOWER));

const track = document.getElementById('niveaux'), sky = $('.sky'), way = $('.way'), climb = $('.climb'), num = $('.num b'), got = $('.got');
const xOf = (l) => 215 + (l % 2 ? 114 : -114), yOf = (l) => -(l - 1) * ROW;
const steps = (l) => { const x = xOf(l + 1), y = yOf(l + 1), b = xOf(l); return [[x + (b - x) * .64, y + 97], [x + (b - x) * .4, y + 58]]; };
let html = '';
for (let l = drawn; l >= 1; l--) {
  const names = l === 1 ? [EN ? 'The start' : 'Le départ'] : (LEVELS[l - 1] || []).filter(([i]) => !i.startsWith('route/capy')).map((o) => o[1]);
  html += `<button type="button" class="st${l === 1 ? ' start' : ''}" data-l="${l}" aria-label="${EN ? 'Level' : 'Niveau'} ${l}${names.length ? ' : ' + names.join(', ') : ''}"${l > last ? ' tabindex="-1"' : ''} style="left:${xOf(l) - 64}px;top:${yOf(l) - 92}px"><svg width="128" height="190" viewBox="-64 -92 128 190" aria-hidden="true"><defs><linearGradient id="col${l}" gradientUnits="userSpaceOnUse" x1="0" y1="9" x2="0" y2="88"><stop class="col" stop-opacity=".5"/><stop class="col" offset="1" stop-opacity="0"/></linearGradient></defs><rect x="-49.3" y="9" width="98.6" height="79" fill="url(#col${l})"/><path class="ks" d="${slab(56, 9)}"/><path class="kt" d="${diamond(56)}"/><path class="kw" d="${diamond(40.3)}"/></svg><img class="item" alt=""><span><b>${EN ? 'Level' : 'Niveau'} ${l}</b>${names.join('<br>')}</span></button>`;
  if (l > 1) steps(l - 1).forEach(([x, y], k) => { const xp = xpToNext(l - 1) / 2; html += `<div class="tile" data-l="${l - 1}" data-k="${k}" style="left:${x - 36}px;top:${y - 22}px"><svg width="72" height="50" viewBox="-36 -22 72 50" aria-hidden="true"><path class="ks" d="${slab(34, 5.5)}"/><path class="kt" d="${diamond(34)}"/><path class="kw" d="${FLOWER}" transform="${FLAT}"/><text class="ki" transform="${FLAT}" y="3.9" text-anchor="middle"${xp > 99 ? ' style="font-size:9.5px"' : ''}>${xp}</text></svg></div>`; });
}
climb.innerHTML = html + `<div class="pawn-shade"></div><div class="pawn"><img src="${BASE}img/route/capy-1.webp" alt="${EN ? 'Your companion, a capybara' : 'Votre compagnon, un capybara'}"></div>`;
const stations = [...climb.querySelectorAll('.st')].reverse(), tiles = [...climb.querySelectorAll('.tile')], pawn = $('.pawn'), shade = $('.pawn-shade'), face = pawn.firstChild;

// The way, as a list of places to stand: a level, its two tiles, the next level...
const PLACES = []; for (let l = 1; l <= last; l++) { PLACES.push([xOf(l), yOf(l) + 8]); if (l < last) steps(l).forEach(([x, y]) => PLACES.push([x, y + 4])); }
PLACES[0] = [xOf(1) - 34, 18]; // beside the sprout
const REST = .46; // share of a level given to standing still
const walk = (s) => { const l = Math.min(last, Math.floor(s)), u = s - l; if (l >= last || u <= REST) return [(l - 1) * 3, 0]; const h = (u - REST) / (1 - REST) * 3, k = Math.min(2, Math.floor(h)); return [(l - 1) * 3 + k, h - k]; };

let level = 0, place = -1;
function reach(l) {
  const up = l > level, first = !level, move = !first && !calm, tier = tierOf(l); level = l;
  stations.forEach((el, i) => { const n = i + 1, on = n <= l, next = n === l + 1 && n <= last, m = MEDAL[n];
    el.className = `st ${on ? 'p' + tierOf(n) : next ? 'px' : 'far'}${n === 1 ? ' start' : ''}`;
    const src = `${BASE}img/route/${n === 1 ? 'depart' : next ? 'cadeau' : m ? `medaille-${n}${on ? '' : '-off'}` : 'cube-' + n}.svg`, im = el.querySelector('.item'); if (im.getAttribute('src') !== src) im.src = src; });
  num.textContent = l; sky.style.setProperty('--top', TOP[tier]); sky.style.setProperty('--side', SIDE[tier]); sky.style.setProperty('--well', WELL[tier]); sky.style.backgroundColor = GROUND[tier];
  $('.mn').textContent = tier; $('.of').textContent = xpToNext(l); $('.md').src = `${BASE}img/route/medaille-${[1, 1, 3, 6, 10, 14][tier]}.svg`;
  const open = LEVELS[l - 1]; got.className = 'got' + (open.length > 2 ? ' many' : ''); got.innerHTML = open.map(([img, name, what]) => `<div><img src="${BASE}img/${img}${img.endsWith('.svg') ? '' : '.webp'}" alt=""><p><b>${name}</b><span>${what}</span></p></div>`).join('');
  const look = `${BASE}img/route/capy-${l >= 7 ? 7 : l >= 4 ? 4 : l >= 3 ? 3 : 1}.webp`; if (face.getAttribute('src') !== look) face.src = look;
  if (!move) return;
  num.animate([{ transform: `translateY(${up ? '' : '-'}40%)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'ease-out' });
  [...got.children].forEach((c, i) => c.animate([{ transform: 'translateX(-24px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 340, delay: i * 90, fill: 'backwards', easing: 'cubic-bezier(.2,.8,.3,1)' }));
  if (up) for (let i = 0; i < 14; i++) { const s = document.createElement('i'), a = i / 14 * Math.PI * 2, r = 62 + (i % 3) * 22; s.className = 'spark'; s.style.cssText = `left:${xOf(l) - 4}px;top:${yOf(l) - 60}px;background:${[TOP[tier], '#fff', '#FFC83C', '#FF74C6'][i % 4]}`; climb.append(s); s.animate([{ transform: 'scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) scale(.2)`, opacity: 0 }], { duration: 620, easing: 'cubic-bezier(.1,.7,.3,1)' }).onfinish = () => s.remove(); }
}
function stand(i) { // tiles light up under its feet
  const up = i > place; place = i; const l = Math.floor(i / 3) + 1, k = i % 3;
  tiles.forEach((t) => { const tl = +t.dataset.l, tk = +t.dataset.k, on = tl < l || (tl === l && tk < k); const cls = `tile ${on ? 'p' + tierOf(tl) : tl === l && tk === k ? 'px' : ''}`; const hit = up && tl === l && tk === k - 1; if (hit || t.className.replace(' hit', '') !== cls) t.className = cls + (hit ? ' hit' : ''); });
  if (l !== level) reach(l);
  stations.forEach((el, n) => el.classList.toggle('here', n === l - 1 && !k)); // the reward rises to make room, then settles
}
function draw(s) {
  const [i, h] = walk(s), a = PLACES[i], b = PLACES[Math.min(PLACES.length - 1, i + 1)], at = h > .86 && i < PLACES.length - 1 ? i + 1 : i; if (at !== place) stand(at);
  const e = h * h * (3 - 2 * h), x = a[0] + (b[0] - a[0]) * e, y = a[1] + (b[1] - a[1]) * e, jump = Math.sin(h * Math.PI), push = Math.max(0, 1 - Math.abs(h - .06) / .06, h > .88 ? (h - .88) / .12 : 0) * (h > 0 ? 1 : 0);
  pawn.style.transform = `translate(${x}px,${y - jump * 42}px) scale(${(b[0] < a[0] ? -1 : 1) * (1 + push * .1 - jump * .05)},${1 - push * .13 + jump * .07})`; shade.style.transform = `translate(${x}px,${y}px) scale(${1 - jump * .4})`;
  const l = Math.floor(i / 3) + 1, share = Math.min(1, (i % 3 + e) / 3); $('.xp').textContent = l >= last ? 0 : Math.round(xpToNext(l) * share * (l === level ? 1 : 0));
  const W = way.clientWidth, H = way.clientHeight, narrow = innerWidth <= 900, k = narrow ? Math.min(1.15, W / 440, Math.max(.72, H / 420)) : Math.min(1.42, H / 640), left = narrow ? (W - 430 * k) / 2 : Math.min(W - 430 * k - 20, W / 2 + Math.min(600, W / 2 - 20) - 430 * k);
  climb.style.transform = `translate(${left}px,${H * (narrow ? .64 : .66) - y * k}px) scale(${k})`;
}
// It plays by itself on one screen: a rest on each level, three hops to the next, back to the start after the last
const STAY = 1.25, HOPS = .85, END = 3.2, play = $('.play'), prev = $('.prev'), next = $('.next');
let now = 1, on = false, before = 0, paused = calm, wait = STAY, aim = 0;
const icon = () => { play.setAttribute('aria-label', EN ? (paused ? 'Play the journey' : 'Pause') : paused ? 'Lire le parcours' : 'Mettre en pause'); play.querySelector('path').setAttribute('d', paused ? 'M8 5l11 7-11 7z' : 'M9 6v12M15 6v12'); };
const show = () => { draw(now); prev.disabled = level <= 1; next.disabled = level >= last; };
function step(dt) {
  if (aim) { // called to a level: it runs there, faster if it is far
    const gap = aim - now, v = Math.max(1.6, Math.abs(gap) * 2.6) * dt; if (Math.abs(gap) <= v) { now = aim; aim = 0; wait = 4; } else now += Math.sign(gap) * v; return;
  }
  if (paused) return; if (wait > 0) { wait -= dt; return; }
  if (now >= last) { aim = 1; return; }
  const l = Math.floor(now), u = now - l; let v = Math.max(u, REST) + dt * (1 - REST) / HOPS; if (v >= 1) { now = l + 1; wait = now >= last ? END : STAY; } else now = l + v;
}
const tick = (t) => { if (!on) return; const d = Math.min(.05, (t - before) / 1000); before = t; step(d); show(); requestAnimationFrame(tick); };
const call = (l) => { if (calm) { now = l; show(); } else aim = l; };
show(); icon(); new ResizeObserver(() => draw(now)).observe(way);
if (!calm) new IntersectionObserver((es) => { const was = on; on = es.at(-1).isIntersecting; if (on && !was) { before = performance.now(); requestAnimationFrame(tick); } }, { threshold: .35 }).observe(sky); else play.hidden = true;
play.addEventListener('click', () => { paused = !paused; wait = 0; icon(); });
prev.addEventListener('click', () => call(Math.max(1, Math.round((aim || level) - 1)))); next.addEventListener('click', () => call(Math.min(last, Math.round(aim || level) + 1)));
new IntersectionObserver((es, me) => { if (!es.at(-1).isIntersecting) return; me.disconnect(); ['cadeau', 'medaille-3', 'medaille-6', 'medaille-10', 'medaille-14'].forEach((n) => { new Image().src = `${BASE}img/route/${n}.svg`; }); [3, 4, 7].forEach((n) => { new Image().src = `${BASE}img/route/capy-${n}.webp`; }); LEVELS.flat().forEach(([i]) => { new Image().src = `${BASE}img/${i}${i.endsWith('.svg') ? '' : '.webp'}`; }); }, { rootMargin: '900px' }).observe(track);
stations.slice(0, last).forEach((el, i) => el.addEventListener('click', () => call(i + 1)));
window.levelsAt = (s) => { on = false; now = s; draw(s); }; // hold one moment, for checks
}
