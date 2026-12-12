// ─── Central Media & Brand Configuration ────────────────────────────────────
// All imagery, video carousel clips, and contact details live here.
// Replace temporary Unsplash photography and empty videoSrc strings with
// THE BIG WISH WEDDING COMPANY's original portfolio assets when ready.

export const images = {
  gate: {
    fortExterior: '/images/royal-fort-exterior.jpg',
    courtyard: '/images/royal-courtyard.jpg',
    coupleCourtyard: '/images/royal-couple-courtyard.jpg',
    doorPanel: '/images/royal-door-panel.jpg',
    introVideo: '/videos/royal-intro.mp4',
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
  gallery: [
    // Weddings
    { src: 'https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?w=900&q=80&fm=webp', alt: 'Royal palace wedding mandap', category: 'Weddings' },
    { src: 'https://images.unsplash.com/photo-1595407753234-0882f1e77954?w=900&q=80&fm=webp', alt: 'Traditional wedding ceremony', category: 'Weddings' },
    { src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=900&q=80&fm=webp', alt: 'Indian bridal portrait', category: 'Weddings' },
    // Candid
    { src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=900&q=80&fm=webp', alt: 'Joyful candid couple laughter', category: 'Candid' },
    { src: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=900&q=80&fm=webp', alt: 'Spontaneous celebration embrace', category: 'Candid' },
    { src: 'https://images.unsplash.com/photo-1546032996-6dfacbacbf3f?w=900&q=80&fm=webp', alt: 'Emotional family wedding moment', category: 'Candid' },
    // Pre-Wedding
    { src: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=900&q=80&fm=webp', alt: 'Romantic pre-wedding details', category: 'Pre-Wedding' },
    { src: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=900&q=80&fm=webp', alt: 'Couple portrait at golden hour', category: 'Pre-Wedding' },
    // Wedding Films
    { src: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=900&q=80&fm=webp', alt: 'Cinematic wedding film still', category: 'Wedding Films' },
    { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=80&fm=webp', alt: 'Evening reception film frame', category: 'Wedding Films' },
    // Celebrations
    { src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900&q=80&fm=webp', alt: 'Grand celebration table and chandeliers', category: 'Celebrations' },
    { src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=900&q=80&fm=webp', alt: 'Floral celebration decor', category: 'Celebrations' },
    // Maternity
    { src: 'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=900&q=80&fm=webp', alt: 'Intimate maternity warmth', category: 'Maternity' },
    // Fashion
    { src: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=900&q=80&fm=webp', alt: 'Editorial fashion shoot', category: 'Fashion' },
    // Portraits
    { src: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?w=900&q=80&fm=webp', alt: 'Classic couple portrait', category: 'Portraits' },
    { src: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=900&q=80&fm=webp', alt: 'Timeless printed keepsakes', category: 'Portraits' },
  ],
};

export const galleryCategories = [
  'All',
  'Weddings',
  'Candid',
  'Pre-Wedding',
  'Wedding Films',
  'Celebrations',
  'Maternity',
  'Fashion',
  'Portraits',
];

export interface VideoSlide {
  num: string;
  title: string;
  description: string;
  poster: string;
  /** Replace with actual MP4/WebM URL when wedding showreel clips are ready */
  videoSrc: string;
}

export const videoCarouselSlides: VideoSlide[] = [
  {
    num: '01',
    title: 'The Beautiful Rituals',
    description: 'Haldi hues, intricate mehendi, sacred pheras, and centuries of tradition brought to life.',
    poster: 'https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?w=1400&q=85&fm=webp',
    videoSrc: '/videos/carousel/f1.mp4',
  },
  {
    num: '02',
    title: 'The Candid Emotions',
    description: 'Unscripted laughter, quiet tears of joy, and the spontaneous warmth of family.',
    poster: 'https://images.unsplash.com/photo-1595407753234-0882f1e77954?w=1400&q=85&fm=webp',
    videoSrc: '/videos/carousel/f2.mp4',
  },
  {
    num: '03',
    title: 'The Royal Wedding',
    description: 'Grand palace courtyards, floral mandaps, and timeless vows beneath golden chandeliers.',
    poster: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=1400&q=85&fm=webp',
    videoSrc: '/videos/carousel/f3.mp4',
  },
  {
    num: '04',
    title: 'The Grand Celebrations',
    description: 'Sangeet nights, music, dancing, and receptions that light up the entire palace.',
    poster: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1400&q=85&fm=webp',
    videoSrc: '/videos/carousel/f4.mp4',
  },
];

export const contact = {
  company: 'THE BIG WISH WEDDING COMPANY',
  phone: '6201801514',
  phoneHref: 'tel:+916201801514',
  whatsappHref:
    'https://wa.me/916201801514?text=Hello%20The%20Big%20Wish%20Wedding%20Company!%20I%20would%20love%20to%20discuss%20my%20upcoming%20royal%20celebration.%20Please%20share%20more%20details%20about%20your%20services.',
};
