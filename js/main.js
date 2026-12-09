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

/* Place as many Mochi cats as possible around the outer edges without overlapping center content */
function placeManyCats() {
  const w = innerWidth;
  const h = innerHeight;
  const isMobile = w < 768;
  const count = isMobile ? 5 : 8;
  const stage = $('.stage');
  const safe = stage ? stage.getBoundingClientRect() : null;
  const placed = [];

  for (let i = 0; i < count; i++) {
    const size = rand(isMobile ? 105 : 160, isMobile ? 140 : 220);
    let x = 0, y = 0, ok = false;

    for (let t = 0; t < 60; t++) {
      // Place Mochi cats comfortably around the content (not pushed to far edges)
      const zone = (i + t) % 4;
      if (zone === 0) {
        x = rand(w * 0.07, Math.max(w * 0.09, w * 0.33 - size));
        y = rand(h * 0.12, Math.max(h * 0.14, h * 0.86 - size));
      } else if (zone === 1) {
        x = rand(Math.min(w * 0.91 - size, w * 0.67), Math.max(w * 0.68, w * 0.93 - size));
        y = rand(h * 0.12, Math.max(h * 0.14, h * 0.86 - size));
      } else if (zone === 2) {
        x = rand(w * 0.14, Math.max(w * 0.16, w * 0.86 - size));
        y = rand(h * 0.07, Math.max(h * 0.09, h * 0.28 - size));
      } else {
        x = rand(w * 0.14, Math.max(w * 0.16, w * 0.86 - size));
        y = rand(Math.min(h * 0.91 - size, h * 0.72), Math.max(h * 0.74, h * 0.93 - size));
      }

      const overlapsCenter =
        x + size > w * 0.30 && x < w * 0.70 &&
        y + size > h * 0.26 && y < h * 0.74;
      if (overlapsCenter) continue;

      const overlapsSibling = placed.some(p =>
        Math.hypot((p.x + p.s / 2) - (x + size / 2), (p.y + p.s / 2) - (y + size / 2)) < (p.s + size) * 0.55
      );
      if (!overlapsSibling) { ok = true; break; }
    }

    if (!ok) continue;
    placed.push({ x, y, s: size });

    const img = new Image();
    img.alt = '';
    img.className = 'sticker-cat';
    img.loading = 'lazy';
    img.src = gif(CFG.cats[(i + Number(P) * 3) % CFG.cats.length]);
    img.style.width = size + 'px';
    img.style.left = x + 'px';
    img.style.top = y + 'px';
    img.style.setProperty('--rot', rand(-8, 8).toFixed(1) + 'deg');
    img.style.animationDelay = (i * 0.25) + 's';
    deco.appendChild(img);
  }
}

if (deco) {
  placeManyCats();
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
