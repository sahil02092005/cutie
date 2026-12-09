/* ==========================================================================
   SHARED HELPERS: progress dots, corner stickers, butterflies, hearts, nav.
   ========================================================================== */
const P = document.body.dataset.page;
const BASE = document.body.dataset.base || '';
const $ = (s, r = document) => r.querySelector(s);
const rand = (a, b) => Math.random() * (b - a) + a;
const gif = n => BASE + CFG.gifs + n;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

function go(url) {
  document.body.classList.add('leaving');
  setTimeout(() => { location.href = url; }, 320);
}

/* Clear fade-out class when returning via browser Back/Forward cache (bfcache) */
window.addEventListener('pageshow', () => {
  document.body.classList.remove('leaving');
});

document.addEventListener('click', e => {
  const a = e.target.closest('a[data-go]');
  if (a && !a.classList.contains('disabled')) {
    e.preventDefault();
    go(a.href);
  } else if (a) {
    e.preventDefault();
  }
});

/* Top 7-dot progress indicator */
(() => {
  const cur = parseInt(P, 10);
  if (!cur) return;
  const nav = document.createElement('div');
  nav.className = 'progress-dots';
  nav.setAttribute('aria-label', 'Page ' + cur + ' of 7');
  for (let i = 1; i <= 7; i++) {
    const dot = document.createElement('span');
    if (i === cur) dot.className = 'active';
    nav.appendChild(dot);
  }
  document.body.appendChild(nav);
})();

function heart(x, y, chars, burstMode) {
  const h = document.createElement('div');
  h.textContent = chars[(Math.random() * chars.length) | 0];
  h.style.fontSize = rand(18, 30) + 'px';
  if (burstMode) {
    h.className = 'pop';
    h.style.left = x + 'px';
    h.style.top = y + 'px';
    h.style.setProperty('--dx', rand(-140, 140) + 'px');
    h.style.setProperty('--dy', rand(-180, -40) + 'px');
    setTimeout(() => h.remove(), 950);
  } else {
    const d = rand(5, 9);
    h.className = 'heart';
    h.style.left = rand(4, 94) + 'vw';
    h.style.animationDuration = d + 's';
    setTimeout(() => h.remove(), d * 1000);
  }
  document.body.appendChild(h);
}

function burst(el, n = 24, chars = ['💖', '💕', '💗', '🌸']) {
  const r = el.getBoundingClientRect();
  for (let i = 0; i < n; i++) {
    heart(r.left + r.width / 2, r.top + r.height / 2, chars, true);
  }
}

function ambientHearts(ms) {
  if (reduce) return;
  setInterval(() => {
    if (!document.hidden) heart(0, 0, ['💗', '💕', '🌸', '💖'], false);
  }, ms);
}

const deco = $('#deco');

/* Fixed deterministic Mochi cat slots (same layout on every refresh, 8 cats on both phone & desktop) */
function placeManyCats() {
  deco.innerHTML = '';
  const w = innerWidth;
  const h = innerHeight;
  const isMobile = w < 768;

  const slots = isMobile
    ? (() => {
        const s = Math.round(Math.min(88, Math.max(66, w * 0.19)));
        return [
          { x: w * 0.04, y: 46, s, rot: -6 },
          { x: (w - s) * 0.5, y: 42, s, rot: 4 },
          { x: w * 0.96 - s, y: 46, s, rot: 6 },
          { x: w * 0.02, y: h * 0.22, s: Math.round(s * 0.92), rot: -5 },
          { x: w * 0.98 - Math.round(s * 0.92), y: h * 0.22, s: Math.round(s * 0.92), rot: 5 },
          { x: w * 0.04, y: h - s - 12, s, rot: 5 },
          { x: (w - s) * 0.5, y: h - s - 10, s, rot: -4 },
          { x: w * 0.96 - s, y: h - s - 12, s, rot: -6 }
        ];
      })()
    : [
        { x: w * 0.06, y: h * 0.08, s: 165, rot: -6 },
        { x: w * 0.22, y: h * 0.06, s: 150, rot: 4 },
        { x: w * 0.78 - 150, y: h * 0.06, s: 150, rot: -4 },
        { x: w * 0.94 - 165, y: h * 0.08, s: 165, rot: 6 },
        { x: w * 0.05, y: h * 0.44, s: 170, rot: 5 },
        { x: w * 0.95 - 170, y: h * 0.44, s: 170, rot: -5 },
        { x: w * 0.08, y: h * 0.92 - 165, s: 165, rot: -4 },
        { x: w * 0.92 - 165, y: h * 0.92 - 165, s: 165, rot: 5 }
      ];

  slots.forEach((slot, i) => {
    const x = Math.max(6, Math.min(w - slot.s - 6, slot.x));
    const y = Math.max(40, Math.min(h - slot.s - 8, slot.y));
    const img = new Image();
    img.alt = '';
    img.className = 'sticker-cat';
    img.src = gif(CFG.cats[(i + Number(P) * 3) % CFG.cats.length]);
    img.style.width = slot.s + 'px';
    img.style.left = x + 'px';
    img.style.top = y + 'px';
    img.style.setProperty('--rot', slot.rot + 'deg');
    img.style.animationDelay = (i * 0.25) + 's';
    deco.appendChild(img);
  });
}

if (deco) {
  placeManyCats();
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(placeManyCats, 200);
  });
}

document.querySelectorAll('img[data-cat]').forEach(img => {
  const key = img.dataset.cat;
  if (CFG[key]) img.src = gif(CFG[key]);
});

document.querySelectorAll('[data-text]').forEach(el => {
  const key = el.dataset.text;
  if (CFG.text[key]) el.textContent = CFG.text[key];
});

if (deco && +deco.dataset.hearts) {
  ambientHearts(+deco.dataset.hearts);
}
