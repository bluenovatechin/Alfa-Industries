import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Product pictures as a slider: swipe on touch screens, arrows and thumbnails elsewhere.
// images: [{ src, thumb, alt, label, note, fullSize, onError }]
export default function ProductGallery({ images }) {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const current = images[active];

  const goTo = (i) => {
    const track = trackRef.current;
    if (!track || i < 0 || i >= images.length) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({ left: i * track.clientWidth, behavior: reduced ? 'auto' : 'smooth' });
  };

  const onScroll = (e) => {
    const { scrollLeft, clientWidth } = e.currentTarget;
    if (clientWidth) setActive(Math.min(images.length - 1, Math.round(scrollLeft / clientWidth)));
  };

  // Inside the gallery the arrow keys change the picture; elsewhere they change the product
  const onKeyDown = (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    e.stopPropagation();
    goTo(active + (e.key === 'ArrowRight' ? 1 : -1));
  };

  return (
    <div className="gallery" role="group" aria-label="Product images" onKeyDown={onKeyDown}>
      <div className="gallery-stage">
        <div className="gallery-track" ref={trackRef} onScroll={onScroll}>
          {images.map((img, i) => (
            <div key={img.src} className="gallery-slide" aria-hidden={i !== active}>
              <img src={img.src} alt={img.alt} onError={img.onError} className={img.fullSize ? 'is-drawing' : undefined} width={img.width || 800} height={img.height || 553} decoding="async" />
            </div>
          ))}
        </div>
        <div className="gallery-nav">
          <button type="button" className="icon-btn icon-btn-sm" onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Previous image">
            <ChevronLeft size={16} />
          </button>
          <span className="gallery-count" aria-hidden="true">{active + 1} / {images.length}</span>
          <button type="button" className="icon-btn icon-btn-sm" onClick={() => goTo(active + 1)} disabled={active === images.length - 1} aria-label="Next image">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div className={`gallery-foot ${images.length > 3 ? 'gallery-foot-many' : ''}`}>
        <div className="gallery-thumbs">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              className={`gallery-thumb ${i === active ? 'active' : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Show ${img.label.toLowerCase()}`}
              aria-current={i === active}
            >
              <img src={img.thumb} alt="" className={img.fullSize ? 'is-drawing' : undefined} width="64" height="44" decoding="async" />
            </button>
          ))}
        </div>
        <p className="media-note" aria-live="polite">
          <span>
            {current.note}
            {current.fullSize && (
              <a href={current.src} target="_blank" rel="noreferrer" className="gallery-full">View full size</a>
            )}
          </span>
        </p>
      </div>
    </div>
  );
}
