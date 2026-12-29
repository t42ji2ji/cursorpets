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
// One sheet for phones, a light one to begin with elsewhere, and one for screens with twice the dots.
const sheet = (path, scale, w, h, x, y) => ({ path, scale, w, h, x, y, columns: 16 });
const SHEETS = { light: sheet('chase', 62, 240, 200, 120, 148), phone: sheet('chase/phone', 96, 300, 300, 138, 246), fine: sheet('chase/2x', 128, 400, 400, 184, 328) };
const CLIP = { run: 0, turn: 128, idle: 144, sit: 152, lie: 160, sleep: 176, swat: 186 };
// A second sheet, laid out the same: holding on to what is dragged, 16 directions with eight pictures each, and speaking up.
const ACT = 1000, CALL = ACT + 128;
const touch = matchMedia('(hover: none)').matches;
const turnBy = (a, b) => ((b - a + 540) % 360) - 180;
const heading = a => Math.round(((a % 360) + 360) % 360 / 22.5) % 16;
let pet, on = !calm;

class Runner {
  constructor(el, unit) {
    Object.assign(this, { el, unit, pic: el.firstElementChild, bubble: el.lastElementChild, size: unit / 44, shown: -1, pos: null, vel: { x: 0, y: 0 }, face: 135, moving: false, phase: 0, quiet: 0, hit: -1, talk: 0, called: -1, held: false, way: { x: 0, y: 0 }, pull: 0, off: { x: 0, y: 0 }, leap: { x: 0, y: 0 }, was: null, act: '' });
    el.style.setProperty('--u', unit);
  }
  // The second sheet comes later. Until it is there, the pet runs as always.
  dress(src, cell, act = '') {
    const k = this.k = this.unit / cell.scale, n = Math.max(0, this.shown);
    this.cell = cell; this.act = act;
    this.pic.style.cssText = `width:${cell.w * k}px;height:${cell.h * k}px;left:${-cell.x * k}px;top:${-cell.y * k}px;background-image:url(${src})${act && `,url(${act})`};background-size:${cell.columns * cell.w * k}px auto`;
    this.shown = -1; this.draw(n);
  }
  draw(n) {
    if (n === this.shown) return;
    this.shown = n;
    const c = this.cell;
    if (!c) return;
    const at = m => `${-(m % c.columns) * c.w * this.k}px ${-Math.floor(m / c.columns) * c.h * this.k}px`, away = '-99999px 0';
    this.pic.style.backgroundPosition = !this.act ? at(n) : n < ACT ? `${at(n)},${away}` : `${away},${at(n - ACT)}`;
  }
  say(word, ms = 1300) {
    this.bubble.textContent = word;
    this.el.classList.add('talks');
    clearTimeout(this.talk);
    this.talk = setTimeout(() => this.el.classList.remove('talks'), ms);
  }
  swat() { if (!this.moving) { this.hit = 0; this.quiet = 0; } }
  call() { this.say(pet.word); this.quiet = 0; this.hit = -1; if (this.act) { this.called = 0; this.moving = false; this.vel = { x: 0, y: 0 }; } }
  // Both front paws on what is dragged, and the rest comes after them, as in the app. The faster it goes, the longer the pet gets.
  hang(dt, tip, reach) {
    const u = this.unit, s = this.size, was = this.was ?? tip, ease = r => 1 - Math.exp(-dt * r), first = !this.held;
    if (pet.id === 'wuzu-duck') reach += u * .55;  // it has no paws, so it pulls with its beak
    this.was = { ...tip };
    if (dt) for (const k of ['x', 'y']) this.way[k] += ((tip[k] - was[k]) / dt - this.way[k]) * ease(14);
    const pace = Math.hypot(this.way.x, this.way.y) / s;
    this.pull += (1 - Math.exp(-pace / 650) - this.pull) * ease(12);
    if (pace > 40) { const off = turnBy(this.face, Math.atan2(this.way.y, this.way.x) * 180 / Math.PI); this.face += Math.sign(off) * Math.min(Math.abs(off), Math.abs(off) * ease(Math.min(15, 2 + pace / 50))); }
    this.phase = (this.phase + dt * (1.2 + 3 * Math.min(1, pace / 700))) % 1;
    const d = heading(this.face), level = this.pull < .15 ? 0 : this.pull < .65 ? 1 : 2, grip = GRIP[pet.id], g = (d * 3 + level) * 2;
    const a = this.face * Math.PI / 180, at = { x: tip.x - Math.cos(a) * reach, y: tip.y - Math.sin(a) * reach };  // the near edge of a picture
    const to = { x: -grip[g] / 100 * u, y: -grip[g + 1] / 100 * u };
    if (first) { this.held = true; this.moving = false; this.called = this.hit = -1; this.off = to; this.leap = { x: this.pos.x - at.x - to.x, y: this.pos.y - at.y - to.y }; }
    for (const k of ['x', 'y']) { this.off[k] += (to[k] - this.off[k]) * ease(22); this.leap[k] *= Math.exp(-dt * 13); }
    this.pos = { x: at.x + this.off.x + this.leap.x, y: at.y + this.off.y + this.leap.y };
    this.draw(ACT + d * 8 + (level === 0 ? 7 : level === 1 ? Math.floor(this.phase * 3) : 3 + Math.floor(this.phase * 4)));
    this.put();
  }
  letGo() { this.held = false; this.was = null; this.way = { x: 0, y: 0 }; this.vel = { x: 0, y: 0 }; this.pull = this.quiet = 0; }
  beside(spot, width) { return { x: Math.min(width - this.unit * .7, spot.x + pet.home * this.unit), y: spot.y - .07 * this.unit }; }
  put() { this.el.style.transform = `translate3d(${this.pos.x.toFixed(1)}px,${this.pos.y.toFixed(1)}px,0)`; }
  step(dt, goal) {
    if (this.held) this.letGo();
    if (this.called >= 0) {
      this.draw(CALL + Math.min(15, Math.floor(this.called * 16)));
      this.face = 135; this.called += dt;
      if (this.called >= 1) this.called = -1;
      return this.put();
    }
    const s = this.size, dx = goal.x - this.pos.x, dy = goal.y - this.pos.y, far = Math.hypot(dx, dy), vel = this.vel;
    if (!this.moving && far > 16 * s) { this.moving = true; this.hit = -1; }
    if (this.moving) {
      this.quiet = 0;
      const want = Math.min(1500 * s, Math.max(120 * s, far * 5.5)), ease = 1 - Math.exp(-dt * 12);
      vel.x += (dx / (far || 1) * want - vel.x) * ease;
      vel.y += (dy / (far || 1) * want - vel.y) * ease;
      const v = Math.hypot(vel.x, vel.y);
      if (far < Math.max(3, v * dt)) { this.pos = goal; this.vel = { x: 0, y: 0 }; this.moving = false; }
      else {
        this.pos = { x: this.pos.x + vel.x * dt, y: this.pos.y + vel.y * dt };
        if (v > 40 * s) this.face += turnBy(this.face, Math.atan2(vel.y, vel.x) * 180 / Math.PI) * (1 - Math.exp(-dt * 14));
        this.phase = (this.phase + dt * Math.min(1.5, Math.max(.6, v / 420 / s)) / .38) % 1;
        this.draw(CLIP.run + heading(this.face) * 8 + Math.floor(this.phase * 8));
      }
    } else {
      const off = turnBy(this.face, 135);
      if (Math.abs(off) > 8) { this.face += Math.sign(off) * Math.min(Math.abs(off), 520 * dt); this.draw(CLIP.turn + heading(this.face)); }
      else if (this.hit >= 0) { this.draw(CLIP.swat + Math.floor(this.hit * 20)); this.hit += dt; if (this.hit * 20 >= 9) this.hit = -1; }
      else {
        this.quiet += dt;
        const q = this.quiet;
        this.draw(q < 3 ? CLIP.idle + Math.floor(q / .3) % 8 : q < 5.2 ? CLIP.sit + Math.min(7, Math.floor((q - 3) * 12))
          : q < 6.5 ? CLIP.lie + Math.min(15, Math.floor((q - 5.2) * 12)) : CLIP.sleep + Math.floor((q - 6.5) / .3) % 10);
      }
    }
    this.put();
  }
}

// One runs across the page beside the visitor's own pointer. The other lives on the desktop at the top, beside a large arrow.
const small = new Runner($('pet'), touch ? 36 : 44), big = new Runner($('star'), innerWidth > 860 ? 66 : 48);
function choose(id, says = true) {
  pet = pets[id];
  root.style.setProperty('--wall', pet.wall);
  root.style.setProperty('--floor', pet.floor);
  for (const b of document.querySelectorAll('.shelf button')) b.setAttribute('aria-pressed', b.dataset.pet === id);
  if (says) store.set('chosen', id);
  const wear = (cell, then) => {
    const img = new Image();
    img.src = `${cell.path}/${id}.webp`;
    img.decode().catch(() => {}).then(() => {
      if (pet.id !== id || !img.naturalWidth) return;
      small.dress(img.src, cell); big.dress(img.src, cell); then?.();
      if (then && innerWidth > 860 && devicePixelRatio > 1.2) return;  // finer ones are on their way
      const more = new Image();
      more.src = `${cell.path.replace('chase', 'chase/act')}/${id}.webp`;
      more.decode().catch(() => {}).then(() => { if (pet.id === id && more.naturalWidth) big.dress(img.src, cell, more.src); });
    });
  };
  wear(innerWidth > 860 ? SHEETS.light : SHEETS.phone, () => {
    big.el.style.visibility = 'visible';
    small.quiet = 0;
    show();
    if (says && !calm) small.say(pet.word);
    if (innerWidth > 860 && devicePixelRatio > 1.2) wear(SHEETS.fine);
  });
}
document.addEventListener('click', e => { const b = e.target.closest('[data-pet]'); if (b) { if (!on) $('rest').click(); choose(b.dataset.pet); } });
if (calm) $('rest').hidden = true;
$('rest').onclick = () => {
  on = !on;
  show();
  $('rest').innerHTML = on ? both('讓牠休息', 'Give it a rest') : both('叫牠回來', 'Call it back');
};

// The desktop. An arrow goes about its work by itself, until the visitor's own pointer comes in and is the arrow.
const hero = $('top'), arrow = $('arrow'), held = $('held'), pick = $('pick');
const tip = { x: 0, y: 0 };
let carried = false, mine = false, seen = true, client = null, spot = null, act = 0, tweens = [];
const show = () => { small.el.style.visibility = on && !mine && (touch ? !!spot : !!client) ? 'visible' : 'hidden'; };
const box = e => { const a = e.getBoundingClientRect(), h = hero.getBoundingClientRect(); return { x: a.left - h.left, y: a.top - h.top, w: a.width, h: a.height }; };
const at_ = (e, x = .5, y = .5) => { const b = box(e); return { x: b.x + b.w * x, y: b.y + b.h * y }; };
const place = () => {
  arrow.style.transform = `translate3d(${tip.x.toFixed(1)}px,${tip.y.toFixed(1)}px,0)`;
  if (held.firstChild) held.style.transform = `translate3d(${(tip.x - held.offsetWidth * .5).toFixed(1)}px,${(tip.y - held.offsetHeight * .45).toFixed(1)}px,0)`;
};
const mark = () => [...hero.querySelectorAll('mark')].find(m => m.offsetWidth);
function tidy() {
  for (const m of hero.querySelectorAll('mark')) { m.classList.remove('on'); m.style.removeProperty('--picked'); }
  for (const e of hero.querySelectorAll('.on,.gone,.full')) e.classList.remove('on', 'gone', 'full');
  held.textContent = ''; held.className = 'held'; arrow.classList.remove('down'); carried = false;
  delete $('folder').dataset.n; $('desk').classList.remove('has');
}
// Everything in the play happens over some time. Whoever starts a new one leaves the old behind.
const during = (s, f = () => {}) => { const mineOwn = act; return new Promise(done => tweens.push({ t: 0, s, f, done, act: mineOwn })); };
function go(to, bend = .12, haste = 1) {
  const from = { ...tip }, dx = to.x - from.x, dy = to.y - from.y, far = Math.hypot(dx, dy);
  return during(Math.max(.45, Math.min(1.5, far / (620 * big.size) + .25)) / haste, t => {
    const e = t * t * (3 - 2 * t), b = Math.sin(Math.PI * e) * bend;
    tip.x = from.x + dx * e + dy * b; tip.y = from.y + dy * e - dx * b;
  });
}
async function play() {
  const now = ++act;
  tweens = [];
  tidy();
  const click = async e => { arrow.classList.add('down'); e?.classList.add('on'); big.swat(); await during(.16); arrow.classList.remove('down'); };
  while (now === act) {
    // It picks a word of the title,
    const m = mark();
    await go(at_(m, .02, .62)); await during(.25);
    arrow.classList.add('down');
    const from = at_(m, .02, .62), to = at_(m, 1, .7);
    m.classList.add('on');
    await during(.6, t => { tip.x = from.x + (to.x - from.x) * t; tip.y = from.y + (to.y - from.y) * t; m.style.setProperty('--picked', t); });
    arrow.classList.remove('down'); await during(.7);
    // drags a picture into the folder,
    await go(at_(pick, .5, .45), -.15); m.classList.remove('on'); m.style.removeProperty('--picked');
    await click(pick); await during(.35);
    held.style.width = pick.offsetWidth + 'px';
    const copy = pick.cloneNode(true); copy.removeAttribute('id'); copy.classList.remove('on'); held.append(copy);
    pick.classList.remove('on'); pick.classList.add('gone'); arrow.classList.add('down');
    carried = true;
    await go(at_($('folder'), .5, .4), .16, .62);
    carried = false;
    held.classList.add('in'); $('folder').classList.add('full'); $('folder').dataset.n = 1; arrow.classList.remove('down');
    big.say(pet.word); await during(.3);
    $('folder').classList.remove('full'); held.textContent = ''; held.className = 'held'; await during(.9);
    // turns the volume up, without a sound, as nobody asked for one,
    await go(at_($('vol'), .55, .4), .2); await during(.45); arrow.classList.add('down'); $('vol').classList.add('on'); turnUp(); big.call(); await during(.2); arrow.classList.remove('down'); $('vol').classList.remove('on'); await during(1.3);
    // answers a question, where there is room for one,
    if ($('ok').offsetWidth) { await go(at_($('ok'), .6, .6), -.2); await during(.2); await click($('ok')); await during(.25); $('ok').classList.remove('on'); await during(.5); }
    // and has a break. So does the pet.
    pick.classList.remove('gone'); delete $('folder').dataset.n;
    const d = box($('desk'));
    await go({ x: d.x + d.w * (innerWidth > 860 ? .47 : .66), y: d.y + d.h * (innerWidth > 860 ? .56 : .62) }, .2);
    await during(7.4); big.say('z z z', 2200); await during(2.600);
  }
}
// How it speaks up, in the app's own sounds: how many there are of each. The same one doesn't come twice in a row.
const CALLS = { 'wuzu-cat': 3, 'wuzu-bear': 2, 'wuzu-wolf': 2, 'wuzu-tiger': 2, 'wuzu-seal': 2, 'wuzu-duck': 4, 'wuzu-mouse': 4, 'wuzu-groundhog': 4, 'wuzu-octopus': 4 };
let sound = null, before = 0, loud = 1;
function turnUp() { loud = loud % 3 + 1; $('vol').dataset.loud = loud; }
function speakUp() {
  const n = CALLS[pet.id] ?? 3;
  let k; do k = 1 + Math.floor(Math.random() * n); while (k === before);
  before = k;
  sound?.pause();
  sound = new Audio(`sounds/${pet.id}-${k}.mp3`);
  sound.play().catch(() => {});
  turnUp(); big.call();
}
$('vol').onclick = speakUp;
function take(yes) {
  if (mine === yes) return;
  mine = yes;
  hero.classList.toggle('live', yes);
  if (yes) { act++; tweens = []; tidy(); } else if (!calm) play();
  if (!yes && client) small.pos = small.beside(client, root.clientWidth);
  show();
}

// Where the visitor's pointer is. With a finger the small one stays where it was called to, and scrolls away with the page.
if (touch) small.el.style.position = 'absolute';
const over = () => client && !calm && !!document.elementFromPoint(client.x, client.y)?.closest('.hero');
let first = null;  // a page that opens under a resting pointer is told so at once, which is not a move yet
addEventListener('pointermove', e => { if (touch || e.pointerType === 'touch') return; first ??= { x: e.clientX, y: e.clientY }; if (!client && Math.hypot(e.clientX - first.x, e.clientY - first.y) < 4) return; client = spot = { x: e.clientX, y: e.clientY }; if (!small.pos) small.pos = small.beside(client, root.clientWidth); take(over()); show(); }, { passive: true });
addEventListener('scroll', () => { $('down').classList.toggle('off', scrollY > 60); if (client && !touch) take(over()); }, { passive: true });
document.documentElement.addEventListener('pointerleave', () => { if (!touch) { client = null; take(false); } });
addEventListener('pointerdown', e => {
  if (touch || e.pointerType === 'touch') return;
  spot = { x: e.clientX, y: e.clientY };
  if (mine) { arrow.classList.add('down'); if (!e.target.closest('#ok,#vol')) big.swat(); } else small.swat();
}, { passive: true });
addEventListener('pointerup', () => { if (mine) arrow.classList.remove('down'); }, { passive: true });
if (touch) addEventListener('click', e => {
  if (!(e.clientX || e.clientY) || e.target.closest('.hero')) return;
  spot = { x: e.clientX, y: e.clientY + scrollY };
  if (!small.pos) small.pos = { x: spot.x < innerWidth / 2 ? innerWidth + 60 : -60, y: spot.y };
  show();
}, { passive: true });

// The things on the desktop can be used: pictures go into the folder, a click on the folder gives them back, windows move, and OK means a break.
const desk = $('desk'), folder = $('folder');
let grip = null, home = 0;
const count = () => { const n = desk.querySelectorAll('.gone').length; n ? folder.dataset.n = n : delete folder.dataset.n; desk.classList.toggle('has', n > 0); };
desk.addEventListener('dragstart', e => e.preventDefault());
desk.addEventListener('contextmenu', e => e.preventDefault());
// A finger that moves at once wants to scroll. One that rests for a moment has taken hold.
let wait = null;
const forget = () => { clearTimeout(wait?.timer); wait = null; };
desk.addEventListener('touchmove', e => { if (grip) e.preventDefault(); }, { passive: false });
desk.addEventListener('pointerdown', e => {
  const thing = e.target.closest('.file-p,.doc,.bar,#ok,#folder,#vol');
  if (calm || e.button || !thing) return;
  if (e.pointerType === 'touch') { forget(); wait = { e, thing, timer: setTimeout(() => { wait = null; grab(e, thing); }, 170) }; }
  else { e.preventDefault(); grab(e, thing); }
});
addEventListener('pointermove', e => { if (wait && Math.hypot(e.clientX - wait.e.clientX, e.clientY - wait.e.clientY) > 8) forget(); }, { passive: true });
function grab(e, thing) {
  clearTimeout(home);
  client = { x: e.clientX, y: e.clientY };
  take(true);
  arrow.classList.add('down');
  grip = { thing, id: e.pointerId, x: e.clientX, y: e.clientY, far: false };
  if (thing.matches('#ok,#vol')) thing.classList.add('on');
  if (thing.matches('.bar')) { const m = new DOMMatrix(getComputedStyle(thing.parentElement).transform); Object.assign(grip, { dx: m.e, dy: m.f, box: box(thing.parentElement) }); }
}
addEventListener('pointermove', e => {
  if (!grip || e.pointerId !== grip.id) return;
  client = { x: e.clientX, y: e.clientY };
  const dx = e.clientX - grip.x, dy = e.clientY - grip.y, { thing } = grip;
  if (thing.matches('.bar')) {
    if (Math.hypot(dx, dy) > 5) carried = true;
    const b = grip.box, x = Math.max(-b.x, Math.min(hero.clientWidth - b.x - b.w, dx)), y = Math.max(70 - b.y, Math.min(hero.clientHeight - b.y - b.h, dy));
    thing.parentElement.style.transform = `translate(${grip.dx + x}px,${grip.dy + y}px)`;
  } else if (thing.matches('.file-p,.doc')) {
    if (!grip.far && Math.hypot(dx, dy) > 5 && !thing.classList.contains('gone')) {
      grip.far = carried = true;
      const copy = thing.cloneNode(true); copy.removeAttribute('id'); copy.classList.add('copy');
      held.className = 'held'; held.style.width = thing.offsetWidth + 'px'; held.replaceChildren(copy);
      thing.classList.add('gone');
    }
    if (grip.far) folder.classList.toggle('full', near(e));
  }
}, { passive: true });
const near = e => { const r = folder.getBoundingClientRect(), m = 26; return e.clientX > r.left - m && e.clientX < r.right + m && e.clientY > r.top - m && e.clientY < r.bottom + m; };
function drop(e) {
  if (wait) { const w = wait; forget(); if (e.type === 'pointerup') grab(w.e, w.thing); }  // a tap
  if (!grip || e.pointerId !== grip.id) return;
  const { thing, far } = grip;
  grip = null; carried = false; $('vol').classList.remove('on');
  arrow.classList.remove('down');
  folder.classList.remove('full');
  if (far && e.type === 'pointerup' && near(e)) {
    held.classList.add('in'); big.say(pet.word); count();
    setTimeout(() => { if (!grip) held.replaceChildren(); }, 260);
  } else if (far) {  // anywhere else it goes back to where it was
    const to = thing.getBoundingClientRect(), from = held.getBoundingClientRect(), fly = held.firstChild.cloneNode(true);
    held.replaceChildren();
    fly.classList.add('fly'); fly.style.width = thing.offsetWidth + 'px';
    const h = hero.getBoundingClientRect();
    $('stage').append(fly);
    fly.animate([{ transform: `translate(${from.left - h.left}px,${from.top - h.top}px)` }, { transform: `translate(${to.left - h.left}px,${to.top - h.top}px)` }], { duration: 320, easing: 'cubic-bezier(.3,1.3,.5,1)', fill: 'both' }).onfinish = () => { fly.remove(); thing.classList.remove('gone'); };
  } else if (thing.id === 'folder') { for (const f of desk.querySelectorAll('.gone')) f.classList.remove('gone'); count(); }
  else if (thing.id === 'ok') {
    thing.classList.remove('on');
    if (e.type === 'pointerup') {
      const note = thing.closest('.note');
      note.classList.add('shut'); setTimeout(() => note.classList.remove('shut'), 7000);
      if (!big.moving) { big.hit = -1; big.quiet = 5.2; }
      big.say('z z z', 2200);
    }
  }
  if (touch || e.pointerType === 'touch') home = setTimeout(() => { client = null; take(false); }, 3500);
}
addEventListener('pointerup', drop); addEventListener('pointercancel', drop);

let last = 0;
function step(now) {
  requestAnimationFrame(step);
  const dt = Math.min(.05, (now - last) / 1000);
  last = now;
  if (!pet) return;
  if (seen) {
    if (mine) { const h = hero.getBoundingClientRect(); tip.x = client.x - h.left; tip.y = client.y - h.top; }
    else for (const w of [...tweens]) {
      if (w.act !== act) continue;
      w.t = Math.min(1, w.t + dt / w.s); w.f(w.t);
      if (w.t === 1) { tweens = tweens.filter(x => x !== w); w.done(); }
    }
    place();
    if (carried && big.act) big.hang(dt, tip, held.firstChild ? held.offsetWidth * .36 : 0); else big.step(dt, big.beside(tip, hero.clientWidth));
  }
  if (on && spot && small.pos && !mine) {
    const goal = small.beside(spot, root.clientWidth);
    if (touch && Math.abs(goal.y - small.pos.y) > innerHeight) small.pos.y = goal.y + Math.sign(small.pos.y - goal.y) * innerHeight * .6;
    small.step(dt, goal);
  }
}
const saved = store.get('chosen');  // only what somebody picked, never the one they were given
choose(pets[saved] ? saved : 'wuzu', false);
function begin() {
  const d = box($('desk'));
  Object.assign(tip, { x: d.x + d.w * .47, y: d.y + d.h * .5 });
  big.pos = big.beside(tip, hero.clientWidth);
  place(); big.put(); big.draw(CLIP.idle);
}
begin();
if (!calm) {
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(hero);
  requestAnimationFrame(t => { last = t; play(); step(t); });
} else addEventListener('resize', begin);
