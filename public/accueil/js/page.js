/* Everything on the page except the 3D phones (phones.js) and the vault (vault.js). */
{
const EN = document.documentElement.lang === 'en', BASE = document.currentScript.src.replace(/js\/[^/]*$/, '');
document.documentElement.classList.add('js');
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const replay = (el, name) => { el.classList.remove(name); void el.offsetWidth; el.classList.add(name); };

// Stickers: drag them, throw them
for (const el of $$('.stk')) {
  let x = 0, y = 0, vx = 0, vy = 0, frame = 0;
  const put = () => { el.style.translate = `${x}px ${y}px`; };
  el.addEventListener('pointerdown', (e) => {
    e.preventDefault(); cancelAnimationFrame(frame); el.setPointerCapture(e.pointerId);
    let px = e.clientX, py = e.clientY; vx = vy = 0;
    const move = (m) => { vx = m.clientX - px; vy = m.clientY - py; px = m.clientX; py = m.clientY; x += vx; y += vy; put(); };
    const cap = (v) => Math.max(-22, Math.min(22, v)), glide = () => { vx *= .92; vy *= .92; x += vx; y += vy; put(); if (Math.abs(vx) + Math.abs(vy) > .4) frame = requestAnimationFrame(glide); };
    const up = () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); vx = cap(vx); vy = cap(vy); glide(); };
    el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  });
}

// Landings
const mark = (sel, kind, step) => $$(sel).forEach((el, i) => { el.dataset.pop = kind; el.style.setProperty('--d', (i % 10) * step + 's'); });
mark('#rituels .ob img', 'land', .09); mark('#jeux .ob > div', 'land', .07); mark('#carte .pin', 'pop', .22); mark('#dossiers .ob img', 'land', .12); mark('#outils .ob img', 'pop', .1); mark('.poster', 'pop', .12);
const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
$$('[data-pop]').forEach((el) => seen.observe(el));

// The three spaces: one poster open at a time
const posters = $$('.poster');
posters.forEach((el) => { const open = () => posters.forEach((o) => { const on = o === el; o.classList.toggle('on', on); $('h3 button', o).setAttribute('aria-expanded', on); }); el.addEventListener('click', open); el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && innerWidth > 640) open(); }); });

// Dice: the pick runs through the games before it stops
const games = $$('#jeux .ob'), dice = $('#jeux button'), said = $('#jeux [aria-live]'), die = dice.closest('div').previousElementSibling;
let last = -1, busy = false;
dice.addEventListener('click', () => {
  if (busy) return; busy = true;
  let pick = Math.floor(Math.random() * games.length); if (pick === last) pick = (pick + 1) % games.length;
  const names = games.map((g) => $('h3', g)), show = (k) => names.forEach((n, j) => { n.style.background = j === k ? '#fff' : 'transparent'; });
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, steps = calm ? 0 : 14; let n = 0;
  if (!calm) die.animate([{ transform: 'none' }, { transform: 'translateY(-46px) rotate(200deg)' }, { transform: 'translateY(0) rotate(360deg)' }, { transform: 'translateY(-14px) rotate(360deg)' }, { transform: 'rotate(360deg)' }], { duration: 900, easing: 'ease-in-out' });
  const step = () => {
    if (n < steps) { show((pick + n * 3 + 8) % games.length); n++; setTimeout(step, 45 + n * n * 1.1); return; }
    show(pick); replay(games[pick].firstElementChild, 'hop'); said.textContent = (EN ? 'It’s ' : 'Ce sera ') + names[pick].textContent + '.'; last = pick; busy = false;
  };
  step();
});

// Companion
const PETS = EN ? [['capybara', 'capybara with sunglasses'], ['bear', 'purple bear'], ['cat', 'grey cat'], ['rabbit', 'white rabbit'], ['bulldog', 'bulldog']] : [['capybara', 'capybara à lunettes de soleil'], ['bear', 'ourson violet'], ['cat', 'chat gris'], ['rabbit', 'lapin blanc'], ['bulldog', 'bouledogue']];
const petBtns = $$('#mochi button'), pet = $('#mochi img');
petBtns.forEach((b, i) => b.addEventListener('click', () => {
  petBtns.forEach((o) => { const on = o === b; o.setAttribute('aria-pressed', on); o.style.background = on ? '#17102B' : 'transparent'; o.style.color = on ? '#fff' : '#17102B'; });
  pet.src = `${BASE}img/pet-${PETS[i][0]}.webp`; pet.alt = (EN ? 'Mochi as a ' : 'Mochi en ') + PETS[i][1]; replay(pet.parentElement, 'hop');
}));
}
