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

export function fitFocus(img) {
  const focus = img.dataset.focus;
  if (!focus || !img.naturalWidth) return;
  const [fx, fy] = focus.split(' ').map((v) => parseFloat(v) / 100);
  const w = img.clientWidth;
  const h = img.clientHeight;
  if (!w || !h) return;
  // object-fit: cover. naturalWidth may be density-scaled by srcset; only the ratio matters.
  const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const iw = img.naturalWidth * scale;
  const ih = img.naturalHeight * scale;
  const x = Math.min(0, Math.max(w - iw, w / 2 - fx * iw));
  const y = Math.min(0, Math.max(h - ih, h / 2 - fy * ih));
  const px = x + fx * iw; // where the product now sits in the frame
  const py = y + fy * ih;

  // When the photo is barely wider (or taller) than its frame, shifting alone cannot
  // bring the product to the middle. Zoom in a little around the product, just enough.
  const need = (p, lead, size, frame) => {
    const trail = lead + size - p; // photo left of / right of the product
    const before = p - lead;
    return Math.max(1, before ? (frame / 2) / before : 1, trail ? (frame / 2) / trail : 1);
  };
  // Only left/right counts: a product a little high or low still reads as centred.
  const zx = need(px, x, iw, w);
  const z = zx < 1.03 ? 1 : Math.min(MAX_ZOOM, zx);
  const place = (p, lead, size, frame) => {
    const lo = frame - z * (lead + size - p); // keep the far edge covered
    const hi = z * (p - lead); // keep the near edge covered
    return Math.min(hi, Math.max(lo, frame / 2));
  };
  const tx = z > 1 ? place(px, x, iw, w) - px : 0;
  const ty = z > 1 ? place(py, y, ih, h) - py : 0;

  img.style.objectPosition = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
  img.style.transformOrigin = `${px.toFixed(1)}px ${py.toFixed(1)}px`;
  img.style.scale = z > 1 ? z.toFixed(3) : '';
  img.style.translate = z > 1 ? `${tx.toFixed(1)}px ${ty.toFixed(1)}px` : '';
}

/** Keep every `img[data-focus]` on the page centred: when it loads, when its frame
 *  resizes, and for images that mount later (the hero adds its slides after page load) */
export function useFocusFit() {
  useEffect(() => {
    if (typeof ResizeObserver === 'undefined') return undefined;
    const seen = new Set();
    const ro = new ResizeObserver((entries) => entries.forEach((e) => fitFocus(e.target)));
    const onLoad = (e) => fitFocus(e.target);
    const scan = () => {
      document.querySelectorAll('img[data-focus]').forEach((img) => {
        if (seen.has(img)) return;
        seen.add(img);
        ro.observe(img);
        img.addEventListener('load', onLoad);
        if (img.complete) fitFocus(img);
      });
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
