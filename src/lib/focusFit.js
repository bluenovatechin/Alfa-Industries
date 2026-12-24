import { useEffect } from 'react';

/**
 * Centre a photo's product in its frame.
 *
 * CSS `object-position: 65% 50%` does not centre on the point at 65%: it lines up
 * the photo's 65% with the frame's 65%, so off-centre products end up off-centre
 * on narrow screens. Here the crop is computed from the frame size, the photo size
 * and `data-focus` ("x% y%", where the product sits in the photo), so that point
 * lands in the middle of the frame. The shift is limited so no empty edge appears.
 * The slow zoom is anchored on the same point.
 */
const MAX_ZOOM = 1.5;

function computeFocus(img, w, h) {
  const focus = img.dataset.focus;
  if (!focus || !img.naturalWidth || !w || !h) return null;
  const [fx, fy] = focus.split(' ').map((v) => parseFloat(v) / 100);
  // object-fit: cover. naturalWidth may be density-scaled by srcset; only the ratio matters.
  const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const iw = img.naturalWidth * scale;
  const ih = img.naturalHeight * scale;
  const x = Math.min(0, Math.max(w - iw, w / 2 - fx * iw));
  const y = Math.min(0, Math.max(h - ih, h / 2 - fy * ih));
  const px = x + fx * iw;
  const py = y + fy * ih;

  const need = (p, lead, size, frame) => {
    const trail = lead + size - p;
    const before = p - lead;
    return Math.max(1, before ? (frame / 2) / before : 1, trail ? (frame / 2) / trail : 1);
  };
  const zx = need(px, x, iw, w);
  const z = zx < 1.03 ? 1 : Math.min(MAX_ZOOM, zx);
  const place = (p, lead, size, frame) => {
    const lo = frame - z * (lead + size - p);
    const hi = z * (p - lead);
    return Math.min(hi, Math.max(lo, frame / 2));
  };
  const tx = z > 1 ? place(px, x, iw, w) - px : 0;
  const ty = z > 1 ? place(py, y, ih, h) - py : 0;

  return {
    img,
    objectPosition: `${x.toFixed(1)}px ${y.toFixed(1)}px`,
    transformOrigin: `${px.toFixed(1)}px ${py.toFixed(1)}px`,
    scale: z > 1 ? z.toFixed(3) : '',
    translate: z > 1 ? `${tx.toFixed(1)}px ${ty.toFixed(1)}px` : ''
  };
}

function applyFocus(plan) {
  if (!plan) return;
  const { img, objectPosition, transformOrigin, scale, translate } = plan;
  img.style.objectPosition = objectPosition;
  img.style.transformOrigin = transformOrigin;
  img.style.scale = scale;
  img.style.translate = translate;
}

export function fitFocus(img, w, h) {
  applyFocus(computeFocus(img, w ?? img.clientWidth, h ?? img.clientHeight));
}

/** Keep every `img[data-focus]` on the page centred: when it loads, when its frame
 *  resizes, and for images that mount later (the hero adds its slides after page load) */
export function useFocusFit() {
  useEffect(() => {
    if (typeof ResizeObserver === 'undefined') return undefined;
    const seen = new Set();
    const ro = new ResizeObserver((entries) => {
      // Batch reads from ResizeObserver contentRect before writing inline styles
      const plans = entries
        .map((e) => computeFocus(e.target, e.contentRect.width, e.contentRect.height))
        .filter(Boolean);
      plans.forEach(applyFocus);
    });
    const onLoad = (e) => fitFocus(e.target);
    const scan = () => {
      const ready = [];
      document.querySelectorAll('img[data-focus]').forEach((img) => {
        if (seen.has(img)) return;
        seen.add(img);
        ro.observe(img);
        img.addEventListener('load', onLoad);
        if (img.complete && img.naturalWidth) ready.push(img);
      });
      if (ready.length) {
        const plans = ready.map((img) => computeFocus(img, img.clientWidth, img.clientHeight)).filter(Boolean);
        plans.forEach(applyFocus);
      }
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      ro.disconnect();
      seen.forEach((img) => img.removeEventListener('load', onLoad));
    };
  }, []);
}
