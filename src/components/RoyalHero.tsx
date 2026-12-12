import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { images } from '../config/assets';

type HeroState =
  | 'gate-closed'
  | 'couple-playing'
  | 'couple-finished'
  | 'logo-revealing'
  | 'hero-complete';

interface RoyalHeroProps {
  onHeroComplete?: () => void;
  showFinalFrame?: boolean;
}

export default function RoyalHero({ onHeroComplete, showFinalFrame = false }: RoyalHeroProps) {
  const [heroState, setHeroState] = useState<HeroState>(
    showFinalFrame ? 'hero-complete' : 'gate-closed'
  );
  const [finalFrameReady, setFinalFrameReady] = useState(!showFinalFrame);
  const rootRef = useRef<HTMLElement>(null);
  const inviteRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const finalFrameSeekRequestedRef = useRef(false);
  const finalScrimRef = useRef<HTMLDivElement>(null);
  const logoRevealRef = useRef<HTMLDivElement>(null);
  const logoLineRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (showFinalFrame || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gate-invite-item:not(.gate-invite-cta)',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.12 }
      );
      gsap.fromTo(
        '.gate-invite-cta',
        { y: 8, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out', delay: 0.12 }
      );
    }, rootRef);

    return () => {
      ctx.revert();
      tlRef.current?.kill();
    };
  }, []);

  const seekToFinalFrame = () => {
    const video = videoRef.current;
    if (!showFinalFrame || !video || !Number.isFinite(video.duration) || video.duration <= 0) return;

    const finalTime = Math.max(video.duration - 0.08, 0);
    if (video.ended || Math.abs(video.currentTime - finalTime) < 0.02) {
      setFinalFrameReady(true);
      return;
    }
    if (finalFrameSeekRequestedRef.current) return;

    finalFrameSeekRequestedRef.current = true;
    video.pause();
    video.currentTime = finalTime;
  };

  useEffect(() => {
    if (showFinalFrame && videoRef.current && videoRef.current.readyState >= 1) {
      seekToFinalFrame();
    }
  }, [showFinalFrame]);

  const revealLogoOnFinalFrame = () => {
    setHeroState('couple-finished');
    setHeroState('logo-revealing');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (finalScrimRef.current) finalScrimRef.current.style.opacity = '1';
      if (logoRevealRef.current) logoRevealRef.current.style.opacity = '1';
      setHeroState('hero-complete');
      onHeroComplete?.();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setHeroState('hero-complete');
        onHeroComplete?.();
      },
    });
    tlRef.current = tl;

    // 1. Gently deepen lower-third vignette & warm golden glow
    tl.to(finalScrimRef.current, {
      opacity: 1,
      duration: 1.25,
      ease: 'power2.inOut',
    })
      // 2. Make logo container visible and draw the antique-gold crest line outward
      .set(logoRevealRef.current, { opacity: 1 }, '-=0.75')
      .fromTo(
        logoLineRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.9, ease: 'power2.inOut' },
        '-=0.7'
      )
      // 3. Stagger in brand lockup, tagline & scroll cue like luxury film titles
      .fromTo(
        '.logo-stagger',
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.05, stagger: 0.22, ease: 'power2.out' },
        '-=0.45'
      );
  };

  const handleVideoEnded = () => {
    const vid = videoRef.current;
    if (vid) {
      vid.pause();
    }
    if (showFinalFrame) {
      setFinalFrameReady(true);
      return;
    }
    revealLogoOnFinalFrame();
  };

  const handleEnter = () => {
    if (heroState !== 'gate-closed') return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (inviteRef.current) inviteRef.current.style.display = 'none';
      revealLogoOnFinalFrame();
      return;
    }

    gsap.to(inviteRef.current, {
      opacity: 0,
      y: -12,
      duration: 0.5,
      ease: 'power2.inOut',
      onComplete: () => {
        if (inviteRef.current) inviteRef.current.style.pointerEvents = 'none';
      },
    });

    const vid = videoRef.current;
    if (vid) {
      setHeroState('couple-playing');
      vid.currentTime = 0;
      vid.muted = true;
      vid.play().catch(() => {
        revealLogoOnFinalFrame();
      });
    } else {
      revealLogoOnFinalFrame();
    }
  };

  return (
    <section
      ref={rootRef}
      id="royal-hero"
      className="relative w-full h-[100svh] min-h-[600px] overflow-hidden select-none"
      style={{ background: '#30201B' }}
      aria-label="Royal Palace Entrance & Hero — The Big Wish Wedding Company"
    >
      {/* Persistent Video Layer — starts paused on frame 0, plays on ENTER THE CELEBRATION */}
      <div className="absolute inset-0 z-10 overflow-hidden">
        <video
          ref={videoRef}
          src={images.gate.introVideo}
          playsInline
          muted
          preload="auto"
          onEnded={handleVideoEnded}
          className="w-full h-full object-cover object-center"
          style={{ opacity: finalFrameReady ? 1 : 0 }}
          onLoadedMetadata={seekToFinalFrame}
          onSeeked={() => {
            if (showFinalFrame) setFinalFrameReady(true);
          }}
        />
        {/* Base subtle vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, rgba(48,32,27,0.78) 0%, rgba(48,32,27,0.18) 42%, transparent 75%)',
          }}
        />
        {/* Smooth post-video vignette & warm golden aura */}
        <div
          ref={finalScrimRef}
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: showFinalFrame ? 1 : 0,
            background:
              'linear-gradient(to top, rgba(36,20,18,0.88) 0%, rgba(69,19,39,0.34) 36%, transparent 70%)',
          }}
        />
      </div>

      {/* Stage 1: Refined Royal Invitation Overlay over Video Frame 0 */}
      {!showFinalFrame && (
        <div
          ref={inviteRef}
          className="absolute inset-x-0 bottom-9 sm:bottom-14 z-30 flex flex-col items-center text-center px-5"
        >
          <img src="/favicon.svg" alt="" aria-hidden="true" className="gate-invite-item w-8 h-8 mb-2 object-contain" />
          {/* Royal crest hairline */}
          <div className="gate-invite-item flex items-center justify-center gap-3 mb-3">
            <span className="h-px w-10 sm:w-14" style={{ background: 'linear-gradient(to right, transparent, #C6A15B)' }} />
            <span className="w-1.5 h-1.5 rotate-45" style={{ background: '#C6A15B' }} />
            <span className="h-px w-10 sm:w-14" style={{ background: 'linear-gradient(to left, transparent, #C6A15B)' }} />
          </div>

        <p
          className="gate-invite-item text-[12.1px] sm:text-[13.2px] tracking-[0.44em] uppercase mb-1"
          style={{ color: '#C6A15B', fontFamily: 'var(--font-body)' }}
        >
          THE BIG WISH
        </p>

        <p
          className="gate-invite-item font-royal font-normal tracking-[0.18em] uppercase leading-tight mb-2.5"
          style={{
            color: '#F8F1E5',
            fontFamily: 'var(--font-royal)',
            fontSize: 'clamp(1.6rem, 3.6vw, 2.85rem)',
            textShadow: '0 4px 24px rgba(0,0,0,0.65)',
          }}
        >
          WEDDING COMPANY
        </p>

        <p
          className="gate-invite-item font-accent italic text-base sm:text-xl mb-6 max-w-md"
          style={{
            color: '#E8D5B5',
            fontFamily: 'var(--font-accent)',
            textShadow: '0 2px 14px rgba(0,0,0,0.6)',
          }}
        >
          &ldquo;An Invitation to Celebrate. A Journey to Remember.&rdquo;
        </p>

        <button
          onClick={handleEnter}
          disabled={heroState !== 'gate-closed'}
          className="gate-invite-cta inline-flex items-center justify-center px-8 sm:px-10 py-3.5 sm:py-4 text-xs sm:text-sm tracking-[0.24em] uppercase font-medium transition-all duration-400 cursor-pointer border backdrop-blur-md"
          style={{
            background: 'rgba(48, 32, 27, 0.58)',
            borderColor: '#C6A15B',
            color: '#F8F1E5',
            fontFamily: 'var(--font-body)',
            boxShadow: '0 10px 30px rgba(0,0,0,0.45)',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = '#C6A15B';
            (e.currentTarget as HTMLElement).style.color = '#30201B';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = 'rgba(48, 32, 27, 0.58)';
            (e.currentTarget as HTMLElement).style.color = '#F8F1E5';
          }}
        >
          ENTER THE CELEBRATION
        </button>
        </div>
      )}

      {/* Persistent Smooth Film-Credit Logo Reveal — appears strictly AFTER video ends */}
      <div
        ref={logoRevealRef}
        className="absolute inset-x-0 bottom-8 sm:bottom-12 z-20 flex flex-col items-center text-center px-5 pointer-events-none"
        style={{ opacity: showFinalFrame ? 1 : 0 }}
      >
        <img
          src="/favicon.svg"
          alt=""
          aria-hidden="true"
          className={`logo-stagger w-9 h-9 mb-2 object-contain${showFinalFrame ? '' : ' opacity-0'}`}
          style={showFinalFrame ? { opacity: 1 } : undefined}
        />
        <div
          ref={logoLineRef}
          className="h-px w-28 sm:w-36 mb-4 origin-center"
          style={{
            background: 'linear-gradient(to right, transparent, #C6A15B, transparent)',
            opacity: showFinalFrame ? 1 : 0,
          }}
        />
        <p
          className="logo-stagger text-[13.2px] sm:text-[15.4px] tracking-[0.44em] uppercase mb-1"
          style={{ color: '#C6A15B', fontFamily: 'var(--font-body)', opacity: showFinalFrame ? 1 : 0 }}
        >
          THE BIG WISH
        </p>
        <h1
          className="logo-stagger font-royal font-normal tracking-[0.16em] uppercase leading-tight mb-2.5"
          style={{
            color: '#F8F1E5',
            fontFamily: 'var(--font-royal)',
            fontSize: 'clamp(1.85rem, 4.4vw, 3.4rem)',
            textShadow: '0 6px 28px rgba(0,0,0,0.65)',
            opacity: showFinalFrame ? 1 : 0,
          }}
        >
          WEDDING COMPANY
        </h1>
        <p
          className="logo-stagger font-accent italic text-base sm:text-xl mb-5"
          style={{ color: '#E8D5B5', fontFamily: 'var(--font-accent)', opacity: showFinalFrame ? 1 : 0 }}
        >
          &ldquo;An Invitation to Celebrate. A Journey to Remember.&rdquo;
        </p>

        <div
          className={`logo-stagger flex flex-col items-center gap-2${showFinalFrame ? '' : ' opacity-0'}`}
          aria-hidden="true"
          style={showFinalFrame ? { opacity: 1 } : undefined}
        >
          <span className="text-[10px] tracking-[0.3em] uppercase" style={{ color: '#E8D5B5' }}>
            Scroll to Explore
          </span>
          <div className="w-px h-7 relative overflow-hidden" style={{ background: 'rgba(232,213,181,0.3)' }}>
            <div className="scroll-line absolute inset-0" style={{ background: '#C6A15B' }} />
          </div>
        </div>
      </div>

    </section>
  );
}
