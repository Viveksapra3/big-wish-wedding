import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { images } from '../config/assets';

gsap.registerPlugin(ScrollTrigger);

export default function TransitionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      });

      gsap.fromTo(
        '.transition-text',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 72%', once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden flex items-center justify-center py-20"
      style={{ minHeight: 'clamp(360px, 56vh, 600px)', background: '#451327' }}
      aria-label="Cinematic transition — emotional quote"
    >
      <div ref={imageRef} className="absolute -inset-y-8 inset-x-0" aria-hidden="true">
        <img
          src={images.transition}
          alt="Indian couple in traditional wedding attire beside a river"
          className="w-full h-full object-cover object-center"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(48,32,27,0.58) 0%, rgba(107,24,53,0.48) 50%, rgba(48,32,27,0.72) 100%)',
        }}
      />

      <div className="transition-text relative z-10 container-site text-center">
        <div className="max-w-3xl mx-auto">
          <p
            className="font-royal font-normal leading-[1.18]"
            style={{
              fontFamily: 'var(--font-royal)',
              color: '#F8F1E5',
              fontSize: 'clamp(1.75rem, 4.4vw, 3.4rem)',
            }}
          >
            Years from now,
            <br />
            <em
              className="font-accent italic"
              style={{ fontFamily: 'var(--font-accent)', color: '#C6A15B', fontWeight: 500 }}
            >
              these will be the moments
            </em>
            <br />
            you return to.
          </p>
          <div
            className="mt-7 mx-auto w-20 h-px"
            style={{ background: 'linear-gradient(to right, transparent, #C6A15B, transparent)' }}
          />
        </div>
      </div>
    </section>
  );
}
