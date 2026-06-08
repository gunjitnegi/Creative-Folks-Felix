import { useState, useCallback } from 'react';
import AboutSection from './components/AboutSection';
import ContactOverlay from './components/ContactOverlay';
import { OverlayProvider } from './context/OverlayContext';
import ClientMarquee from './components/ClientMarquee';
import CustomCursor from './components/CustomCursor';
import FooterCTA from './components/FooterCTA';
import HeroSection from './components/HeroSection';
import ImpactSection from './components/ImpactSection';
import Navbar from './components/Navbar';
import Preloader from './components/Preloader';
import ServicesGrid from './components/ServicesGrid';
import ValuePropSection from './components/ValuePropSection';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [startHeroAnimation, setStartHeroAnimation] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setIsLoading(false);
    // Tiny delay so the preloader unmounts and paints before hero starts
    requestAnimationFrame(() => {
      setStartHeroAnimation(true);
    });
  }, []);

  return (
    <OverlayProvider>
      <CustomCursor />

      {/* Preloader — sits above everything, unmounts when done */}
      {isLoading && <Preloader onComplete={handlePreloaderComplete} />}

      <Navbar />
      <main>
        <HeroSection startAnimation={startHeroAnimation} />
        <ClientMarquee />
        <ValuePropSection />
        <ServicesGrid />
        <ImpactSection />
        <AboutSection />
        <FooterCTA />
      </main>
      <ContactOverlay />
    </OverlayProvider>
  );
}

export default App;
