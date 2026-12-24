import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  ArrowRight, Search, Download, ShieldCheck, Layers, Factory, Gem,
  ChevronLeft, ChevronRight, Pause, Play
} from 'lucide-react';
import { href, navigate } from '../lib/router';
import { useFocusFit } from '../lib/focusFit';
import {
  COPY, APPLICATIONS, HERO_IMAGES, FEATURED_CODES, PROCESS, MACHINES,
  getCategories, getProduct, productImage,
  onImageError, asset, photoSrcSet, TOTAL_PRODUCTS, TOTAL_CATEGORIES, getCatalogues, BROCHURE
} from '../data/catalog';
import ProductCard from '../components/ProductCard';
import CtaBand from '../components/CtaBand';

const SLIDE_MS = 6500;

export default function HomePage({ openProduct, isInEnquiry, toggleEnquiry }) {
  const categories = getCategories();
  useFocusFit();
  const categoryById = Object.fromEntries(categories.map((c) => [c.id, c]));
  const featured = FEATURED_CODES.map(getProduct).filter(Boolean);
  const catalogues = getCatalogues();
  const [query, setQuery] = useState('');

  // Hero slide state synchronized across background, copy, spotlight card and tabs
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [liveMsg, setLiveMsg] = useState('');
  // Only the first slide loads with the page; each upcoming slide prefetches after load finishes
  const [slidesReady, setSlidesReady] = useState(false);
  const [mountedSlides, setMountedSlides] = useState(() => new Set([0]));

  useEffect(() => {
    let timer;
    const ready = () => { timer = setTimeout(() => setSlidesReady(true), 1200); };
    if (document.readyState === 'complete') ready();
    else window.addEventListener('load', ready, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('load', ready);
    };
  }, []);

  useEffect(() => {
    const nextIdx = (slideIndex + 1) % HERO_IMAGES.length;
    setMountedSlides((prev) => {
      if (prev.has(slideIndex) && (!slidesReady || prev.has(nextIdx))) return prev;
      const next = new Set(prev);
      next.add(slideIndex);
      if (slidesReady) next.add(nextIdx);
      return next;
    });
  }, [slideIndex, slidesReady]);

  const announceSlide = useCallback((idx) => {
    const s = HERO_IMAGES[idx];
    setLiveMsg(`Slide ${idx + 1} of ${HERO_IMAGES.length}: ${s.tab}, ${s.title}`);
  }, []);

  const goToSlide = useCallback((idx, announce = true) => {
    const next = (idx + HERO_IMAGES.length) % HERO_IMAGES.length;
    setSlideIndex(next);
    if (announce) announceSlide(next);
  }, [announceSlide]);

  const nextSlide = useCallback(() => {
    setSlideIndex((i) => (i + 1) % HERO_IMAGES.length);
  }, []);

  const [prefersReduced, setPrefersReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    setPrefersReduced(mq.matches);
    const onChange = (e) => setPrefersReduced(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const autoPlaying = !isPaused && !isHovered && !prefersReduced && slidesReady;

  useEffect(() => {
    if (!autoPlaying) return;
    const t = setTimeout(nextSlide, SLIDE_MS);
    return () => clearTimeout(t);
  }, [slideIndex, autoPlaying, nextSlide]);

  const submitSearch = (e) => {
    e.preventDefault();
    navigate('/products', { q: query.trim() });
  };

  const onTabKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToSlide(slideIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToSlide(slideIndex - 1);
    }
  };

  const currentHero = HERO_IMAGES[slideIndex];
  const count = (n) => String(n).padStart(2, '0');

  // The four company facts: inside the hero on wide screens, just below it on phones and tablets
  const facts = (className) => (
    <ul className={className}>
            <li>
              <ShieldCheck size={20} className="cred-icon" />
              <div><strong>ISO 9001:2015</strong><span>Quality standards</span></div>
            </li>
            <li>
              <Gem size={20} className="cred-icon" />
              <div><strong>AISI 316 / 304</strong><span>Corrosion-resistant stainless steel</span></div>
            </li>
            <li>
              <Layers size={20} className="cred-icon" />
              <div><strong>{TOTAL_PRODUCTS} products</strong><span>Across {TOTAL_CATEGORIES} hardware ranges</span></div>
            </li>
            <li>
              <Factory size={20} className="cred-icon" />
              <div><strong>100% in-house</strong><span>Machining to finishing under one roof</span></div>
            </li>
    </ul>
  );

  // Phones and portrait tablets: the photo fills whatever height the text leaves free
  const heroRef = useRef(null);
  useEffect(() => {
    const hero = heroRef.current;
    const slides = hero?.querySelector('.hero-slides');
    if (!hero || !slides || typeof ResizeObserver === 'undefined') return;
    const fit = () => {
      const top = slides.getBoundingClientRect().top - hero.getBoundingClientRect().top;
      hero.style.setProperty('--band', `${Math.round(top + 56)}px`);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(hero);
    ro.observe(slides);
    return () => ro.disconnect();
  }, []);
  // Small copy of a slide photo, used blurred behind the text on phones
  const smallPhoto = (src) => (src.includes('factory') ? 'assets/images/factory-1024.webp' : src.replace('.webp', '-640.webp'));

  // Swipe between slides on touch screens
  const touchX = useRef(null);
  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 48) goToSlide(slideIndex + (dx < 0 ? 1 : -1));
  };

  // Hold the slide while someone is using the search box or a button inside the hero
  const onFocusIn = () => setIsHovered(true);
  const onFocusOut = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setIsHovered(false);
  };

  return (
    <>
      <section
        ref={heroRef}
        className={`hero ${currentHero.brand ? 'hero-brand-active' : ''}`}
        aria-roledescription="carousel"
        aria-label="HART by Alfa Hardware Industries"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={onFocusIn}
        onBlur={onFocusOut}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* Full-bleed photos: they crossfade with a slow zoom */}
        <div className="hero-bg-slider" aria-hidden="true">
          {HERO_IMAGES.map((img, i) => (i === 0 || i === slideIndex || mountedSlides.has(i)) && (
            <div
              key={img.src}
              className={`hero-bg-slide-item ${img.brand ? 'hero-brand-slide' : ''} ${i === slideIndex ? 'active' : ''}`}
              data-range={img.categoryId}
              style={img.focus ? { '--focus': img.focus } : undefined}
            >
              {/* Blurred backdrop for product slides only; the plant photo already fills the frame */}
              {!img.brand && (
                <img src={asset(smallPhoto(img.src))} alt="" className="hero-bg-backdrop" width="640" height="360" loading="lazy" decoding="async" fetchpriority="low" />
              )}
              <img
                src={asset(img.src)}
                srcSet={photoSrcSet(img.src)}
                sizes="100vw"
                alt=""
                className="hero-bg-full-img"
                data-focus={img.focus}
                width={img.width}
                height={img.height}
                decoding={i === 0 ? 'sync' : 'async'}
                fetchpriority={i === 0 ? 'high' : 'low'}
              />
            </div>
          ))}
          <div className="hero-bg-overlay" />
          {/* Small maker's mark in the photo corner; the plant photo already shows the logo */}
          <span className={`hero-watermark ${currentHero.brand ? 'is-hidden' : ''}`}>
            <img src={asset('assets/images/alfa-logo-on-dark.svg')} alt="" width="1980" height="632" loading="lazy" decoding="async" />
          </span>
        </div>

        <p className="sr-only" role="status" aria-live="polite">{liveMsg}</p>

        {/* All slide texts share one place, so the hero never changes height */}
        <div className="container hero-stage">
          <div className="hero-slides">
            {HERO_IMAGES.map((s, i) => {
              const active = i === slideIndex;
              const Title = active ? 'h1' : 'p';
              const range = s.categoryId ? categoryById[s.categoryId] : null;
              return (
                <div
                  key={s.src}
                  className={`hero-slide ${active ? 'active' : ''} ${s.intro ? 'is-intro' : ''} ${s.brand ? 'is-brand' : ''}`}
                  data-range={s.categoryId}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${HERO_IMAGES.length}: ${s.tab}`}
                  aria-hidden={!active}
                  inert={active ? undefined : ''}
                >
                  <div className="hero-kicker">
                    <span className="hero-kicker-dot" />
                    {s.kicker}
                    {range && <span className="hero-kicker-count">{range.productCount} products</span>}
                  </div>
                  <Title className="hero-title">{s.title}</Title>
                  <p className="hero-lead">{s.lead.replace('{count}', TOTAL_PRODUCTS)}</p>

                  {s.intro ? (
                    <>
                      <form className="hero-search" onSubmit={submitSearch} role="search">
                        <Search size={18} aria-hidden="true" />
                        <label htmlFor="hero-q" className="sr-only">Search products</label>
                        <input
                          id="hero-q"
                          type="search"
                          placeholder="Search by item code or product, e.g. ASF-01, patch lock"
                          value={query}
                          onChange={(e) => setQuery(e.target.value)}
                        />
                        <button type="submit" className="btn btn-brand">Search</button>
                      </form>
                      <div className="hero-actions">
                        <a href={href(s.ctaHref)} className="btn btn-light btn-lg">
                          {s.ctaLabel} <ArrowRight size={17} />
                        </a>
                        {s.moreHref && (
                          <a href={href(s.moreHref)} className="btn btn-ghost-light btn-lg hero-more">
                            {s.moreLabel}
                          </a>
                        )}
                      </div>
                    </>
                  ) : (
                    <div className="hero-actions">
                      <a href={href(s.ctaHref || '/products/' + s.categoryId)} className="btn btn-light btn-lg">
                        {s.ctaLabel || `View ${range?.productCount ?? ''} ${s.tab.toLowerCase()}`} <ArrowRight size={17} />
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Slide bar: one thin line per slide */}
        <div className="container hero-foot">
          <div className="hero-nav">
            <div className="hero-progress" role="group" aria-label="Choose a slide" onKeyDown={onTabKeyDown}>
              {HERO_IMAGES.map((s, i) => {
                const active = i === slideIndex;
                return (
                  <button
                    key={s.src}
                    type="button"
                    className={`hero-seg ${active ? 'active' : ''} ${i < slideIndex ? 'done' : ''}`}
                    data-range={s.categoryId}
                    aria-current={active ? 'true' : undefined}
                    aria-label={`Slide ${i + 1}: ${s.tab}`}
                    title={s.tab}
                    onClick={() => goToSlide(i)}
                  >
                    <span className="hero-seg-track">
                      <span
                        key={active && autoPlaying ? `run-${slideIndex}` : 'still'}
                        className={`hero-seg-fill ${active && autoPlaying ? 'running' : ''}`}
                        style={active && autoPlaying ? { animationDuration: `${SLIDE_MS}ms` } : undefined}
                      />
                    </span>
                    <span className="hero-seg-label">{s.tab}</span>
                  </button>
                );
              })}
            </div>

            <div className="hero-nav-side">
              <span className="hero-count" aria-hidden="true">
                <strong>{count(slideIndex + 1)}</strong> / {count(HERO_IMAGES.length)}
              </span>
              <button type="button" className="hero-ctrl" onClick={() => goToSlide(slideIndex - 1)} aria-label="Previous slide">
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="hero-ctrl"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
              >
                {isPaused ? <Play size={15} /> : <Pause size={15} />}
              </button>
              <button type="button" className="hero-ctrl" onClick={() => goToSlide(slideIndex + 1)} aria-label="Next slide">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="hero-facts-in">{facts('credentials hero-credentials-glass')}</div>
        </div>
      </section>

      {/* Running line of facts, coloured like the brochure ranges */}
      <div className="spec-ribbon" aria-hidden="true">
        <div className="spec-ribbon-track">
          {[0, 1].map((copy) => (
            <span className="spec-ribbon-set" key={copy}>
              {categories.map((cat) => (
                <span className="spec-ribbon-item" data-range={cat.id} key={cat.id}>
                  <i />{cat.shortName}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <div className="hero-facts-strip">
        <div className="container">{facts('credentials hero-facts')}</div>
      </div>

      {/* Product ranges */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Product ranges</div>
              <h2 className="section-title">Hardware for every glass and door application</h2>
            </div>
            <a href={href('/products')} className="text-link text-link-lg">
              View all {TOTAL_PRODUCTS} products <ArrowRight size={16} />
            </a>
          </div>

          <div className="range-grid">
            {categories.map((cat) => (
              <a key={cat.id} href={href('/products/' + cat.id)} className="range-card">
                <span className="range-media">
                  {cat.cover && <img src={productImage(cat.cover, 'thumb')} alt={`HART ${cat.shortName} in stainless steel`} loading="lazy" decoding="async" width="450" height="311" onError={onImageError(cat.cover)} />}
                </span>
                <span className="range-body">
                  <span className="range-top">
                    <span className="range-name">{cat.shortName}</span>
                    <span className="range-count">{cat.productCount}</span>
                  </span>
                  <span className="range-desc">{cat.description}</span>
                  <span className="range-link">
                    View range <ArrowRight size={15} />
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="section section-tint">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Applications</div>
              <h2 className="section-title">Where HART hardware is specified</h2>
              <p className="section-lead">
                Used in commercial, industrial, domestic and international projects by architects, glazing contractors and fabricators.
              </p>
            </div>
          </div>

          <div className="application-grid">
            {APPLICATIONS.map((app) => (
              <a key={app.title} href={href('/products/' + app.categoryId)} className="application-card" style={{ '--focus': app.focus }}>
                <img src={asset(app.image)} data-focus={app.focus} srcSet={photoSrcSet(app.image)} sizes="(min-width: 1100px) 25vw, (min-width: 768px) 33vw, 50vw" alt={`HART ${app.title} for ${app.use.toLowerCase()}`} loading="lazy" decoding="async" width="972" height="462" />
                <span className="application-label">
                  <span className="application-text">
                    <span className="application-name">{app.title}</span>
                    <span className="application-use">{app.use}</span>
                  </span>
                  <ArrowRight size={16} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Featured products</div>
              <h2 className="section-title">Selected from the HART catalogue</h2>
            </div>
            <a href={href('/products')} className="text-link text-link-lg">
              Browse the full catalogue <ArrowRight size={16} />
            </a>
          </div>

          <div className="product-grid">
            {featured.map((p) => (
              <ProductCard
                key={p.code}
                product={p}
                onOpen={openProduct}
                inEnquiry={isInEnquiry(p.code)}
                onToggleEnquiry={toggleEnquiry}
                showCategory
              />
            ))}
          </div>
        </div>
      </section>

      {/* Manufacturing */}
      <section className="section section-dark">
        <div className="container">
          <div className="manufacturing">
            <div>
              <div className="eyebrow eyebrow-light">Manufacturing</div>
              <h2 className="section-title">Made under one roof, from raw stock to finished fitting</h2>
              <p className="section-lead">{COPY.infrastructure}</p>
              <a href={href('/company')} className="btn btn-ghost-light">
                About our infrastructure <ArrowRight size={16} />
              </a>
            </div>
            <div className="machine-list">
              <div className="machine-list-head">
                <span>In-house machinery</span>
                <span>{MACHINES.length} processes</span>
              </div>
              <ul>
                {MACHINES.map((m) => (
                  <li key={m.name}>{m.name}</li>
                ))}
              </ul>
            </div>
          </div>

          <ol className="process">
            {PROCESS.map((step, i) => (
              <li key={step.title}>
                <span className="process-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Principles */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Why Alfa Hardware Industries</div>
              <h2 className="section-title">Quality, service and continuous development</h2>
            </div>
            <a href={href('/quality')} className="text-link text-link-lg">
              Our quality approach <ArrowRight size={16} />
            </a>
          </div>
          <div className="pillars">
            <div className="pillar">
              <h3>Quality</h3>
              <p>Raw material from reliable vendors, tested on physical and chemical parameters, and manufactured to ISO 9001:2015 standards.</p>
            </div>
            <div className="pillar">
              <h3>Mission</h3>
              <p>{COPY.mission}</p>
            </div>
            <div className="pillar">
              <h3>Methodology</h3>
              <p>{COPY.methodology}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Catalogue strip */}
      <section className="section section-tint section-tight">
        <div className="container catalogue-strip">
          <div>
            <div className="eyebrow">Technical catalogues</div>
            <h2 className="section-title section-title-sm">Download PDF catalogues for {catalogues.length} ranges</h2>
            <a href={asset(BROCHURE.pdfLocalPath)} target="_blank" rel="noreferrer" className="btn btn-brand catalogue-main-link">
              <Download size={16} /> Download complete brochure
            </a>
            <p className="catalogue-detail">{BROCHURE.detail}</p>
          </div>
          <div>
            <h3 className="catalogue-choose">Or choose one range</h3>
            <div className="catalogue-chips">
              {catalogues.map((c) => (
                <a key={c.pdfLocalPath} href={asset(c.pdfLocalPath)} target="_blank" rel="noreferrer" className="catalogue-chip">
                  <Download size={14} /> {c.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
