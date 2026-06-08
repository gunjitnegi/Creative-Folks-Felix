import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './HeroSection.css';

gsap.registerPlugin(ScrollTrigger);

const words = ['scaling.', 'growing.', 'converting.', 'winning.'];

interface HeroSectionProps {
  startAnimation?: boolean;
}

const HeroSection: React.FC<HeroSectionProps> = ({ startAnimation = false }) => {
  const [currentWord, setCurrentWord] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Text rotator logic
  useEffect(() => {
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        setCurrentWord((prev) => (prev + 1) % words.length);
      }, 2500);
      return () => clearInterval(interval);
    }, 2000);
    return () => clearTimeout(timeout);
  }, []);

  // Video loop from 1 second (skip the first frame on repeat)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const handleLoop = () => {
      video.currentTime = 1;
      video.play();
    };
    video.addEventListener('ended', handleLoop);
    return () => video.removeEventListener('ended', handleLoop);
  }, []);

  // Force scroll to top on reload
  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  // Entrance animations and Zoom-Out effect
  // Build the timeline on mount but keep it paused — it plays when startAnimation flips
  const heroTlRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(() => {
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    window.scrollTo(0, 0); // Force to top

    const textEase = "cubic-bezier(0.76, 0, 0.24, 1)";
    const zoomEase = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";

    const tl = gsap.timeline({ paused: true });
    heroTlRef.current = tl;

    // 1. Initial setup — everything hidden, black screen with only notification visible
    gsap.set(['.hero-badge'], { opacity: 0, y: 20 });
    gsap.set('.text-rotator', { opacity: 0, y: 20 });
    gsap.set(['.phone-dynamic-island', '.phone-glass-reflection', '.phone-side-btn', '.phone-status-bar'], { opacity: 0 });
    gsap.set('.hero-headline', { opacity: 0 });
    const navEl = document.querySelector('.floating-nav-wrapper');
    if (navEl) gsap.set(navEl, { opacity: 0, y: -30 });

    // Calculate perfect center Y offset dynamically to ensure the notification is perfectly centered regardless of text/screen size
    const wrapper = document.querySelector('.hero-mockup-wrapper');
    let yOffset = -150; // fallback
    if (wrapper) {
      const rect = wrapper.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const wrapperCenter = rect.top + (rect.height / 2);
      yOffset = viewportCenter - wrapperCenter;
    }

    gsap.set('.hero-mockup-wrapper', {
      scale: 3.2,
      y: yOffset,
      rotation: 3
    });
    // Start phone body as #000 so it blends seamlessly into the black background at scale 3.2
    gsap.set('.hero-mockup', {
      borderRadius: '0px',
      borderWidth: '0px',
      backgroundColor: '#000000'
    });

    // ═══ PHASE 1: Notification on black screen (0.1s hold) ═══
    tl.to({}, { duration: 0.1 }) 

    // ═══ PHASE 2: Text reveals (fast) ═══
    // Show headline container
    .to('.hero-headline', { opacity: 1, duration: 0.01 })
    // Show navbar
    .to(navEl, { opacity: 1, y: 0, duration: 0.3, ease: 'power3.out' }, '<')
    // Animate the masked words up (staggered)
    .fromTo('.word-inner',
      { yPercent: 110 },
      { yPercent: 0, duration: 0.4, ease: textEase, stagger: 0.05 },
      '<'
    )
    // Reveal the rotating text container
    .to('.text-rotator', { opacity: 1, y: 0, duration: 0.4, ease: textEase }, "<+=0.1")

    // ═══ PHASE 3: Zoom out the phone + video starts ═══
    .add('zoomStart', "+=0.1")
    
    // Background fades to #111111 exactly as zoom out begins
    .to(heroRef.current, {
      backgroundColor: '#111111', 
      duration: 0.6,
      ease: 'power2.inOut',
    }, 'zoomStart')
    
    .to('.hero-mockup-wrapper', {
      scale: 1,
      y: 0,
      rotation: 0,
      duration: 0.9, // Much quicker zoom
      ease: zoomEase,
      onStart: () => {
        const video = videoRef.current;
        if (video) {
          video.currentTime = 0;
          video.play();
        }
      }
    }, 'zoomStart')

    // Phone gains its frame, border, and original background color
    .to('.hero-mockup', {
      borderRadius: '48px',
      borderWidth: '4px',
      backgroundColor: '#1a1a1a',
      duration: 0.9,
      ease: zoomEase
    }, '<')

    // Fade out notification overlay during zoom
    .to('.phone-notification-overlay', {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.inOut',
    }, '<+=0.2')

    // Reveal hardware elements (dynamic island, glass, buttons, status bar)
    .to(['.phone-dynamic-island', '.phone-glass-reflection', '.phone-side-btn', '.phone-status-bar'], {
      opacity: 1, duration: 0.4, ease: 'power2.out'
    }, '-=0.4')

    // Fade in the badge, social strip, and orbit elements
    .to('.hero-badge', { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out' }, '-=0.3')
    .to('.social-proof-strip', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '<+=0.1')
    .to('.hero-glow', { opacity: 1, duration: 1.0, ease: 'power2.inOut' }, '-=0.6')
    .to('.orbit-element', { opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power2.out' }, '-=0.8');

    // Continuous 3D rotation for orbit elements
    gsap.set('.orbit-track, .orbit-element', { xPercent: -50, yPercent: -50 });
    
    const tracks = gsap.utils.toArray('.orbit-track');
    tracks.forEach((track: any, i) => {
      const speed = 10 + (i * 1.5); // 10s, 11.5s, 13s, 14.5s
      const startRot = i * 90; // space them out: 0, 90, 180, 270

      const trackY = parseFloat(track.getAttribute('data-y') || '0');
      const orbitEl = track.querySelector('.orbit-element');
      const textEl = orbitEl?.querySelector('.orbit-text');
      const targetVal = parseFloat(orbitEl?.getAttribute('data-target') || '0');
      const suffix = orbitEl?.getAttribute('data-suffix') || '';
      const orbitZ = parseFloat(orbitEl?.getAttribute('data-z') || '280');

      gsap.set(track, { y: trackY, rotationY: startRot });
      if (orbitEl) gsap.set(orbitEl, { z: orbitZ, rotationY: -startRot });

      gsap.to(track, { rotationY: `+=${360}`, duration: speed, ease: 'none', repeat: -1 });
      
      if (orbitEl) {
        gsap.to(orbitEl, { rotationY: `-=${360}`, duration: speed, ease: 'none', repeat: -1 });
        
        // Live Fluctuating Counter Logic
        if (targetVal > 0 && textEl) {
          const counterObj = { val: targetVal };
          textEl.innerHTML = Math.floor(counterObj.val).toLocaleString() + suffix;
          
          const updateLiveCounter = () => {
            gsap.to(counterObj, {
              val: `+=${Math.floor(Math.random() * 15) + 3}`, // randomly add 3-17
              duration: 1,
              ease: "power1.inOut",
              onUpdate: () => {
                if (textEl) textEl.innerHTML = Math.floor(counterObj.val).toLocaleString() + suffix;
              },
              onComplete: () => {
                gsap.delayedCall(Math.random() * 1.5 + 0.5, updateLiveCounter);
              }
            });
          };
          gsap.delayedCall(1, updateLiveCounter);
        }
      }
    });

    // Continuous pulse for glow
    gsap.to('.hero-glow', {
      scale: 1.1,
      opacity: 0.7,
      duration: 3,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1
    });

    // Social Proof Numbers Count-Up Animation synced with zoom
    const obj = { v0: 0, v1: 0, v2: 0, v3: 0 };
    const targets = [200, 10, 98, 10];
    const prefixes = ['', '₹', '', ''];
    const suffixes = ['M+', 'CR+', '%', '+'];
    const counters = document.querySelectorAll('.social-number');
    
    tl.to(obj, {
      v0: targets[0], v1: targets[1], v2: targets[2], v3: targets[3],
      duration: 2,
      ease: "expo.out",
      onUpdate: () => {
        if(counters[0]) counters[0].innerHTML = prefixes[0] + Math.floor(obj.v0) + suffixes[0];
        if(counters[1]) counters[1].innerHTML = prefixes[1] + Math.floor(obj.v1) + suffixes[1];
        if(counters[2]) counters[2].innerHTML = prefixes[2] + Math.floor(obj.v2) + suffixes[2];
        if(counters[3]) counters[3].innerHTML = prefixes[3] + Math.floor(obj.v3) + suffixes[3];
      },
      onComplete: () => {
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
      }
    }, 'zoomStart+=1.0');

  }, { scope: heroRef, dependencies: [] });

  // Play the entrance timeline when startAnimation becomes true
  useEffect(() => {
    if (startAnimation && heroTlRef.current) {
      heroTlRef.current.play();
    }
  }, [startAnimation]);

  return (
    <section className="hero-section" ref={heroRef} id="hero">
      
      <div className="hero-badge">
        &bull; GROWTH-FIRST MARKETING AGENCY
      </div>

      <h1 className="hero-headline">
        <span className="word-mask"><span className="word-inner">Stop</span></span>{' '}
        <span className="word-mask"><span className="word-inner">guessing,</span></span><br />
        <span className="word-mask"><span className="word-inner">Start</span></span>{' '}
        <span className="text-rotator">
          {words.map((word, idx) => (
            <span 
              key={word} 
              className={`rotator-word ${idx === currentWord ? 'active' : ''}`}
            >
              {word}
            </span>
          ))}
        </span>
      </h1>

      {/* Social Proof Strip */}
      <div className="social-proof-strip">
        <div className="social-stat">
          <span className="social-number" data-target="200" data-suffix="M+">0M+</span>
          <span className="social-label">Impressions</span>
        </div>
        <div className="social-stat">
          <span className="social-number" data-target="10" data-prefix="₹" data-suffix="CR+">₹0CR+</span>
          <span className="social-label">Revenue Generated</span>
        </div>
        <div className="social-stat">
          <span className="social-number" data-target="98" data-suffix="%">0%</span>
          <span className="social-label">Client Retention</span>
        </div>
        <div className="social-stat">
          <span className="social-number" data-target="10" data-suffix="+">0+</span>
          <span className="social-label">Industry Awards</span>
        </div>
      </div>

      <div className="hero-mockup-wrapper">
        <div className="hero-glow" />

        {/* 3D Orbit Elements */}
        <div className="orbit-system">
          <div className="orbit-track" data-y="-120">
            <div className="orbit-element followers" data-z="280" data-target="125000" data-suffix=" Followers">
              <svg className="icon-breathe" viewBox="0 0 24 24">
                <path d="M7.8,2H16.2C19.4,2 22,4.6 22,7.8V16.2C22,19.4 19.4,22 16.2,22H7.8C4.6,22 2,19.4 2,16.2V7.8C2,4.6 4.6,2 7.8,2ZM7.6,4C5.6,4 4,5.6 4,7.6V16.4C4,18.4 5.6,20 7.6,20H16.4C18.4,20 20,18.4 20,16.4V7.6C20,5.6 18.4,4 16.4,4H7.6ZM12,6.8C14.87,6.8 17.2,9.13 17.2,12C17.2,14.87 14.87,17.2 12,17.2C9.13,17.2 6.8,14.87 6.8,12C6.8,9.13 9.13,6.8 12,6.8ZM12,8.8C10.23,8.8 8.8,10.23 8.8,12C8.8,13.77 10.23,15.2 12,15.2C13.77,15.2 15.2,13.77 15.2,12C15.2,10.23 13.77,8.8 12,8.8ZM17.27,5.53C17.93,5.53 18.47,6.07 18.47,6.73C18.47,7.39 17.93,7.93 17.27,7.93C16.61,7.93 16.07,7.39 16.07,6.73C16.07,6.07 16.61,5.53 17.27,5.53Z"/>
              </svg>
              <span className="orbit-text">125,000 Followers</span>
            </div>
          </div>
          <div className="orbit-track" data-y="-40">
            <div className="orbit-element engagement" data-z="320" data-target="120000" data-suffix=" Likes">
              <svg className="icon-breathe" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
              <span className="orbit-text">120,000 Likes</span>
            </div>
          </div>
          <div className="orbit-track" data-y="40">
            <div className="orbit-element trending" data-z="300">
              <svg className="icon-rise" viewBox="0 0 24 24">
                <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6h-6z"/>
              </svg>
              Trending
            </div>
          </div>
          <div className="orbit-track" data-y="120">
            <div className="orbit-element play" data-z="260">
              <svg className="icon-play-state" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              <svg className="icon-pause-state" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
              2.5M Views
            </div>
          </div>
        </div>

        <div className="hero-mockup">
          {/* Side Buttons */}
          <div className="phone-side-btn power" />
          <div className="phone-side-btn vol-up" />
          <div className="phone-side-btn vol-down" />
          <div className="phone-side-btn silent-toggle" />

          {/* Dynamic Island */}
          <div className="phone-dynamic-island" />

          {/* Status Bar */}
          <div className="phone-status-bar">
            <span className="status-time">9:41</span>
            <div className="status-icons">
              {/* Signal Bars */}
              <svg width="16" height="12" viewBox="0 0 16 12">
                <rect x="0" y="9" width="3" height="3" rx="0.5"/>
                <rect x="4" y="6" width="3" height="6" rx="0.5"/>
                <rect x="8" y="3" width="3" height="9" rx="0.5"/>
                <rect x="12" y="0" width="3" height="12" rx="0.5"/>
              </svg>
              {/* WiFi */}
              <svg width="15" height="12" viewBox="0 0 15 12">
                <path d="M7.5 10.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3zM3.75 8.25a5.25 5.25 0 017.5 0" stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
                <path d="M1.5 5.5a8.75 8.75 0 0112 0" stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
              </svg>
              {/* Battery */}
              <svg width="24" height="12" viewBox="0 0 24 12">
                <rect x="0" y="1" width="20" height="10" rx="2" stroke="#fff" strokeWidth="1" fill="none"/>
                <rect x="2" y="3" width="15" height="6" rx="1" fill="#fff"/>
                <rect x="21" y="3.5" width="2" height="5" rx="1" fill="#fff"/>
              </svg>
            </div>
          </div>

          {/* Phone Screen */}
          <div className="phone-screen">
            <img 
              src="https://res.cloudinary.com/dmpqopfkm/video/upload/q_auto/f_auto/v1780704799/Cinematic_hyper_fast_commerci_pyjtxq.jpg"
              alt="Hero thumbnail"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: isVideoPlaying ? 0 : 1,
                transition: 'opacity 0.6s ease',
                zIndex: 1,
                pointerEvents: 'none'
              }}
            />
            <video 
              className="mockup-video" 
              ref={videoRef}
              autoPlay
              loop
              muted 
              playsInline
              preload="metadata"
              onPlaying={() => setIsVideoPlaying(true)}
              style={{ zIndex: 0 }}
            >
              <source src="https://res.cloudinary.com/dmpqopfkm/video/upload/q_auto/f_auto/v1780704799/Cinematic_hyper_fast_commerci_pyjtxq.mp4" />
            </video>

            {/* Instagram Notification Overlay */}
            <div className="phone-notification-overlay">
              <div className="insta-notification">
                <div className="insta-notification-icon">
                  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </div>
                <span className="insta-notification-text">Started following you.</span>
                <span className="insta-notification-close">×</span>
              </div>
            </div>
          </div>

          {/* Glass Reflection */}
          <div className="phone-glass-reflection" />
        </div>
      </div>

    </section>
  );
};

export default HeroSection;
