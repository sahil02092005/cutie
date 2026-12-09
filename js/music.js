/* ==========================================================================
   BACKGROUND MUSIC (PAGE 7)
   Automatically plays the song on Page 7 without a visible player card.
   ========================================================================== */
(() => {
  if (P !== '7') return;

  const audio = $('#audio');
  if (!audio) return;

  audio.src = encodeURI(BASE + CFG.song);
  audio.autoplay = true;
  audio.loop = true;

  const tryAutoPlay = () => {
    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        const resume = () => {
          audio.play().catch(() => {});
          document.removeEventListener('pointerdown', resume);
        };
        document.addEventListener('pointerdown', resume, { once: true });
      });
    }
  };

  audio.addEventListener('canplay', tryAutoPlay, { once: true });
  tryAutoPlay();
})();
