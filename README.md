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

## Deployment

See [GitHub Pages Deployment Guide](GITHUB_PAGES_DEPLOYMENT.md) for repository-specific Vite configuration, React routing, GitHub Actions setup, verification and troubleshooting steps.

## Media uploads

Upload original images and videos under `public/`; these folders are tracked and ready for your files:

```text
public/
├── images/
│   ├── carousel/       # Carousel slide posters and still images
│   ├── experiences/    # Experience/service page hero and gallery images
│   └── gallery/        # Royal Gallery photos
└── videos/
    ├── carousel/       # Wedding film carousel clips
    └── experiences/    # Service-page films, if needed
```

For example, place a file at `public/images/carousel/royal-wedding.webp` and use `/images/carousel/royal-wedding.webp` in the site configuration. Files inside `public/` are served from the URL root; do not include `public` in the URL.

The Royal Gallery uses the locally optimized WebP images under `public/images/gallery/`, grouped by category. Keep new images in the matching category folder and update the counts in `gallerySections` in `src/config/assets.ts`. For service/experience pages, update the matching `heroImage` and `gallery` entries in `src/config/servicesData.ts`. Use descriptive alt text, web-ready `.webp`/`.jpg` images, and compressed `.webm` video; set each video slide's `poster` as well as `videoSrc`. Keep original MP4 masters under `video-sources/`; only optimized WebM files belong in `public/videos/` so source files aren't copied into the published site.

Keep the existing data shape when adding entries, and use root-relative paths such as `/videos/carousel/sangeet-film.webm`. The home carousel automatically advances every 5.5 seconds; change its `autoplayIntervalMs` prop in `src/pages/Home.tsx` to adjust the timing.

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
