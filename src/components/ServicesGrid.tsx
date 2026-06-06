import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, TrendingUp, Video, Lightbulb, Share2 } from 'lucide-react';
import React, { useRef, useState } from 'react';
import './ServicesGrid.css';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: '01',
    title: 'Influencer Marketing',
    desc: 'Partner with the right creators to amplify your message and build authentic trust at scale.',
    icon: <Users size={24} />,
    tags: ['Creator Partnerships', 'Campaign Management', 'Content Strategy', 'ROI Tracking'],
    videoSrc: 'https://res.cloudinary.com/dmpqopfkm/video/upload/q_auto/f_auto/v1780707436/s3_up8awg.mp4',
    poster: '/services/s3.png'
  },
  {
    id: '02',
    title: 'Performance Marketing',
    desc: 'ROAS-obsessed paid media across Meta, Google, and emerging channels that drives profitable growth.',
    icon: <TrendingUp size={24} />,
    tags: ['Meta Ads', 'Google Ads', 'Retargeting', 'Funnel Optimisation'],
    videoSrc: 'https://res.cloudinary.com/dmpqopfkm/video/upload/q_auto/f_auto/v1780707439/s4_flaoyj.mp4',
    poster: '/services/s4.png'
  },
  {
    id: '03',
    title: 'Social Media Management',
    desc: 'Platform-native content that grows your audience and converts followers into customers.',
    icon: <Share2 size={24} />,
    tags: ['Content Calendar', 'Community Management', 'Short-Form Video', 'Analytics'],
    videoSrc: 'https://res.cloudinary.com/dmpqopfkm/video/upload/q_auto/f_auto/v1780707440/s5_p14ss7.mp4',
    poster: '/services/s5.png'
  },
  {
    id: '04',
    title: 'Brand Strategy',
    desc: 'Define and refine your brand identity to stand out in competitive markets.',
    icon: <Lightbulb size={24} />,
    tags: ['Brand Positioning', 'Competitor Analysis', 'Market Research', 'GTM Strategy'],
    videoSrc: 'https://res.cloudinary.com/dmpqopfkm/video/upload/q_auto/f_auto/v1780707432/s1_viq9qh.mp4',
    poster: '/services/s1.png'
  },
  {
    id: '05',
    title: 'Content Production',
    desc: 'High-quality, scroll-stopping content that tells your brand story effectively.',
    icon: <Video size={24} />,
    tags: ['Video Production', 'Photography', 'Graphic Design', 'Copywriting'],
    videoSrc: 'https://res.cloudinary.com/dmpqopfkm/video/upload/q_auto/f_auto/v1780707434/s2_ccp4qc.mp4',
    poster: '/services/s2.png'
  },
];

const LazyVideo = ({ src, poster, className }: { src: string, poster?: string, className?: string }) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const isMobileDevice = typeof window !== 'undefined' && window.innerWidth <= 768;

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        setIsVisible(entry.isIntersecting);
      });
    }, { threshold: 0.3, rootMargin: '100px' });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isVisible) {
      if (video.preload === 'none') video.preload = 'metadata';
      video.play().catch(() => {});
    } else {
      video.pause();
      if (isMobileDevice) {
        video.removeAttribute('src');
        video.load();
        setIsPlaying(false);
      }
    }
  }, [isVisible, isMobileDevice]);

  const videoSrc = (!isMobileDevice || isVisible) ? src : undefined;

  return (
    <div ref={containerRef} style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', borderRadius: 'inherit' }} className={className}>
      {poster && (
        <img 
          src={poster} 
          alt="Video thumbnail" 
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: isPlaying ? 0 : 1,
            transition: 'opacity 0.6s ease',
            zIndex: 1,
            pointerEvents: 'none'
          }}
        />
      )}
      <video
        ref={videoRef}
        src={videoSrc}
        loop
        muted
        playsInline
        preload="none"
        onPlaying={() => setIsPlaying(true)}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          willChange: isMobileDevice ? 'auto' : 'transform',
          zIndex: 0
        }}
      />
    </div>
  );
};

const ServicesGrid: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const track = trackRef.current;
    if (!track) return;

    // Check if desktop (horizontal scroll)
    const isDesktop = window.innerWidth > 768;

    if (isDesktop) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${track.scrollWidth + 1500}`, // Reduced for a faster, punchier transition
          pin: true,
          pinSpacing: true, // Must push the next section down so it waits its turn
          scrub: 0.5,
          anticipatePin: 1,
        }
      });

      // 1. Horizontal scroll
      tl.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: 'none',
        duration: 4 // Relative duration
      });

      // 2. Fade out the text of the last card so it doesn't get in the way
      tl.to('.showcase-card:last-child .card-content', {
        opacity: 0,
        duration: 0.5,
        ease: 'power1.inOut'
      }, '>-0.5');

      // 3. Zoom into the last card's video container massively to fill the screen
      tl.to('.showcase-card:last-child .card-media', {
        scale: 8,
        borderRadius: 0,
        duration: 4, // Sped up zoom
        ease: 'power2.inOut',
        onUpdate: function () {
          const v = document.querySelector('.showcase-card:last-child .card-video') as HTMLVideoElement;
          if (v) {
            if (this.progress() === 0) {
              v.play(); // Resume normal playback if scrolled completely back out of the zoom
            } else {
              v.pause();
              v.currentTime = this.progress() * 5; // Scrub precisely from 0s to 5s
            }
          }
        }
      }, '<'); // Start zoom alongside text fade

      // 4. Fade in full-screen black overlay OVER the video
      tl.to('.fullscreen-transition-overlay', {
        opacity: 1,
        duration: 3,
        ease: 'power1.inOut'
      }, '>-3.5'); // Start fading to black almost immediately after zoom begins

      // 5. Fade in "OUR IMPACTS" text
      tl.to('.transition-text', {
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out'
      });

      // 6. Hold the text with a subtle scale
      tl.to('.transition-text', {
        scale: 1.05,
        duration: 1.0,
        ease: 'none'
      });

      // 7. Fade text out to pure black screen
      tl.to('.transition-text', {
        opacity: 0,
        duration: 0.8,
        ease: 'power2.inOut'
      }, '>-0.5');
    } else {
      // Mobile vertical fade up
      gsap.from('.showcase-card', {
        y: 50,
        opacity: 0,
        duration: 0.6,
        stagger: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        }
      });
    }
  }, { scope: sectionRef });

  return (
    <section className="services-showcase-section" ref={sectionRef} id="services">
      <div className="services-pin-container">

        {/* Fullscreen Cinematic Transition Overlay */}
        <div className="fullscreen-transition-overlay" style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: '#050505', // Matches ImpactSection perfectly
          opacity: 0,
          zIndex: 100,
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <h1 className="transition-text" style={{
            color: '#F3F3F3',
            fontSize: '8vw',
            opacity: 0,
            fontFamily: 'var(--font-heading)',
            letterSpacing: '-0.02em',
            margin: 0
          }}>
            OUR IMPACTS
          </h1>
        </div>

        <div className="services-header-fixed">
          <span className="accent-label">— OUR SERVICES —</span>
          <h2>
            We don't just design,<br />we engineer growth.
          </h2>
        </div>

        <div className="services-track" ref={trackRef}>
          {services.map((service) => (
            <div
              key={service.id}
              className="showcase-card"
            >
              <div className="card-media">
                <LazyVideo
                  src={service.videoSrc}
                  poster={service.poster}
                  className="card-video"
                />
              </div>

              <div className="card-content">
                <div className="card-title-row">
                  <div className="card-icon-container">
                    {service.icon}
                  </div>
                  <h3 className="card-title">{service.title}</h3>
                </div>

                <p className="card-desc">{service.desc}</p>

                {/* Optional tags block, keeping it subtle if needed */}
                <div className="card-tags">
                  {service.tags.map((tag, i) => (
                    <div key={i} className="card-tag">
                      <span className="card-tag-dot">&bull;</span>
                      {tag}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServicesGrid;
