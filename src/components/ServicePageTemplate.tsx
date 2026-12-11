import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { MessageCircle, Phone, ArrowRight, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { ServicePageData, servicesData } from '../config/servicesData';
import { contact } from '../config/assets';
import WeddingImagePlaceholder from './WeddingImagePlaceholder';

interface ServicePageTemplateProps {
  service: ServicePageData;
}

export default function ServicePageTemplate({ service }: ServicePageTemplateProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const relatedServices = servicesData
    .filter((s) => s.slug !== service.slug)
    .slice(0, 3);

  const whatsappUrl = `https://wa.me/916201801514?text=${encodeURIComponent(service.whatsappMessage)}`;

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (lightboxIdx === null) return;
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight')
        setLightboxIdx((i) => (i !== null ? (i + 1) % service.gallery.length : null));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) =>
          i !== null ? (i - 1 + service.gallery.length) % service.gallery.length : null
        );
    },
    [lightboxIdx, service.gallery.length]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    setLightboxIdx(null);
  }, [service.slug]);

  return (
    <article style={{ background: '#F8F1E5' }}>
      {/* 1. Hero Section — varies by layoutVariant */}
      <section
        className="relative min-h-[500px] h-[72svh] max-h-[740px] flex items-end pt-12 pb-14 sm:pb-16 overflow-hidden"
        style={{ background: '#451327' }}
      >
        {service.heroImage ? (
          <>
            <img
              src={service.heroImage}
              alt={service.heroAlt}
              className="absolute inset-0 w-full h-full object-cover object-center"
              style={{ objectPosition: 'center 7%' }}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  service.layoutVariant === 'cinema-wide'
                    ? 'linear-gradient(to top, rgba(48,32,27,0.92) 0%, rgba(69,19,39,0.55) 50%, rgba(48,32,27,0.35) 100%)'
                    : 'linear-gradient(to top, rgba(69,19,39,0.9) 0%, rgba(107,24,53,0.45) 55%, rgba(48,32,27,0.28) 100%)',
              }}
            />
          </>
        ) : (
          <WeddingImagePlaceholder
            label={`${service.shortTitle} page hero`}
            className="absolute inset-0"
            placement="top-right"
          />
        )}

        <div className="relative z-10 container-site">
          <div className="max-w-3xl">
            <div className="section-label">
              <span className="section-label-line" />
              <span className="section-label-text section-label-text--light">
                Experience {service.num} · {service.shortTitle}
              </span>
            </div>
            <h1
              className="font-royal font-normal leading-[1.06] mb-4"
              style={{
                color: '#F8F1E5',
                fontFamily: 'var(--font-royal)',
                fontSize: 'clamp(2.2rem, 5vw, 4.4rem)',
              }}
            >
              {service.headline}
            </h1>
            <p
              className="text-sm sm:text-base font-light leading-relaxed max-w-xl"
              style={{ color: '#E8D5B5', fontFamily: 'var(--font-body)' }}
            >
              {service.intro}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Description & Highlights — distinct visual arrangement per variant */}
      <section className="py-16 sm:py-20 md:py-24" style={{ background: '#F8F1E5' }}>
        <div className="container-site">
          {service.layoutVariant === 'royal-arch' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="lg:col-span-6">
                <div className="p-3 sm:p-4 border jharokha-arch" style={{ borderColor: '#C6A15B', background: '#F0E5D5' }}>
                  <div className="overflow-hidden jharokha-arch" style={{ aspectRatio: '4/5' }}>
                    {service.craftImage ? (
                      <img
                        src={service.craftImage}
                        alt={service.craftAlt}
                        className="w-full h-full object-cover"
                        decoding="async"
                      />
                    ) : (
                      <WeddingImagePlaceholder
                        label={service.craftAlt}
                        className="w-full h-full"
                      />
                    )}
                  </div>
                </div>
              </div>
              <div className="lg:col-span-6">
                <div className="section-label">
                  <span className="section-label-line" />
                  <span className="section-label-text">The Royal Craft</span>
                </div>
                <div className="space-y-4 mb-8">
                  {service.description.map((p, i) => (
                    <p key={i} className="text-sm sm:text-base font-light leading-[1.8]" style={{ color: '#30201B' }}>
                      {p}
                    </p>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t" style={{ borderColor: '#DCC8AC' }}>
                  {service.highlights.map((h) => (
                    <div key={h} className="flex items-center gap-2.5 text-sm" style={{ color: '#451327' }}>
                      <span className="w-1.5 h-1.5 rotate-45 shrink-0" style={{ background: '#C6A15B' }} />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {service.layoutVariant === 'editorial-split' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-7 space-y-5">
                <div className="section-label">
                  <span className="section-label-line" />
                  <span className="section-label-text">Our Vision</span>
                </div>
                {service.description.map((p, i) => (
                  <p key={i} className="text-base sm:text-lg font-light leading-[1.8]" style={{ color: '#30201B' }}>
                    {p}
                  </p>
                ))}
              </div>
              <div className="lg:col-span-5 p-6 sm:p-8 border" style={{ background: '#F0E5D5', borderColor: '#C6A15B' }}>
                <h2 className="font-royal text-2xl mb-5" style={{ color: '#6B1835' }}>
                  What We Curate
                </h2>
                <ul className="space-y-3">
                  {service.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-3 text-sm" style={{ color: '#30201B' }}>
                      <span className="h-px w-4 shrink-0" style={{ background: '#C6A15B' }} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {(service.layoutVariant === 'cinema-wide' || service.layoutVariant === 'intimate-frame') && (
            <div className="max-w-4xl mx-auto text-center">
              <div className="section-label justify-center">
                <span className="section-label-line" />
                <span className="section-label-text">Crafted For Emotion</span>
                <span className="section-label-line" />
              </div>
              <div className="space-y-4 mb-10">
                {service.description.map((p, i) => (
                  <p key={i} className="text-base sm:text-lg font-light leading-[1.8]" style={{ color: '#30201B' }}>
                    {p}
                  </p>
                ))}
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                {service.highlights.map((h) => (
                  <span
                    key={h}
                    className="px-4 py-2 text-xs tracking-[0.14em] uppercase border"
                    style={{ borderColor: '#C6A15B', color: '#451327', background: '#F0E5D5' }}
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {service.gallery.length > 0 && (
        <section className="py-14 sm:py-18 md:py-22" style={{ background: '#F0E5D5' }}>
          <div className="container-site">
            <div className="flex items-end justify-between gap-4 mb-10">
              <div>
                <div className="section-label">
                  <span className="section-label-line" />
                  <span className="section-label-text">Curated Frames</span>
                </div>
                <h2 className="section-heading">Inside {service.shortTitle}</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {service.gallery.map((item, idx) => (
                <button
                  key={item.src + idx}
                  onClick={() => setLightboxIdx(idx)}
                  className="group relative overflow-hidden border text-left cursor-pointer"
                  style={{ aspectRatio: idx % 2 === 0 ? '4/5' : '3/4', borderColor: '#DCC8AC' }}
                  aria-label={`View ${item.alt}`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4"
                    style={{ background: 'linear-gradient(to top, rgba(48,32,27,0.82), transparent 60%)' }}
                  >
                    <span className="text-xs font-light" style={{ color: '#F8F1E5' }}>
                      {item.alt}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Closing Statement & WhatsApp Enquiry CTA */}
      <section className="py-16 sm:py-20 md:py-24" style={{ background: '#6B1835' }}>
        <div className="container-site text-center max-w-3xl mx-auto">
          <p
            className="font-accent italic text-2xl sm:text-3xl md:text-4xl leading-snug mb-8"
            style={{ color: '#F8F1E5', fontFamily: 'var(--font-accent)' }}
          >
            &ldquo;{service.closingStatement}&rdquo;
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs tracking-[0.18em] uppercase font-medium w-full sm:w-auto"
              style={{ background: '#C6A15B', color: '#30201B' }}
            >
              <MessageCircle size={16} />
              Enquire on WhatsApp
            </a>
            <a
              href={contact.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs tracking-[0.18em] uppercase border w-full sm:w-auto"
              style={{ borderColor: '#E8D5B5', color: '#F8F1E5' }}
            >
              <Phone size={15} />
              Call {contact.phone}
            </a>
          </div>
        </div>
      </section>

      {/* 5. Related Experiences */}
      <section className="py-16 sm:py-20" style={{ background: '#F8F1E5' }}>
        <div className="container-site">
          <h2 className="font-royal text-2xl sm:text-3xl mb-8" style={{ color: '#451327' }}>
            Explore More Experiences
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                to={rel.slug}
                className="group p-6 border flex flex-col justify-between transition-colors hover:border-[#C6A15B]"
                style={{ background: '#F0E5D5', borderColor: '#DCC8AC' }}
              >
                <div>
                  <span className="block text-xs tracking-[0.24em] mb-2" style={{ color: '#C6A15B' }}>
                    {rel.num}
                  </span>
                  <h3 className="font-royal text-xl mb-2" style={{ color: '#451327' }}>
                    {rel.shortTitle}
                  </h3>
                  <p className="text-xs font-light leading-relaxed mb-4" style={{ color: '#30201B' }}>
                    {rel.intro}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs tracking-[0.16em] uppercase" style={{ color: '#6B1835' }}>
                  View Experience <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Portal */}
      {lightboxIdx !== null &&
        service.gallery[lightboxIdx] &&
        createPortal(
          <div
            className="lightbox-overlay fixed inset-0 z-[200] h-[100dvh] w-screen overflow-hidden flex items-center justify-center p-4 sm:p-8"
            style={{ background: 'rgba(48, 32, 27, 0.94)' }}
            role="dialog"
            aria-modal="true"
            onClick={() => setLightboxIdx(null)}
          >
            <button
              onClick={() => setLightboxIdx(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 p-3 z-20 cursor-pointer rounded-full"
              style={{ background: 'rgba(48,32,27,0.6)' }}
              aria-label="Close"
            >
              <X size={24} style={{ color: '#F8F1E5' }} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((i) => (i !== null ? (i - 1 + service.gallery.length) % service.gallery.length : null));
              }}
              className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 p-3 z-20 cursor-pointer rounded-full"
              style={{ background: 'rgba(48,32,27,0.6)' }}
              aria-label="Previous"
            >
              <ChevronLeft size={28} style={{ color: '#F8F1E5' }} />
            </button>
            <div className="max-w-[85vw] max-h-[85dvh] flex flex-col items-center justify-center" onClick={(e) => e.stopPropagation()}>
              <img
                src={service.gallery[lightboxIdx].src}
                alt={service.gallery[lightboxIdx].alt}
                className="max-w-full max-h-[72dvh] object-contain"
              />
              <p className="mt-3 text-xs text-center" style={{ color: '#E8D5B5' }}>
                {service.gallery[lightboxIdx].alt}
              </p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((i) => (i !== null ? (i + 1) % service.gallery.length : null));
              }}
              className="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 p-3 z-20 cursor-pointer rounded-full"
              style={{ background: 'rgba(48,32,27,0.6)' }}
              aria-label="Next"
            >
              <ChevronRight size={28} style={{ color: '#F8F1E5' }} />
            </button>
          </div>,
          document.body
        )}
    </article>
  );
}
