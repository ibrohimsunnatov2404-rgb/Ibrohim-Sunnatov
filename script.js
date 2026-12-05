// Mavzu (qorong'i / yorug')
const root = document.documentElement;
try { const t = localStorage.getItem('theme'); if (t) root.dataset.theme = t; } catch (e) {}
document.getElementById('theme').addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) {}
});

// Mobil menyu
const burger = document.getElementById('burger');
const links = document.getElementById('links');
burger.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
links.addEventListener('click', e => {
  if (e.target.tagName === 'A') { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); }
});

// Hero: kod yozilish effekti
const code = document.getElementById('typed');
const full = code.dataset.text;
const colorize = s => s
  .replace(/&/g,'&amp;').replace(/</g,'&lt;')
  .replace(/\b(const)\b/g,'<span class="k">$1</span>')
  .replace(/("[^"]*")/g,'<span class="s">$1</span>')
  .replace(/^(\s+)([\p{L}']+):/gmu,'$1<span class="p">$2</span>:');
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  code.innerHTML = colorize(full);
} else {
  let i = 0;
  const tick = () => {
    code.innerHTML = colorize(full.slice(0, ++i));
    if (i < full.length) setTimeout(tick, 28);
  };
  setTimeout(tick, 500);
}

// Raqamlar sanash
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  const el = en.target, end = +el.dataset.count; let n = 0;
  const step = setInterval(() => { el.textContent = ++n; if (n >= end) clearInterval(step); }, 220);
  io.unobserve(el);
}), { threshold: .6 });
document.querySelectorAll('[data-count]').forEach(el => io.observe(el));

// Aktiv menyu havolasi
const secs = [...document.querySelectorAll('main section[id]')];
const so = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) document.querySelectorAll('.links a').forEach(a =>
    a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
secs.forEach(s => so.observe(s));

document.getElementById('year').textContent = new Date().getFullYear();
