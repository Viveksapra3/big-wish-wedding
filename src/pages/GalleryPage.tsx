import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { images, galleryCategories } from '../config/assets';
import FinalCTA from '../components/FinalCTA';

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === 'All'
      ? images.gallery
      : images.gallery.filter((img) => img.category === activeCategory);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setLightboxIndex(null);
  };

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight')
        setLightboxIndex((i) => (i !== null ? (i + 1) % filtered.length : null));
      if (e.key === 'ArrowLeft')
        setLightboxIndex((i) =>
          i !== null ? (i - 1 + filtered.length) % filtered.length : null
        );
    },
    [lightboxIndex, filtered.length]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [lightboxIndex]);

  return (
    <div style={{ background: '#F8F1E5' }}>
      {/* Header Banner */}
      <section className="pt-14 pb-12 sm:pt-18 sm:pb-14" style={{ background: '#F0E5D5' }}>
        <div className="container-site">
          <div className="section-label">
            <span className="section-label-line" />
            <span className="section-label-text">Royal Archive</span>
          </div>
          <h1 className="section-heading mb-4">
            Every Frame Holds{' '}
            <em className="font-accent italic" style={{ color: '#6B1835' }}>
              a Royal Feeling.
            </em>
          </h1>
          <p className="text-sm sm:text-base font-light max-w-xl mb-8" style={{ color: '#30201B' }}>
            Explore photos from baby showers, brand shoots, bridal portraits, candid moments, celebrations, Haldi, pre-wedding sessions, and weddings.
          </p>

          <div className="filter-scroll" role="tablist" aria-label="Gallery categories">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => handleCategoryChange(cat)}
                className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="py-12 sm:py-16" style={{ background: '#F8F1E5' }}>
        <div className="container-site">
          <div className="gallery-grid" role="list">
            {filtered.map((img, i) => (
              <div
                key={`${activeCategory}-${img.src}-${i}`}
                className="gallery-item group border p-1.5"
                style={{ background: '#F0E5D5', borderColor: '#DCC8AC' }}
                role="listitem"
                onClick={() => setLightboxIndex(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxIndex(i);
                  }
                }}
                tabIndex={0}
                aria-label={`View ${img.alt}`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-auto object-cover transition-transform duration-600 ease-out group-hover:scale-[1.03]"
                    loading="lazy"
                    decoding="async"
                  />
                  <div
                    className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(48,32,27,0.88) 0%, rgba(69,19,39,0.2) 55%, transparent 100%)',
                    }}
                  >
                    <span className="text-[11px] tracking-[0.22em] uppercase" style={{ color: '#C6A15B' }}>
                      {img.category}
                    </span>
                    <p className="text-sm font-light mt-1" style={{ color: '#F8F1E5' }}>
                      {img.alt}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />

      {/* Lightbox Portal */}
      {lightboxIndex !== null &&
        filtered[lightboxIndex] &&
        createPortal(
          <div
            className="lightbox-overlay fixed inset-0 z-[200] h-[100dvh] w-screen overflow-hidden flex items-center justify-center p-4 sm:p-8"
            style={{ background: 'rgba(48, 32, 27, 0.94)' }}
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 p-3 z-20 cursor-pointer rounded-full"
              style={{ background: 'rgba(48,32,27,0.6)' }}
              aria-label="Close gallery"
            >
              <X size={24} style={{ color: '#F8F1E5' }} />
            </button>

            {filtered.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((i) =>
                    i !== null ? (i - 1 + filtered.length) % filtered.length : null
                  );
                }}
                className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 p-3 z-20 cursor-pointer rounded-full"
                style={{ background: 'rgba(48,32,27,0.6)' }}
                aria-label="Previous image"
              >
                <ChevronLeft size={28} style={{ color: '#F8F1E5' }} />
              </button>
            )}

            <div
              className="max-w-[85vw] max-h-[85dvh] flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filtered[lightboxIndex].src}
                alt={filtered[lightboxIndex].alt}
                className="max-w-full max-h-[72dvh] object-contain"
              />
              <div className="w-full mt-3.5 flex items-center justify-between gap-4 px-1">
                <p className="text-xs sm:text-sm font-light" style={{ color: '#E8D5B5' }}>
                  {filtered[lightboxIndex].alt}
                </p>
                <span className="text-xs tracking-[0.2em] uppercase shrink-0" style={{ color: '#C6A15B' }}>
                  {lightboxIndex + 1} / {filtered.length}
                </span>
              </div>
            </div>

            {filtered.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((i) => (i !== null ? (i + 1) % filtered.length : null));
                }}
                className="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 p-3 z-20 cursor-pointer rounded-full"
                style={{ background: 'rgba(48,32,27,0.6)' }}
                aria-label="Next image"
              >
                <ChevronRight size={28} style={{ color: '#F8F1E5' }} />
              </button>
            )}
          </div>,
          document.body
        )}
    </div>
  );
}
