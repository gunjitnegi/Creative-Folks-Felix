import { useGSAP } from '@gsap/react';
import { motion, useMotionValue, useTransform, useSpring, useMotionValueEvent } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ArrowRight, Share2, ShoppingBag, Star } from 'lucide-react';
import React, { useRef, useState, useEffect } from 'react';

import './ImpactSection.css';
import CaseStudyModal from './CaseStudyModal';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
export interface CaseStudyDetail {
  id: string;
  title: string;
  subtitle: string;
  heroVideo: string;
  challenge: {
    goal: string;
    situation: string;
    obstacle: string;
    opportunity: string;
  };
  strategies: { title: string; desc: string }[];
  execution: { step: string; title: string; desc: string }[];
  results: { value: string; label: string; suffix?: string }[];
  tools: { icon: string; name: string; desc: string }[];
  trustPoints: { title: string; desc: string }[];
}

const AnimatedNumber = ({ value, isActive }: { value: string, isActive: boolean }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const numMatch = value.match(/[0-9.]+/);
    const num = numMatch ? parseFloat(numMatch[0]) : 0;
    
    if (isActive) {
      motionValue.set(num);
    } else {
      motionValue.set(0);
    }
  }, [value, isActive, motionValue]);

  useEffect(() => {
    const numMatch = value.match(/[0-9.]+/);
    const numStr = numMatch ? numMatch[0] : '';
    const suffix = value.replace(numStr, '');

    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Intl.NumberFormat('en-US', { maximumFractionDigits: 1 }).format(latest) + suffix;
      }
    });
  }, [springValue, value]);

  return <span ref={ref}>0</span>;
};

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
    poster: '/impact/v1.png',
    
    id: 'd2c',
    title: 'PERFORMANCE\nMARKETING',
    subtitle: 'Scaling direct-to-consumer revenue through intelligent data mapping and hyper-personalized acquisition funnels.',
    heroVideo: 'https://res.cloudinary.com/dmpqopfkm/video/upload/q_auto/f_auto/v1780707389/v1_ll5lzz.mp4',
    challenge: {
      goal: 'Scale direct attributed revenue while maintaining a profitable CPA baseline.',
      situation: 'The D2C space is increasingly saturated. Customer acquisition costs were rising across all major platforms, squeezing margins and making rapid growth unsustainable using traditional broad-targeting methods.',
      obstacle: 'Low returning customer rates and a stagnant Average Order Value (AOV) meant the brand was too reliant on expensive first-time purchases.',
      opportunity: 'By leveraging cohort analysis and intelligent product bundling, we could shift the focus from simple acquisition to maximized customer lifetime value (LTV).'
    },
    strategies: [
      { title: 'Intelligent Bundling', desc: 'Analyzed purchase behavior to create natural product pairings, instantly boosting AOV.' },
      { title: 'Cohort Targeting', desc: 'Segmented audiences based on past interactions to deliver hyper-relevant ad creatives.' },
      { title: 'Lifecycle Mapping', desc: 'Mapped the exact points where users churned and injected targeted retention campaigns.' },
      { title: 'Omnichannel Synergy', desc: 'Synchronized Meta, Google, and Amazon ads to create a unified customer journey.' }
    ],
    execution: [
      { step: '01', title: 'Data Audit', desc: 'Analyzed historical ad accounts, Shopify data, and GA4 to map the baseline.' },
      { step: '02', title: 'Restructure', desc: 'Rebuilt account architectures across Meta and Google for better algorithm learning.' },
      { step: '03', title: 'Creative Testing', desc: 'Launched 50+ creative variations to identify winning angles and formats.' },
      { step: '04', title: 'Retention Layer', desc: 'Integrated Bitespeed and Klaviyo flows to capture abandoned carts and drive repurchases.' },
      { step: '05', title: 'Scale', desc: 'Aggressively scaled budget on winning campaigns while maintaining a 4X ROAS.' }
    ],
    results: [
      { value: '30', label: 'Revenue Generated', suffix: 'Cr+' },
      { value: '4', label: 'Average ROAS', suffix: 'X' },
      { value: '40', label: 'AOV Increase', suffix: '%' },
      { value: '30', label: 'Returning Customers', suffix: '%' }
    ],
    tools: [
      { icon: '📱', name: 'Meta Ads', desc: 'Primary engine for top-of-funnel customer acquisition and creative testing.' },
      { icon: '🔍', name: 'Google Ads', desc: 'Captured high-intent search traffic and scaled Performance Max campaigns.' },
      { icon: '💬', name: 'WhatsApp', desc: 'Driven by Bitespeed to recover abandoned carts with 60%+ open rates.' },
      { icon: '📧', name: 'Klaviyo', desc: 'Automated email flows for post-purchase nurturing and VIP segmenting.' }
    ],
    trustPoints: [
      { title: 'Transparent Dashboards', desc: 'Real-time looker studio dashboards tracking every dollar spent.' },
      { title: 'Daily Communication', desc: 'A dedicated Slack channel with your growth team.' },
      { title: 'Creative Feedback Loop', desc: 'Weekly creative sprints based on hard performance data.' },
      { title: 'Holistic View', desc: 'We optimize for your bottom line, not just platform metrics.' }
    ]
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
    poster: '/impact/v2.png',
    
    id: 'influencer',
    title: 'SOCIAL MEDIA\nMANAGEMENT',
    subtitle: 'Transforming passive followers into active communities through trend-aligned content and authentic interactions.',
    heroVideo: 'https://res.cloudinary.com/dmpqopfkm/video/upload/q_auto/f_auto/v1780704829/v2_lo4l9r.mp4',
    challenge: {
      goal: 'Build an engaged, organic community that acts as an enduring brand moat.',
      situation: 'The brand had a respectable follower count, but engagement was flatlining. The content felt corporate and disconnected from the cultural conversations happening on social platforms.',
      obstacle: 'Breaking through the algorithm required abandoning the polished corporate look for something faster, rawer, and more culturally relevant.',
      opportunity: 'By tapping into current audio trends and utilizing authentic storytelling formats, we could reactivate the dormant audience.'
    },
    strategies: [
      { title: 'Cultural Relevance', desc: 'Mapped brand messaging to emerging TikTok and Reels trends before they peaked.' },
      { title: 'Community Led', desc: 'Shifted focus from broadcasting messages to starting two-way conversations.' },
      { title: 'Format Diversification', desc: 'Balanced high-production hero assets with lo-fi, relatable daily content.' },
      { title: 'Proactive Engagement', desc: 'Dedicated community managers sparking conversations in comments and DMs.' }
    ],
    execution: [
      { step: '01', title: 'Voice Definition', desc: 'Established a new, approachable brand voice tailored for social.' },
      { step: '02', title: 'Content Pillars', desc: 'Defined 4 core content themes that naturally facilitated engagement.' },
      { step: '03', title: 'Production Sprint', desc: 'Created 30 days of high-impact video content in a single production week.' },
      { step: '04', title: 'Trend Jacking', desc: 'Implemented a rapid-response system to jump on trends within 24 hours.' },
      { step: '05', title: 'Community Nurture', desc: 'Launched exclusive social giveaways and Q&As to reward active members.' }
    ],
    results: [
      { value: '150', label: 'Follower Growth', suffix: 'k+' },
      { value: '8.5', label: 'Engagement Rate', suffix: '%' },
      { value: '5', label: 'Organic Reach', suffix: 'M+' },
      { value: '300', label: 'Community Growth', suffix: '%' }
    ],
    tools: [
      { icon: '📘', name: 'Meta Suite', desc: 'Centralized hub for scheduling and cross-platform analytics.' },
      { icon: '🎵', name: 'TikTok', desc: 'Trend discovery and viral short-form video distribution.' },
      { icon: '📊', name: 'Sprout Social', desc: 'Deep social listening and sentiment analysis.' },
      { icon: '🎨', name: 'Figma & Canva', desc: 'Rapid iteration of graphic assets for stories and posts.' }
    ],
    trustPoints: [
      { title: 'Brand Safety', desc: 'Trend-jacking with taste, ensuring the brand reputation is protected.' },
      { title: 'True Engagement', desc: 'We track saves and shares, not just vanity likes.' },
      { title: 'Agile Workflow', desc: 'Processes built to move at the speed of internet culture.' },
      { title: 'Platform Expertise', desc: 'Deep understanding of ever-changing algorithmic shifts.' }
    ]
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
    poster: '/impact/v3.png',
    
    id: 'social',
    title: 'INFLUENCER\nMARKETING',
    subtitle: 'Deploying creator networks to generate authentic social proof and drive massive top-of-funnel awareness.',
    heroVideo: 'https://res.cloudinary.com/dmpqopfkm/video/upload/q_auto/f_auto/v1780707412/v3_dlrlpd.mp4',
    challenge: {
      goal: 'Generate mass awareness and high-converting UGC assets at scale.',
      situation: 'Consumers increasingly ignore traditional ads. The brand needed authentic voices to validate their product in the market.',
      obstacle: 'Managing hundreds of creators is a logistical nightmare, and finding creators who actually drive conversions is difficult.',
      opportunity: 'By utilizing a tiered approach (macro for reach, micro for conversion), we could build a highly efficient creator ecosystem.'
    },
    strategies: [
      { title: 'Tiered Creator Network', desc: 'Activated a mix of 5 macro-influencers and 50+ micro-creators.' },
      { title: 'Authentic Briefing', desc: 'Moved away from scripted reads to organic integration guidelines.' },
      { title: 'UGC Harvesting', desc: 'Secured perpetual usage rights for top-performing creator content.' },
      { title: 'Performance Amplification', desc: 'Put paid media behind the highest-converting influencer posts (Whitelisting).' }
    ],
    execution: [
      { step: '01', title: 'Creator Sourcing', desc: 'Vetted 500+ creators against brand safety and historical performance metrics.' },
      { step: '02', title: 'Outreach & Negotiation', desc: 'Handled all contracts, deliverables, and usage rights negotiations.' },
      { step: '03', title: 'Product Seeding', desc: 'Managed logistics of sending products and unboxing experiences.' },
      { step: '04', title: 'Content Review', desc: 'Ensured all content hit key value propositions before going live.' },
      { step: '05', title: 'Whitelisting', desc: 'Ran dark posts from creator handles to scale winning content.' }
    ],
    results: [
      { value: '50', label: 'Campaign Reach', suffix: 'M+' },
      { value: '8', label: 'Return on Investment', suffix: 'X' },
      { value: '1000', label: 'UGC Assets', suffix: '+' },
      { value: '500', label: 'Creators Activated', suffix: '+' }
    ],
    tools: [
      { icon: '🔍', name: 'Creator IQ', desc: 'Enterprise-grade creator discovery and CRM.' },
      { icon: '⭐', name: 'AspireIQ', desc: 'Managing massive product seeding campaigns efficiently.' },
      { icon: '📈', name: 'HypeAuditor', desc: 'Vetting audiences for fake followers and true engagement.' },
      { icon: '💰', name: 'Grin', desc: 'Streamlining creator payments and contract management.' }
    ],
    trustPoints: [
      { title: 'Vetted Network', desc: 'We only work with creators who have proven performance data.' },
      { title: 'Usage Rights', desc: 'Clear, transparent contracts so you own the assets.' },
      { title: 'Relationship First', desc: 'We treat creators as partners, ensuring higher quality output.' },
      { title: 'End-to-End Mgmt', desc: 'We handle the messy logistics so you dont have to.' }
    ]
  }
];

const LazyVideo = ({ src, poster, className }: { src: string, poster?: string, className?: string }) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const isMobileDevice = typeof window !== 'undefined' && window.innerWidth <= 768;

  // Observe visibility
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

  // Play/pause based on visibility
  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isVisible) {
      if (video.preload === 'none') video.preload = 'metadata';
      video.play().catch(() => {});
    } else {
      video.pause();
      // On mobile, aggressively free memory by resetting the video
      if (isMobileDevice) {
        video.removeAttribute('src');
        video.load(); // forces browser to release the buffered data
        setIsPlaying(false);
      }
    }
  }, [isVisible, isMobileDevice]);

  // When video becomes visible again on mobile, re-set the src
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

// Inner Card Component to isolate useTransform hooks cleanly
const GalleryCard = ({ cs, index, scrollYProgress, globalScale, isMobile, openModal, isActive }: any) => {
  // Map progress to local offset relative to this card for purely 3D positioning
  const localOffset = useTransform(scrollYProgress, (p: number) => index - (p * 2));

  // 3D Carousel Transforms (Visually smooth)
  const x = useTransform(localOffset, [-2, -1, 0, 1, 2], ["-60vw", "-25vw", "0vw", "25vw", "60vw"]);
  const z = useTransform(localOffset, [-2, -1, 0, 1, 2], [-1000, -400, 0, -400, -1000]);
  const rotateY = useTransform(localOffset, [-2, -1, 0, 1, 2], [30, 20, 0, -20, -30]);
  const scale = useTransform(localOffset, [-2, -1, 0, 1, 2], [0.8, 0.9, 1.05, 0.9, 0.8]);

  // Lighting and visibility (swapped slow filter for fast opacity overlay)
  const opacity = useTransform(localOffset, [-2, -0.8, 0, 0.8, 2], [0, 0.3, 1, 0.3, 0]);
  const blackoutOpacity = useTransform(localOffset, [-2, -0.8, 0, 0.8, 2], [0.8, 0.6, 0, 0.6, 0.8]);

  const styleOverrides = isMobile 
    ? { position: 'relative', width: '100%', marginBottom: '40px', transform: 'none', filter: 'none', opacity: 1 } as any
    : {
        x,
        z,
        rotateY,
        scale,
        opacity,
        willChange: "transform, opacity",
        zIndex: isActive ? 50 : (10 - index)
      } as any;

  return (
    <motion.div
      className="gallery-card"
      style={{ ...styleOverrides, cursor: isActive ? 'default' : 'auto' }}
      animate={{ '--card-glow': isActive ? 1 : 0 } as any}
      transition={{ duration: 0.4 }}
    >
      <motion.div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'black', pointerEvents: 'none', borderRadius: 'inherit', zIndex: 10, opacity: isMobile ? 0 : blackoutOpacity }} />
      <motion.div 
        layoutId={`cs-card-${cs.id}`}
        style={{ scale: isMobile ? 1 : globalScale, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 20, borderRadius: 'inherit' }}
      >
        <div className="story-header">
        <div className="story-brand-icon" style={{ borderColor: cs.color }}>
          {React.cloneElement(cs.icon, { color: cs.color })}
        </div>
        <motion.span layoutId={`cs-brand-${cs.id}`} className="story-brand-name">{cs.brand}</motion.span>
        <span className="story-badge" style={{ color: cs.color, borderColor: cs.color }}>
          {cs.badge}
        </span>
      </div>

      <motion.div layoutId={`cs-video-container-${cs.id}`} className="story-visuals">
        <LazyVideo src={cs.video} poster={cs.poster} />
      </motion.div>

      <motion.div
        className="story-metrics"
        initial={false}
        animate={{ opacity: (isMobile || isActive) ? 1 : 0, y: (isMobile || isActive) ? 0 : 15 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        {cs.metrics.map((m: {value: string, label: string}, mIdx: number) => (
          <div key={mIdx} className="metric-pill">
            <span className="m-value" style={{ color: cs.color }}>
              <AnimatedNumber value={m.value} isActive={isMobile || isActive} />
            </span>
            <span className="m-label">{m.label}</span>
          </div>
        ))}
      </motion.div>
      <motion.button 
        className="story-cta" 
        onClick={(e: any) => { e.stopPropagation(); openModal(cs); }} 
        initial={false}
        data-cursor-style="amoeba"
        animate={{ opacity: isActive ? 1 : 0.7, scale: isActive ? 1 : 0.95 }}
        transition={{ duration: 0.4, ease: 'easeOut', delay: isActive ? 0.2 : 0 }}
        style={{ cursor: 'pointer', pointerEvents: 'auto' }}
      >
        View Full Case Study <ArrowRight size={16} />
      </motion.button>
      </motion.div>
    </motion.div>
  );
};

const ImpactSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollYProgress = useMotionValue(0);

  const [isMobile, setIsMobile] = React.useState(typeof window !== 'undefined' && window.innerWidth <= 768);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudyDetail | null>(null);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  
  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useGSAP(() => {
    if (window.innerWidth > 768) {
      ScrollTrigger.create({
        id: 'impact-st',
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
    damping: 25,     // Tightened for snappier tracking
    stiffness: 120,  // Increased for faster response
    mass: 0.3        // Lightened so it doesn't rubber-band
  });

  // Map the first 15% of the scroll to the fade-in, while keeping the carousel locked
  const carouselProgress = useTransform(smoothProgress, [0.15, 1], [0, 1]);
  const globalDarkness = useTransform(smoothProgress, [0, 0.15], [1, 0]);
  const spotlightOpacity = useTransform(smoothProgress, [0, 0.15], [0, 1]);
  const globalScale = useTransform(smoothProgress, [0, 0.15], [0.95, 1]);

  useMotionValueEvent(carouselProgress, "change", (latest) => {
    const newIndex = Math.round(latest * (caseStudies.length - 1));
    if (newIndex !== activeCardIndex) {
      setActiveCardIndex(newIndex);
    }
  });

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
            openModal={setSelectedCaseStudy}
            isActive={index === activeCardIndex}
          />
        ))}
      </div>

      <CaseStudyModal 
        isOpen={!!selectedCaseStudy} 
        onClose={() => setSelectedCaseStudy(null)} 
        data={selectedCaseStudy as CaseStudyDetail} 
      />
    </section>
  );
};

export default ImpactSection;
