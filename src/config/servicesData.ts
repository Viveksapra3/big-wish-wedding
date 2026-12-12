import { getGalleryPhotos } from './assets';

export interface ServicePageData {
  slug: string;
  num: string;
  shortTitle: string;
  title: string;
  headline: string;
  intro: string;
  description: string[];
  heroImage: string | null;
  heroAlt: string;
  showcaseImage: string | null;
  showcaseAlt: string;
  craftImage: string | null;
  craftAlt: string;
  layoutVariant: 'royal-arch' | 'editorial-split' | 'cinema-wide' | 'intimate-frame';
  highlights: string[];
  gallery: { src: string; alt: string }[];
  closingStatement: string;
  whatsappMessage: string;
}

export const servicesData: ServicePageData[] = [
  {
    slug: '/weddings',
    num: '01',
    shortTitle: 'Weddings & Royal Celebrations',
    title: 'Weddings & Royal Celebrations',
    headline: 'Your Royal Celebration Begins Here.',
    intro:
      'From the first sketch of your dream venue to the final emotional farewell, we orchestrate every ritual and celebration with royal grace and effortless precision.',
    description: [
      'An Indian wedding is not a single day — it is a tapestry of rituals, music, colour, and family bonds woven across days of celebration.',
      'We handle end-to-end wedding planning, venue styling, floral mandap design, hospitality coordination, and seamless execution across Haldi, Mehendi, Sangeet, Wedding Ceremonies, and Grand Receptions.',
    ],
    heroImage: '/images/wedding/service-wedding-couple.webp',
    heroAlt: 'Indian bride and groom in traditional wedding attire at a reception',
    showcaseImage: '/images/wedding/service-wedding-mandap.webp',
    showcaseAlt: 'Indian couple performing a wedding ritual beneath a mandap',
    craftImage: null,
    craftAlt: 'Indian wedding planning detail',
    layoutVariant: 'royal-arch',
    highlights: [
      'Royal Wedding Planning',
      'End-to-End Wedding Coordination',
      'Haldi & Mehendi',
      'Sangeet Nights',
      'Sacred Wedding Ceremonies',
      'Grand Receptions',
      'Mandap & Venue Decoration',
      'Guest & Event Coordination',
    ],
    gallery: getGalleryPhotos(['Wedding', 'Haldi', 'Celebrations']),
    closingStatement: 'Every ritual honoured. Every guest cherished. Every wish fulfilled.',
    whatsappMessage: 'Hello The Big Wish Wedding Company! I would love to enquire about Weddings & Royal Celebrations.',
  },
  {
    slug: '/wedding-photography',
    num: '02',
    shortTitle: 'Wedding Photography',
    title: 'Wedding Photography',
    headline: 'Every Frame, A Story Worth Remembering.',
    intro:
      'Timeless portraits and sacred rituals captured with royal poise, natural light, and editorial artistry.',
    description: [
      'Your wedding photographs are the heirlooms your family will return to for generations. We blend traditional portraiture with refined editorial framing.',
      'From the quiet grace of bridal and groom portraits to the grandeur of family group photographs and sacred rituals, every frame is composed with care.',
    ],
    heroImage: '/images/wedding/service-photography-bride.webp',
    heroAlt: 'Indian bride in a red wedding sari and traditional jewelry',
    showcaseImage: '/images/wedding/service-photography-couple.webp',
    showcaseAlt: 'Indian bride and groom in traditional wedding attire',
    craftImage: null,
    craftAlt: 'Indian wedding photography detail',
    layoutVariant: 'editorial-split',
    highlights: [
      'Traditional Wedding Photography',
      'Regal Couple Portraits',
      'Bridal Portraits',
      'Groom Portraits',
      'Family & Heritage Portraits',
      'Sacred Wedding Rituals',
      'Curated Group Photography',
    ],
    gallery: getGalleryPhotos(['Bride', 'Wedding']),
    closingStatement: 'Composed like fine art. Felt like the day itself.',
    whatsappMessage: 'Hello The Big Wish Wedding Company! I would love to enquire about Wedding Photography.',
  },
  {
    slug: '/wedding-films',
    num: '03',
    shortTitle: 'Cinematic Wedding Films',
    title: 'Cinematic Wedding Films',
    headline: 'Relive Your Wedding Like a Beautiful Film.',
    intro:
      'Movement, music, vows, and the unspoken glances in between — woven into a cinema-grade wedding film.',
    description: [
      'Some memories need sound and motion to be felt all over again. Our filmmaking team crafts atmospheric wedding trailers, highlight reels, and full storytelling films.',
      'With natural audio, thoughtful pacing, and rich colour grading, your wedding film feels like an intimate cinema feature.',
    ],
    heroImage: '/images/wedding/service-films-sikh-couple.webp',
    heroAlt: 'Sikh Indian bride and groom in traditional wedding attire',
    showcaseImage: '/images/wedding/service-films-couple.webp',
    showcaseAlt: 'Indian newlyweds posing in traditional wedding attire',
    craftImage: null,
    craftAlt: 'Indian wedding film detail',
    layoutVariant: 'cinema-wide',
    highlights: [
      'Cinematic Wedding Films',
      'Teaser & Wedding Trailers',
      'Highlight Films',
      'Narrative Storytelling Videos',
      'Multi-Camera Cinematography',
    ],
    gallery: getGalleryPhotos(['Wedding', 'Celebrations']),
    closingStatement: 'Hear the laughter. Feel the vows. Forever in motion.',
    whatsappMessage: 'Hello The Big Wish Wedding Company! I would love to enquire about Cinematic Wedding Films.',
  },
  {
    slug: '/candid-photography',
    num: '04',
    shortTitle: 'Candid Photography',
    title: 'Candid Photography',
    headline: 'The Most Beautiful Moments Are Never Planned.',
    intro:
      'A father’s quiet tear, a spontaneous burst of laughter during rituals, a fleeting look across the courtyard.',
    description: [
      'We observe silently and anticipate emotion before it unfolds. Candid photography is about presence — being invisible enough that everyone stays completely themselves.',
      'These unscripted frames often become the most treasured photographs in your entire wedding collection.',
    ],
    heroImage: '/images/wedding/service-candid-sangeet.webp',
    heroAlt: 'Indian wedding guests celebrating with the newlyweds',
    showcaseImage: '/images/wedding/service-candid-family.webp',
    showcaseAlt: 'Indian groom sharing a joyful moment with wedding guests',
    craftImage: null,
    craftAlt: 'Indian wedding candid photography detail',
    layoutVariant: 'intimate-frame',
    highlights: [
      'Genuine Emotional Reactions',
      'Natural Unposed Expressions',
      'Intimate Ritual Moments',
      'Warm Family Interactions',
      'Spontaneous Joy & Tears',
    ],
    gallery: getGalleryPhotos(['Candid']),
    closingStatement: 'Real feelings, preserved just as they happened.',
    whatsappMessage: 'Hello The Big Wish Wedding Company! I would love to enquire about Candid Photography.',
  },
  {
    slug: '/pre-wedding',
    num: '05',
    shortTitle: 'Pre-Wedding & Couple Shoots',
    title: 'Pre-Wedding & Couple Shoots',
    headline: 'Before Forever Begins, There Is Your Story.',
    intro:
      'Step away from the whirlwind of wedding preparations into serene spaces crafted just for the two of you.',
    description: [
      'Your pre-wedding shoot is a celebration of your chemistry, your story, and your anticipation before the big day.',
      'From heritage palaces and architectural courtyards to golden-hour landscapes and cinematic couple films, we direct relaxed, romantic sessions tailored to your personality.',
    ],
    heroImage: '/images/wedding/service-prewedding-road.webp',
    heroAlt: 'Indian couple in traditional wedding attire during an outdoor portrait session',
    showcaseImage: '/images/wedding/service-prewedding-walk.webp',
    showcaseAlt: 'Indian couple walking together outdoors in traditional attire',
    craftImage: null,
    craftAlt: 'Indian pre-wedding photography detail',
    layoutVariant: 'royal-arch',
    highlights: [
      'Romantic Couple Shoots',
      'Destination-Style Photography',
      'Cinematic Couple Films',
      'Bespoke Styling & Concepts',
      'Golden-Hour Outdoor Shoots',
    ],
    gallery: getGalleryPhotos(['Pre-Wedding']),
    closingStatement: 'Just the two of you, before the world joins the celebration.',
    whatsappMessage: 'Hello The Big Wish Wedding Company! I would love to enquire about a Pre-Wedding & Couple Shoot.',
  },
  {
    slug: '/model-fashion-shoots',
    num: '06',
    shortTitle: 'Model & Fashion Photography',
    title: 'Model & Fashion Photography',
    headline: 'Confidence, Character and Creativity in Every Frame.',
    intro:
      'High-fashion editorial lighting, expressive styling, and striking portraits crafted with magazine-grade direction.',
    description: [
      'Whether building a signature modelling portfolio, showcasing bridal couture, or creating an editorial fashion story, we bring art direction and precision lighting to every shoot.',
      'Each frame balances poise, texture, and visual storytelling.',
    ],
    heroImage: '/images/wedding/service-fashion-portrait.webp',
    heroAlt: 'Indian bride wearing a red and gold bridal lehenga',
    showcaseImage: '/images/wedding/service-fashion-bride.webp',
    showcaseAlt: 'Indian bride in a red sari and wedding jewelry',
    craftImage: null,
    craftAlt: 'Indian bridal fashion photography detail',
    layoutVariant: 'editorial-split',
    highlights: [
      'Editorial Fashion Photography',
      'Model Portfolio Shoots',
      'Couture & Bridal Lookbooks',
      'Creative Art Direction',
      'Expressive Studio & Outdoor Portraits',
    ],
    gallery: getGalleryPhotos(['Brand Shoot']),
    closingStatement: 'Bold vision, refined craft, unforgettable presence.',
    whatsappMessage: 'Hello The Big Wish Wedding Company! I would love to enquire about Model & Fashion Photography.',
  },
  {
    slug: '/maternity',
    num: '07',
    shortTitle: 'Maternity Photography',
    title: 'Maternity Photography',
    headline: 'A New Beginning. A Story Already Filled With Love.',
    intro:
      'Gentle, intimate, and timeless imagery celebrating the quiet wonder of welcoming a new life.',
    description: [
      'Motherhood and growing families deserve portraits filled with warmth, softness, and dignity.',
      'We create calm, thoughtfully styled maternity sessions for expecting mothers, couples, and families in natural light or curated indoor settings.',
    ],
    heroImage: null,
    heroAlt: 'Verified Indian wedding imagery pending',
    showcaseImage: null,
    showcaseAlt: 'Verified Indian wedding imagery pending',
    craftImage: null,
    craftAlt: 'Verified Indian wedding imagery pending',
    layoutVariant: 'intimate-frame',
    highlights: [
      'Graceful Maternity Portraits',
      'Couple Maternity Sessions',
      'Family & Sibling Portraits',
      'Soft Natural-Light Styling',
      'Themed Keepsake Concepts',
    ],
    gallery: [],
    closingStatement: 'Honouring the love that arrives long before the first cry.',
    whatsappMessage: 'Hello The Big Wish Wedding Company! I would love to enquire about Maternity Photography.',
  },
  {
    slug: '/celebrations',
    num: '08',
    shortTitle: 'Parties & Private Celebrations',
    title: 'Parties & Private Celebrations',
    headline: 'Every Celebration Deserves Its Own Spotlight.',
    intro:
      'Milestones, birthdays, anniversaries, and private gatherings curated with the same royal warmth and visual finesse.',
    description: [
      'Life’s happiest chapters extend far beyond the wedding day — milestone birthdays, intimate anniversaries, engagement soirées, and family functions.',
      'We bring full event styling, coordination, and evocative photography so you can be fully present with the people you love.',
    ],
    heroImage: null,
    heroAlt: 'Verified Indian wedding imagery pending',
    showcaseImage: '/images/wedding/service-private-celebrations.webp',
    showcaseAlt: 'Indian bride participating in a traditional wedding ceremony',
    craftImage: null,
    craftAlt: 'Verified Indian wedding imagery pending',
    layoutVariant: 'cinema-wide',
    highlights: [
      'Milestone Birthday Celebrations',
      'Private Soirées & Anniversaries',
      'Engagement & Roka Functions',
      'Family Gatherings',
      'Event Styling & Photography',
    ],
    gallery: getGalleryPhotos(['Celebrations', 'Baby Shower', 'Haldi']),
    closingStatement: 'Gather the people you love. We will take care of the magic.',
    whatsappMessage: 'Hello The Big Wish Wedding Company! I would love to enquire about Parties & Private Celebrations.',
  },
  {
    slug: '/albums-and-frames',
    num: '09',
    shortTitle: 'Albums & Photo Frames',
    title: 'Albums & Photo Frames',
    headline: 'Memories Deserve More Than a Digital Screen.',
    intro:
      'Heirloom-grade wedding albums, museum-quality prints, and bespoke frames crafted to be held and passed down.',
    description: [
      'Digital files live on phones and drives; printed memories live in your home and in your hands.',
      'We carefully sequence your wedding story into handcrafted lay-flat albums, linen and velvet presentation boxes, and custom-framed fine art prints.',
    ],
    heroImage: null,
    heroAlt: 'Verified Indian wedding imagery pending',
    showcaseImage: '/images/wedding/service-albums.webp',
    showcaseAlt: 'Indian bride and groom in traditional wedding attire',
    craftImage: null,
    craftAlt: 'Verified Indian wedding imagery pending',
    layoutVariant: 'editorial-split',
    highlights: [
      'Handcrafted Royal Wedding Albums',
      'Custom Story Sequencing',
      'Museum-Grade Framed Prints',
      'Linen & Velvet Keepsake Boxes',
      'Parent & Family Gift Albums',
    ],
    gallery: getGalleryPhotos(['Wedding', 'Bride', 'Candid']),
    closingStatement: 'Tangible keepsakes made to outlast every trend.',
    whatsappMessage: 'Hello The Big Wish Wedding Company! I would love to enquire about Albums & Photo Frames.',
  },
];
