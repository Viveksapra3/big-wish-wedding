// ─── Central Media & Brand Configuration ────────────────────────────────────
// All imagery, video carousel clips, and contact details live here.
// Replace temporary Unsplash photography and empty videoSrc strings with
// THE BIG WISH WEDDING COMPANY's original portfolio assets when ready.

const gallerySections = [
  { slug: 'baby-shower', category: 'Baby Shower', count: 6 },
  { slug: 'brand-shoot', category: 'Brand Shoot', count: 12 },
  { slug: 'bride', category: 'Bride', count: 6 },
  { slug: 'candid', category: 'Candid', count: 46 },
  { slug: 'celebrations', category: 'Celebrations', count: 40 },
  { slug: 'haldi', category: 'Haldi', count: 17 },
  { slug: 'pre-wedding', category: 'Pre-Wedding', count: 1 },
  { slug: 'wedding', category: 'Wedding', count: 17 },
] as const;

const galleryImages = gallerySections.flatMap(({ slug, category, count }) =>
  Array.from({ length: count }, (_, index) => ({
    src: `/images/gallery/${slug}/image-${String(index + 1).padStart(3, '0')}.webp`,
    alt: `${category} gallery photo ${index + 1}`,
    category,
  }))
);

export const images = {
  gate: {
    fortExterior: '/images/royal-fort-exterior.jpg',
    courtyard: '/images/royal-courtyard.jpg',
    coupleCourtyard: '/images/royal-couple-courtyard.jpg',
    doorPanel: '/images/royal-door-panel.jpg',
    introVideo: '/videos/royal-intro.webm',
    alt: 'Illuminated royal Indian wedding palace courtyard',
  },
  hero: {
    main: 'https://images.unsplash.com/photo-1595407753234-0882f1e77954?w=1920&q=85&fm=webp',
    alt: 'Royal Indian wedding celebration with floral mandap and warm golden light',
  },
  chapters: {
    invitation: 'https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?w=1200&q=85&fm=webp',
    anticipation: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1200&q=85&fm=webp',
    celebration: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&q=85&fm=webp',
    emotions: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1200&q=85&fm=webp',
    forever: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=1200&q=85&fm=webp',
  },
  transition: 'https://images.unsplash.com/photo-1505932794465-147d1f1b2c97?w=1920&q=85&fm=webp',
  gallery: galleryImages,
};

export const galleryCategories = [
  'All',
  ...gallerySections.map(({ category }) => category),
];

export interface VideoSlide {
  num: string;
  title: string;
  description: string;
  poster: string;
  /** Replace with an actual WebM URL when wedding showreel clips are ready */
  videoSrc: string;
}

export const videoCarouselSlides: VideoSlide[] = [
  {
    num: '01',
    title: 'The Beautiful Rituals',
    description: 'Haldi hues, intricate mehendi, sacred pheras, and centuries of tradition brought to life.',
    poster: 'https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?w=1400&q=85&fm=webp',
    videoSrc: '/videos/carousel/f1.webm',
  },
  {
    num: '02',
    title: 'The Candid Emotions',
    description: 'Unscripted laughter, quiet tears of joy, and the spontaneous warmth of family.',
    poster: 'https://images.unsplash.com/photo-1595407753234-0882f1e77954?w=1400&q=85&fm=webp',
    videoSrc: '/videos/carousel/f2.webm',
  },
  {
    num: '03',
    title: 'The Royal Wedding',
    description: 'Grand palace courtyards, floral mandaps, and timeless vows beneath golden chandeliers.',
    poster: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=1400&q=85&fm=webp',
    videoSrc: '/videos/carousel/f3.webm',
  },
  {
    num: '04',
    title: 'The Grand Celebrations',
    description: 'Sangeet nights, music, dancing, and receptions that light up the entire palace.',
    poster: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1400&q=85&fm=webp',
    videoSrc: '/videos/carousel/f4.webm',
  },
];

export const contact = {
  company: 'THE BIG WISH WEDDING COMPANY',
  phone: '6201801514',
  phoneHref: 'tel:+916201801514',
  address: 'Ujhandi, near Ishkiya Restaurant, Jamui, Bihar 811307, India',
  whatsappHref:
    'https://wa.me/916201801514?text=Hello%20The%20Big%20Wish%20Wedding%20Company!%20I%20would%20love%20to%20discuss%20my%20upcoming%20royal%20celebration.%20Please%20share%20more%20details%20about%20your%20services.',
};

export const serviceAreas = [
  'Jamui, Bihar',
  'Patna, Bihar',
  'Gaya, Bihar',
  'Bhagalpur, Bihar',
  'Munger, Bihar',
  'Muzaffarpur, Bihar',
  'Darbhanga, Bihar',
  'Purnia, Bihar',
  'Begusarai, Bihar',
  'Nalanda, Bihar',
  'Deoghar, Jharkhand',
  'Ranchi, Jharkhand',
  'Dhanbad, Jharkhand',
  'Bokaro, Jharkhand',
  'Jamshedpur, Jharkhand',
  'Hazaribagh, Jharkhand',
];

export const shootServices = [
  'Wedding and pre-wedding photography',
  'Candid and documentary photography',
  'Bridal, groom and couple portraits',
  'Haldi, Mehendi, Sangeet and reception coverage',
  'Cinematic wedding films and highlights',
  'Engagement and anniversary shoots',
  'Maternity, baby shower and family portraits',
  'Fashion, model portfolio and editorial shoots',
  'Commercial, brand and product photography',
  'Corporate portraits and event photography',
  'Wedding planning, styling and coordination',
];
