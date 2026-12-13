import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const stories = [
  {
    slug: 'jamui-wedding-planning-checklist',
    category: 'Wedding Planning',
    label: 'Planning Guide',
    title: 'A practical wedding planning checklist for Jamui couples',
    image: '/images/gallery/wedding/image-001.webp',
    alt: 'Wedding celebration in the wedding photography gallery',
    paragraphs: [
      'Start with the guest list, date range and a realistic budget. These three decisions guide your venue, catering, décor and photography choices. In Jamui, Bihar, confirm travel, accommodation and local vendor availability early, especially when family members are arriving from other cities.',
      'Next, map each event from Haldi and Mehendi to the ceremony and reception. Assign a decision-maker for each family, keep a shared schedule, and reserve time for portraits and candid moments. A wedding planner can coordinate vendors and keep the celebration running smoothly without taking away its personal traditions.',
    ],
  },
  {
    slug: 'wedding-budget-bihar-jharkhand',
    category: 'Wedding Planning',
    label: 'Budget Guide',
    title: 'How to plan a thoughtful wedding budget in Bihar and Jharkhand',
    image: '/images/gallery/celebrations/image-001.webp',
    alt: 'Wedding celebration details from the company gallery',
    paragraphs: [
      'Separate must-haves from nice-to-haves before requesting quotes. Prioritize the venue, guest experience, food, photography and the rituals that matter to your families. Ask vendors for itemized proposals so you can compare what is included rather than choosing by headline price alone.',
      'Keep a contingency for transport, weather changes and last-minute guest needs. Whether you are planning in Patna, Gaya, Deoghar or another city, local travel and availability can affect the final budget. A clear schedule and one point of contact for each vendor help prevent avoidable costs.',
    ],
  },
  {
    slug: 'haldi-mehendi-sangeet-timeline',
    category: 'Rituals & Traditions',
    label: 'Celebration Guide',
    title: 'Build a relaxed Haldi, Mehendi and Sangeet wedding timeline',
    image: '/images/gallery/haldi/image-001.webp',
    alt: 'Haldi celebration from the company gallery',
    paragraphs: [
      'Give each pre-wedding event its own pace. Haldi is often most comfortable earlier in the day, Mehendi needs unhurried time for guests, and Sangeet benefits from a clear run of performances, dinner and dancing. Leave breathing room between events for outfit changes and family photographs.',
      'Share the final schedule with your planner, photographer, décor team and key family members. Build in a short portrait window and identify a relative who can help gather guests. This simple preparation helps preserve the joy of the rituals while keeping the day easy to follow.',
    ],
  },
  {
    slug: 'indian-wedding-photography-shot-list',
    category: 'Wedding Photography',
    label: 'Photography Guide',
    title: 'A wedding photography shot list that still leaves room for real moments',
    image: '/images/gallery/bride/image-001.webp',
    alt: 'Bridal portrait from the company gallery',
    paragraphs: [
      'Make a short, useful list rather than scripting every photograph. Include the people who must be photographed together, meaningful heirlooms, family groupings and any ceremony moments that are especially important to you. Share names and relationships with your photography team before the wedding.',
      'Leave the rest of the coverage open to candid photography. The laughter between rituals, a quiet exchange with a parent and spontaneous dancing often become the photographs couples treasure most. A balanced plan makes space for both timeless portraits and documentary storytelling.',
    ],
  },
  {
    slug: 'candid-wedding-photography-tips',
    category: 'Candid Photography',
    label: 'Photography Guide',
    title: 'How to feel natural in candid wedding photographs',
    image: '/images/gallery/candid/image-001.webp',
    alt: 'Candid wedding celebration moment from the company gallery',
    paragraphs: [
      'You do not need to perform for the camera to get meaningful candid photographs. Spend time with your guests, take in the rituals and focus on the people around you. Tell your photographer which family relationships and small traditions matter so they can anticipate those moments.',
      'A little practical preparation helps too: allow enough time between events, choose comfortable spaces for family portraits and avoid filling every minute of the schedule. These choices give your wedding photographer room to document real emotion across celebrations in Jamui, Bihar and throughout the region.',
    ],
  },
  {
    slug: 'pre-wedding-shoot-planning',
    category: 'Pre-Wedding',
    label: 'Shoot Planning',
    title: 'Plan a pre-wedding shoot that feels personal, not posed',
    image: '/images/gallery/pre-wedding/image-001.webp',
    alt: 'Pre-wedding portrait from the company gallery',
    paragraphs: [
      'Begin with the mood you want to remember: elegant portraits, a relaxed walk, a favourite shared activity or a fashion-led editorial. Choose outfits and a location that support that idea, and check travel time, permissions, light and weather before confirming the shoot.',
      'Talk through comfort levels and a simple shot plan with your photographer. A mix of guided portraits and natural interaction works well for couples who are new to being photographed. The result can feel polished while still reflecting your relationship and the character of Bihar or Jharkhand.',
    ],
  },
  {
    slug: 'cinematic-wedding-film-planning',
    category: 'Wedding Films',
    label: 'Film Guide',
    title: 'What to plan for a cinematic Indian wedding film',
    image: '/images/gallery/wedding/image-002.webp',
    alt: 'Wedding ceremony captured in the company gallery',
    paragraphs: [
      'A memorable wedding film depends on more than beautiful visuals. Share the event schedule, ceremony details, important speakers and any songs or family moments with your filmmakers in advance. This helps the crew plan coverage without interrupting the celebration.',
      'Ask about the deliverables you want, such as a short highlight film, ceremony edit or longer wedding story. Clear expectations around audio, delivery and the people whose voices matter most help your wedding videography team capture a film that brings the day back to life.',
    ],
  },
  {
    slug: 'commercial-brand-product-shoot-planning',
    category: 'Commercial Photography',
    label: 'Brand Shoot Guide',
    title: 'A simple brief for commercial, brand and product photography',
    image: '/images/gallery/brand-shoot/image-001.webp',
    alt: 'Brand photography example from the company gallery',
    paragraphs: [
      'A strong commercial shoot begins with a clear brief: who the images are for, where they will appear, what products or people need coverage and the feeling the brand wants to communicate. Share reference images, usage requirements and a shot list before production day.',
      'For product photography, plan surfaces, props, lighting and variations. For fashion, model portfolios or corporate portraits, confirm styling, call times and background options. A prepared brief helps a commercial photographer use the shoot efficiently and deliver a consistent visual library for your business.',
    ],
  },
  {
    slug: 'maternity-baby-shower-family-photography',
    category: 'Family Photography',
    label: 'Portrait Guide',
    title: 'Make room for comfort in maternity and baby-shower photography',
    image: '/images/gallery/baby-shower/image-001.webp',
    alt: 'Baby-shower celebration from the company gallery',
    paragraphs: [
      'Choose a session time and setting that feels comfortable, with space to rest and flexibility around the day. Simple wardrobe choices, familiar people and a few personal details can make maternity portraits feel warm and natural rather than overly staged.',
      'For baby showers and family celebrations, tell your photographer about the people, gifts and traditions you most want remembered. A combination of group portraits, décor details and candid interactions preserves both the occasion and the relationships behind it.',
    ],
  },
  {
    slug: 'wedding-vendor-coordination-checklist',
    category: 'Wedding Coordination',
    label: 'Planning Guide',
    title: 'A vendor coordination checklist for a smoother wedding day',
    image: '/images/gallery/celebrations/image-002.webp',
    alt: 'Wedding event details from the company gallery',
    paragraphs: [
      'Create one vendor sheet with names, phone numbers, arrival times, setup needs and the person responsible for approvals. Confirm the venue access window, power requirements, meal arrangements and rain plan with the relevant teams before the event week.',
      'On the day, a single coordinator should communicate schedule updates to the venue, décor, catering, photography and film teams. This is especially helpful for multi-event weddings and travelling guests in cities such as Bhagalpur, Munger, Ranchi and Dhanbad. Clear handoffs let families focus on celebrating.',
    ],
  },
];

export default function BlogPage() {
  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'The Big Wish Wedding Journal',
    description:
      'Wedding planning, photography, celebration and commercial shoot guides for couples and businesses in Bihar and Jharkhand.',
    url: 'https://thebigwishwedding.com/blog',
    blogPost: stories.map((story) => ({
      '@type': 'BlogPosting',
      headline: story.title,
      description: story.paragraphs.join(' '),
      image: `https://thebigwishwedding.com${story.image}`,
      url: `https://thebigwishwedding.com/blog#${story.slug}`,
      author: { '@type': 'Organization', name: 'The Big Wish Wedding Company' },
      publisher: { '@type': 'Organization', name: 'The Big Wish Wedding Company' },
    })),
  };

  return (
    <div style={{ background: '#F8F1E5' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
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
            Practical wedding planning, photography and shoot guides from The Big Wish Wedding Company, serving
            couples and businesses across Bihar and Jharkhand.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20">
        <div className="container-site">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {stories.map((story) => (
              <article
                id={story.slug}
                key={story.slug}
                className="border flex flex-col scroll-mt-24"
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
                      {story.label}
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
