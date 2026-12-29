const PETS=[
["wuzu","Wuzu","Wuzu","ARF!","#62acf2","#d3e8fb",0.83],
["wuzu-cat","貓","Cat","MEOW!","#f4c356","#fceed0",0.82],
["wuzu-bear","熊","Bear","GRR!","#9ed3c4","#e4f3ee",0.82],
["wuzu-maltese","馬爾濟斯","Maltese","YIP!","#86bdf0","#ddedfb",0.82],
["wuzu-wolf","狼","Wolf","AWOO!","#f2af8e","#fbe9df",0.82],
["wuzu-tiger","老虎","Tiger","ROAR!","#6cc3ae","#d6eee8",0.82],
["wuzu-groundhog","土撥鼠","Groundhog","WHEEK!","#a9bdf2","#e7edfb",0.82],
["wuzu-mouse","老鼠","Mouse","EEK!","#f5cc70","#fcf1d7",0.82],
["wuzu-octopus","章魚","Octopus","BLUB!","#9fd8e6","#e4f4f8",0.78],
["wuzu-seal","海豹","Seal","ARK!","#f0a9b8","#fbe7eb",0.85],
["wuzu-duck","鴨子","Duck","QUACK!","#8dbbf0","#dfecfb",0.66],
["wuzu-raccoon","小浣熊","Raccoon","CHIRR!","#bedd9c","#edf5e3",0.82]
];
// Where the downloads are. Files keep these names in every release, so the links always lead to the newest one.
const REPO = 'https://github.com/t42ji2ji/cursorpets';
const FILES = { mac: 'CursorPets-Mac.dmg', win: 'CursorPets-Windows.exe' };
const SOON = [];  // those without a file yet, such as 'win': their buttons say so and lead nowhere
for (const a of document.querySelectorAll('[data-dl]')) {
  const what = a.dataset.dl;
  if (SOON.includes(what)) { a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true'); a.innerHTML = '<span class="zh">Windows 版即將推出</span><span class="en">Windows: coming soon</span>'; }
  else a.href = FILES[what] ? `${REPO}/releases/latest/download/${FILES[what]}` : `${REPO}/releases`;
}
for (const e of document.querySelectorAll('[data-when]')) e.hidden = SOON.includes('win') !== (e.dataset.when === 'soon');

const $ = id => document.getElementById(id), root = document.documentElement;
const pets = Object.fromEntries(PETS.map(([id, zh, en, word, wall, floor, home]) => [id, { id, zh, en, word, wall, floor, home }]));
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const both = (zh, en) => `<span class="zh">${zh}</span><span class="en">${en}</span>`;
const store = { get(k) { try { return localStorage.getItem(k) } catch { return null } }, set(k, v) { try { localStorage.setItem(k, v) } catch {} } };

// Language
function speak(lang) {
  const zh = lang === 'zh';
  root.lang = zh ? 'zh-Hant-TW' : 'en';
  document.title = zh ? 'Cursor Pets：陪在游標旁邊的小寵物' : 'Cursor Pets: a small pet that chases your pointer';
}
speak(store.get('lang') || (/^zh/i.test(navigator.language) ? 'zh' : 'en'));
$('lang').onclick = () => { const l = root.lang === 'en' ? 'zh' : 'en'; store.set('lang', l); speak(l); };

// Before the Windows download: what may come up and what to click. It stays open afterwards, as that is when the steps are needed.
const guide = $('windows');
function tell(e) {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  $('start').hidden = false;
  $('after').hidden = $('done').hidden = true;
  guide.showModal();
  guide.querySelector('.scroll').scrollTop = 0;
}
if (!SOON.includes('win')) for (const a of document.querySelectorAll('[data-dl="win"]:not(#start), [data-guide]')) a.addEventListener('click', tell);
for (const b of guide.querySelectorAll('[data-shut]')) b.onclick = () => guide.close();
guide.addEventListener('click', e => { if (e.target === guide) guide.close(); });
$('start').addEventListener('click', () => setTimeout(() => { $('start').hidden = true; $('after').hidden = $('done').hidden = false; $('done').focus(); }));

// Pictures that move, and what they are of when nothing should.
const move = name => calm ? `moves/${name}-still.webp` : `moves/${name}.webp`;
for (const i of document.querySelectorAll('[data-move]')) { i.loading = 'lazy'; i.src = move(i.dataset.move); }
$('acts').innerHTML = [
  ['wuzu-cat-please', '貓', '拜託拜託', 'Cat', 'says pretty please'], ['wuzu-octopus-wiggle', '章魚', '扭來扭去', 'Octopus', 'wiggles'],
  ['wuzu-maltese-dance', '馬爾濟斯', '站起來轉圈', 'Maltese', 'dances on two legs'], ['wuzu-duck-hairFlip', '鴨子', '甩甩頭', 'Duck', 'tosses its head'],
  ['wuzu-mouse-periscope', '老鼠', '站高張望', 'Mouse', 'stands up to look around'], ['wuzu-groundhog-dig', '土撥鼠', '埋頭挖土', 'Groundhog', 'digs'],
  ['wuzu-seal-sploot', '海豹', '整隻趴平', 'Seal', 'lies flat'], ['wuzu-raccoon-sniff', '小浣熊', '到處聞', 'Raccoon', 'sniffs around'],
].map(([m, z1, z2, e1, e2]) => `<figure><img src="${move(m)}" alt="" width="440" height="400" loading="lazy"><figcaption>${both(`<b>${z1}</b>${z2}`, `<b>${e1}</b>${e2}`)}</figcaption></figure>`).join('');

const paint = (d, extra = '') => `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="#fff" stroke="#fff" stroke-width="5" stroke-linejoin="round">${d}</g><g fill="var(--dot,#E8543F)" stroke="#0b0b0b" stroke-width="1.8" stroke-linejoin="round">${d}</g>${extra}</svg>`;
const at = (n, r, f) => Array.from({ length: n }, (_, i) => { const a = i / n * 2 * Math.PI - Math.PI / 2; return f(12 + r * Math.cos(a), 12 + r * Math.sin(a)); });
$('marks').innerHTML = [
  paint('<circle cx="12" cy="12" r="5"/>'),
  paint('<path d="M6 4l12.5 7.2-5.4 1.5 2.6 5.2-3 1.4-2.5-5.2L6.300 17.500z"/>'),
  paint('<path fill-rule="evenodd" d="M12 4.500a7.500 7.500 0 100 15 7.500 7.500 0 000-15zm0 4.800a2.700 2.700 0 110 5.400 2.700 2.700 0 010-5.400z"/>'),
  paint('<path d="M12 11.500c3 0 5 2.700 5 5s-2 2.700-5 2.700-5-.4-5-2.700 2-5 5-5z"/><circle cx="5.300" cy="11" r="1.900"/><circle cx="9.300" cy="6.700" r="2"/><circle cx="14.700" cy="6.700" r="2"/><circle cx="18.700" cy="11" r="1.900"/>'),
  paint('<path d="M8.300 13.200a2.600 2.600 0 10-3.500 3 2.600 2.600 0 104.700 1.500l6.200-6.200a2.600 2.600 0 103.500-3 2.600 2.600 0 10-4.700-1.500z"/>'),
  paint('<path d="M12 19.500C5.500 15 4 12 4 9.300 4 6.800 5.900 5 8.100 5c1.600 0 3 .9 3.900 2.400C12.900 5.900 14.300 5 15.900 5 18.100 5 20 6.800 20 9.300c0 2.700-1.500 5.700-8 10.200z"/>'),
  paint(`<path d="M${at(10, 1, (x, y) => [x - 12, y - 12]).map(([x, y], i) => { const r = i % 2 ? 4.4 : 8.6; return `${(12 + x * r).toFixed(1)} ${(12.6 + y * r).toFixed(1)}`; }).join('L')}z"/>`),
  paint(at(5, 4.6, (x, y) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.300"/>`).join(''), `<circle cx="12" cy="12" r="4.600" fill="#E8543F"/><circle cx="12" cy="12" r="2.300" fill="#fff" stroke="#0b0b0b" stroke-width="1.500"/>`),
].join('');

// The group picture: who, where their feet are in percent, and how wide the picture is. Later ones stand in front.
const GANG = [
  ['wuzu-cat', 9, 40, 21], ['wuzu-mouse', 27, 42, 21], ['wuzu-wolf', 71, 42, 22], ['wuzu-bear', 89, 41, 21],
  ['wuzu-duck', 17.5, 22, 23], ['wuzu-seal', 38, 23, 22], ['wuzu-octopus', 61, 23, 22],
  ['wuzu-groundhog', 6, 3, 27], ['wuzu', 28.5, 4, 27], ['wuzu-tiger', 51, 2, 31], ['wuzu-maltese', 74.5, 4, 26], ['wuzu-raccoon', 96, 4, 27],
];
// On a phone there is room for eight, who move closer together.
const NARROW = { 'wuzu-mouse': [18, 45], 'wuzu-wolf': [52, 46], 'wuzu-bear': [86, 44], 'wuzu-duck': [4, 26], 'wuzu-octopus': [95, 25], wuzu: [21, 5], 'wuzu-tiger': [56, 4], 'wuzu-maltese': [92, 5] };
const narrow = matchMedia('(max-width: 860px)').matches;
$('gang').innerHTML = GANG.filter(g => !narrow || NARROW[g[0]]).map(([id, x, y, w]) => [id, ...(narrow ? NARROW[id] : [x, y]), w]).map(([id, x, y, w]) => `<button type="button" data-pet="${id}" tabindex="-1" style="--x:${x};--y:${y};--w:${w}" aria-label="${pets[id].en}"><img src="pets/${id}.webp" alt="" width="720" height="640"></button>`).join('');
$('shelf').innerHTML = PETS.map(([id, zh, en, , wall]) => `<button type="button" data-pet="${id}" aria-pressed="false" style="--c:${wall}"><img src="pets/${id}.webp" alt="" width="720" height="640" loading="lazy">${both(zh, en)}</button>`).join('');

// Whoever is chosen runs after the pointer. The pictures are the app's own, sixteen directions of a run and everything it does when it rests.
const el = $('pet'), pic = el.firstChild, bubble = el.lastChild;
const CELL = { w: 240, h: 200, x: 120, y: 148, scale: 62, columns: 16 };
const CLIP = { run: 0, turn: 128, idle: 144, sit: 152, lie: 160, sleep: 176, swat: 186 };
const touch = matchMedia('(hover: none)').matches, unit = touch ? 36 : 44, k = unit / CELL.scale;
let pet, shown = -1, on = !calm, spot = null, pos = null, vel = { x: 0, y: 0 }, face = 135, moving = false, phase = 0, quiet = 0, swat = -1, last = 0, talk = 0;
pic.style.cssText = `width:${CELL.w * k}px;height:${CELL.h * k}px;left:${-CELL.x * k}px;top:${-CELL.y * k}px`;

function draw(n) {
  if (n === shown) return;
  shown = n;
  pic.style.backgroundPosition = `${-(n % CELL.columns) * CELL.w * k}px ${-Math.floor(n / CELL.columns) * CELL.h * k}px`;
}
function choose(id, says = true) {
  pet = pets[id];
  root.style.setProperty('--wall', pet.wall);
  root.style.setProperty('--floor', pet.floor);
  for (const b of document.querySelectorAll('.shelf button')) b.setAttribute('aria-pressed', b.dataset.pet === id);
  store.set('pet', id);
  if (calm) return;
  const src = `chase/${id}.webp`, img = new Image();
  img.onload = () => {
    if (pet.id !== id) return;
    pic.style.backgroundImage = `url(${src})`;
    pic.style.backgroundSize = `${CELL.columns * CELL.w * k}px auto`;
    el.style.visibility = on ? 'visible' : 'hidden';
    quiet = 0;
    if (says) { bubble.textContent = pet.word; el.classList.add('talks'); clearTimeout(talk); talk = setTimeout(() => el.classList.remove('talks'), 1300); }
  };
  img.src = src;
}
document.addEventListener('click', e => { const b = e.target.closest('[data-pet]'); if (b) { if (!on) $('rest').click(); choose(b.dataset.pet); } });
if (calm) $('rest').hidden = true;
$('rest').onclick = () => {
  on = !on;
  el.style.visibility = on ? 'visible' : 'hidden';
  $('rest').innerHTML = on ? both('讓牠休息', 'Give it a rest') : both('叫牠回來', 'Call it back');
};

// With a finger it stays where it was called to, and scrolls away with the page.
if (touch) el.style.position = 'absolute';
addEventListener('pointermove', e => { if (!touch && e.pointerType !== 'touch') spot = { x: e.clientX, y: e.clientY }; }, { passive: true });
addEventListener('pointerdown', e => {
  if (touch || e.pointerType === 'touch') return;
  spot = { x: e.clientX, y: e.clientY };
  if (!moving) { swat = 0; quiet = 0; }
}, { passive: true });
if (touch) addEventListener('click', e => { if (e.clientX || e.clientY) spot = { x: e.clientX, y: e.clientY + scrollY }; }, { passive: true });

const turnBy = (a, b) => ((b - a + 540) % 360) - 180;
const heading = a => Math.round(((a % 360) + 360) % 360 / 22.5) % 16;
function step(now) {
  requestAnimationFrame(step);
  const dt = Math.min(.05, (now - last) / 1000);
  last = now;
  if (!on || !pet) return;
  if (!pos) {  // it waits beside the title until there is something to run after
    pos = { x: root.clientWidth * (touch ? .8 : .8), y: innerHeight * (touch ? .55 : .4) };
    if (!spot) spot = { x: pos.x - pet.home * unit, y: pos.y };
  }
  const goal = { x: Math.min(root.clientWidth - 30, spot.x + pet.home * unit), y: spot.y - .07 * unit };
  if (touch && Math.abs(goal.y - pos.y) > innerHeight) pos.y = goal.y + Math.sign(pos.y - goal.y) * innerHeight * .6;
  const dx = goal.x - pos.x, dy = goal.y - pos.y, far = Math.hypot(dx, dy);
  if (!moving && far > 16) { moving = true; swat = -1; }
  if (moving) {
    quiet = 0;
    const want = Math.min(1500, Math.max(120, far * 5.5)), ease = 1 - Math.exp(-dt * 12);
    vel.x += (dx / (far || 1) * want - vel.x) * ease;
    vel.y += (dy / (far || 1) * want - vel.y) * ease;
    const v = Math.hypot(vel.x, vel.y);
    if (far < Math.max(3, v * dt)) { pos = goal; vel = { x: 0, y: 0 }; moving = false; }
    else {
      pos = { x: pos.x + vel.x * dt, y: pos.y + vel.y * dt };
      if (v > 40) face += turnBy(face, Math.atan2(vel.y, vel.x) * 180 / Math.PI) * (1 - Math.exp(-dt * 14));
      phase = (phase + dt * Math.min(1.5, Math.max(.6, v / 420)) / .38) % 1;
      draw(CLIP.run + heading(face) * 8 + Math.floor(phase * 8));
    }
  } else {
    const off = turnBy(face, 135);
    if (Math.abs(off) > 8) { face += Math.sign(off) * Math.min(Math.abs(off), 520 * dt); draw(CLIP.turn + heading(face)); }
    else if (swat >= 0) { draw(CLIP.swat + Math.floor(swat * 20)); swat += dt; if (swat * 20 >= 9) swat = -1; }
    else {
      quiet += dt;
      const q = quiet;
      draw(q < 3 ? CLIP.idle + Math.floor(q / .3) % 8 : q < 5.2 ? CLIP.sit + Math.min(7, Math.floor((q - 3) * 12))
        : q < 6.5 ? CLIP.lie + Math.min(15, Math.floor((q - 5.2) * 12)) : CLIP.sleep + Math.floor((q - 6.5) / .3) % 10);
    }
  }
  el.style.transform = `translate3d(${pos.x.toFixed(1)}px,${pos.y.toFixed(1)}px,0)`;
}
const saved = store.get('pet');
choose(pets[saved] ? saved : 'wuzu-tiger', false);
if (!calm) requestAnimationFrame(t => { last = t; step(t); });
