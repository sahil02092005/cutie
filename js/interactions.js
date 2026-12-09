/* ==========================================================================
   PAGE-SPECIFIC INTERACTIONS (Pages 1, 5, 6)
   ========================================================================== */
(() => {
  /* Page 1: Playful dodging "No" button & growing "Yes" button */
  if (P === '1') {
    const yes = $('#yes');
    const no = $('#no');
    let tries = 0;
    let last = 0;

    const dodge = () => {
      const now = Date.now();
      if (now - last < 160) return;
      last = now;
      tries++;

      if (!no.classList.contains('run')) {
        const r = no.getBoundingClientRect();
        no.style.left = r.left + 'px';
        no.style.top = r.top + 'px';
        no.classList.add('run');
        no.getBoundingClientRect();
      }

      const maxX = Math.max(8, innerWidth - no.offsetWidth - 8);
      const maxY = Math.max(8, innerHeight - no.offsetHeight - 8);
      no.style.left = rand(8, maxX) + 'px';
      no.style.top = rand(8, maxY) + 'px';

      const maxScale = Math.min(3.2, (innerWidth * 0.88) / Math.max(1, yes.offsetWidth));
      yes.style.setProperty('--s', Math.min(1 + tries * 0.28, maxScale));
    };

    document.addEventListener('pointermove', e => {
      const r = no.getBoundingClientRect();
      const dist = Math.hypot(
        e.clientX - (r.left + r.width / 2),
        e.clientY - (r.top + r.height / 2)
      );
      if (dist < Math.max(r.width, 105)) dodge();
    });

    no.addEventListener('pointerdown', e => {
      e.preventDefault();
      dodge();
    });

    no.addEventListener('click', e => {
      e.preventDefault();
      dodge();
    });

    yes.addEventListener('click', () => {
      const overlay = document.createElement('div');
      overlay.className = 'celebrate';
      overlay.innerHTML =
        '<img class="hero big" alt="Happy Mochi cat" src="' + gif(CFG.happy) + '">' +
        '<h1 class="script">Yay! I knew you loved me 💖</h1>' +
        '<p class="mb-0">Come see what I made for you...</p>';
      document.body.appendChild(overlay);
      burst(overlay, 40, ['💖', '💕', '💗', '🌸']);
      setTimeout(() => burst(overlay, 35, ['💖', '✨', '💕']), 400);
      setTimeout(() => go('pages/page2.html'), 1750);
    });
  }

  /* Page 5: Interactive love-letter envelope with typing reveal */
  if (P === '5') {
    const env = $('#env');
    const card = $('#letterCard');
    const txt = $('#letterText');
    const next = $('#next');

    const openEnvelope = () => {
      if (env.classList.contains('open')) return;
      env.classList.add('open');
      $('#hint').classList.add('hidden');
      burst(env, 16, ['💗', '💕', '💌']);

      setTimeout(() => {
        env.classList.add('hidden');
        card.classList.remove('hidden');
        const msg = CFG.text.letter;
        let i = 0;
        const timer = setInterval(() => {
          txt.textContent = msg.slice(0, ++i);
          if (i >= msg.length) {
            clearInterval(timer);
            next.classList.remove('hidden');
          }
        }, reduce ? 1 : 12);
      }, 1300);
    };

    env.addEventListener('click', openEnvelope);
    env.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openEnvelope();
      }
    });
  }

  /* Page 6: Kiss request interaction + background song */
  if (P === '6') {
    const btn = $('#kiss');
    const cat = $('#cat');
    const audio6 = $('#audio6');
    const nextBtn = $('#next');

    if (audio6 && CFG.song6) {
      audio6.src = encodeURI(BASE + CFG.song6);
      audio6.autoplay = true;
      audio6.loop = true;

      const tryAutoPlay6 = () => {
        const p = audio6.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {
            const resume = () => {
              audio6.play().catch(() => {});
              document.removeEventListener('pointerdown', resume);
            };
            document.addEventListener('pointerdown', resume, { once: true });
          });
        }
      };

      audio6.addEventListener('canplay', tryAutoPlay6, { once: true });
      tryAutoPlay6();

      const stopAudio6 = () => {
        audio6.pause();
        audio6.currentTime = 0;
      };
      if (nextBtn) nextBtn.addEventListener('click', stopAudio6);
      window.addEventListener('pagehide', stopAudio6);
    }

    btn.addEventListener('click', () => {
      cat.src = gif(CFG.kiss);
      btn.classList.add('hidden');
      $('#ask').classList.add('hidden');
      $('#reply').classList.remove('hidden');
      nextBtn.classList.remove('hidden');
      burst(cat, 36, ['💋', '💖', '💕', '😘']);
      setTimeout(() => burst(cat, 24, ['💋', '💗', '✨']), 450);
      ambientHearts(550);
    });
  }
})();
