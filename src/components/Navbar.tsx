import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import CFFLogo from './CFFLogo';
import { useOverlay } from '../context/OverlayContext';
import './Navbar.css';

const Navbar: React.FC = () => {
  const { openContact } = useOverlay();
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle scroll visibility (show after 80px)
  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle intersection observer for active states
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: '-20% 0px -60% 0px' }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <div className="floating-nav-wrapper">
        <nav className={`floating-nav ${isVisible || isMobileMenuOpen ? 'is-visible' : ''}`}>
          
          {/* Brand */}
          <a href="#hero" className="nav-brand" onClick={closeMobileMenu}>
            <div className="nav-logo-icon">
              <CFFLogo size={20} />
            </div>
            <span>Creative Folks Felix</span>
          </a>

          {/* Links */}
          <div className="nav-links">
            <a href="#services" className={`nav-link ${activeSection === 'services' ? 'active' : ''}`}>Services</a>
            <a href="#work" className={`nav-link ${activeSection === 'work' ? 'active' : ''}`}>Work</a>
            <a href="#about" className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}>About</a>
            <a href="#contact" className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}>Contact</a>
          </div>

          {/* CTA */}
          <button onClick={openContact} className="nav-cta">Start Today</button>

          {/* Mobile Hamburger */}
          <button className="nav-hamburger" aria-label="Menu" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} color="var(--orange)" /> : <Menu size={24} />}
          </button>

        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu-overlay ${isMobileMenuOpen ? 'is-open' : ''}`}>
        <a href="#services" className={`mobile-link ${activeSection === 'services' ? 'active' : ''}`} onClick={closeMobileMenu}>Services</a>
        <a href="#work" className={`mobile-link ${activeSection === 'work' ? 'active' : ''}`} onClick={closeMobileMenu}>Work</a>
        <a href="#about" className={`mobile-link ${activeSection === 'about' ? 'active' : ''}`} onClick={closeMobileMenu}>About</a>
        <a href="#contact" className={`mobile-link ${activeSection === 'contact' ? 'active' : ''}`} onClick={closeMobileMenu}>Contact</a>
        <button onClick={() => { openContact(); closeMobileMenu(); }} className="mobile-cta">Start Today</button>
      </div>
    </>
  );
};

export default Navbar;
