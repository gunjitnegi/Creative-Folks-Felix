import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ValuePropSection.css';

gsap.registerPlugin(ScrollTrigger);

const line1 = ["We", "don't", "just", "run", "campaigns."];
const line2 = ["We", "engineer", "growth", "systems."];

const ValuePropSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    const textEase = "cubic-bezier(0.76, 0, 0.24, 1)";
    const zoomEase = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";

    // Scroll Entrance Animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 75%',
      }
    });

    tl.from('.abstract-shape', {
      scale: 0.8,
      opacity: 0,
      duration: 1,
      ease: zoomEase
    })
    .fromTo('.word-inner', 
      { yPercent: 110 },
      { yPercent: 0, duration: 0.8, ease: textEase, stagger: 0.05 },
      "-=0.6"
    );

    // Magnetic Word Lift Effect
    const headline = headlineRef.current;
    const words = gsap.utils.toArray<HTMLElement>('.magnetic-word');
    
    if (!headline) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const containerRect = headline.getBoundingClientRect();
      const isOverHeadline = 
        clientX >= containerRect.left && clientX <= containerRect.right &&
        clientY >= containerRect.top && clientY <= containerRect.bottom;

      words.forEach((word) => {
        const rect = word.getBoundingClientRect();
        const wordX = rect.left + rect.width / 2;
        const wordY = rect.top + rect.height / 2;
        
        // Calculate distance from cursor to center of the word
        const distance = Math.sqrt(Math.pow(clientX - wordX, 2) + Math.pow(clientY - wordY, 2));
        const maxDist = 140; // Activation radius
        
        if (distance < maxDist) {
          // Within radius: Word lifts and glows
          const intensity = 1 - (distance / maxDist);
          gsap.to(word, {
            y: -14 * intensity,
            color: intensity > 0.4 ? 'var(--orange)' : 'var(--white)',
            textShadow: intensity > 0.4 ? '0px 10px 20px rgba(229, 78, 27, 0.3)' : 'none',
            scale: 1 + 0.05 * intensity,
            opacity: 1,
            duration: 0.4,
            ease: "back.out(2)" // Soft spring feel
          });
        } else {
          // Outside radius: Words dim if mouse is over the headline container (magnetic focus)
          gsap.to(word, {
            y: 0,
            color: 'var(--white)',
            textShadow: 'none',
            scale: 1,
            opacity: isOverHeadline ? 0.25 : 1, // High contrast dimming for distant words
            duration: 0.6,
            ease: "power2.out"
          });
        }
      });
    };

    const handleMouseLeave = () => {
      // Reset all words when mouse leaves completely
      gsap.to(words, {
        y: 0,
        color: 'var(--white)',
        textShadow: 'none',
        scale: 1,
        opacity: 1,
        duration: 0.6,
        ease: "power2.out"
      });
    };

    headline.addEventListener('mousemove', handleMouseMove);
    headline.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      headline.removeEventListener('mousemove', handleMouseMove);
      headline.removeEventListener('mouseleave', handleMouseLeave);
    };

  }, { scope: sectionRef });

  const renderWords = (words: string[]) => words.map((w, i) => (
    <React.Fragment key={i}>
      <span className="word-mask">
        <span className="word-inner">
          <span className="magnetic-word" style={{ display: 'inline-block', transformOrigin: 'center' }}>
            {w}
          </span>
        </span>
      </span>
      {i !== words.length - 1 && ' '}
    </React.Fragment>
  ));

  return (
    <section className="value-prop-section" ref={sectionRef}>
      <div className="value-prop-content">
        
        <div className="abstract-shape">
          <div className="shape-half-1" />
          <div className="shape-half-2" />
        </div>

        <h2 className="value-prop-headline" ref={headlineRef}>
          {renderWords(line1)}<br />
          {renderWords(line2)}
        </h2>

      </div>
    </section>
  );
};

export default ValuePropSection;
