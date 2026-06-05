import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ClientMarquee.css';

gsap.registerPlugin(ScrollTrigger);

const brands = [
  { name: 'Liberty', url: '/logos/liberty.svg' },
  { name: 'Myntra', url: '/logos/myntra.svg' },
  { name: 'Uber', url: '/logos/Uber.svg' },
  { name: 'Head & Shoulders', url: '/logos/Head&shoulders.svg' },
  { name: 'Gillette', url: '/logos/Gillette.svg' },
  { name: 'Royal Enfield', url: '/logos/Royal_Enfield.svg' },
  { name: 'Amazon', url: '/logos/Amazon_logo.svg' },
  { name: 'OYO', url: '/logos/oyo.svg' },
  { name: 'KFC', url: '/logos/kfc.svg' }
];

const row1 = [...brands];
const row2 = [...brands].reverse();

const ClientMarquee: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    containerRef.current.style.setProperty('--mouse-x', `${x}px`);
    containerRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  useGSAP(() => {
    gsap.from('.marquee-headline-group', {
      y: 30, opacity: 0, scale: 0.9, duration: 0.8, ease: "back.out(1.5)",
      scrollTrigger: { trigger: containerRef.current, start: 'top 85%' }
    });
    gsap.from('.marquee-glow-line', {
      scaleX: 0, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.2,
      scrollTrigger: { trigger: containerRef.current, start: 'top 85%' }
    });
    gsap.from('.marquee-container', {
      y: 30, opacity: 0, duration: 1,
      scrollTrigger: { trigger: containerRef.current, start: 'top 80%' }
    });
  }, { scope: containerRef });

  return (
    <section className="client-marquee-section" ref={containerRef} onMouseMove={handleMouseMove}>
      <div className="marquee-spotlight" />
      
      <div className="marquee-headline-group">
        <h3 className="marquee-headline">Brands We Have Worked With</h3>
        <div className="marquee-glow-line"></div>
      </div>
      
      <div className="marquee-container glass-marquee">
        {/* Row 1 (Scrolls Left) */}
        <div className="marquee-track track-left">
          {/* We render it twice to create the seamless loop */}
          <div className="marquee-content">
            {row1.map((brand, i) => (
              <div key={`r1a-${i}`} className="brand-logo-wrapper">
                <img src={brand.url} alt={brand.name} className="brand-logo-img" />
                <span className="brand-logo-text fallback-text" style={{ display: 'none' }}>{brand.name}</span>
              </div>
            ))}
          </div>
          <div className="marquee-content" aria-hidden="true">
            {row1.map((brand, i) => (
              <div key={`r1b-${i}`} className="brand-logo-wrapper">
                <img src={brand.url} alt={brand.name} className="brand-logo-img" />
                <span className="brand-logo-text fallback-text" style={{ display: 'none' }}>{brand.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 (Scrolls Right) */}
        <div className="marquee-track track-right">
          <div className="marquee-content">
            {row2.map((brand, i) => (
              <div key={`r2a-${i}`} className="brand-logo-wrapper">
                <img src={brand.url} alt={brand.name} className="brand-logo-img" />
                <span className="brand-logo-text fallback-text" style={{ display: 'none' }}>{brand.name}</span>
              </div>
            ))}
          </div>
          <div className="marquee-content" aria-hidden="true">
            {row2.map((brand, i) => (
              <div key={`r2b-${i}`} className="brand-logo-wrapper">
                <img src={brand.url} alt={brand.name} className="brand-logo-img" />
                <span className="brand-logo-text fallback-text" style={{ display: 'none' }}>{brand.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientMarquee;
