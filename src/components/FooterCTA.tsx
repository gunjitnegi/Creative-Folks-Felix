import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MapPin } from 'lucide-react';
import React, { useRef } from 'react';
import { useOverlay } from '../context/OverlayContext';
import CFFLogo from './CFFLogo';
import './FooterCTA.css';

gsap.registerPlugin(ScrollTrigger);

const FooterCTA: React.FC = () => {
  const { openContact } = useOverlay();
  const ctaRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const textEase = "cubic-bezier(0.76, 0, 0.24, 1)";
    const zoomEase = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";

    // CTA Card float up with zoom ease
    gsap.from('.cta-card', {
      y: 60, opacity: 0, duration: 1, ease: zoomEase,
      scrollTrigger: { trigger: ctaRef.current, start: 'top 80%' }
    });

    // Atmospheric Glow scales up and fades in on scroll
    gsap.fromTo('.atmospheric-glow',
      { opacity: 0, scale: 0.8 },
      {
        opacity: 1, scale: 1.2, ease: 'none',
        scrollTrigger: {
          trigger: ctaRef.current,
          start: 'top bottom',
          end: 'top center',
          scrub: 1
        }
      }
    );

    // Headline masked stagger
    gsap.fromTo('.cta-headline .word-inner',
      { yPercent: 110 },
      {
        yPercent: 0, duration: 0.8, ease: textEase, stagger: 0.05,
        scrollTrigger: { trigger: ctaRef.current, start: 'top 80%' }
      }
    );

    // Footer columns stagger
    const cols = gsap.utils.toArray<HTMLElement>('.f-col');
    gsap.from(cols, {
      y: 40, opacity: 0, duration: 0.8, stagger: 0.1, ease: zoomEase,
      scrollTrigger: { trigger: footerRef.current, start: 'top 85%' }
    });
  }); // Removed strict scope so it can find .f-col globally

  return (
    <>
      {/* CTA Section */}
      <div className="cta-wrapper" ref={ctaRef} id="contact">
        <div className="atmospheric-glow" />
        <div className="cta-card" data-cursor-color="black">
          <h2 className="cta-headline">
            <span className="word-mask"><span className="word-inner">Ready</span></span>{' '}
            <span className="word-mask"><span className="word-inner">to</span></span>{' '}
            <span className="word-mask"><span className="word-inner">Scale</span></span>{' '}
            <span className="word-mask"><span className="word-inner">Your</span></span>{' '}
            <span className="word-mask"><span className="word-inner">Brand?</span></span>
          </h2>
          <p className="cta-subhead">
            Let's build a marketing system that delivers real, measurable results.
          </p>
          <button className="cta-button" onClick={openContact}>
            Get Started <ArrowRight size={20} />
          </button>
        </div>
      </div>

      {/* Footer Section */}
      <footer className="footer-section" ref={footerRef}>

        {/* Massive Background Ghost Text */}
        <div className="footer-ghost-text">creativeff.com</div>

        <div className="footer-grid">

          {/* Column 1 */}
          <div className="f-col footer-col-1">
            <div className="f-brand">
              <div className="f-logo-icon"><CFFLogo size={24} /></div>
              <span>Creative Folks Felix</span>
            </div>
            <p className="f-tagline">
              Growth-first marketing agency helping brands scale profitably.
            </p>
            <div className="f-location">
              <MapPin size={16} />
              <span>Noida Sector 45</span>
            </div>
          </div>

          {/* Column 2 */}
          <div className="f-col">
            <h4 className="f-col-title">Services</h4>
            <div className="f-links">
              <a href="#">Influencer Marketing</a>
              <a href="#">Social Media</a>
              <a href="#">Performance Marketing</a>
              <a href="#">Content Production</a>
              <a href="#">Brand Strategy</a>
            </div>
          </div>

          {/* Column 3 */}
          <div className="f-col">
            <h4 className="f-col-title">Company</h4>
            <div className="f-links">
              <a href="#about">About Us</a>
              <a href="#work">Our Work</a>
              <a href="#services">Services</a>
            </div>
          </div>

          {/* Column 4 */}
          <div className="f-col">
            <h4 className="f-col-title">Connect</h4>
            <div className="f-socials">
              <a href="https://www.instagram.com/creativefolksfelix_cff?igsh=YXAwdmp2MG12b2tm" target="_blank" rel="noopener noreferrer" className="f-social-icon">IG</a>
              <a href="https://www.linkedin.com/company/creative-folks-felix/" target="_blank" rel="noopener noreferrer" className="f-social-icon">LI</a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-bottom-flex">
            <div className="f-copyright">
              &copy; 2026 Creative Folks Felix. All rights reserved.
            </div>
          </div>
        </div>

      </footer>
    </>
  );
};

export default FooterCTA;
