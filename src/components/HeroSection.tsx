import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { images } from '../config/assets';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { scale: 1.07 },
        { scale: 1, duration: 1.4, ease: 'power3.out' }
      );
      gsap.fromTo(
        '.royal-hero-anim',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.1, ease: 'power3.out', delay: 0.15 }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[580px] h-[calc(100svh-72px)] max-h-[900px] flex items-end pt-12 pb-14 sm:pb-16 md:pb-20 overflow-hidden"
      style={{ background: '#451327' }}
      aria-label="Royal Palace Hero"
    >
      {/* Background image */}
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        <img
          src={images.hero.main}
          alt={images.hero.alt}
          className="w-full h-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      </div>

      {/* Royal Burgundy & Warm Gold Editorial Scrim */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to top, rgba(48,32,27,0.92) 0%, rgba(107,24,53,0.52) 45%, rgba(69,19,39,0.22) 78%, rgba(48,32,27,0.42) 100%)',
        }}
      />

      {/* Subtle Gold Arch Accent Border at Top */}
      <div
        className="hidden md:block absolute inset-x-10 top-20 bottom-10 border pointer-events-none"
        style={{ borderColor: 'rgba(198, 161, 91, 0.22)' }}
        aria-hidden="true"
      />

      <div className="relative z-10 container-site">
        <div className="max-w-3xl">
          <div className="royal-hero-anim flex items-center gap-3 mb-4">
            <Sparkles size={14} style={{ color: '#C6A15B' }} />
            <span
              className="text-xs tracking-[0.32em] uppercase font-normal"
              style={{ color: '#E8D5B5', fontFamily: 'var(--font-body)' }}
            >
              Royal Indian Celebrations · Photography · Films
            </span>
          </div>

          <h1
            className="royal-hero-anim font-royal font-normal leading-[1.05] mb-5"
            style={{
              fontFamily: 'var(--font-royal)',
              color: '#F8F1E5',
              fontSize: 'clamp(2.35rem, 5.4vw, 4.9rem)',
            }}
          >
            Every Great Love Story
            <br />
            Deserves a{' '}
            <em
              className="font-accent"
              style={{
                fontFamily: 'var(--font-accent)',
                fontStyle: 'italic',
                color: '#C6A15B',
                fontWeight: 500,
              }}
            >
              Royal Beginning.
            </em>
          </h1>

          <p
            className="royal-hero-anim text-sm sm:text-base font-light leading-relaxed mb-8 max-w-xl"
            style={{ color: '#E8D5B5', fontFamily: 'var(--font-body)' }}
          >
            From grand celebrations to the quietest emotional moments, we create experiences and preserve memories that last forever.
          </p>

          <div className="royal-hero-anim flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <button
              onClick={() => document.getElementById('experiences-showcase')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 text-xs tracking-[0.18em] uppercase font-medium transition-all duration-300 cursor-pointer"
              style={{
                background: '#C6A15B',
                color: '#30201B',
                fontFamily: 'var(--font-body)',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = '#F8F1E5'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = '#C6A15B'; }}
            >
              DISCOVER OUR CELEBRATIONS
              <ArrowRight size={14} />
            </button>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 text-xs tracking-[0.18em] uppercase font-normal border transition-all duration-300"
              style={{
                borderColor: 'rgba(232, 213, 181, 0.65)',
                color: '#F8F1E5',
                background: 'rgba(69, 19, 39, 0.35)',
                fontFamily: 'var(--font-body)',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = '#C6A15B';
                (e.currentTarget as HTMLElement).style.color = '#C6A15B';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(232, 213, 181, 0.65)';
                (e.currentTarget as HTMLElement).style.color = '#F8F1E5';
              }}
            >
              PLAN YOUR ROYAL OCCASION
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="royal-hero-anim hidden md:flex absolute right-14 bottom-12 flex-col items-center gap-3 z-10"
        aria-hidden="true"
      >
        <span
          className="text-[11px] tracking-[0.28em] uppercase rotate-90 origin-center mb-3"
          style={{ color: '#E8D5B5', fontFamily: 'var(--font-body)' }}
        >
          Enter
        </span>
        <div className="w-px h-11 relative overflow-hidden" style={{ background: 'rgba(232,213,181,0.28)' }}>
          <div className="scroll-line absolute inset-0" style={{ background: '#C6A15B' }} />
        </div>
      </div>
    </section>
  );
}
