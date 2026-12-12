import { useState, useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import RoyalHero from '../components/RoyalHero';
import VideoCarousel from '../components/VideoCarousel';
import Navbar from '../components/Navbar';
import StoryChapters from '../components/StoryChapters';
import ServiceShowcase from '../components/ServiceShowcase';
import TransitionSection from '../components/TransitionSection';
import FinalCTA from '../components/FinalCTA';
import Footer from '../components/Footer';
import { useHomeIntro } from '../context/HomeIntroContext';

interface HomeProps {
  onReplayGate: () => void;
}

export default function Home({ onReplayGate }: HomeProps) {
  const { completed, markCompleted } = useHomeIntro();

  useEffect(() => {
    if (completed) {
      ScrollTrigger.refresh();
    }
  }, [completed]);

  return (
    <>
      {/* SECTION 01: Persistent Royal Entrance + Couple Video + Logo Reveal */}
      <RoyalHero onHeroComplete={markCompleted} showFinalFrame={completed} />

      {/* Other sections become accessible only after video ends & logo appears */}
      {completed && (
        <>
          {/* SECTION 02: Full-Screen Cinematic Wedding Video Carousel (NO navbar) */}
          <VideoCarousel />

          {/* SECTION 03+: Navbar enters with Section 03 and sticks to the top */}
          <Navbar animateEntrance />

          <StoryChapters />
          <ServiceShowcase />
          <TransitionSection />
          <FinalCTA />
          <Footer onReplayGate={onReplayGate} />
        </>
      )}
    </>
  );
}
