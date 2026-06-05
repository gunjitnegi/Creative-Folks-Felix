import AboutSection from './components/AboutSection';
import ContactOverlay from './components/ContactOverlay';
import { OverlayProvider } from './context/OverlayContext';
import ClientMarquee from './components/ClientMarquee';
import CustomCursor from './components/CustomCursor';
import FooterCTA from './components/FooterCTA';
import HeroSection from './components/HeroSection';
import ImpactSection from './components/ImpactSection';
import Navbar from './components/Navbar';
import ServicesGrid from './components/ServicesGrid';
import ValuePropSection from './components/ValuePropSection';

function App() {
  return (
    <OverlayProvider>
      <CustomCursor />
      <Navbar />
      <main>
        <HeroSection />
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
