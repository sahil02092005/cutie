/* ==========================================================================
   PHOTO PUZZLE (PAGE 3)
   Drag or tap two pieces to swap them. Tracks moves, placed count, and unlocks
   the Next button only when solved.
   ========================================================================== */
(() => {
  const board = $('#board');
  if (!board) return;

  const n = CFG.puzzleGrid;
  const total = n * n;
  const img = BASE + CFG.puzzle;
  const thumb = $('#thumb');
  const movesEl = $('#moves');
  const placedEl = $('#placed');

  if (thumb) thumb.src = img;

  let order = [...Array(total).keys()];
  let sel = null;
  let drag = null;
  let solved = false;
  let moves = 0;

  board.style.setProperty('--n', n);

  function updateStats() {
    const placed = order.filter((v, i) => v === i).length;
    if (movesEl) movesEl.textContent = 'Moves: ' + moves;
    if (placedEl) placedEl.textContent = 'Placed: ' + placed + '/' + total;
  }

  function shuffle() {
    do {
      for (let i = order.length - 1; i > 0; i--) {
        const j = (Math.random() * (i + 1)) | 0;
        [order[i], order[j]] = [order[j], order[i]];
      }
    } while (order.every((v, i) => v === i));
    moves = 0;
  }

  function render() {
    board.innerHTML = '';
    order.forEach((v, i) => {
      const d = document.createElement('div');
      d.className = 'piece' + (sel === i ? ' sel' : '');
      d.dataset.i = i;
      d.style.backgroundImage = 'url("' + img + '")';
      d.style.backgroundPosition =
        ((v % n) / (n - 1)) * 100 + '% ' + (((v / n) | 0) / (n - 1)) * 100 + '%';

      board.appendChild(d);
    });
    updateStats();
  }

  function swap(a, b) {
    [order[a], order[b]] = [order[b], order[a]];
    moves++;
    sel = null;
    render();
    check();
  }

  function check() {
    if (solved || !order.every((v, i) => v === i)) return;
    solved = true;
    board.classList.add('solved');
    $('#win').classList.remove('hidden');
    const nextBtn = $('#next');
    nextBtn.classList.remove('disabled');
    nextBtn.removeAttribute('aria-disabled');
    nextBtn.textContent = 'Next surprise →';
    burst(board, 50, ['💖', '🎉', '💕', '🌸']);
    setTimeout(() => burst(board, 40), 500);
  }

  board.addEventListener('pointerdown', e => {
    const p = e.target.closest('.piece');
    if (!p || solved) return;
    drag = { el: p, i: +p.dataset.i, x: e.clientX, y: e.clientY, moved: false };
    p.setPointerCapture(e.pointerId);
  });

  board.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) > 8) {
      drag.moved = true;
      drag.el.classList.add('drag');
    }
    if (drag.moved) {
      drag.el.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    }
  });

  board.addEventListener('pointerup', e => {
    if (!drag) return;
    const d = drag;
    drag = null;
    d.el.style.pointerEvents = 'none';
    const t = document.elementFromPoint(e.clientX, e.clientY);
    const target = t && t.closest('.piece');
    if (d.moved) {
      if (target && target !== d.el) return swap(d.i, +target.dataset.i);
      return render();
    }
    d.el.style.pointerEvents = '';
    if (sel === null) {
      sel = d.i;
      render();
    } else if (sel === d.i) {
      sel = null;
      render();
    } else {
      swap(sel, d.i);
    }
  });

  board.addEventListener('pointercancel', () => {
    drag = null;
    render();
  });

  $('#shuffle').addEventListener('click', () => {
    if (solved) return;
    sel = null;
    shuffle();
    render();
  });

  shuffle();
  render();
})();
