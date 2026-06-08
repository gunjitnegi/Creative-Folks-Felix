import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import './Preloader.css';

interface PreloaderProps {
  onComplete: () => void;
}

const WORDS = ['Campaigns.', 'Content.', 'Influence.', 'Growth.'];

/**
 * Premium branded preloader — CFF flower logo blooms petal-by-petal,
 * brand name + rotating service words appear, then the overlay exits.
 *
 * Total duration: ~1.5s
 */
const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          // Small delay so the fade-out finishes before unmount
          onComplete();
        },
      });
      tlRef.current = tl;

      // ── PHASE 1: Petal Bloom (staggered scale + fade in) ─────────────
      // Order: top → right → bottom-right → bottom-left → left (clockwise bloom)
      const petals = [
        '.petal-top',
        '.petal-right',
        '.petal-bottom-right',
        '.petal-bottom-left',
        '.petal-left',
      ];

      tl.set('.preloader-petal', { scale: 0, opacity: 0 });

      // Bloom each petal
      petals.forEach((petal, i) => {
        tl.to(
          petal,
          {
            scale: 1,
            opacity: 1,
            duration: 0.15,
            ease: 'back.out(1.7)',
          },
          0.06 + i * 0.1, // stagger: 0.06, 0.16, 0.26, 0.36, 0.46
        );
      });

      // Gentle logo pulse after all petals land
      tl.to(
        '.preloader-logo',
        {
          scale: 1.08,
          duration: 0.2,
          ease: 'power2.out',
          yoyo: true,
          repeat: 1,
        },
        0.6,
      );

      // ── PHASE 2: Brand Text ─────────────────────────────────────────
      tl.to(
        '.preloader-brand',
        {
          opacity: 1,
          y: 0,
          duration: 0.3,
          ease: 'power3.out',
        },
        0.5,
      );

      // Set initial brand y offset
      tl.set('.preloader-brand', { y: 10 }, 0);

      // ── PHASE 3: Rotating Words ─────────────────────────────────────
      WORDS.forEach((_, i) => {
        const wordEl = `.preloader-word-${i}`;
        const startTime = 0.7 + i * 0.22;

        // Slide in
        tl.to(
          wordEl,
          {
            y: 0,
            opacity: 1,
            duration: 0.2,
            ease: 'power3.out',
          },
          startTime,
        );

        // Slide out (except last word — it stays until exit)
        if (i < WORDS.length - 1) {
          tl.to(
            wordEl,
            {
              y: -24,
              opacity: 0,
              duration: 0.15,
              ease: 'power2.in',
            },
            startTime + 0.18,
          );
        }
      });

      // ── PHASE 4: Progress Bar ───────────────────────────────────────
      tl.to(
        '.preloader-progress',
        {
          width: '100%',
          duration: 1.3,
          ease: 'power2.inOut',
        },
        0.1,
      );

      // ── PHASE 5: Exit ───────────────────────────────────────────────
      tl.to(
        containerRef.current,
        {
          opacity: 0,
          scale: 0.98,
          duration: 0.35,
          ease: 'power3.inOut',
        },
        '+=0.05',
      );
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div className="preloader" ref={containerRef}>
      {/* Logo — 5 petals as separate elements for animation */}
      <div className="preloader-logo">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="440 340 200 200"
          aria-label="Creative Folks Felix logo"
        >
          {/* Petal 1: Top */}
          <path
            className="preloader-petal petal-top"
            fill="#8f65e9"
            d="M535.3,350.02c17.08.06,30.05,12.96,29.98,29.81-.07,16.39-13.7,29.77-30.36,29.81-16.88.04-30.51-13.66-30.32-30.47.19-16.62,13.44-29.21,30.7-29.15Z"
          />
          {/* Petal 2: Right */}
          <path
            className="preloader-petal petal-right"
            fill="#8f65e9"
            d="M555.17,447.19c2.39-2.83,3.5-4.32,4.79-5.64,7.01-7.09,10.7-14.89,10.36-25.57-.47-14.69,9.63-24.3,23.51-25.06,13.42-.73,23.11,7.98,25.9,22.27,4.23,21.71-9.65,42.59-39.56,40-7.97-.69-15.73-3.71-25-6.01Z"
          />
          {/* Petal 3: Bottom-right */}
          <path
            className="preloader-petal petal-bottom-right"
            fill="#8f65e9"
            d="M538.8,465.62c16.86-5.01,33.22-6.62,49.4.79,12.66,5.8,20.71,18.52,19.55,30.36-1.38,14.11-9.89,24.39-23.28,28.12-13.22,3.68-26.22-2.45-34.01-16.36-7.31-13.05-10.09-27.39-11.66-42.91Z"
          />
          {/* Petal 4: Bottom-left */}
          <path
            className="preloader-petal petal-bottom-left"
            fill="#8f65e9"
            d="M533.24,467.1c-4.13,13.25-7.14,26.84-12.56,39.38-8.21,18.98-27.15,24.44-44.38,14.24-18.59-11.02-18.56-37.28.07-50.68,14.03-10.09,39.68-11.85,56.87-2.94Z"
          />
          {/* Petal 5: Left */}
          <path
            className="preloader-petal petal-left"
            fill="#8f65e9"
            d="M514.26,446c-15.76,6.84-30.66,10.9-46.35,3.99-19.09-8.4-25.26-35.29-11.74-51.17,6.92-8.13,16.17-9.26,25.86-6.76,10.62,2.73,17.2,10.73,16.94,20.93-.35,13.77,4.6,24.08,15.29,33.02Z"
          />
        </svg>
      </div>

      {/* Brand Text + Rotating Words */}
      <div className="preloader-brand">
        <span className="preloader-brand-name">Creative Folks Felix</span>
        <div className="preloader-words">
          {WORDS.map((word, i) => (
            <span key={word} className={`preloader-word preloader-word-${i}`}>
              {word}
            </span>
          ))}
        </div>
      </div>

      {/* Progress Line */}
      <div className="preloader-progress" />
    </div>
  );
};

export default Preloader;
