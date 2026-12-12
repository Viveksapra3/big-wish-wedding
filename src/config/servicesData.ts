export interface ServicePageData {
  slug: string;
  num: string;
  shortTitle: string;
  title: string;
  headline: string;
  intro: string;
  description: string[];
  heroImage: string;
  heroAlt: string;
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
    heroImage: 'https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?w=1800&q=85&fm=webp',
    heroAlt: 'Royal Indian wedding palace courtyard celebration',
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
    gallery: [
      { src: 'https://images.unsplash.com/photo-1595407753234-0882f1e77954?w=900&q=80&fm=webp', alt: 'Royal mandap and floral arch' },
      { src: 'https://images.unsplash.com/photo-1510076857177-7470076d4098?w=900&q=80&fm=webp', alt: 'Palace courtyard wedding decor' },
      { src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=900&q=80&fm=webp', alt: 'Evening reception floral arrangement' },
      { src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900&q=80&fm=webp', alt: 'Grand chandelier dining hall' },
    ],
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
    heroImage: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1800&q=85&fm=webp',
    heroAlt: 'Bridal portrait at an Indian wedding',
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
    gallery: [
      { src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=900&q=80&fm=webp', alt: 'Couple wedding ceremony portrait' },
      { src: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=900&q=80&fm=webp', alt: 'Bride and groom timeless frame' },
      { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=80&fm=webp', alt: 'Wedding celebration portrait' },
      { src: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?w=900&q=80&fm=webp', alt: 'Classic couple portrait' },
    ],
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
    heroImage: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=1800&q=85&fm=webp',
    heroAlt: 'Cinematic wedding film frame',
    layoutVariant: 'cinema-wide',
    highlights: [
      'Cinematic Wedding Films',
      'Teaser & Wedding Trailers',
      'Highlight Films',
      'Narrative Storytelling Videos',
      'Multi-Camera Cinematography',
    ],
    gallery: [
      { src: 'https://images.unsplash.com/photo-1505932794465-147d1f1b2c97?w=900&q=80&fm=webp', alt: 'Evening wedding lights film still' },
      { src: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=900&q=80&fm=webp', alt: 'Golden hour wedding film frame' },
      { src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=900&q=80&fm=webp', alt: 'Couple walking in cinematic light' },
      { src: 'https://images.unsplash.com/photo-1510076857177-7470076d4098?w=900&q=80&fm=webp', alt: 'Celebration film frame' },
    ],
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
    heroImage: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1800&q=85&fm=webp',
    heroAlt: 'Spontaneous candid wedding laughter',
    layoutVariant: 'intimate-frame',
    highlights: [
      'Genuine Emotional Reactions',
      'Natural Unposed Expressions',
      'Intimate Ritual Moments',
      'Warm Family Interactions',
      'Spontaneous Joy & Tears',
    ],
    gallery: [
      { src: 'https://images.unsplash.com/photo-1546032996-6dfacbacbf3f?w=900&q=80&fm=webp', alt: 'Candid family hug' },
      { src: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=900&q=80&fm=webp', alt: 'Couple candid smile' },
      { src: 'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=900&q=80&fm=webp', alt: 'Quiet affectionate moment' },
      { src: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=900&q=80&fm=webp', alt: 'Celebration joy' },
    ],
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
    heroImage: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=1800&q=85&fm=webp',
    heroAlt: 'Romantic pre-wedding couple photography',
    layoutVariant: 'royal-arch',
    highlights: [
      'Romantic Couple Shoots',
      'Destination-Style Photography',
      'Cinematic Couple Films',
      'Bespoke Styling & Concepts',
      'Golden-Hour Outdoor Shoots',
    ],
    gallery: [
      { src: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=900&q=80&fm=webp', alt: 'Couple golden hour walk' },
      { src: 'https://images.unsplash.com/photo-1525772764200-be829a350797?w=900&q=80&fm=webp', alt: 'Romantic couple embrace' },
      { src: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=900&q=80&fm=webp', alt: 'Pre-wedding outdoor portrait' },
      { src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=900&q=80&fm=webp', alt: 'Couple in soft sunlight' },
    ],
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
    heroImage: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1800&q=85&fm=webp',
    heroAlt: 'Editorial fashion photography session',
    layoutVariant: 'editorial-split',
    highlights: [
      'Editorial Fashion Photography',
      'Model Portfolio Shoots',
      'Couture & Bridal Lookbooks',
      'Creative Art Direction',
      'Expressive Studio & Outdoor Portraits',
    ],
    gallery: [
      { src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=900&q=80&fm=webp', alt: 'Editorial bridal couture look' },
      { src: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?w=900&q=80&fm=webp', alt: 'Fine art portrait composition' },
      { src: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=900&q=80&fm=webp', alt: 'Dramatic editorial frame' },
      { src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=900&q=80&fm=webp', alt: 'Expressive fashion portrait' },
    ],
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
    heroImage: 'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=1800&q=85&fm=webp',
    heroAlt: 'Warm intimate maternity photography',
    layoutVariant: 'intimate-frame',
    highlights: [
      'Graceful Maternity Portraits',
      'Couple Maternity Sessions',
      'Family & Sibling Portraits',
      'Soft Natural-Light Styling',
      'Themed Keepsake Concepts',
    ],
    gallery: [
      { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=80&fm=webp', alt: 'Warm couple embrace' },
      { src: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=900&q=80&fm=webp', alt: 'Soft golden light portrait' },
      { src: 'https://images.unsplash.com/photo-1546032996-6dfacbacbf3f?w=900&q=80&fm=webp', alt: 'Family affection portrait' },
      { src: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=900&q=80&fm=webp', alt: 'Couple looking ahead' },
    ],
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
    heroImage: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1800&q=85&fm=webp',
    heroAlt: 'Luxury private celebration and banquet',
    layoutVariant: 'cinema-wide',
    highlights: [
      'Milestone Birthday Celebrations',
      'Private Soirées & Anniversaries',
      'Engagement & Roka Functions',
      'Family Gatherings',
      'Event Styling & Photography',
    ],
    gallery: [
      { src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=900&q=80&fm=webp', alt: 'Floral celebration centerpiece' },
      { src: 'https://images.unsplash.com/photo-1505932794465-147d1f1b2c97?w=900&q=80&fm=webp', alt: 'Warm evening lights at celebration' },
      { src: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=900&q=80&fm=webp', alt: 'Festive celebration gathering' },
      { src: 'https://images.unsplash.com/photo-1510076857177-7470076d4098?w=900&q=80&fm=webp', alt: 'Evening celebration ambiance' },
    ],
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
    heroImage: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=1800&q=85&fm=webp',
    heroAlt: 'Handcrafted wedding keepsakes and albums',
    layoutVariant: 'editorial-split',
    highlights: [
      'Handcrafted Royal Wedding Albums',
      'Custom Story Sequencing',
      'Museum-Grade Framed Prints',
      'Linen & Velvet Keepsake Boxes',
      'Parent & Family Gift Albums',
    ],
    gallery: [
      { src: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=900&q=80&fm=webp', alt: 'Curated wedding keepsake details' },
      { src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=900&q=80&fm=webp', alt: 'Timeless printed collection' },
      { src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=900&q=80&fm=webp', alt: 'Couple portrait ready for framing' },
      { src: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=900&q=80&fm=webp', alt: 'Signature album spread' },
    ],
    closingStatement: 'Tangible keepsakes made to outlast every trend.',
    whatsappMessage: 'Hello The Big Wish Wedding Company! I would love to enquire about Albums & Photo Frames.',
  },
];
