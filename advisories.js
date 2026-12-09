"use strict";
    (() => {
      const chips = document.querySelectorAll('.adv-chip');
      const cards = document.querySelectorAll('.adv-card');
      const empty = document.getElementById('adv-empty');
      chips.forEach((chip) => chip.addEventListener('click', () => {
        chips.forEach((c) => c.classList.toggle('is-active', c === chip));
        const f = chip.dataset.filter; let shown = 0;
        cards.forEach((card) => {
          const show = f === 'all' || card.dataset.type === f;
          card.hidden = !show; if (show) shown++;
        });
        empty.hidden = shown !== 0;
      }));
    })();
