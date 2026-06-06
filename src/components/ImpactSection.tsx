import { useGSAP } from '@gsap/react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Share2, ShoppingBag, Star } from 'lucide-react';
import React, { useRef } from 'react';
import './ImpactSection.css';

gsap.registerPlugin(ScrollTrigger);

const caseStudies = [
  {
    brand: 'Marketing for D2C',
    icon: <ShoppingBag size={20} />,
    color: '#8f65e9',
    badge: 'Featured',
    metrics: [
      { value: '4X', label: 'ROAS' },
      { value: '₹12Cr+', label: 'REVENUE' },
      { value: '40.6%', label: 'CONVERSION' }
    ],
    video: 'https://res.cloudinary.com/dmpqopfkm/video/upload/q_auto/f_auto/v1780707389/v1_ll5lzz.mp4',
    poster: '/impact/v1.png'
  },
  {
    brand: 'Influencer Collab',
    icon: <Star size={20} />,
    color: '#ff4d4d',
    badge: 'Viral Growth',
    metrics: [
      { value: '15M+', label: 'REACH' },
      { value: '8.2%', label: 'ENGAGEMENT' }
    ],
    video: 'https://res.cloudinary.com/dmpqopfkm/video/upload/q_auto/f_auto/v1780704829/v2_lo4l9r.mp4',
    poster: '/impact/v2.png'
  },
  {
    brand: 'Social Growth',
    icon: <Share2 size={20} />,
    color: '#20b2aa',
    badge: 'B2B Scale',
    metrics: [
      { value: '200K', label: 'FOLLOWERS' },
      { value: '3.5X', label: 'TRAFFIC' }
    ],
    video: 'https://res.cloudinary.com/dmpqopfkm/video/upload/q_auto/f_auto/v1780707412/v3_dlrlpd.mp4',
    poster: '/impact/v3.png'
  }
];

const LazyVideo = ({ src, poster, className }: { src: string, poster?: string, className?: string }) => {
  const videoRef = React.useRef<HTMLVideoElement>(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    }, { threshold: 0.1 });

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      loop
      muted
      playsInline
      preload="metadata"
      className={className}
      style={{ willChange: "transform" }}
    />
  );
};

// Inner Card Component to isolate useTransform hooks cleanly
const GalleryCard = ({ cs, index, scrollYProgress, globalScale, isMobile }: any) => {
  // Map progress to local offset relative to this card
  // progress 0 -> index 0 active
  // progress 0.5 -> index 1 active
  // progress 1 -> index 2 active
  const localOffset = useTransform(scrollYProgress, (p: number) => index - (p * 2));

  // 3D Carousel Transforms
  const x = useTransform(localOffset, [-2, -1, 0, 1, 2], ["-60vw", "-25vw", "0vw", "25vw", "60vw"]);
  const z = useTransform(localOffset, [-2, -1, 0, 1, 2], [-1000, -400, 0, -400, -1000]);
  const rotateY = useTransform(localOffset, [-2, -1, 0, 1, 2], [30, 20, 0, -20, -30]);
  const scale = useTransform(localOffset, [-2, -1, 0, 1, 2], [0.8, 0.9, 1.05, 0.9, 0.8]);

  // Lighting and visibility (swapped slow filter for fast opacity overlay)
  const opacity = useTransform(localOffset, [-2, -1, 0, 1, 2], [0, 0.3, 1, 0.3, 0]);
  const blackoutOpacity = useTransform(localOffset, [-2, -1, 0, 1, 2], [0.8, 0.6, 0, 0.6, 0.8]);

  // Internal card glow
  const cardGlow = useTransform(localOffset, [-0.5, 0, 0.5], [0, 1, 0]);
  const metricsOpacity = useTransform(localOffset, [-0.3, 0, 0.3], [0, 1, 0]);
  const metricsY = useTransform(localOffset, [-0.3, 0, 0.3], [15, 0, 15]);

  // Mobile is passed in as a prop now

  const styleOverrides = isMobile 
    ? { position: 'relative', width: '100%', marginBottom: '40px', transform: 'none', filter: 'none', opacity: 1 } as any
    : {
        x,
        z,
        rotateY,
        scale,
        opacity,
        willChange: "transform, opacity",
        // Update a CSS variable to control the glow pseudo-element
        '--card-glow': cardGlow,
        zIndex: useTransform(localOffset, (v: number) => 10 - Math.abs(Math.round(v)))
      } as any;

  return (
    <motion.div
      className="gallery-card"
      style={styleOverrides}
    >
      <motion.div className="absolute inset-0 bg-black pointer-events-none rounded-[inherit] z-10" style={{ opacity: isMobile ? 0 : blackoutOpacity }} />
      <motion.div style={{ scale: isMobile ? 1 : globalScale, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        <div className="story-header">
        <div className="story-brand-icon" style={{ borderColor: cs.color }}>
          {React.cloneElement(cs.icon, { color: cs.color })}
        </div>
        <span className="story-brand-name">{cs.brand}</span>
        <span className="story-badge" style={{ color: cs.color, borderColor: cs.color }}>
          {cs.badge}
        </span>
      </div>

      <div className="story-visuals">
        <LazyVideo src={cs.video} poster={cs.poster} />
      </div>

      <motion.div
        className="story-metrics"
        style={{ opacity: isMobile ? 1 : metricsOpacity, y: isMobile ? 0 : metricsY }}
      >
        {cs.metrics.map((m: {value: string, label: string}, mIdx: number) => (
          <div key={mIdx} className="metric-pill">
            <span className="m-value" style={{ color: cs.color }}>{m.value}</span>
            <span className="m-label">{m.label}</span>
          </div>
        ))}
      </motion.div>
      <button className="story-cta">
        View Full Case Study <ArrowRight size={16} />
      </button>
      </motion.div>
    </motion.div>
  );
};

const ImpactSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollYProgress = useMotionValue(0);

  const [isMobile, setIsMobile] = React.useState(typeof window !== 'undefined' && window.innerWidth <= 768);
  
  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useGSAP(() => {
    if (window.innerWidth > 768) {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: () => {
          const track = document.querySelector('.services-track');
          return `+=${track ? track.scrollWidth : 3000}`;
        },
        pin: true,
        pinSpacing: true, // Creates the scroll spacer
        onUpdate: (self) => {
          scrollYProgress.set(self.progress);
        }
      });
    } else {
      // On mobile, just fade in the container
      gsap.from(containerRef.current, {
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%'
        }
      });
    }
  }, { scope: containerRef });

  // Apply premium physical smoothing to the raw scroll value
  const smoothProgress = useSpring(scrollYProgress, {
    damping: 30,     // High damping = no bouncy overshooting
    stiffness: 100,  // Lower stiffness = slower, heavier, more cinematic feel
    mass: 0.5        // Lighter mass = responsive but glide-y
  });

  // Map the first 15% of the scroll to the fade-in, while keeping the carousel locked
  const carouselProgress = useTransform(smoothProgress, [0.15, 1], [0, 1]);
  const globalDarkness = useTransform(smoothProgress, [0, 0.15], [1, 0]);
  const spotlightOpacity = useTransform(smoothProgress, [0, 0.15], [0, 1]);
  const globalScale = useTransform(smoothProgress, [0, 0.15], [0.95, 1]);

  // Optional: subtle spotlight tracking mapped to carousel progress
  const spotlightX = useTransform(carouselProgress, [0, 0.5, 1], ["-60%", "-50%", "-40%"]);

  return (
    <section className="client-stories-section" ref={containerRef} id="work">

      {/* Pure black overlay that fades out to reveal the gallery natively from darkness */}
      <motion.div 
        className="absolute inset-0 z-50 pointer-events-none bg-[#050505]"
        style={{ opacity: isMobile ? 0 : globalDarkness }}
      />

      {/* Premium Cinematic Lighting Setup */}
      {!isMobile && (
        <>
          <motion.div
            className="cinematic-spotlight"
            style={{ x: spotlightX, opacity: spotlightOpacity }}
          />
          <motion.div className="floor-reflection" style={{ opacity: spotlightOpacity }} />
        </>
      )}

      {/* Title that stays fixed during pin */}
      <motion.div className="gallery-titles" style={{ opacity: isMobile ? 1 : spotlightOpacity }}>
        <div className="gallery-kicker">Case Studies</div>
      </motion.div>

      {/* 3D Perspective Wrapper */}
      <div className="gallery-container">
        {caseStudies.map((cs, index) => (
          <GalleryCard
            key={index}
            cs={cs}
            index={index}
            scrollYProgress={carouselProgress}
            globalScale={globalScale}
            isMobile={isMobile}
          />
        ))}
      </div>

    </section>
  );
};

export default ImpactSection;
