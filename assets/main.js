document.documentElement.classList.add('js');
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
  toggle.innerHTML = open ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>' : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');
  toggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
}));
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.06 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
}

// Underline the menu entry of the section currently on screen
const navAnchors = Array.from(links.querySelectorAll('a[href^="#"]'));
const sections = navAnchors.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
function markActive() {
  const y = window.scrollY + 120;
  let current = null;
  sections.forEach(s => { if (s.offsetTop <= y) current = s; });
  navAnchors.forEach(a => a.classList.toggle('actif', !!current && a.getAttribute('href') === '#' + current.id));
}
window.addEventListener('scroll', markActive, { passive: true });
markActive();
