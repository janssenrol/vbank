"use strict";
(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 },
      );
      document
        .querySelectorAll(".reveal")
        .forEach((el) => observer.observe(el));
      document.querySelectorAll(".main-nav a").forEach((link) =>
        link.addEventListener("click", () => {
          const toggle = document.getElementById("nav-toggle");
          if (toggle) toggle.checked = false;
        }),
      );
})();

(() => {
      (() => {
        function initVbankHeroCarousel() {
          const hero = document.getElementById('home');
          if (!hero) return;

          const copySlides = Array.from(hero.querySelectorAll('[data-hero-slides] [data-slide]'));
          const visualPanels = Array.from(hero.querySelectorAll('.hero-visual [data-visual]'));
          const dots = Array.from(hero.querySelectorAll('[data-go-slide]'));

          if (!copySlides.length || copySlides.length !== visualPanels.length) {
            console.error('Vbank slideshow setup error:', {
              textSlides: copySlides.length,
              imageSlides: visualPanels.length
            });
            return;
          }

          let activeIndex = 0;
          let timer = null;
          const delay = 3000;

          function showSlide(index) {
            activeIndex = (index + copySlides.length) % copySlides.length;

            copySlides.forEach((slide, i) => {
              const active = i === activeIndex;
              slide.classList.toggle('is-active', active);
              slide.setAttribute('aria-hidden', active ? 'false' : 'true');
            });

            visualPanels.forEach((panel, i) => {
              const active = i === activeIndex;
              panel.classList.toggle('is-active', active);
              panel.setAttribute('aria-hidden', active ? 'false' : 'true');
            });

            dots.forEach((dot, i) => {
              const active = i === activeIndex;
              dot.classList.toggle('active', active);
              dot.setAttribute('aria-current', active ? 'true' : 'false');
            });
          }

          function stopTimer() {
            if (timer !== null) {
              window.clearInterval(timer);
              timer = null;
            }
          }

          function startTimer() {
            stopTimer();
            timer = window.setInterval(() => {
              showSlide(activeIndex + 1);
            }, delay);
          }

          dots.forEach((dot, i) => {
            dot.addEventListener('click', () => {
              showSlide(i);
              startTimer();
            });
          });

          // Do not pause on hover or keyboard focus: this was causing the
          // slideshow to appear stuck whenever the pointer rested on the hero.
          document.addEventListener('visibilitychange', () => {
            if (document.hidden) stopTimer();
            else startTimer();
          });

          showSlide(0);
          startTimer();
        }

        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', initVbankHeroCarousel, { once: true });
        } else {
          initVbankHeroCarousel();
        }
      })();
})();

(() => {
      (() => {
        const toggle = document.querySelector('[data-chat-toggle]');
        const panel = document.getElementById('vbank-chat-panel');
        const closeButtons = document.querySelectorAll('[data-chat-close]');
        if (!toggle || !panel) return;
        const setOpen = (open) => {
          panel.hidden = !open;
          toggle.setAttribute('aria-expanded', String(open));
          toggle.setAttribute('aria-label', open ? 'Close Vbank chat' : 'Open Vbank chat');
          if (open) panel.querySelector('[data-chat-close]')?.focus();
        };
        toggle.addEventListener('click', () => setOpen(panel.hidden));
        closeButtons.forEach((button) => button.addEventListener('click', () => setOpen(false)));
        document.addEventListener('keydown', (event) => {
          if (event.key === 'Escape' && !panel.hidden) {
            setOpen(false);
            toggle.focus();
          }
        });
      })();
})();

(() => {
      (() => {
        const modal = document.getElementById('news-modal');
        const body = document.getElementById('news-modal-body');
        const tpl = document.getElementById('news-content');
        if (!modal || !body || !tpl) return;
        const panel = modal.querySelector('.news-modal-panel');
        let lastFocus = null;
        function open(key) {
          lastFocus = document.activeElement;
          body.innerHTML = '';
          const items = Array.from(tpl.content.querySelectorAll('article'));
          if (key === 'all') {
            const h = document.createElement('h3');
            h.className = 'news-modal-heading';
            h.id = 'news-modal-title';
            h.textContent = 'All news & advisories';
            body.appendChild(h);
            items.forEach((a) => body.appendChild(a.cloneNode(true)));
          } else {
            const a = items.find((x) => x.dataset.news === key);
            if (!a) return;
            const c = a.cloneNode(true);
            c.querySelector('h3').id = 'news-modal-title';
            body.appendChild(c);
          }
          modal.hidden = false;
          document.body.classList.add('news-open');
          panel.scrollTop = 0;
          panel.focus();
        }
        function close() {
          modal.hidden = true;
          document.body.classList.remove('news-open');
          if (lastFocus && lastFocus.focus) lastFocus.focus();
        }
        document.querySelectorAll('[data-news-open]').forEach((el) =>
          el.addEventListener('click', () => open(el.dataset.newsOpen)));
        modal.querySelectorAll('[data-news-close]').forEach((el) =>
          el.addEventListener('click', close));
        document.addEventListener('keydown', (e) => {
          if (e.key === 'Escape' && !modal.hidden) close();
        });
      })();
})();
