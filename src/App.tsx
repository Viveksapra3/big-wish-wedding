import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PageTransition from './components/PageTransition';
import WhatsAppFloatingButton from './components/WhatsAppFloatingButton';
import Home from './pages/Home';
import Story from './pages/Story';
import GalleryPage from './pages/GalleryPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';
import {
  Weddings,
  WeddingPhotography,
  WeddingFilms,
  CandidPhotography,
  PreWedding,
  ModelFashion,
  Maternity,
  Celebrations,
  AlbumsFrames,
} from './pages/ServicePages';
import { useLenis } from './hooks/useLenis';
import { useCustomCursor } from './hooks/useCustomCursor';
import { servicesData } from './config/servicesData';
import { homeIntroPlayedKey } from './config/assets';
import './styles/globals.css';

interface PageMetadata {
  title: string;
  description: string;
}

const homeMetadata: PageMetadata = {
  title: 'Wedding Planning & Photography in Bihar & Jharkhand | The Big Wish',
  description:
    'Wedding planning and photography in Jamui, Bihar, serving Patna, Gaya, Deoghar and cities across Bihar & Jharkhand. Commercial shoots also available.',
};

const staticPageMetadata: Record<string, PageMetadata> = {
  '/story': {
    title: 'Our Story | The Big Wish Wedding Company',
    description:
      'Meet The Big Wish Wedding Company, based in Jamui, Bihar, offering wedding planning, photography and commercial shoots across Bihar and Jharkhand.',
  },
  '/gallery': {
    title: 'Wedding Photography Gallery | The Big Wish in Bihar',
    description:
      'Browse wedding, candid, Haldi, pre-wedding and brand photography from The Big Wish Wedding Company in Jamui, Bihar.',
  },
  '/blog': {
    title: 'Wedding Journal | Planning & Photography in Bihar',
    description:
      'Read wedding planning, Indian wedding photography and commercial shoot guides for Jamui, Patna, Gaya, Deoghar, Bihar and Jharkhand.',
  },
  '/contact': {
    title: 'Contact Wedding Planner & Photographer in Jamui, Bihar',
    description:
      'Office: Ujhandi, near Ishkiya Restaurant, Jamui 811307, Bihar. Wedding planning, photography and commercial shoots across Bihar and Jharkhand.',
  },
};

function trimMetaDescription(description: string) {
  if (description.length <= 160) return description;
  const truncated = description.slice(0, 157);
  return `${truncated.slice(0, truncated.lastIndexOf(' '))}...`;
}

function AppShell() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  useLenis();
  useCustomCursor();

  useEffect(() => {
    const service = servicesData.find(({ slug }) => slug === location.pathname);
    const metadata = service
      ? {
          title: `${service.title} | The Big Wish Wedding Company`,
          description: trimMetaDescription(
            `Explore ${service.title.toLowerCase()} in Jamui, Bihar and across Bihar and Jharkhand with The Big Wish Wedding Company.`
          ),
        }
      : staticPageMetadata[location.pathname] ?? homeMetadata;

    document.title = metadata.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const openGraphTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    const openGraphDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    const twitterTitle = document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]');
    const twitterDescription = document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]');

    if (description) description.content = metadata.description;
    if (openGraphTitle) openGraphTitle.content = metadata.title;
    if (openGraphDescription) openGraphDescription.content = metadata.description;
    if (twitterTitle) twitterTitle.content = metadata.title;
    if (twitterDescription) twitterDescription.content = metadata.description;
  }, [location.pathname]);

  const handleReplayGate = () => {
    window.sessionStorage.removeItem(homeIntroPlayedKey);
    window.location.href = '/';
  };

  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />

      <div className="min-h-screen flex flex-col">
        {/* Home renders its navigation and footer after the intro; other pages use the site shell. */}
        {!isHome && <Navbar />}
        <main className="flex-1">
          <PageTransition>
            <Routes>
              <Route path="/" element={<Home onReplayGate={handleReplayGate} />} />
              <Route path="/story" element={<Story />} />
              <Route path="/weddings" element={<Weddings />} />
              <Route path="/wedding-photography" element={<WeddingPhotography />} />
              <Route path="/wedding-films" element={<WeddingFilms />} />
              <Route path="/candid-photography" element={<CandidPhotography />} />
              <Route path="/pre-wedding" element={<PreWedding />} />
              <Route path="/model-fashion-shoots" element={<ModelFashion />} />
              <Route path="/maternity" element={<Maternity />} />
              <Route path="/celebrations" element={<Celebrations />} />
              <Route path="/albums-and-frames" element={<AlbumsFrames />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </PageTransition>
        </main>
        {!isHome && <Footer onReplayGate={handleReplayGate} />}
      </div>
      <WhatsAppFloatingButton />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
