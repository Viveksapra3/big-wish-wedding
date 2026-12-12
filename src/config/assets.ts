// ─── Central Media & Brand Configuration ────────────────────────────────────
// All imagery, video carousel clips, and contact details live here.
// Gallery photos are local WebP assets grouped by the attached source folders.

interface GalleryFolder {
  folderName: string;
  category: string;
  count: number;
}

const galleryFolders: GalleryFolder[] = [
  { folderName: 'baby shower', category: 'Baby Shower', count: 6 },
  { folderName: 'brand shoot', category: 'Brand Shoot', count: 12 },
  { folderName: 'bride', category: 'Bride', count: 6 },
  { folderName: 'candid', category: 'Candid', count: 46 },
  { folderName: 'celebrations', category: 'Celebrations', count: 40 },
  { folderName: 'haldi', category: 'Haldi', count: 17 },
  { folderName: 'pre-wedding', category: 'Pre-Wedding', count: 1 },
  { folderName: 'wedding', category: 'Wedding', count: 17 },
];

const galleryPhotos = galleryFolders.flatMap(({ folderName, category, count }) =>
  Array.from({ length: count }, (_, index) => ({
    src: `/images/gallery/${folderName}/${String(index + 1).padStart(3, '0')}.webp`,
    alt: `${category} gallery photo ${index + 1}`,
    category,
  }))
);

export const getGalleryPhotos = (categories: string[]) =>
  galleryPhotos.filter(({ category }) => categories.includes(category));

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
    invitation: '/images/wedding/story-mandap.webp',
    anticipation: '/images/wedding/story-mehendi.webp',
    celebration: '/images/wedding/story-haldi.webp',
    emotions: '/images/wedding/story-couple-portrait.webp',
    forever: '/images/wedding/story-ritual.webp',
  },
  storyPage: {
    hero: '/images/wedding/story-page-hero.webp',
    chapters: {
      invitation: '/images/wedding/story-page-invitation.webp',
      anticipation: '/images/wedding/story-page-anticipation.webp',
      celebration: '/images/wedding/story-page-celebration.webp',
      emotions: '/images/wedding/story-page-emotions.webp',
      forever: '/images/wedding/story-page-forever.webp',
    },
  },
  transition: '/images/wedding/transition-couple-river.webp',
  gallery: galleryPhotos,
};

export const galleryCategories = ['All', ...galleryFolders.map(({ category }) => category)];

export const homeIntroPlayedKey = 'bigWishHomeIntroPlayed';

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
  address: {
    streetAddress: 'Ujhandi, near Ishkiya Restaurant',
    locality: 'Jamui',
    postalCode: '811307',
    region: 'Bihar',
    country: 'India',
    display: 'Ujhandi, near Ishkiya Restaurant, Jamui 811307, Bihar, India',
  },
  serviceAreas: [
    { city: 'Jamui', region: 'Bihar' },
    { city: 'Deoghar', region: 'Jharkhand' },
    { city: 'Gaya', region: 'Bihar' },
    { city: 'Patna', region: 'Bihar' },
  ],
  whatsappHref:
    'https://wa.me/916201801514?text=Hello%20The%20Big%20Wish%20Wedding%20Company!%20I%20would%20love%20to%20discuss%20my%20upcoming%20royal%20celebration.%20Please%20share%20more%20details%20about%20your%20services.',
};
