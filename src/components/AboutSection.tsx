import type { Variants } from 'framer-motion';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { BarChart2, Heart, Megaphone, TrendingUp, Users } from 'lucide-react';
import React, { useRef, useState } from 'react';
import './AboutSection.css';

const teamMembers = [
  {
    name: "Barkhaa Sethi",
    role: "CEO & Founder",
    image: "LINKEDIN_PROFILE_IMAGE_URL",
    linkedin: "https://www.linkedin.com/in/barkhasethi/",
    featured: true,
  },
  {
    name: "Shubhangi Das",
    role: "Social Media Marketing Lead",
    image: "",
    linkedin: "https://www.linkedin.com/in/shubhangi-das-805973175/?skipRedirect=true",
  },
  {
    name: "Rohit Sharma",
    role: "Associate Influencer Marketing",
    image: "",
    linkedin: "https://www.linkedin.com/in/rohit-sharma-408482219/?skipRedirect=true",
  },
  {
    name: "Tarun Rai",
    role: "Graphic Designer",
    image: "",
    linkedin: "https://www.linkedin.com/in/tarun-rai-14a322272/?skipRedirect=true",
  },
  {
    name: "Sweety Pahwa",
    role: "Category Lead",
    image: "",
    linkedin: "https://www.linkedin.com/in/sweety-pahwa-12167b95/?skipRedirect=true",
  },
  {
    name: "Yuvika Bhateja",
    role: "Social Media Executive",
    image: "",
    linkedin: "https://www.linkedin.com/in/yuvika-bhateja-5b7531303/?skipRedirect=true",
  },
  {
    name: "Aisha Malik",
    role: "Marketing Associate",
    image: "",
    linkedin: "https://www.linkedin.com/in/aisha-malik-02831834b/?skipRedirect=true",
  }
];

const KeywordHighlight = ({ word, keyword, activeKeyword, setActiveKeyword }: any) => {
  const isActive = activeKeyword === keyword;
  return (
    <span
      className={`keyword-highlight ${isActive ? 'active' : ''}`}
      onMouseEnter={() => setActiveKeyword(keyword)}
      onMouseLeave={() => setActiveKeyword(null)}
    >
      {word}
    </span>
  );
};

const AboutSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeKeyword, setActiveKeyword] = useState<string | null>(null);

  // Mouse Parallax values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth the mouse values for premium heavy glide feeling
  const smoothMouseX = useSpring(mouseX, { damping: 50, stiffness: 400 });
  const smoothMouseY = useSpring(mouseY, { damping: 50, stiffness: 400 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setActiveKeyword(null);
  };

  // Scroll Reveal orchestration (split reveal)
  const badgeVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const textVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.4 } }
  };

  const illustrationVariants: Variants = {
    hidden: { opacity: 0, x: 80 },
    visible: { opacity: 1, x: 0, transition: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.6 } }
  };

  const lineVariants: Variants = {
    hidden: { opacity: 0, y: 80, filter: 'blur(20px)' },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 1, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 * i }
    })
  };

  return (
    <section
      className="about-section-interactive"
      ref={containerRef}
      id="about"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="container">
        <div className="about-split-layout">

          {/* LEFT: TEXT CONTENT */}
          <div className="about-text-column">
            <motion.div
              className="mission-badge"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={badgeVariants}
            >
              <span className="breathing-dot" />
              OUR MISSION
            </motion.div>

            <motion.h2
              className="about-heading"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
            >
              <span className="heading-line-mask">
                <motion.span custom={0} variants={lineVariants} className="heading-line">We believe</motion.span>
              </span>
              <span className="heading-line-mask">
                <motion.span custom={1} variants={lineVariants} className="heading-line">marketing should be</motion.span>
              </span>
              <span className="heading-line-mask">
                <motion.span custom={2} variants={lineVariants} className="heading-line">
                  <KeywordHighlight word="Measurable," keyword="measurable" activeKeyword={activeKeyword} setActiveKeyword={setActiveKeyword} />
                </motion.span>
              </span>
              <span className="heading-line-mask">
                <motion.span custom={3} variants={lineVariants} className="heading-line">
                  <KeywordHighlight word="authentic," keyword="authentic" activeKeyword={activeKeyword} setActiveKeyword={setActiveKeyword} />
                </motion.span>
              </span>
              <span className="heading-line-mask">
                <motion.span custom={4} variants={lineVariants} className="heading-line">
                  and <KeywordHighlight word="profitable." keyword="profitable" activeKeyword={activeKeyword} setActiveKeyword={setActiveKeyword} />
                </motion.span>
              </span>
            </motion.h2>

            <motion.div
              className="about-paragraphs"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={textVariants}
            >
              <p>Founded in 2018, Creative Folks Felix was built on a simple belief. We've grown from a small team of three to a powerhouse agency working with Fortune 500 brands and fast-growing startups alike.</p>
              <p>Our approach combines data-driven strategy with creative storytelling to deliver campaigns that don't just look good—they drive real business results.</p>
            </motion.div>
          </div>

          {/* RIGHT: COMPOSITE ILLUSTRATION */}
          <motion.div
            className="about-illustration-column"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={illustrationVariants}
          >
            <div className="illustration-wrapper">

              {/* Background Shapes Parallax Layer */}
              <motion.div
                className="parallax-layer bg-shapes-layer"
                style={{ x: useTransform(smoothMouseX, [-1, 1], [30, -30]), y: useTransform(smoothMouseY, [-1, 1], [30, -30]) }}
              >
                <div className="abstract-shape shape-1" />
                <div className="abstract-shape shape-2" />
              </motion.div>

              {/* Character / Main Hub Parallax Layer */}
              <motion.div
                className="parallax-layer main-hub-layer"
                style={{ x: useTransform(smoothMouseX, [-1, 1], [60, -60]), y: useTransform(smoothMouseY, [-1, 1], [60, -60]) }}
              >
                <div className="central-orb">
                  <div className="orb-core" />
                  <div className="orb-ring ring-1" />
                  <div className="orb-ring ring-2" />
                </div>
              </motion.div>

              {/* Floating Icons Foreground Parallax Layer */}
              <motion.div
                className="parallax-layer floating-icons-layer"
                style={{ x: useTransform(smoothMouseX, [-1, 1], [100, -100]), y: useTransform(smoothMouseY, [-1, 1], [100, -100]) }}
              >
                {/* MEASURABLE ICONS */}
                <motion.div
                  className={`floating-icon-wrapper measurable-icon-1 ${activeKeyword === 'measurable' ? 'glow-active' : ''}`}
                  animate={window.innerWidth > 768 ? { y: [0, -15, 0], rotate: [0, 5, 0] } : {}}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <BarChart2 size={32} />
                </motion.div>
                <motion.div
                  className={`floating-icon-wrapper measurable-icon-2 ${activeKeyword === 'measurable' ? 'glow-active' : ''}`}
                  animate={window.innerWidth > 768 ? { y: [0, 20, 0] } : {}}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                >
                  <TrendingUp size={28} />
                </motion.div>

                {/* AUTHENTIC ICONS */}
                <motion.div
                  className={`floating-icon-wrapper authentic-icon-1 ${activeKeyword === 'authentic' ? 'glow-active' : ''}`}
                  animate={window.innerWidth > 768 ? { y: [0, -25, 0], rotate: [-10, 10, -10] } : {}}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                >
                  <Heart size={36} fill={activeKeyword === 'authentic' ? "#FF6B35" : "none"} />
                </motion.div>
                <motion.div
                  className={`floating-icon-wrapper authentic-icon-2 ${activeKeyword === 'authentic' ? 'glow-active' : ''}`}
                  animate={window.innerWidth > 768 ? { y: [0, 15, 0] } : {}}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                >
                  <Users size={30} />
                </motion.div>

                {/* PROFITABLE ICONS */}
                <motion.div
                  className={`floating-icon-wrapper profitable-icon-1 ${activeKeyword === 'profitable' ? 'glow-active' : ''}`}
                  animate={window.innerWidth > 768 ? { y: [0, -20, 0], rotate: [0, -15, 0] } : {}}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                >
                  <Megaphone size={34} />
                </motion.div>

              </motion.div>

            </div>
          </motion.div>

        </div>

        {/* TEAM GRID */}
        <div className="team-section-modern">
          <motion.div
            className="team-header-modern"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h3>Meet the Team</h3>
            <p>The specialists behind your growth.</p>
          </motion.div>

          <div className="team-grid-modern">
            {teamMembers.map((member, i) => (
              <motion.div
                key={i}
                className={`team-card ${member.featured ? 'featured-founder' : ''}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                {member.featured && (
                  <div className="founder-badge">Founder</div>
                )}
                <div className="team-card-image">
                  {/* Placeholder until real images are added */}
                  <div className="image-placeholder">{member.name.charAt(0)}</div>
                </div>
                <div className="team-card-info">
                  <div className="team-card-text">
                    <h4>{member.name}</h4>
                    <p>{member.role}</p>
                  </div>
                  <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="linkedin-link">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect width="4" height="12" x="2" y="9" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
