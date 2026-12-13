import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { contact, serviceAreas, shootServices } from '../config/assets';
import { servicesData } from '../config/servicesData';

const siteUrl = 'https://thebigwishwedding.com';
const defaultTitle = 'Wedding Planner & Photographer in Jamui, Bihar | The Big Wish';
const defaultDescription =
  'Plan your wedding with The Big Wish Wedding Company in Jamui, Bihar. Explore wedding planning, photography, cinematic films and commercial shoots across Bihar and Jharkhand.';

const pageMetadata: Record<string, { title: string; description: string }> = {
  '/': { title: defaultTitle, description: defaultDescription },
  '/story': {
    title: 'Our Story | The Big Wish Wedding Company, Jamui',
    description:
      'Meet The Big Wish Wedding Company, creating thoughtful wedding celebrations, photography and films in Jamui, Bihar and across Bihar and Jharkhand.',
  },
  '/gallery': {
    title: 'Wedding Photography Gallery | The Big Wish Wedding Company',
    description:
      'Browse wedding, bridal, candid, Haldi, pre-wedding, brand and celebration photography by The Big Wish Wedding Company.',
  },
  '/blog': {
    title: 'Wedding Journal: Planning, Photography & Shoot Guides',
    description:
      'Read practical wedding planning, photography, wedding film and commercial shoot guides for couples and businesses in Bihar and Jharkhand.',
  },
  '/contact': {
    title: 'Contact Wedding Planner & Photographer in Jamui, Bihar',
    description:
      'Contact The Big Wish Wedding Company in Ujhandi, Jamui, Bihar 811307 for wedding planning, photography, cinematic films and commercial shoot enquiries.',
  },
};

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

function getBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ProfessionalService'],
    name: 'The Big Wish Wedding Company',
    url: siteUrl,
    description: defaultDescription,
    telephone: '+916201801514',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Ujhandi, near Ishkiya Restaurant',
      addressLocality: 'Jamui',
      addressRegion: 'Bihar',
      postalCode: '811307',
      addressCountry: 'IN',
    },
    areaServed: serviceAreas.map((area) => {
      const [addressLocality, addressRegion] = area.split(', ');
      return {
        '@type': 'City',
        name: addressLocality,
        containedInPlace: { '@type': 'AdministrativeArea', name: addressRegion },
      };
    }),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Wedding, photography and production services',
      itemListElement: shootServices.map((name) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name },
      })),
    },
  };
}

export default function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const service = servicesData.find((item) => item.slug === pathname);
    const metadata = pageMetadata[pathname] ?? (service
      ? {
          title: `${service.title} in Jamui, Bihar | The Big Wish Wedding Company`,
          description: `${service.intro} The Big Wish Wedding Company serves Jamui and destinations across Bihar and Jharkhand.`,
        }
      : { title: defaultTitle, description: defaultDescription });
    const canonicalUrl = new URL(pathname, siteUrl).toString();
    const keywords = [
      'wedding planner Jamui Bihar',
      'wedding company Bihar Jharkhand',
      ...shootServices,
      ...serviceAreas,
    ].join(', ');

    document.title = metadata.title;
    setMeta('name', 'description', metadata.description);
    setMeta('name', 'keywords', keywords);
    setMeta('property', 'og:title', metadata.title);
    setMeta('property', 'og:description', metadata.description);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('name', 'twitter:title', metadata.title);
    setMeta('name', 'twitter:description', metadata.description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let schema = document.head.querySelector<HTMLScriptElement>('#local-business-schema');
    if (!schema) {
      schema = document.createElement('script');
      schema.id = 'local-business-schema';
      schema.type = 'application/ld+json';
      document.head.appendChild(schema);
    }
    schema.textContent = JSON.stringify(getBusinessSchema());
  }, [pathname]);

  return null;
}
