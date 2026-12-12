import { Link } from 'react-router-dom';
import StoryChapters from '../components/StoryChapters';
import FinalCTA from '../components/FinalCTA';
import { images } from '../config/assets';
import { ArrowRight } from 'lucide-react';

export default function Story() {
  return (
    <div>
      {/* Story Hero */}
      <section
        className="relative min-h-[440px] h-[62svh] max-h-[660px] flex items-end pt-12 pb-14 overflow-hidden"
        style={{ background: '#451327' }}
      >
        <img
          src={images.chapters.invitation}
          alt="Royal palace wedding courtyard"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(48,32,27,0.9) 0%, rgba(107,24,53,0.48) 55%, rgba(48,32,27,0.35) 100%)',
          }}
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

      <StoryChapters />
      <FinalCTA />
    </div>
  );
}
