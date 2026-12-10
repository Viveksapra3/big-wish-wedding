# The Big Wish Wedding Company — Website

A luxury wedding brand website built with React + Vite + TypeScript + Tailwind CSS v4.

## Tech Stack

| Layer | Tool |
|---|---|
| Framework | React 18 |
| Build | Vite 8 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | GSAP + ScrollTrigger |
| Smooth Scroll | Lenis |
| Icons | Lucide React |

## Development

```bash
npm install
npm run dev        # Development server
npm run build      # Production build
npm run preview    # Preview production build
```

## Replacing Assets & Configuration

All images, videos and contact info live in one file:

**`src/config/assets.ts`**

### Replace hero and section images
```ts
export const images = {
  hero: {
    main: 'YOUR_HERO_IMAGE_URL',  // ← replace with actual photo
    alt: 'Description',
  },
  story: {
    portrait: 'YOUR_STORY_IMAGE_URL',
    alt: 'Description',
  },
  services: {
    weddings: 'URL',
    photography: 'URL',
    // ... etc
  },
  // gallery array — add/remove as needed
};
```

### Add your showreel video
```ts
export const video = {
  src: 'https://cdn.yourdomain.com/showreel.mp4',  // ← set your video URL
  poster: 'POSTER_IMAGE_URL',
};
```

### Update contact info
```ts
export const contact = {
  phone: '6201801514',
  phoneHref: 'tel:+916201801514',
  whatsappHref: 'https://wa.me/916201801514?text=...',
};
```

## Project Structure

```
src/
├── components/
│   ├── Preloader.tsx         Cinematic brand intro animation
│   ├── Navbar.tsx            Transparent → solid nav with mobile menu
│   ├── Hero.tsx              Full-screen cinematic hero
│   ├── StorySection.tsx      Brand manifesto editorial section
│   ├── Services.tsx          Image-led service showcase grid
│   ├── FilmSection.tsx       Cinematic film / showreel section
│   ├── Gallery.tsx           Masonry gallery with lightbox
│   ├── ExperienceTimeline.tsx 4-stage animated process timeline
│   ├── TransitionSection.tsx  Parallax full-width cinematic quote
│   ├── FinalCTA.tsx          Conversion section with WhatsApp + Call
│   └── Footer.tsx            Sophisticated burgundy footer
├── config/
│   └── assets.ts             ← Central image/video/contact config
├── hooks/
│   ├── useLenis.ts           Smooth scrolling
│   ├── useCustomCursor.ts    Desktop custom cursor
│   └── useRevealAnimation.ts GSAP scroll reveal helper
└── styles/
    └── globals.css           Design system + Tailwind theme
```

## Colour Palette

| Name | Hex |
|---|---|
| Deep Burgundy | `#3B0D1C` |
| Wine | `#54182D` |
| Dark Merlot | `#260A14` |
| Warm Ivory | `#F7F1EA` |
| Soft Champagne | `#E7D5C2` |
| Muted Rose | `#B88A8C` |
| Antique Gold | `#B69A6B` |
| Charcoal | `#211A1B` |

## Typography

- **Display:** Bodoni Moda (Google Fonts)
- **Body:** DM Sans (Google Fonts)
- **Accent:** Cormorant Garamond (Google Fonts)

## Accessibility

- Keyboard-navigable gallery lightbox (Arrow keys, Escape)
- Proper ARIA labels and roles throughout
- `prefers-reduced-motion` respected — all animations disabled for users who prefer it
- Semantic HTML with correct heading hierarchy
- Colour contrast maintained across light and dark sections

## SEO

- Page title and meta description configured in `index.html`
- Open Graph tags included
- LocalBusiness structured data (JSON-LD) in `index.html`
- Lazy loading on all below-fold images

## Contact

📞 **6201801514**
💬 **WhatsApp:** https://wa.me/916201801514
📞 **Call:** tel:+916201801514
