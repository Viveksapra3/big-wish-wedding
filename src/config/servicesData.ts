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
    heroImage: '/images/experiences/weddings/hero.webp',
    heroAlt: 'Floral Indian wedding mandap set in a royal courtyard',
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
      { src: '/images/experiences/weddings/frame-01.webp', alt: 'Indian bride and groom in traditional wedding attire beneath an ornate Rajasthan palace pavilion' },
      { src: '/images/experiences/weddings/frame-02.webp', alt: 'Bride in a red lehenga ascending flower-lined palace steps for a royal Indian wedding' },
      { src: '/images/experiences/weddings/frame-03.webp', alt: 'Royal North Indian wedding procession with red ceremonial umbrellas in a palace courtyard' },
      { src: '/images/experiences/weddings/frame-04.webp', alt: 'Indian groom on a decorated horse during a North Indian baraat procession' },
      { src: '/images/experiences/weddings/frame-05.webp', alt: 'Rajput groom in vibrant yellow wedding attire holding a ceremonial sword' },
      { src: '/images/experiences/weddings/frame-06.webp', alt: 'Groom in traditional Indian wedding attire at a lavish Delhi wedding venue' },
      { src: '/images/experiences/weddings/frame-07.webp', alt: 'Rajasthani bride in traditional red wedding attire and jewellery' },
      { src: '/images/experiences/weddings/frame-08.webp', alt: 'Punjabi bride and groom in traditional wedding attire' },
      { src: '/images/experiences/weddings/frame-09.webp', alt: 'Indian wedding couple in traditional attire beneath an ornate Jaipur pavilion' },
      { src: '/images/experiences/weddings/frame-10.webp', alt: 'Punjabi wedding couple and family taking part in a traditional ceremony' },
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
    heroImage: '/images/experiences/wedding-photography/hero.webp',
    heroAlt: 'Indian bride in traditional attire posing outdoors',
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
      { src: '/images/experiences/wedding-photography/frame-01.webp', alt: 'Indian bride in green bridal attire showing her henna' },
      { src: '/images/experiences/wedding-photography/frame-02.webp', alt: 'Close-up bridal portrait with henna and traditional jewelry' },
      { src: '/images/experiences/wedding-photography/frame-03.webp', alt: 'Indian bride posing in a red wedding lehenga' },
      { src: '/images/experiences/wedding-photography/frame-04.webp', alt: 'Indian bride holding a bouquet in an embroidered wedding outfit' },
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
    heroImage: '/images/experiences/wedding-films/hero.webp',
    heroAlt: 'Wedding photographer capturing a traditional South Asian bride and groom',
    layoutVariant: 'cinema-wide',
    highlights: [
      'Cinematic Wedding Films',
      'Teaser & Wedding Trailers',
      'Highlight Films',
      'Narrative Storytelling Videos',
      'Multi-Camera Cinematography',
    ],
    gallery: [
      { src: '/images/experiences/wedding-films/frame-01.webp', alt: 'Wedding cinematographer filming beneath a colorful Indian celebration backdrop' },
      { src: '/images/experiences/wedding-films/frame-02.webp', alt: 'Cameraman filming at a floral Indian wedding stage' },
      { src: '/images/experiences/wedding-films/frame-03.webp', alt: 'Cinematographer filming an illuminated Indian wedding venue' },
      { src: '/images/experiences/wedding-films/frame-04.webp', alt: 'Cinematic close-up of an Indian bride with traditional jewelry and henna' },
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
    heroImage: '/images/experiences/candid-photography/hero.webp',
    heroAlt: 'Indian bride sharing an emotional family embrace during a wedding',
    layoutVariant: 'intimate-frame',
    highlights: [
      'Genuine Emotional Reactions',
      'Natural Unposed Expressions',
      'Intimate Ritual Moments',
      'Warm Family Interactions',
      'Spontaneous Joy & Tears',
    ],
    gallery: [
      { src: '/images/experiences/candid-photography/frame-01.webp', alt: 'Indian bride comforted by a loved one in a candid wedding moment' },
      { src: '/images/experiences/candid-photography/frame-02.webp', alt: 'Indian family smiling together during wedding celebrations' },
      { src: '/images/experiences/candid-photography/frame-03.webp', alt: 'Family celebrating together at an Indian Haldi ceremony' },
      { src: '/images/experiences/candid-photography/frame-04.webp', alt: 'Guests dancing joyfully at an Indian wedding celebration' },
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
    heroImage: '/images/experiences/pre-wedding/hero.webp',
    heroAlt: 'Indian couple in pastel traditional attire at a heritage palace',
    layoutVariant: 'royal-arch',
    highlights: [
      'Romantic Couple Shoots',
      'Destination-Style Photography',
      'Cinematic Couple Films',
      'Bespoke Styling & Concepts',
      'Golden-Hour Outdoor Shoots',
    ],
    gallery: [
      { src: '/images/experiences/pre-wedding/frame-01.webp', alt: 'Indian couple posing in traditional attire at a historic fort' },
      { src: '/images/experiences/pre-wedding/frame-02.webp', alt: 'Indian couple in wedding attire sharing an indoor portrait' },
      { src: '/images/experiences/pre-wedding/frame-03.webp', alt: 'Indian couple in traditional attire at an ancient temple' },
      { src: '/images/experiences/pre-wedding/frame-04.webp', alt: 'Bengali couple in maroon traditional outfits on a garden path' },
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
    heroImage: '/images/experiences/fashion/hero.webp',
    heroAlt: 'Model in a traditional red Indian sari in a fashion portrait',
    layoutVariant: 'editorial-split',
    highlights: [
      'Editorial Fashion Photography',
      'Model Portfolio Shoots',
      'Couture & Bridal Lookbooks',
      'Creative Art Direction',
      'Expressive Studio & Outdoor Portraits',
    ],
    gallery: [
      { src: '/images/experiences/fashion/frame-01.webp', alt: 'Editorial portrait in embroidered Indian bridal attire' },
      { src: '/images/experiences/fashion/frame-02.webp', alt: 'Indian fashion portrait highlighting traditional jewelry' },
      { src: '/images/experiences/fashion/frame-03.webp', alt: 'Model in a red shawl and ivory Indian sari' },
      { src: '/images/experiences/fashion/frame-04.webp', alt: 'Model wearing a blue embroidered Indian sari in an outdoor portrait' },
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
    heroImage: '/images/experiences/maternity/hero.webp',
    heroAlt: 'Expectant mother in a pink traditional sari at a maternity photo session',
    layoutVariant: 'intimate-frame',
    highlights: [
      'Graceful Maternity Portraits',
      'Couple Maternity Sessions',
      'Family & Sibling Portraits',
      'Soft Natural-Light Styling',
      'Themed Keepsake Concepts',
    ],
    gallery: [
      { src: '/images/experiences/maternity/frame-01.webp', alt: 'Couple sharing a gentle moment during an Indian maternity portrait' },
      { src: '/images/experiences/maternity/frame-02.webp', alt: 'Expectant mother in a purple sari beneath colorful floral decor' },
      { src: '/images/experiences/maternity/frame-03.webp', alt: 'Henna-adorned hands framing a baby bump in a maternity portrait' },
      { src: '/images/experiences/maternity/frame-04.webp', alt: 'Couple celebrating their new arrival in traditional attire' },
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
    heroImage: '/images/experiences/celebrations/hero.webp',
    heroAlt: 'Indian family celebrating together at a Haldi ceremony',
    layoutVariant: 'cinema-wide',
    highlights: [
      'Milestone Birthday Celebrations',
      'Private Soirées & Anniversaries',
      'Engagement & Roka Functions',
      'Family Gatherings',
      'Event Styling & Photography',
    ],
    gallery: [
      { src: '/images/experiences/celebrations/frame-01.webp', alt: 'Close-up of intricate Mehendi at an Indian celebration' },
      { src: '/images/experiences/celebrations/frame-02.webp', alt: 'Indian family celebrating together around festive lights' },
      { src: '/images/experiences/celebrations/frame-03.webp', alt: 'Guests dancing during a colorful Indian Sangeet celebration' },
      { src: '/images/experiences/celebrations/frame-04.webp', alt: 'Bride dancing in traditional attire at an Indian celebration' },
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
    heroImage: '/images/experiences/albums/hero.webp',
    heroAlt: 'Handcrafted wedding photo albums displayed as keepsakes',
    layoutVariant: 'editorial-split',
    highlights: [
      'Handcrafted Royal Wedding Albums',
      'Custom Story Sequencing',
      'Museum-Grade Framed Prints',
      'Linen & Velvet Keepsake Boxes',
      'Parent & Family Gift Albums',
    ],
    gallery: [
      { src: '/images/experiences/albums/frame-01.webp', alt: 'Indian bride in a richly embroidered red lehenga, photographed for a wedding keepsake' },
      { src: '/images/experiences/albums/frame-02.webp', alt: 'Indian groom signing the marriage register in traditional attire' },
      { src: '/images/experiences/albums/frame-03.webp', alt: 'Indian bride portrait with a red veil and traditional gold jewelry' },
      { src: '/images/experiences/albums/frame-04.webp', alt: 'Linen wedding album and keepsake presentation box' },
    ],
    closingStatement: 'Tangible keepsakes made to outlast every trend.',
    whatsappMessage: 'Hello The Big Wish Wedding Company! I would love to enquire about Albums & Photo Frames.',
  },
];
