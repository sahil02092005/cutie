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

/* Place Mochi cats responsively: top/bottom bands on phones, surrounding flanks on desktop */
function placeManyCats() {
  deco.innerHTML = '';
  const w = innerWidth;
  const h = innerHeight;
  const isMobile = w < 768;
  const placed = [];

  if (isMobile) {
    const size = Math.round(Math.min(104, Math.max(74, w * 0.22)));
    const slots = [
      { x: w * 0.05, y: 54 },
      { x: (w - size) * 0.5, y: 46 },
      { x: w * 0.95 - size, y: 58 },
      { x: w * 0.06, y: h - size - 14 },
      { x: (w - size) * 0.5, y: h - size - 10 },
      { x: w * 0.94 - size, y: h - size - 16 }
    ];
    slots.forEach((slot, i) => {
      const x = Math.max(6, Math.min(w - size - 6, slot.x + rand(-6, 6)));
      const y = Math.max(42, Math.min(h - size - 8, slot.y + rand(-6, 6)));
      const img = new Image();
      img.alt = '';
      img.className = 'sticker-cat';
      img.src = gif(CFG.cats[(i + Number(P) * 3) % CFG.cats.length]);
      img.style.width = size + 'px';
      img.style.left = x + 'px';
      img.style.top = y + 'px';
      img.style.setProperty('--rot', rand(-7, 7).toFixed(1) + 'deg');
      img.style.animationDelay = (i * 0.25) + 's';
      deco.appendChild(img);
    });
    return;
  }

  const count = 8;
  for (let i = 0; i < count; i++) {
    const size = rand(150, 205);
    let x = 0, y = 0, ok = false;

    for (let t = 0; t < 60; t++) {
      const zone = (i + t) % 4;
      if (zone === 0) {
        x = rand(w * 0.06, Math.max(w * 0.08, w * 0.32 - size));
        y = rand(h * 0.10, Math.max(h * 0.12, h * 0.88 - size));
      } else if (zone === 1) {
        x = rand(Math.min(w * 0.92 - size, w * 0.68), Math.max(w * 0.69, w * 0.94 - size));
        y = rand(h * 0.10, Math.max(h * 0.12, h * 0.88 - size));
      } else if (zone === 2) {
        x = rand(w * 0.14, Math.max(w * 0.16, w * 0.86 - size));
        y = rand(46, Math.max(54, h * 0.26 - size));
      } else {
        x = rand(w * 0.14, Math.max(w * 0.16, w * 0.86 - size));
        y = rand(Math.min(h * 0.92 - size, h * 0.74), Math.max(h * 0.75, h * 0.94 - size));
      }

      x = Math.max(8, Math.min(w - size - 8, x));
      y = Math.max(44, Math.min(h - size - 8, y));

      const overlapsCenter =
        x + size > w * 0.30 && x < w * 0.70 &&
        y + size > h * 0.26 && y < h * 0.74;
      if (overlapsCenter) continue;

      const overlapsSibling = placed.some(p =>
        Math.hypot((p.x + p.s / 2) - (x + size / 2), (p.y + p.s / 2) - (y + size / 2)) < (p.s + size) * 0.52
      );
      if (!overlapsSibling) { ok = true; break; }
    }

    if (!ok) {
      x = i % 2 === 0 ? w * 0.04 : w * 0.96 - size;
      y = Math.max(48, Math.min(h - size - 12, (h / (count / 2 + 1)) * ((i >> 1) + 1) - size / 2));
    }
    placed.push({ x, y, s: size });

    const img = new Image();
    img.alt = '';
    img.className = 'sticker-cat';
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
