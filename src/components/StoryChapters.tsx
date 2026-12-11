import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { images } from '../config/assets';
import WeddingImagePlaceholder from './WeddingImagePlaceholder';

gsap.registerPlugin(ScrollTrigger);

interface StoryChapterImage {
  src: string;
  alt: string;
}

interface StoryChaptersProps {
  showPhotos?: boolean;
  imageOverrides?: Record<string, StoryChapterImage>;
}

const chapters = [
  {
    num: 'Chapter 01',
    stage: 'The Invitation',
    quote: 'Every beautiful celebration begins with a wish.',
    body: 'We listen to the dreams behind your wedding — your family traditions, your unspoken hopes, and the atmosphere you want every guest to feel the moment they arrive.',
    img: images.chapters.invitation,
    alt: 'Indian bride and groom seated beneath a floral mandap during their wedding ceremony',
    bg: '#F8F1E5',
    reverse: false,
    arch: true,
  },
  {
    num: 'Chapter 02',
    stage: 'The Anticipation',
    quote: 'Before the music, before the rituals, before the celebrations — there is a dream.',
    body: 'Floral canopies rising beneath palace arches, heirloom outfits laid out at dawn, and quiet excitement filling every corridor before the festivities begin.',
    img: images.chapters.anticipation,
    alt: 'Indian wedding guests decorate their hands with mehendi',
    bg: '#F0E5D5',
    reverse: true,
    arch: false,
  },
  {
    num: 'Chapter 03',
    stage: 'The Celebration',
    quote: 'Where traditions come alive and every moment becomes extraordinary.',
    body: 'Haldi hues, rhythmic sangeet nights, sacred pheras under golden chandeliers, and grand receptions orchestrated with seamless elegance.',
    img: images.chapters.celebration,
    alt: 'Indian bride taking part in a Haldi ceremony',
    bg: '#F8F1E5',
    reverse: false,
    arch: true,
  },
  {
    num: 'Chapter 04',
    stage: 'The Emotions',
    quote: 'The smallest moments often become the biggest memories.',
    body: 'A parent’s proud glance, a sister’s quiet laughter, a spontaneous embrace — captured gently without ever interrupting the moment.',
    img: images.chapters.emotions,
    alt: 'Indian bride and groom in traditional wedding attire',
    bg: '#F0E5D5',
    reverse: true,
    arch: false,
  },
  {
    num: 'Chapter 05',
    stage: 'Forever',
    quote: 'Some moments should never belong only to the past.',
    body: 'Through cinema-grade wedding films, curated fine-art photographs, handcrafted albums, and framed keepsakes, your celebration lives on for generations.',
    img: images.chapters.forever,
    alt: 'Indian bride and groom clasping hands during a traditional wedding ritual',
    bg: '#F8F1E5',
    reverse: false,
    arch: true,
  },
];

export default function StoryChapters({ showPhotos = true, imageOverrides }: StoryChaptersProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      document.querySelectorAll('.chapter-block').forEach((block) => {
        gsap.fromTo(
          block.querySelectorAll('.chapter-reveal'),
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: block, start: 'top 78%', once: true },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} aria-label="The Royal Celebration Story">
      {chapters.map((ch) => (
        <section
          key={ch.num}
          className="chapter-block py-14 sm:py-18 md:py-24"
          style={{ background: ch.bg }}
        >
          <div className="container-site">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              {/* Text */}
              <div className={`lg:col-span-6 ${ch.reverse ? 'lg:order-2' : ''}`}>
                <div className="chapter-reveal section-label">
                  <span className="section-label-line" />
                  <span className="section-label-text">
                    {ch.num} — {ch.stage}
                  </span>
                </div>

                <h2
                  className="chapter-reveal font-royal font-normal leading-[1.12] mb-5"
                  style={{
                    fontFamily: 'var(--font-royal)',
                    color: '#451327',
                    fontSize: 'clamp(1.85rem, 3.6vw, 3.1rem)',
                  }}
                >
                  &ldquo;{ch.quote}&rdquo;
                </h2>

                <p
                  className="chapter-reveal text-sm sm:text-base font-light leading-[1.8] max-w-lg"
                  style={{ color: '#30201B', fontFamily: 'var(--font-body)' }}
                >
                  {ch.body}
                </p>
              </div>

              {/* Image */}
              <div className={`lg:col-span-6 ${ch.reverse ? 'lg:order-1' : ''}`}>
                <div
                  className={`chapter-reveal p-3 sm:p-4 border ${ch.arch ? 'jharokha-arch' : ''}`}
                  style={{ borderColor: '#C6A15B', background: '#F8F1E5' }}
                >
                  <div
                    className={`overflow-hidden ${ch.arch ? 'jharokha-arch' : ''}`}
                    style={{ aspectRatio: '4/5', maxHeight: '520px', width: '100%' }}
                  >
                    {showPhotos ? (
                      <img
                        src={imageOverrides?.[ch.num]?.src ?? ch.img}
                        alt={imageOverrides?.[ch.num]?.alt ?? ch.alt}
                        className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <WeddingImagePlaceholder
                        label={`${ch.stage} story image`}
                        className="w-full h-full"
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
