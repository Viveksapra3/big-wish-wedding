import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const stories = [
  {
    category: 'Wedding Planning',
    date: 'A thoughtful guide',
    title: 'A wedding weekend that feels like your story',
    image: 'https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?w=1200&q=85&fm=webp',
    alt: 'Floral mandap prepared for a wedding ceremony',
    paragraphs: [
      'The best wedding weekends have a rhythm: a warm welcome, room for everyone to connect, and a ceremony that never feels rushed. Begin with the moments that matter most to you, then build the schedule around them.',
      'Share a simple itinerary with guests, leave breathing room between events, and choose a few personal details that make the celebration unmistakably yours. Thoughtful pacing lets you be present for every part of it.',
    ],
  },
  {
    category: 'Rituals & Traditions',
    date: 'A celebration guide',
    title: 'Bringing Haldi, Mehendi and Sangeet together',
    image: 'https://images.unsplash.com/photo-1595407753234-0882f1e77954?w=1200&q=85&fm=webp',
    alt: 'Colourful Indian wedding celebration details',
    paragraphs: [
      'Each pre-wedding celebration has its own energy. Let the Haldi feel bright and relaxed, give Mehendi a comfortable pace, and let the Sangeet build into a joyful evening of music and dancing.',
      'A shared colour story or a small family tradition can connect the events without making them feel alike. Plan around your guests’ comfort and the moments you most want to remember.',
    ],
  },
  {
    category: 'Wedding Keepsakes',
    date: 'For the moments after',
    title: 'How to make your wedding photographs feel timeless',
    image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1200&q=85&fm=webp',
    alt: 'A couple sharing a joyful candid moment',
    paragraphs: [
      'A timeless wedding gallery holds more than portraits. It gathers the small gestures, the generations together, the quiet anticipation, and the spontaneous laughter that made the day yours.',
      'Make a short list of people and moments you care about, then trust your photographer to notice what unfolds naturally. A mix of candid frames and considered portraits will tell the fuller story.',
    ],
  },
];

export default function BlogPage() {
  return (
    <div style={{ background: '#F8F1E5' }}>
      <section className="pt-14 pb-12 sm:pt-18 sm:pb-14" style={{ background: '#F0E5D5' }}>
        <div className="container-site">
          <div className="section-label">
            <span className="section-label-line" />
            <span className="section-label-text">The Wedding Journal</span>
          </div>
          <h1 className="section-heading mb-4">
            Notes on the art of{' '}
            <em className="font-accent italic" style={{ color: '#6B1835' }}>
              celebration.
            </em>
          </h1>
          <p className="text-sm sm:text-base font-light leading-relaxed max-w-xl" style={{ color: '#30201B' }}>
            Ideas, traditions and thoughtful details for making every wedding celebration feel like your own.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20">
        <div className="container-site">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {stories.map((story) => (
              <article
                key={story.title}
                className="border flex flex-col"
                style={{ background: '#F0E5D5', borderColor: '#DCC8AC' }}
              >
                <img
                  src={story.image}
                  alt={story.alt}
                  className="w-full aspect-[4/3] object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="text-[10px] tracking-[0.2em] uppercase" style={{ color: '#6B1835' }}>
                      {story.category}
                    </span>
                    <span className="text-[10px] tracking-[0.12em] uppercase" style={{ color: '#806D5B' }}>
                      {story.date}
                    </span>
                  </div>
                  <h2 className="font-royal text-2xl sm:text-[1.7rem] leading-tight mb-4" style={{ color: '#451327' }}>
                    {story.title}
                  </h2>
                  <div className="space-y-3 text-sm font-light leading-relaxed" style={{ color: '#30201B' }}>
                    {story.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 mt-6 pt-4 border-t text-xs tracking-[0.16em] uppercase"
                    style={{ color: '#6B1835', borderColor: '#DCC8AC' }}
                  >
                    Plan your celebration <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
