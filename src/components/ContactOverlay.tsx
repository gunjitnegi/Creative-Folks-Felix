import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Copy, Mail, MapPin, Phone, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useOverlay } from '../context/OverlayContext';
import './ContactOverlay.css';

const servicesOptions = [
  "Performance Marketing",
  "Social Media Management",
  "Influencer Marketing",
  "Content Production",
  "Brand Strategy"
];

const budgetOptions = [
  "Under ₹50K",
  "₹50K – ₹2L",
  "₹2L – ₹10L",
  "₹10L+"
];

const ContactOverlay: React.FC = () => {
  const { isContactOpen, closeContact } = useOverlay();

  // Form State
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedBudget, setSelectedBudget] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('barkha@creativeff.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCall = () => {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    if (isMobile) {
      window.location.href = 'tel:+919899747039';
    } else {
      navigator.clipboard.writeText('+91 9899747039');
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleMaps = () => {
    window.open('https://maps.app.goo.gl/Puycp4CyiXhP2ACK6', '_blank');
  };

  const toggleService = (service: string) => {
    setSelectedServices(prev =>
      prev.includes(service) ? prev.filter(s => s !== service) : [...prev, service]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  // Reset state when closed
  useEffect(() => {
    if (!isContactOpen) {
      setTimeout(() => {
        setIsSuccess(false);
        setSelectedServices([]);
        setSelectedBudget(null);
      }, 500); // Wait for exit animation
    }
  }, [isContactOpen]);

  // Spring configurations
  const springConfig = { type: "spring" as const, stiffness: 300, damping: 30 };
  const staggerDelay = 0.05;

  return (
    <AnimatePresence>
      {isContactOpen && (
        <motion.div
          className="co-backdrop"
          initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
          animate={{ opacity: 1, backdropFilter: "blur(24px)" }}
          exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="co-container"
            initial={{ scale: 0.95, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 35, mass: 1 }}
          >
            {/* Close Button */}
            <button className="co-close-btn" onClick={closeContact} aria-label="Close">
              <X size={24} />
            </button>

            <div className="co-layout">
              {/* ─── LEFT COLUMN (FORM / SUCCESS) ─── */}
              <div className="co-left">
                <AnimatePresence mode="wait">
                  {!isSuccess ? (
                    <motion.div
                      key="form"
                      className="co-form-content"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, filter: "blur(10px)", transition: { duration: 0.3 } }}
                    >
                      <motion.div
                        className="co-header"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ ...springConfig, delay: 0.1 }}
                      >
                        <h2>Let's Talk Growth</h2>
                        <p>
                          Ready to take your marketing to the next level?<br />
                          Tell us where you want to go and we'll build the roadmap.
                        </p>
                      </motion.div>

                      <form onSubmit={handleSubmit} className="co-form">

                        {/* Standard Inputs */}
                        <motion.div className="co-form-row" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ ...springConfig, delay: 0.15 }}>
                          <div className="co-input-group">
                            <label>What's your name?</label>
                            <input type="text" placeholder="John Doe" required />
                          </div>
                          <div className="co-input-group">
                            <label>What's your email address?</label>
                            <input type="email" placeholder="john@company.com" required />
                          </div>
                        </motion.div>

                        <motion.div className="co-input-group" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ ...springConfig, delay: 0.2 }}>
                          <label>What's your company name?</label>
                          <input type="text" placeholder="Acme Corp" required />
                        </motion.div>

                        {/* Services Multi-Select */}
                        <motion.div className="co-input-group" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ ...springConfig, delay: 0.25 }}>
                          <label>What services are you interested in?</label>
                          <div className="co-chips">
                            {servicesOptions.map((service) => {
                              const isActive = selectedServices.includes(service);
                              return (
                                <button
                                  type="button"
                                  key={service}
                                  onClick={() => toggleService(service)}
                                  className={`co-chip ${isActive ? 'active' : ''}`}
                                >
                                  {isActive && <Check size={14} className="co-chip-icon" />}
                                  {service}
                                </button>
                              );
                            })}
                          </div>
                        </motion.div>

                        {/* Textarea */}
                        <motion.div className="co-input-group" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ ...springConfig, delay: 0.3 }}>
                          <label>What are you trying to achieve?</label>
                          <textarea
                            rows={4}
                            placeholder="e.g. Increase ROAS, Scale Meta Ads, Generate high-quality leads, Build lasting brand awareness..."
                            required
                          />
                        </motion.div>

                        {/* Budget Cards */}
                        <motion.div className="co-input-group" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ ...springConfig, delay: 0.35 }}>
                          <label>What's your monthly marketing budget?</label>
                          <div className="co-budget-grid">
                            {budgetOptions.map((budget) => {
                              const isActive = selectedBudget === budget;
                              return (
                                <div
                                  key={budget}
                                  onClick={() => setSelectedBudget(budget)}
                                  className={`co-budget-card ${isActive ? 'active' : ''}`}
                                >
                                  <div className="co-budget-radio">
                                    {isActive && <motion.div layoutId="budget-dot" className="co-budget-dot" />}
                                  </div>
                                  <span>{budget}</span>
                                </div>
                              );
                            })}
                          </div>
                        </motion.div>

                        <motion.button
                          type="submit"
                          className="co-submit-btn"
                          disabled={isSubmitting}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ ...springConfig, delay: 0.4 }}
                        >
                          {isSubmitting ? 'Sending...' : (
                            <>Submit Request <ArrowRight size={20} /></>
                          )}
                        </motion.button>

                      </form>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="success"
                      className="co-success-content"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="co-success-message">
                        <motion.h2
                          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, ...springConfig }}
                        >
                          Thanks for reaching out.
                        </motion.h2>
                        <motion.p
                          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...springConfig }}
                        >
                          Your growth conversation starts now. We'll review your requirements and get back to you within 24 hours.
                        </motion.p>

                        <motion.div
                          className="co-success-check"
                          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5, duration: 1 }}
                        >
                          <Check size={18} /> Message Sent Successfully
                        </motion.div>

                        <motion.button
                          className="co-done-btn"
                          onClick={closeContact}
                          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3, duration: 1 }}
                        >
                          Done
                        </motion.button>
                      </div>

                      {/* Minimalist 3D Rocket Animation */}
                      <motion.div className="co-rocket-container">
                        <motion.div
                          className="co-rocket-wrapper"
                          initial={{ opacity: 0, scale: 0.8, x: 0, y: 0 }}
                          animate={{
                            opacity: [0, 1, 1, 0],
                            scale: [0.8, 1, 1, 0.8],
                            x: [0, 0, 150],
                            y: [0, 0, -250]
                          }}
                          transition={{
                            duration: 3.5,
                            times: [0, 0.2, 0.6, 1],
                            ease: "easeInOut",
                            delay: 0.5
                          }}
                        >
                          <svg className="co-rocket-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                            {/* Refined minimalist rocket body */}
                            <path d="M50 15C50 15 35 35 35 55C35 65 40 70 40 70H60C60 70 65 65 65 55C65 35 50 15 50 15Z" fill="#F3F3F3" />
                            {/* Window */}
                            <circle cx="50" cy="45" r="5" fill="#111111" />
                            {/* Fins */}
                            <path d="M35 55L25 65V70L40 65V55H35Z" fill="#D4D4D4" />
                            <path d="M65 55L75 65V70L60 65V55H65Z" fill="#D4D4D4" />
                            {/* Engine Glow */}
                            <motion.path
                              d="M45 70H55L50 80L45 70Z"
                              fill="var(--orange)"
                              animate={{ opacity: [0.3, 1, 0.3] }}
                              transition={{ duration: 0.4, repeat: Infinity }}
                            />
                          </svg>
                          {/* Minimal Particles */}
                          <motion.div
                            className="co-rocket-particle p1"
                            initial={{ opacity: 0, y: 0 }}
                            animate={{ opacity: [0, 1, 0], y: 15 }}
                            transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 0.1 }}
                          />
                          <motion.div
                            className="co-rocket-particle p2"
                            initial={{ opacity: 0, y: 0 }}
                            animate={{ opacity: [0, 1, 0], y: 20 }}
                            transition={{ duration: 0.5, repeat: Infinity, delay: 0.2 }}
                          />
                        </motion.div>
                      </motion.div>

                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* ─── RIGHT COLUMN (INFO) ─── */}
              <div className="co-right">
                <div className="co-contact-cards">

                  <motion.div className="co-contact-card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, ...springConfig }} onClick={handleCopyEmail} style={{ cursor: 'pointer' }}>
                    <div className="co-card-icon"><Mail size={20} /></div>
                    <div className="co-card-content">
                      <h4>Email Us</h4>
                      <p>barkha@creativeff.com</p>
                    </div>
                    <div className="co-card-action"><Copy size={16} /> {copiedEmail ? "Copied!" : "Copy"}</div>
                  </motion.div>

                  <motion.div className="co-contact-card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...springConfig }} onClick={handleCall} style={{ cursor: 'pointer' }}>
                    <div className="co-card-icon"><Phone size={20} /></div>
                    <div className="co-card-content">
                      <h4>Call Us</h4>
                      <p>+91 9899747039</p>
                    </div>
                    <div className="co-card-action"><Phone size={16} /> {copiedPhone ? "Copied!" : "Call"}</div>
                  </motion.div>

                  <motion.div className="co-contact-card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, ...springConfig }} onClick={handleMaps} style={{ cursor: 'pointer' }}>
                    <div className="co-card-icon"><MapPin size={20} /></div>
                    <div className="co-card-content">
                      <h4>Visit Us</h4>
                      <p>Sector 45, Noida, India</p>
                    </div>
                    <div className="co-card-action"><ArrowRight size={16} /> Maps</div>
                  </motion.div>

                </div>

                <div className="co-trust-signals">
                  {[
                    "Response within 24 hours",
                    "Free strategy consultation",
                    "No-obligation discussion",
                    "Dedicated growth recommendations"
                  ].map((text, i) => (
                    <motion.div
                      key={text}
                      className="co-trust-item"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + (i * 0.1), ...springConfig }}
                    >
                      <Check size={16} className="co-trust-icon" /> {text}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ContactOverlay;
