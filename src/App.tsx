import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PageTransition from './components/PageTransition';
import Home from './pages/Home';
import Story from './pages/Story';
import GalleryPage from './pages/GalleryPage';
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
import './styles/globals.css';

function AppShell() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  useLenis();
  useCustomCursor();

  const handleReplayGate = () => {
    window.location.href = '/';
  };

  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />

      <div className="min-h-screen flex flex-col">
        {/* On Home (/), Navbar appears after the full-screen VideoCarousel */}
        {!isHome && <Navbar />}
        <main className="flex-1">
          <PageTransition>
            <Routes>
              <Route path="/" element={<Home />} />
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
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </PageTransition>
        </main>
        <Footer onReplayGate={handleReplayGate} />
      </div>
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
