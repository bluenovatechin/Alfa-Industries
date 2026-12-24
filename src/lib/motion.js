import { useEffect } from 'react';

// Grids whose items come in one by one, left to right, row by row
const GRIDS = '.range-grid, .application-grid, .product-grid, .machine-enhanced-grid, .sector-grid, .check-grid, .credentials';
const REVEAL_MS = 1400;

/**
 * Page motion, run on every page change:
 * - each block of a section rises into view the first time it is scrolled to,
 *   grid items with a short stagger per column;
 * - photos show a soft pulse until they have loaded, then fade in.
 * All DOM reads happen before DOM writes to avoid forced synchronous reflows.
 */
export function useMotion(pageKey) {
  useEffect(() => {
    const root = document.getElementById('main');
    if (!root) return undefined;
    const timers = [];

    // 1. READ PASS: inspect image readiness and grid column counts before mutating DOM
    const pendingImages = [];
    root.querySelectorAll('img').forEach((img) => {
      if (img.closest('.hero') || img.getAttribute('fetchpriority') === 'high' || (img.complete && img.naturalWidth)) return;
      pendingImages.push(img);
    });

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canReveal = !reduce && 'IntersectionObserver' in window;
    const targets = new Map();

    if (canReveal) {
      const gridCols = new Map();
      root.querySelectorAll(GRIDS).forEach((grid) => {
        const cols = Math.max(1, getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length);
        gridCols.set(grid, cols);
      });

      const addGrid = (grid) => {
        const cols = gridCols.get(grid) || 1;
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
    }

    // 2. WRITE PASS: attach loading classes and reveal attributes without triggering reflow
    pendingImages.forEach((img) => {
      img.classList.add('img-wait');
      const done = () => {
        img.classList.remove('img-wait');
        img.classList.add('img-in');
      };
      img.addEventListener('load', done, { once: true });
      timers.push(setTimeout(() => img.classList.remove('img-wait'), 10000));
    });

    if (!canReveal) return () => timers.forEach(clearTimeout);
    document.documentElement.classList.add('motion');

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          io.unobserve(el);
          el.classList.add('is-in');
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
