'use strict';

/* ===== 1. EDIT YOUR PROJECTS HERE =====
   image : 'assets/thumbnails/my-work.jpg'   (preview picture)
   video : 'assets/videos/my-reel.mp4'       (plays in the popup)
   youtube : 'VIDEO_ID'                      (use instead of a big video file)
   link  : 'https://your-site.com'           (adds an "Open live site" button)
   Leave '' to keep the built-in placeholder.
   When a card shows real work, change its label and description too. */
const PROJECTS = [
  {cat:'Video Editing', art:'video', title:'Himalayan morning', label:'Self-initiated concept', text:'A short travel film idea: slow opening, natural sound, then a warm color grade as the sun comes up.'},
  {cat:'Video Editing', art:'video', title:'Creator talk-show cut', label:'Demo project', text:'A long-form YouTube edit with jump cuts, B-roll, chapter titles and clean audio.'},
  {cat:'Reels', art:'reels', title:'30-second recipe', label:'Demo project', text:'A vertical food Reel with a fast hook, big captions and cuts timed to the beat.'},
  {cat:'Reels', art:'reels', title:'Street style loop', label:'Self-initiated concept', text:'A looping fashion Reel where the last frame flows back into the first.'},
  {cat:'Promotional Videos', art:'promo', title:'Coffee shop launch', label:'Self-initiated concept', text:'A promo for an imaginary café: close-up textures, animated text and one clear offer.'},
  {cat:'Thumbnails', art:'thumb', title:'I tried it for 7 days', label:'Demo project', text:'A YouTube thumbnail concept with a single focal point and type that reads on a phone.'},
  {cat:'Websites', art:'web', title:'Trek agency page', label:'Self-initiated concept', text:'A landing page idea for a fictional trekking company, with routes and an enquiry button.'},
  {cat:'Websites', art:'web', title:'Portfolio studio site', label:'Demo project', text:'A responsive business site layout with light and dark themes.'}
].map(p => Object.assign({image:'', video:'', youtube:'', link:''}, p));

/* ===== 2. CONTACT SETTINGS (also update the links in index.html) ===== */
const EMAIL = 'sumitarya6o49@gmail.com';
const WHATSAPP = '9779701747104';
/* To use a real form service later, paste its URL here (see README). */
const FORM_ENDPOINT = '';

/* ===== 3. THEMES: name, accent, second accent ===== */
const THEMES = [
  ['Electric','#2f5bff','#7c4dff'], ['Violet','#7c3aed','#db2777'], ['Ocean','#0369a1','#0891b2'],
  ['Teal','#0f766e','#2563eb'], ['Forest','#15803d','#0f766e'], ['Lime','#a3e635','#22c55e'],
  ['Gold','#f4b400','#f97316'], ['Sunset','#ea580c','#e11d48'], ['Crimson','#d91e45','#9333ea'],
  ['Rose','#e11d74','#8b5cf6'], ['Indigo','#4338ca','#0ea5e9'], ['Graphite','#525866','#8b93a7']
];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const store = {
  get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } },
  set(k,v){ try { localStorage.setItem(k,v); } catch(e){ /* private mode */ } }
};

/* loader */
const hideLoader = () => $('#loader').classList.add('done');
setTimeout(hideLoader, reduced ? 0 : 500);
$('#year').textContent = new Date().getFullYear();

/* ---------- colors ---------- */
const rgb = h => [1,3,5].map(i => parseInt(h.slice(i,i+2),16));
const hex = c => '#' + c.map(v => Math.round(v).toString(16).padStart(2,'0')).join('');
const lum = c => { const [r,g,b] = c.map(v => (v /= 255) <= .03928 ? v/12.92 : ((v+.055)/1.055)**2.4); return .2126*r + .7152*g + .0722*b; };
const contrast = (a,b) => { const [x,y] = [lum(a),lum(b)].sort((m,n) => n-m); return (x+.05)/(y+.05); };
/* nudge a color toward black or white until it is readable as text */
function readable(color, bg, toward){
  let c = rgb(color);
  for (let i = 0; i < 25 && contrast(c, rgb(bg)) < 4.6; i++) c = c.map((v,j) => v + (toward[j]-v)*.1);
  return hex(c);
}
function secondFrom(color){ const [r,g,b] = rgb(color); return hex([(r+b)/2, (g+r)/3, (b+g)/2 + 40].map(v => Math.min(255,v))); }

function applyTheme(a, b){
  const vars = {
    '--accent': a, '--accent2': b,
    '--on-accent': contrast(rgb(a), [255,255,255]) >= contrast(rgb(a), [18,19,24]) ? '#ffffff' : '#121318',
    '--ink-light': readable(a, '#ece6db', [0,0,0]),
    '--ink-dark': readable(a, '#22232e', [255,255,255])
  };
  Object.entries(vars).forEach(([k,v]) => root.style.setProperty(k,v));
  store.set('sws-vars', JSON.stringify(vars));
  $('#picker').value = a;
  $$('#themes button').forEach(btn => btn.setAttribute('aria-pressed', btn.dataset.a === a));
}

THEMES.forEach(([name,a,b]) => {
  const btn = document.createElement('button');
  btn.type = 'button'; btn.dataset.a = a;
  btn.style.setProperty('--a',a); btn.style.setProperty('--b',b);
  btn.innerHTML = '<i></i>' + name;
  btn.addEventListener('click', () => applyTheme(a,b));
  $('#themes').append(btn);
});
let saved = null;
try { saved = JSON.parse(store.get('sws-vars')); } catch(e){ /* ignore */ }
applyTheme(saved?.['--accent'] || THEMES[0][1], saved?.['--accent2'] || THEMES[0][2]);
$('#picker').addEventListener('input', e => applyTheme(e.target.value, secondFrom(e.target.value)));

const modeBtn = $('#modeBtn');
function setMode(dark, save){
  dark ? root.dataset.mode = 'dark' : delete root.dataset.mode;
  modeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  if (save) store.set('sws-mode', dark ? 'dark' : 'light');
}
setMode(root.dataset.mode === 'dark');
modeBtn.addEventListener('click', () => setMode(root.dataset.mode !== 'dark', true));

/* ---------- menu and theme panel ---------- */
const burger = $('#burger'), menu = $('#menu'), panel = $('#themePanel'), themeBtn = $('#themeBtn');
function setMenu(open){
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
function setPanel(open){ panel.hidden = !open; themeBtn.setAttribute('aria-expanded', open); }
burger.addEventListener('click', () => { setPanel(false); setMenu(!menu.classList.contains('open')); });
themeBtn.addEventListener('click', () => { setMenu(false); setPanel(panel.hidden); });
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('click', e => {
  if (!e.target.closest('#header')) { setMenu(false); setPanel(false); }
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (!panel.hidden) themeBtn.focus(); else if (menu.classList.contains('open')) burger.focus();
  setMenu(false); setPanel(false);
});

/* ---------- scroll: progress, back to top, active link ---------- */
const sections = ['home','about','services','portfolio','skills','contact'].map(id => document.getElementById(id));
function onScroll(){
  const max = root.scrollHeight - innerHeight;
  $('#progress').style.transform = `scaleX(${max > 0 ? scrollY/max : 0})`;
  $('#top').classList.toggle('show', scrollY > innerHeight);
  let current = sections[0];
  sections.forEach(s => { if (s.getBoundingClientRect().top <= innerHeight * .35) current = s; });
  if (max - scrollY < 4) current = sections[sections.length-1];
  $$('#menu a').forEach(a => a.hash === '#' + current.id ? a.setAttribute('aria-current','true') : a.removeAttribute('aria-current'));
}
addEventListener('scroll', onScroll, {passive:true});
addEventListener('resize', onScroll);
onScroll();

/* ---------- reveal on scroll ---------- */
const reveals = $$('.reveal');
$$('.services,.facts,.process').forEach(g => [...g.children].forEach((c,i) => c.style.setProperty('--d', (i%5)*80 + 'ms')));
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), {threshold:.1});
  reveals.forEach(el => io.observe(el));
} else reveals.forEach(el => el.classList.add('in'));

/* ---------- hero timeline ---------- */
const scrub = $('#scrub');
function showFrame(v){
  const p = v/1000, stage = p < 1/3 ? 0 : p < 2/3 ? 1 : 2;
  $('.studio').style.setProperty('--p', p);
  $('#monitor').dataset.stage = stage;
  $('#stageName').textContent = ['Raw footage','Color graded','Live website'][stage];
  const f = Math.round(p * 360);
  $('#timecode').textContent = '00:' + String(Math.floor(f/30)).padStart(2,'0') + ':' + String(f%30).padStart(2,'0');
  scrub.setAttribute('aria-valuetext', $('#stageName').textContent);
}
let auto = 0;
const stopAuto = () => cancelAnimationFrame(auto);
scrub.addEventListener('input', () => { stopAuto(); showFrame(+scrub.value); });
scrub.addEventListener('pointerdown', stopAuto);
scrub.addEventListener('focus', stopAuto);
if (reduced) { scrub.value = 500; showFrame(500); }
else setTimeout(() => { /* play through once */
  if (document.activeElement === scrub || +scrub.value) return;
  const start = performance.now();
  const tick = now => {
    const v = Math.min(1000, (now - start) / 5);
    scrub.value = v; showFrame(v);
    if (v < 1000) auto = requestAnimationFrame(tick);
  };
  auto = requestAnimationFrame(tick);
}, 1800);

/* ---------- services ---------- */
$$('.learn').forEach(btn => btn.addEventListener('click', () => {
  const open = btn.closest('.service').classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
  btn.firstElementChild.textContent = open ? 'Show less' : 'Learn more';
}));
function startEnquiry(type){
  $('#type').value = type;
  $('#contact').scrollIntoView();
  $('#name').focus({preventScroll:true});
}
$$('[data-project]').forEach(b => b.addEventListener('click', () => startEnquiry(b.dataset.project)));

/* ---------- portfolio ---------- */
const grid = $('#grid'), modal = $('#modal');
const el = (tag, props = {}) => Object.assign(document.createElement(tag), props);
function visual(p){
  const box = el('div', {className:'visual'});
  const art = el('div', {className:'art art-' + p.art});
  art.setAttribute('aria-hidden','true');
  art.append(el('b', {textContent:p.title}));
  box.append(art);
  if (p.image) {
    const img = el('img', {alt:p.title + ' preview', loading:'lazy'});
    img.onload = () => art.remove();
    img.onerror = () => img.remove(); /* wrong path: keep the placeholder */
    img.src = p.image; box.append(img);
  }
  return box;
}
let openProject;
function view(p){
  openProject = p;
  const media = $('#m-media'); media.replaceChildren();
  if (p.youtube) media.append(el('iframe', {src:'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(p.youtube), title:p.title, allow:'fullscreen; picture-in-picture'}));
  else if (p.video) media.append(el('video', {src:p.video, controls:true, playsInline:true, preload:'metadata', poster:p.image}));
  else media.append(visual(p));
  $('#m-title').textContent = p.title;
  $('#m-desc').textContent = p.text;
  $('#m-note').textContent = p.label + ' · ' + p.cat + (p.youtube || p.video || p.image || p.link ? '' : '. The preview is a placeholder.');
  const link = $('#m-link'); link.hidden = !p.link; if (p.link) link.href = p.link;
  modal.showModal();
}
function render(cat){
  const list = PROJECTS.filter(p => cat === 'All' || p.cat === cat);
  grid.replaceChildren(...list.map((p,i) => {
    const card = el('article', {className:'project'});
    card.style.setProperty('--i', i);
    const body = el('div', {className:'body'});
    const btn = el('button', {type:'button', className:'text-btn', textContent:'View Project'});
    btn.setAttribute('aria-label', 'View Project: ' + p.title);
    btn.addEventListener('click', () => view(p));
    body.append(el('span', {className:'badge', textContent:p.label}), el('h3', {textContent:p.title}), el('p', {textContent:p.text}), btn);
    const v = visual(p); v.addEventListener('click', () => view(p));
    card.append(v, body);
    return card;
  }));
  $('#filterStatus').textContent = `${list.length} projects shown`;
}
['All','Video Editing','Reels','Promotional Videos','Thumbnails','Websites'].forEach(cat => {
  const b = el('button', {type:'button', textContent:cat});
  b.setAttribute('aria-pressed', cat === 'All');
  b.addEventListener('click', () => {
    $$('#filters button').forEach(x => x.setAttribute('aria-pressed', x === b));
    render(cat);
  });
  $('#filters').append(b);
});
render('All');
$('.close').addEventListener('click', () => modal.close());
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
modal.addEventListener('close', () => $('#m-media').replaceChildren()); /* stops playback */
$('#m-ask').addEventListener('click', () => {
  const map = {'Video Editing':'Video Editing', 'Reels':'Instagram Reels Editing', 'Promotional Videos':'Promotional and Cinematic Video Editing', 'Thumbnails':'YouTube Thumbnail Design', 'Websites':'Website Design and Development'};
  modal.close(); startEnquiry(map[openProject.cat]);
});

/* ---------- Nepal time ---------- */
function tickClock(){
  try {
    $('#nepalTime').textContent = 'My local time is ' + new Intl.DateTimeFormat('en-US', {timeZone:'Asia/Kathmandu', hour:'numeric', minute:'2-digit'}).format(new Date()) + ' in Nepal.';
  } catch(e){ $('#nepalTime').textContent = ''; }
}
tickClock(); setInterval(tickClock, 30000);

/* ---------- contact form ---------- */
const form = $('#form'), statusBox = $('#status');
const RULES = {
  name: v => v.length >= 2 ? '' : 'Enter your full name.',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter an email address like name@example.com.',
  type: v => v ? '' : 'Choose a project type.',
  details: v => v.length >= 10 ? '' : 'Describe your project in at least 10 characters.'
};
function check(name){
  const field = form.elements[name], msg = RULES[name](field.value.trim());
  field.setAttribute('aria-invalid', !!msg);
  $('#' + name + '-e').textContent = msg;
  return !msg;
}
Object.keys(RULES).forEach(n => form.elements[n].addEventListener('input', () => {
  if (form.elements[n].getAttribute('aria-invalid') === 'true') check(n);
}));
function say(text, bad){ statusBox.textContent = text; statusBox.classList.toggle('bad', !!bad); }
function valid(){
  const bad = Object.keys(RULES).filter(n => !check(n));
  if (bad.length) { say('Please fix the highlighted fields.', true); form.elements[bad[0]].focus(); }
  return !bad.length;
}
const val = n => form.elements[n].value.trim();
const message = () => `Hi Sumit,\n\n${val('details')}\n\nName: ${val('name')}\nEmail: ${val('email')}\nProject type: ${val('type')}\nBudget: ${val('budget') || 'Not specified'}`;

form.addEventListener('submit', async e => {
  e.preventDefault();
  if (!valid()) return;
  if (FORM_ENDPOINT) {
    say('Sending…');
    try {
      const res = await fetch(FORM_ENDPOINT, {method:'POST', headers:{Accept:'application/json'}, body:new FormData(form)});
      if (!res.ok) throw new Error(res.status);
      form.reset(); say('Message sent. I will reply by email.');
    } catch(err){ say('The message was not sent. Try WhatsApp, or email ' + EMAIL + '.', true); }
    return;
  }
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Project enquiry: ' + val('type'))}&body=${encodeURIComponent(message())}`;
  say('Your email app should open with the draft. Press Send there to deliver it. If nothing opened, copy the message and email it to ' + EMAIL + '.');
  $('#copyMsg').hidden = false;
});
$('#waSend').addEventListener('click', () => {
  if (!valid()) return;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message())}`, '_blank', 'noopener');
  say('WhatsApp should open with your message. Press Send there to deliver it.');
});
$('#copyMsg').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(message()); say('Message copied.'); }
  catch(e){ say('Copying was blocked. Select your project details and copy them manually.', true); }
});

/* ---------- desktop-only effects ---------- */
if (finePointer && !reduced) {
  const cursor = $('#cursor');
  addEventListener('pointermove', e => {
    cursor.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
    cursor.classList.add('on');
    cursor.classList.toggle('big', !!e.target.closest('a,button,input,select,textarea'));
  }, {passive:true});
  root.addEventListener('pointerleave', () => cursor.classList.remove('on'));
  $$('.magnetic').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width/2)*.18}px,${(e.clientY - r.top - r.height/2)*.3}px)`;
    });
    b.addEventListener('pointerleave', () => b.style.transform = '');
  });
}
