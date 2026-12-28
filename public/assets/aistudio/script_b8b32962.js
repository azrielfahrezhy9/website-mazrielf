const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const html = document.documentElement;

themeToggle.addEventListener('click', () => {
  const isDark = html.dataset.theme === 'dark';
  html.dataset.theme = isDark ? 'light' : 'dark';
  themeIcon.className = isDark ? 'fa-regular fa-moon' : 'fa-regular fa-sun';
  themeToggle.setAttribute('aria-label', isDark ? 'Ganti ke tema gelap' : 'Ganti ke tema terang');
});

const drawer = document.getElementById('drawer');
const overlay = document.getElementById('overlay');
const openMenu = document.getElementById('openMenu');
const closeMenu = document.getElementById('closeMenu');

function setDrawer(open, focusTarget = openMenu) {
  drawer.classList.toggle('open', open);
  overlay.classList.toggle('open', open);
  drawer.inert = !open;
  openMenu.setAttribute('aria-expanded', String(open));

  if (open) {
    closeMenu.focus();
  } else {
    focusTarget.focus({ preventScroll: true });
  }
}

openMenu.addEventListener('click', () => setDrawer(true));
closeMenu.addEventListener('click', () => setDrawer(false));
overlay.addEventListener('click', () => setDrawer(false));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !drawer.inert) {
    setDrawer(false);
  }
});

drawer.querySelectorAll('nav a').forEach((link) => {
  link.addEventListener('click', () => {
    setDrawer(false, document.getElementById(link.hash.slice(1)));
  });
});

const skills = [
  { badge: 'CS', name: 'CISCO' },
  { badge: 'VL', name: 'VLAN & VTP' },
  { badge: 'RO', name: 'ROAS' },
  { badge: 'LN', name: 'LINUX' },
  { badge: 'WS', name: 'WIND SERVER' },
  { badge: 'CC', name: 'SADP CCTV' },
  { badge: 'PR', name: 'PRINTER' },
  { badge: 'LAN', name: 'CRIMPING LAN' },
  { badge: 'GAS', name: 'APPS SCRIPT' },
  { badge: 'WEB', name: 'HTML / JS' },
  { badge: 'GS', name: 'SHEETS' },
  { badge: 'IT', name: 'SUPPORT' }
];

const perPage = 6;
const totalPages = Math.ceil(skills.length / perPage);
let currentPage = 0;

const track = document.getElementById('carouselTrack');
const dotsWrap = document.getElementById('carouselDots');
const dots = Array.from({ length: totalPages }, (_, index) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.className = 'dot';
  dot.setAttribute('aria-label', `Halaman ${index + 1}`);
  dot.setAttribute('aria-controls', 'carouselTrack');
  dot.addEventListener('click', () => {
    currentPage = index;
    renderCarousel();
  });
  return dot;
});
dotsWrap.append(...dots);

function renderCarousel() {
  const start = currentPage * perPage;
  const items = skills.slice(start, start + perPage);
  track.innerHTML = items.map((skill) => `
    <div class="skill-card">
      <div class="skill-badge">${skill.badge}</div>
      <div class="skill-name">${skill.name}</div>
    </div>
  `).join('');

  dots.forEach((dot, index) => {
    dot.setAttribute('aria-current', String(index === currentPage));
  });
}

document.getElementById('nextSlide').addEventListener('click', () => {
  currentPage = (currentPage + 1) % totalPages;
  renderCarousel();
});

renderCarousel();
