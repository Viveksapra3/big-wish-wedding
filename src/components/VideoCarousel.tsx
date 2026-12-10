import { useState, useRef, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Volume2, VolumeX, Play } from 'lucide-react';
import { videoCarouselSlides } from '../config/assets';

interface VideoCarouselProps {
  autoplayIntervalMs?: number;
}

export default function VideoCarousel({ autoplayIntervalMs = 5500 }: VideoCarouselProps) {
  const [active, setActive] = useState(0);
  const [muted, setMuted] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const touchStartX = useRef<number | null>(null);
  const resumeTimerRef = useRef<number | null>(null);

  const total = videoCarouselSlides.length;

  const scheduleResume = useCallback(() => {
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    setIsPaused(true);
    resumeTimerRef.current = window.setTimeout(() => {
      setIsPaused(false);
    }, 1500);
  }, []);

  const goTo = useCallback(
    (idx: number, userTriggered = false) => {
      setActive(((idx % total) + total) % total);
      if (userTriggered) {
        scheduleResume();
      }
    },
    [total, scheduleResume]
  );

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    if (isPaused || tabHidden) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, autoplayIntervalMs);

    return () => window.clearInterval(timer);
  }, [isPaused, tabHidden, total, autoplayIntervalMs, active]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    videoRefs.current.forEach((vid, i) => {
      if (!vid) return;
      if (i === active) {
        vid.muted = muted;
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [active, muted]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      const diff = touchStartX.current - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) {
        goTo(diff > 0 ? active + 1 : active - 1, true);
      } else {
        scheduleResume();
      }
      touchStartX.current = null;
    }
  };

  const currentSlide = videoCarouselSlides[active];

  return (
    <section
      id="film-showcase"
      className="relative w-full h-[100svh] min-h-[580px] overflow-hidden"
      style={{ background: '#30201B' }}
      aria-label="Full-Screen Cinematic Wedding Film Carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Full-Screen Slides */}
      <div
        className="flex h-full w-full transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${active * 100}%)` }}
      >
        {videoCarouselSlides.map((slide, idx) => (
          <div key={slide.num} className="w-full h-full shrink-0 relative overflow-hidden">
            {slide.videoSrc ? (
              <video
                ref={(el) => { videoRefs.current[idx] = el; }}
                src={idx === active || idx === (active + 1) % total ? slide.videoSrc : undefined}
                poster={slide.poster}
                loop
                muted={muted}
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
                aria-label={slide.title}
              />
            ) : (
              <img
                src={slide.poster}
                alt={slide.title}
                className="w-full h-full object-cover object-center transition-transform duration-1000"
                style={{ transform: idx === active ? 'scale(1)' : 'scale(1.05)' }}
                loading={idx === 0 ? 'eager' : 'lazy'}
              />
            )}

            {/* Cinematic Scrim */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(to top, rgba(48,32,27,0.9) 0%, rgba(69,19,39,0.35) 45%, rgba(48,32,27,0.35) 100%)',
              }}
            />
          </div>
        ))}
      </div>

      {/* Top-left subtle chapter heading */}
      <div className="absolute top-6 left-5 sm:top-8 sm:left-10 z-10 pointer-events-none">
        <div className="flex items-center gap-2.5 mb-1">
          <span className="h-px w-8 bg-[#C6A15B]" />
          <span className="text-[11px] tracking-[0.3em] uppercase" style={{ color: '#E8D5B5' }}>
            A Glimpse Into Our World
          </span>
        </div>
        <p className="text-xs font-light hidden sm:block" style={{ color: 'rgba(232,213,181,0.78)' }}>
          Every celebration has a story. Every story deserves to be experienced.
        </p>
      </div>

      {/* Top-right Controls */}
      <div className="absolute top-5 right-5 sm:top-8 sm:right-10 z-20 flex items-center gap-2.5">
        {currentSlide.videoSrc && (
          <button
            onClick={() => setMuted((m) => !m)}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border flex items-center justify-center transition-colors cursor-pointer backdrop-blur-sm"
            style={{ borderColor: 'rgba(198,161,91,0.55)', color: '#F8F1E5', background: 'rgba(48,32,27,0.45)' }}
            aria-label={muted ? 'Unmute video' : 'Mute video'}
          >
            {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
        )}
        <button
          onClick={() => goTo(active - 1, true)}
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border flex items-center justify-center transition-colors hover:bg-white/10 cursor-pointer backdrop-blur-sm"
          style={{ borderColor: 'rgba(198,161,91,0.55)', color: '#F8F1E5', background: 'rgba(48,32,27,0.45)' }}
          aria-label="Previous film"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={() => goTo(active + 1, true)}
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border flex items-center justify-center transition-colors hover:bg-white/10 cursor-pointer backdrop-blur-sm"
          style={{ borderColor: 'rgba(198,161,91,0.55)', color: '#F8F1E5', background: 'rgba(48,32,27,0.45)' }}
          aria-label="Next film"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Bottom Slide Info + Progress Indicators */}
      <div className="absolute inset-x-0 bottom-0 z-10 px-5 sm:px-10 pb-6 sm:pb-10">
        <div className="max-w-2xl mb-6">
          <span
            className="inline-block text-xs tracking-[0.28em] uppercase mb-1.5"
            style={{ color: '#C6A15B', fontFamily: 'var(--font-body)' }}
          >
            {currentSlide.num} — Wedding Film
          </span>
          <h2
            className="font-royal font-normal leading-tight mb-2"
            style={{
              color: '#F8F1E5',
              fontFamily: 'var(--font-royal)',
              fontSize: 'clamp(1.75rem, 3.8vw, 3.1rem)',
            }}
          >
            {currentSlide.title}
          </h2>
          <p
            className="text-xs sm:text-sm font-light leading-relaxed max-w-xl"
            style={{ color: '#E8D5B5', fontFamily: 'var(--font-body)' }}
          >
            {currentSlide.description}
          </p>
          {!currentSlide.videoSrc && (
            <div
              className="mt-3 inline-flex items-center gap-2 px-3.5 py-1.5 border"
              style={{ borderColor: 'rgba(198,161,91,0.45)', background: 'rgba(48,32,27,0.5)' }}
            >
              <Play size={12} style={{ color: '#C6A15B' }} />
              <span className="text-[11px] tracking-[0.18em] uppercase" style={{ color: '#E8D5B5' }}>
                Film Reel Ready
              </span>
            </div>
          )}
        </div>

        {/* Progress Indicators */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {videoCarouselSlides.map((slide, idx) => (
            <button
              key={slide.num}
              onClick={() => goTo(idx, true)}
              className="text-left pt-2.5 relative border-t transition-opacity duration-300 cursor-pointer"
              style={{
                borderColor: 'rgba(232,213,181,0.28)',
                opacity: idx === active ? 1 : 0.62,
              }}
              aria-label={`Select film ${slide.num}: ${slide.title}`}
            >
              {idx === active && (
                <span
                  key={`prog-${active}-${isPaused ? 'p' : 'r'}`}
                  className="absolute top-[-1px] left-0 h-[2px] bg-[#C6A15B]"
                  style={{
                    width: '100%',
                    transformOrigin: 'left',
                    animation: isPaused
                      ? 'none'
                      : `carouselProgress ${autoplayIntervalMs}ms linear forwards`,
                  }}
                />
              )}
              <span className="block text-[11px] tracking-[0.2em]" style={{ color: '#C6A15B' }}>
                {slide.num}
              </span>
              <span className="block text-xs sm:text-sm font-normal truncate mt-0.5" style={{ color: '#F8F1E5' }}>
                {slide.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
