import { useLayoutEffect } from 'react';

// Grids whose items come in one by one, left to right, row by row
const GRIDS = '.range-grid, .application-grid, .product-grid, .machine-enhanced-grid, .sector-grid, .check-grid, .credentials';
const REVEAL_MS = 1400;

/**
 * Page motion, run on every page change:
 * - each block of a section rises into view the first time it is scrolled to,
 *   grid items with a short stagger per column;
 * - photos show a soft shimmer until they have loaded, then fade in.
 * Content is only hidden once JavaScript is running, and never for visitors
 * who ask their system for reduced motion.
 */
export function useMotion(pageKey) {
  useLayoutEffect(() => {
    const root = document.getElementById('main');
    if (!root) return undefined;
    const timers = [];

    // Photos: shimmer while loading, fade in when ready (hero has its own animation)
    root.querySelectorAll('img').forEach((img) => {
      if (img.closest('.hero') || (img.complete && img.naturalWidth)) return;
      img.classList.add('img-wait');
      const done = () => {
        img.classList.remove('img-wait');
        img.classList.add('img-in');
      };
      img.addEventListener('load', done, { once: true });
      timers.push(setTimeout(() => img.classList.remove('img-wait'), 10000));
    });

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return () => timers.forEach(clearTimeout);
    document.documentElement.classList.add('motion');

    // What rises: every block inside a section, or each item of a grid
    const targets = new Map();
    const addGrid = (grid) => {
      const cols = Math.max(1, getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length);
      [...grid.children].forEach((item, i) => targets.set(item, (i % cols) * 80));
    };
    root.querySelectorAll('section:not(.hero) > .container, .hero-facts-strip > .container').forEach((box) => {
      [...box.children].forEach((block) => {
        if (block.matches(GRIDS)) addGrid(block);
        else targets.set(block, 0);
      });
    });
    root.querySelectorAll(GRIDS).forEach((grid) => {
      if (![...grid.children].some((c) => targets.has(c))) {
        targets.delete(grid.closest('section > .container > *'));
        addGrid(grid);
      }
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          io.unobserve(el);
          el.classList.add('is-in');
          // Hand the element back to its own styles (hover effects etc.) once it has arrived
          timers.push(setTimeout(() => {
            el.removeAttribute('data-reveal');
            el.classList.remove('is-in');
            el.style.removeProperty('--reveal-delay');
          }, REVEAL_MS + (targets.get(el) || 0)));
        });
      },
      { rootMargin: '0px 0px -8% 0px' }
    );

    targets.forEach((delay, el) => {
      if (!el || el.closest('.hero')) return;
      el.setAttribute('data-reveal', '');
      if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`);
      io.observe(el);
    });

    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
      targets.forEach((_, el) => {
        el?.removeAttribute('data-reveal');
        el?.classList.remove('is-in');
      });
    };
  }, [pageKey]);
}
