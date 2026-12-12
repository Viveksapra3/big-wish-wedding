import { Link } from 'react-router-dom';
import StoryChapters from '../components/StoryChapters';
import FinalCTA from '../components/FinalCTA';
import { ArrowRight } from 'lucide-react';
import { images } from '../config/assets';

export default function Story() {
  return (
    <div>
      {/* Story Hero */}
      <section
        className="relative min-h-[440px] h-[62svh] max-h-[660px] flex items-end pt-12 pb-14 overflow-hidden"
        style={{ background: '#451327' }}
      >
        <img
          src={images.storyPage.hero}
          alt="Indian bride and groom sharing a moment in traditional wedding attire"
          className="absolute inset-0 w-full h-full object-cover object-center"
          style={{ objectPosition: 'center 30%' }}
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(48,32,27,0.9) 0%, rgba(69,19,39,0.48) 56%, rgba(48,32,27,0.2) 100%)' }}
        />
        <div className="relative z-10 container-site">
          <div className="max-w-2xl">
            <div className="section-label">
              <span className="section-label-line" />
              <span className="section-label-text section-label-text--light">Our Philosophy</span>
            </div>
            <h1
              className="font-royal font-normal leading-[1.06] mb-4"
              style={{ color: '#F8F1E5', fontSize: 'clamp(2.25rem, 5vw, 4.3rem)' }}
            >
              Not Just an Event.
              <br />
              <em className="font-accent italic" style={{ color: '#C6A15B' }}>
                A Royal Story Preserved.
              </em>
            </h1>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase"
              style={{ color: '#E8D5B5' }}
            >
              Begin Your Story <ArrowRight size={14} style={{ color: '#C6A15B' }} />
            </Link>
          </div>
        </div>
      </section>

      <StoryChapters
        imageOverrides={{
          'Chapter 01': {
            src: images.storyPage.chapters.invitation,
            alt: 'Indian bride and groom taking part in a traditional wedding ritual',
          },
          'Chapter 02': {
            src: images.storyPage.chapters.anticipation,
            alt: 'Intricate mehendi and wedding bangles during a bridal ritual',
          },
          'Chapter 03': {
            src: images.storyPage.chapters.celebration,
            alt: 'Family applying Haldi to an Indian bride during a wedding celebration',
          },
          'Chapter 04': {
            src: images.storyPage.chapters.emotions,
            alt: 'Indian wedding couple sharing a joyful moment during Haldi',
          },
          'Chapter 05': {
            src: images.storyPage.chapters.forever,
            alt: 'Indian groom dressed for a traditional wedding ceremony',
          },
        }}
      />
      <FinalCTA />
    </div>
  );
}
