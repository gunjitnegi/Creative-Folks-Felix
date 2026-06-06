import { motion, AnimatePresence, useInView, useMotionValue, useSpring } from 'framer-motion';
import { X } from 'lucide-react';
import React, { useEffect, useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import './CaseStudyModal.css';
import { useOverlay } from '../context/OverlayContext';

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

interface CaseStudyModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: CaseStudyDetail | null;
}

const AnimatedNumber = ({ value }: { value: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { stiffness: 50, damping: 20 });

  useEffect(() => {
    if (inView) {
      const num = parseFloat(value.replace(/[^0-9.]/g, ''));
      motionValue.set(num);
    }
  }, [inView, value]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Intl.NumberFormat('en-US', { maximumFractionDigits: 1 }).format(latest);
      }
    });
  }, [springValue]);

  return <span ref={ref}>0</span>;
};

const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ isOpen, onClose, data }) => {
  const { openContact } = useOverlay();
  const [activeData, setActiveData] = useState<CaseStudyDetail | null>(null);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollPercentage, setScrollPercentage] = useState(0);

  useEffect(() => {
    if (data) {
      setActiveData(data);
    }
  }, [data]);

  // Prevent background scrolling when open
  useEffect(() => {
    if (isOpen) {
      const originalBody = document.body.style.overflow;
      const originalHtml = document.documentElement.style.overflow;
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      setScrollPercentage(0); // Reset on open
      return () => {
        document.body.style.overflow = originalBody;
        document.documentElement.style.overflow = originalHtml;
      };
    }
  }, [isOpen]);

  const mainRef = useRef<HTMLDivElement>(null);

  // ScrollSpy for TOC
  useEffect(() => {
    if (!isOpen || !mainRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { root: mainRef.current, rootMargin: '-20% 0px -40% 0px' }
    );

    const sections = mainRef.current.querySelectorAll('.cs-section-spy');
    sections.forEach((s) => observer.observe(s));

    return () => observer.disconnect();
  }, [isOpen, activeData]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    const { scrollTop, scrollHeight, clientHeight } = target;
    const scrollable = scrollHeight - clientHeight;
    const percentage = scrollable > 0 ? (scrollTop / scrollable) * 100 : 0;
    setScrollPercentage(Math.min(100, Math.max(0, percentage)));
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!activeData && !isOpen) return null;

  const SECTIONS = ['hero', 'challenge', 'strategy', 'execution', 'results'];
  const activeIndex = SECTIONS.indexOf(activeSection);

  const modalContent = (
    <AnimatePresence>
      {isOpen && activeData && (
        <div className="cs-modal-overlay">
          <motion.div
            className="cs-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            layoutId={`cs-card-${activeData.id}`}
            className="cs-modal-container"
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <button className="cs-modal-close" onClick={onClose}>
              <X size={24} />
            </button>

            <div className="cs-modal-content">
              {/* Left Sidebar TOC */}
              <div className="cs-modal-sidebar">
                <div className="cs-sidebar-sticky">
                  
                  <div className="cs-progress-header">
                    <span className="cs-progress-label">CASE STUDY PROGRESS</span>
                    <span className="cs-progress-value">{Math.round(scrollPercentage)}%</span>
                  </div>

                  <div className="cs-progress-rail-container">
                    <div className="cs-progress-track">
                      <div 
                        className="cs-progress-fill" 
                        style={{ height: `${(activeIndex / (SECTIONS.length - 1)) * 100}%` }}
                      />
                    </div>

                    <div className="cs-progress-nodes">
                      {SECTIONS.map((id, index) => {
                        const isActive = activeSection === id;
                        const isCompleted = index <= activeIndex;

                        return (
                          <button
                            key={id}
                            className={`cs-rail-node-wrapper ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                            onClick={() => scrollTo(id)}
                          >
                            <div className="cs-rail-node">
                              <div className="cs-rail-node-inner" />
                            </div>
                            <span className="cs-rail-label">{id}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                </div>
              </div>

              {/* Right Main Content */}
              <div className="cs-modal-main" ref={mainRef} onScroll={handleScroll}>
                
                {/* 1. Hero */}
                <div id="hero" className="cs-hero cs-section-spy">
                  <div className="cs-hero-content">
                    <motion.h1 layoutId={`cs-brand-${activeData.id}`} className="cs-hero-title">{activeData.title}</motion.h1>
                    <p className="cs-hero-subtitle">{activeData.subtitle}</p>
                  </div>
                  <motion.div layoutId={`cs-video-container-${activeData.id}`} className="cs-hero-visual">
                    <video 
                      src={activeData.heroVideo} 
                      className="cs-hero-video" 
                      autoPlay 
                      loop 
                      muted 
                      playsInline 
                    />
                  </motion.div>
                </div>

                {/* 2. Challenge */}
                <div id="challenge" className="cs-section cs-section-spy">
                  <h2 className="cs-section-label">01 / The Challenge</h2>
                  <div className="cs-challenge-goal">
                    {activeData.challenge.goal}
                  </div>
                  <div className="cs-challenge-grid">
                    <div className="cs-challenge-block">
                      <h3>The Situation</h3>
                      <p>{activeData.challenge.situation}</p>
                    </div>
                    <div className="cs-challenge-block">
                      <h3>The Obstacle</h3>
                      <p>{activeData.challenge.obstacle}</p>
                    </div>
                    <div className="cs-challenge-block">
                      <h3>The Opportunity</h3>
                      <p>{activeData.challenge.opportunity}</p>
                    </div>
                  </div>
                </div>

                {/* 3. Strategy */}
                <div id="strategy" className="cs-section cs-section-spy">
                  <h2 className="cs-section-label">02 / The Strategy</h2>
                  <div className="cs-strategy-grid">
                    {activeData.strategies.map((s, i) => (
                      <motion.div 
                        key={i} 
                        className="cs-strategy-card"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ delay: i * 0.1, duration: 0.6 }}
                      >
                        <h3 className="cs-strategy-title">{s.title}</h3>
                        <p className="cs-strategy-desc">{s.desc}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* 4. Execution */}
                <div id="execution" className="cs-section cs-section-spy">
                  <h2 className="cs-section-label">03 / The Execution</h2>
                  <div className="cs-timeline">
                    <div className="cs-timeline-line">
                      <motion.div 
                        className="cs-timeline-progress"
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: false, margin: "-200px 0px" }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                      />
                    </div>
                    {activeData.execution.map((step, i) => (
                      <motion.div 
                        key={i} 
                        className="cs-timeline-item"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-150px" }}
                        transition={{ duration: 0.5 }}
                      >
                        <div className="cs-timeline-dot"></div>
                        <div className="cs-timeline-step">{step.step}</div>
                        <h3 className="cs-timeline-title">{step.title}</h3>
                        <p className="cs-timeline-desc">{step.desc}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* 5. Results */}
                <div id="results" className="cs-section cs-section-results cs-section-spy">
                  <h2 className="cs-section-label">04 / The Impact</h2>
                  <div className="cs-results-grid">
                    {activeData.results.map((res, i) => (
                      <div key={i} className="cs-result-card">
                        <div className="cs-result-value">
                          <AnimatedNumber value={res.value} />
                          {res.suffix && <span className="cs-result-suffix">{res.suffix}</span>}
                        </div>
                        <div className="cs-result-label">{res.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 6. Tools & Trust */}
                <div className="cs-section">
                  <h2 className="cs-section-label">05 / The Framework</h2>
                  
                  <div className="cs-tools-grid">
                    {activeData.tools.map((t, i) => (
                      <div key={i} className="cs-tool-pill">
                        <span>{t.icon}</span>
                        <span>{t.name}</span>
                        <div className="cs-tool-tooltip">{t.desc}</div>
                      </div>
                    ))}
                  </div>

                  <div className="cs-trust-grid">
                    {activeData.trustPoints.map((tp, i) => (
                      <div key={i} className="cs-trust-card">
                        <h3 className="cs-trust-title">{tp.title}</h3>
                        <p className="cs-trust-desc">{tp.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 7. CTA */}
                <div className="cs-cta-section" data-cursor-color="black">
                  <span className="cs-cta-badge">Ready to start?</span>
                  <h2 className="cs-cta-title">Ready to become our next success story?</h2>
                  <p className="cs-cta-subtitle">Let's build the next campaign people talk about.</p>
                  <button 
                    className="cs-cta-btn"
                    onClick={() => {
                      onClose();
                      setTimeout(openContact, 300);
                    }}
                  >
                    Book A Growth Strategy Call
                  </button>
                </div>

              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  if (typeof document !== 'undefined') {
    return createPortal(modalContent, document.body);
  }
  
  return null;
};

export default CaseStudyModal;
