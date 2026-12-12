import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { servicesData } from '../config/servicesData';
import WeddingImagePlaceholder from './WeddingImagePlaceholder';

export default function ServiceShowcase() {
  return (
    <section
      id="experiences-showcase"
      className="py-16 sm:py-20 md:py-24 lg:py-28"
      style={{ background: '#F0E5D5' }}
      aria-label="Royal Wedding Experiences"
    >
      <div className="container-site">
        <div className="max-w-2xl mb-12 md:mb-16">
          <div className="section-label">
            <span className="section-label-line" />
            <span className="section-label-text">The Royal Experiences</span>
          </div>
          <h2 className="section-heading mb-4">
            Every Celebration.{' '}
            <em
              className="font-accent"
              style={{ fontFamily: 'var(--font-accent)', fontStyle: 'italic', color: '#6B1835' }}
            >
              Curated in Royalty.
            </em>
          </h2>
          <p className="text-sm sm:text-base font-light leading-relaxed" style={{ color: '#30201B' }}>
            Explore each bespoke experience and step into its own dedicated gallery and story.
          </p>
        </div>

        {/* 9 Services: 1 col mobile, 2 cols tablet (first featured wide + 8 = 4 rows), 3 cols desktop (3x3 = 9 balanced) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {servicesData.map((service, idx) => (
            <Link
              key={service.slug}
              to={service.slug}
              className={`group relative overflow-hidden border flex flex-col justify-end min-h-[360px] sm:min-h-[390px] ${
                idx === 0 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
              style={{ borderColor: 'rgba(198,161,91,0.45)', background: '#451327' }}
            >
              {service.showcaseImage ? (
                <>
                  <img
                    src={service.showcaseImage}
                    alt={service.showcaseAlt}
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    style={{ objectPosition: 'center 18%' }}
                    loading="lazy"
                    decoding="async"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(48,32,27,0.94) 0%, rgba(107,24,53,0.48) 48%, rgba(48,32,27,0.12) 100%)',
                    }}
                  />
                </>
              ) : (
                <WeddingImagePlaceholder
                  label={`${service.shortTitle} experience image`}
                  className="absolute inset-0"
                  placement="top-center"
                  compact
                />
              )}

              <div className="relative z-10 p-6 sm:p-7">
                <span
                  className="block text-xs tracking-[0.26em] mb-1.5"
                  style={{ color: '#C6A15B', fontFamily: 'var(--font-body)' }}
                >
                  {service.num}
                </span>
                <h3
                  className="font-royal font-normal leading-tight mb-2"
                  style={{
                    color: '#F8F1E5',
                    fontFamily: 'var(--font-royal)',
                    fontSize: 'clamp(1.35rem, 2.2vw, 1.75rem)',
                  }}
                >
                  {service.shortTitle}
                </h3>
                <p
                  className="text-xs sm:text-sm font-light leading-relaxed mb-4 line-clamp-2"
                  style={{ color: '#E8D5B5', fontFamily: 'var(--font-body)' }}
                >
                  {service.intro}
                </p>
                <span
                  className="inline-flex items-center gap-1.5 text-xs tracking-[0.18em] uppercase transition-transform duration-300 group-hover:translate-x-1"
                  style={{ color: '#C6A15B', fontFamily: 'var(--font-body)' }}
                >
                  Explore Experience
                  <ArrowRight size={13} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
