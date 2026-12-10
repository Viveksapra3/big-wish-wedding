import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { images } from '../config/assets';

interface RoyalGateIntroProps {
  onEnter: () => void;
}

export default function RoyalGateIntro({ onEnter }: RoyalGateIntroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const fortLayerRef = useRef<HTMLDivElement>(null);
  const inviteRef = useRef<HTMLDivElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const logoRevealRef = useRef<HTMLDivElement>(null);
  const [opening, setOpening] = useState(false);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return () => { document.body.style.overflow = ''; };
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gate-invite-item',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.1, ease: 'power3.out', delay: 0.15 }
      );
    }, rootRef);

    return () => {
      ctx.revert();
      tlRef.current?.kill();
      document.body.style.overflow = '';
    };
  }, []);

  const handleVideoEnded = () => {
    // Pause on final frame & animate THE BIG WISH WEDDING COMPANY incoming reveal
    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = '';
        onEnter();
      },
    });
    tlRef.current = tl;

    tl.fromTo(
      logoRevealRef.current,
      { opacity: 0, y: 26, scale: 0.94 },
      { opacity: 1, y: 0, scale: 1, duration: 1.15, ease: 'power3.out' }
    )
      .to({}, { duration: 1.6 })
      .to(rootRef.current, {
        opacity: 0,
        duration: 0.75,
        ease: 'power2.out',
      });
  };

  const handleEnter = () => {
    if (opening) return;
    setOpening(true);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.body.style.overflow = '';
      onEnter();
      return;
    }

    // Reveal video layer and start playback from user click
    const vid = videoRef.current;
    gsap.to(inviteRef.current, {
      opacity: 0,
      y: -14,
      duration: 0.4,
      ease: 'power2.in',
    });
    gsap.to(fortLayerRef.current, {
      opacity: 0,
      scale: 1.06,
      duration: 0.65,
      ease: 'power2.inOut',
      onComplete: () => {
        if (fortLayerRef.current) fortLayerRef.current.style.pointerEvents = 'none';
      },
    });
    gsap.fromTo(
      videoWrapRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.6, ease: 'power2.out' }
    );

    if (vid) {
      vid.currentTime = 0;
      vid.muted = false;
      vid.play().catch(() => {
        // Fallback to muted playback if unmuted autoplay is blocked
        vid.muted = true;
        vid.play().catch(() => handleVideoEnded());
      });
    } else {
      handleVideoEnded();
    }
  };

  const handleSkip = () => {
    if (opening) {
      tlRef.current?.kill();
    }
    setOpening(true);
    if (videoRef.current) {
      videoRef.current.pause();
    }
    document.body.style.overflow = '';
    gsap.to(rootRef.current, {
      opacity: 0,
      duration: 0.35,
      ease: 'power2.out',
      onComplete: onEnter,
    });
  };

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[9999] overflow-hidden select-none"
      style={{ background: '#30201B' }}
      role="dialog"
      aria-modal="true"
      aria-label="Royal Palace Entrance — The Big Wish Wedding Company"
    >
      {/* Video Layer (plays once, pauses on final frame, then triggers logo reveal) */}
      <div
        ref={videoWrapRef}
        className="absolute inset-0 z-10 overflow-hidden"
        style={{ opacity: 0 }}
      >
        <video
          ref={videoRef}
          src={images.gate.introVideo}
          poster={images.gate.fortExterior}
          playsInline
          preload="auto"
          onEnded={handleVideoEnded}
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Incoming BIG WISH WEDDING COMPANY Logo Reveal (strictly after video ends) */}
      <div
        ref={logoRevealRef}
        className="absolute inset-0 z-20 flex items-center justify-center px-6 pointer-events-none"
        style={{
          opacity: 0,
          background: 'radial-gradient(circle at 50% 50%, rgba(48,32,27,0.74) 0%, rgba(48,32,27,0.52) 100%)',
        }}
      >
        <div className="text-center max-w-xl">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-12" style={{ background: 'linear-gradient(to right, transparent, #C6A15B)' }} />
            <span className="w-2 h-2 rotate-45" style={{ background: '#C6A15B' }} />
            <span className="h-px w-12" style={{ background: 'linear-gradient(to left, transparent, #C6A15B)' }} />
          </div>
          <p
            className="text-xs sm:text-sm tracking-[0.42em] uppercase mb-2"
            style={{ color: '#C6A15B', fontFamily: 'var(--font-body)' }}
          >
            THE BIG WISH
          </p>
          <p
            className="font-royal font-normal tracking-[0.16em] uppercase leading-tight mb-4"
            style={{
              color: '#F8F1E5',
              fontFamily: 'var(--font-royal)',
              fontSize: 'clamp(2rem, 4.8vw, 3.6rem)',
            }}
          >
            WEDDING COMPANY
          </p>
          <p
            className="font-accent italic text-lg sm:text-xl"
            style={{ color: '#E8D5B5', fontFamily: 'var(--font-accent)' }}
          >
            &ldquo;An Invitation to Celebrate. A Journey to Remember.&rdquo;
          </p>
        </div>
      </div>

      {/* Initial Royal Fort Screen */}
      <div
        ref={fortLayerRef}
        className="absolute inset-0 z-30 will-change-transform"
      >
        <img
          src={images.gate.fortExterior}
          alt="Grand cream sandstone Rajasthani royal fort wedding entrance"
          className="w-full h-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, rgba(48,32,27,0.76) 0%, rgba(48,32,27,0.14) 45%, rgba(48,32,27,0.28) 100%)',
          }}
        />

        <div
          ref={inviteRef}
          className="absolute inset-x-0 bottom-8 sm:bottom-12 z-40 flex flex-col items-center text-center px-5"
        >
          <p
            className="gate-invite-item text-[11px] sm:text-xs tracking-[0.38em] uppercase mb-1"
            style={{ color: '#E8D5B5', fontFamily: 'var(--font-body)' }}
          >
            THE BIG WISH WEDDING COMPANY
          </p>
          <p
            className="gate-invite-item font-accent italic text-lg sm:text-2xl mb-5 max-w-lg"
            style={{ color: '#F8F1E5', fontFamily: 'var(--font-accent)' }}
          >
            &ldquo;An Invitation to Celebrate. A Journey to Remember.&rdquo;
          </p>
          <button
            onClick={handleEnter}
            disabled={opening}
            className="gate-invite-item inline-flex items-center justify-center px-7 sm:px-9 py-3.5 sm:py-4 text-xs sm:text-sm tracking-[0.22em] uppercase font-semibold transition-all duration-300 cursor-pointer border"
            style={{
              background: '#E8D5B5',
              borderColor: '#C6A15B',
              color: '#30201B',
              fontFamily: 'var(--font-body)',
              boxShadow: '0 12px 32px rgba(0,0,0,0.45)',
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = '#F8F1E5'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = '#E8D5B5'; }}
          >
            ENTER THE CELEBRATION
          </button>
        </div>
      </div>

      {/* Skip Intro Button */}
      <button
        onClick={handleSkip}
        className="absolute top-4 right-4 sm:top-6 sm:right-8 z-50 px-4 py-2 text-xs tracking-[0.22em] uppercase border transition-colors cursor-pointer"
        style={{
          color: '#F8F1E5',
          borderColor: 'rgba(198,161,91,0.75)',
          background: 'rgba(48,32,27,0.72)',
          fontFamily: 'var(--font-body)',
        }}
      >
        SKIP INTRO
      </button>
    </div>
  );
}
