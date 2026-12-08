import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Sparkles, ArrowUpRight, Code2 } from 'lucide-react';
import profileImg from '../assets/rakhi-portrait.png';
import './Hero.css';

const SPECIALTIES = [
  'MERN Stack Engineering',
  'AI-Powered Learning Platforms',
  'Interactive UI Architecture',
  'Scalable Full-Stack Systems',
];

const HERO_STATS = [
  { target: 8.85, decimals: 2, suffix: '', label: 'ACADEMIC SCORE (CGPA)', fill: 88.5 },
  { target: 4, decimals: 0, suffix: '+', label: 'CORE DISCIPLINES', fill: 85 },
  { target: 3, decimals: 0, suffix: '+', label: 'FEATURED PROJECTS', fill: 82 },
  { target: 12, decimals: 0, suffix: '+', label: 'MASTERED TECHNOLOGIES', fill: 92 },
];

const AnimatedStatValue = ({ target, decimals, suffix }) => {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1400;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = target * eased;
      setVal(start);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target]);

  const formatted = decimals > 0 ? val.toFixed(decimals) : String(Math.round(val)).padStart(2, '0');
  return (
    <>
      {formatted}
      {suffix}
    </>
  );
};

const Hero = () => {
  const [focusIdx, setFocusIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setFocusIdx((prev) => (prev + 1) % SPECIALTIES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Subtle mouse-reactive parallax on the seamless portrait
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 22 });
  const moveX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const moveY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const handleStageMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleStageLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section className="hp-hero" id="home">
      <div className="container hp-hero-grid">
        {/* Left: Intro & Actions */}
        <div className="hp-hero-content">
          <motion.div
            className="hero-guild-pill"
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="lumos-orb" />
            <span>FULL STACK DEVELOPER • NIT HAMIRPUR</span>
          </motion.div>

          <motion.div
            className="hp-title-block"
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
          >
            <h1 className="hp-name-top">RAKHI</h1>
            <h1 className="hp-name-bottom">BADHAN</h1>
            <p className="hp-cursive-tag">Full Stack Engineer &amp; Creative Developer</p>
          </motion.div>

          {/* Dynamic Specialty Ticker */}
          <motion.div
            className="spell-incantation-bar"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <span className="spell-prefix">
              <Code2 size={15} /> FOCUS:
            </span>
            <div className="spell-ticker">
              <AnimatePresence mode="wait">
                <motion.span
                  key={focusIdx}
                  className="spell-text"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                >
                  {SPECIALTIES[focusIdx]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.p
            className="hp-hero-lead"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.45 }}
          >
            3rd-Year B.Tech Computer Science &amp; Engineering student at <strong>NIT Hamirpur</strong>,
            building interactive web applications, intelligent learning platforms, and scalable MERN architectures.
          </motion.p>

          <motion.div
            className="hp-hero-actions-row"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
          >
            <div className="hero-cta-group">
              <a href="#projects" className="btn-arcane btn-arcane-primary">
                <Sparkles size={16} /> EXPLORE PROJECTS
              </a>
              <a href="#contact" className="btn-arcane btn-arcane-outline">
                GET IN TOUCH <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right: Transparent Cutout Directly Integrated (No Background Box) */}
        <motion.div
          className="hp-portrait-stage"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          onMouseMove={handleStageMove}
          onMouseLeave={handleStageLeave}
        >
          <motion.div
            className="seamless-cutout-wrap"
            style={{ x: moveX, y: moveY }}
          >
            <img src={profileImg} alt="Rakhi Badhan" className="hp-profile-cutout" />
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom: 4-Column Attribute Matrix */}
      <div className="container">
        <motion.div
          className="hp-stats-matrix"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65 }}
        >
          {HERO_STATS.map((stat, idx) => (
            <div className="hp-stat-card" key={idx}>
              <div className="hp-stat-top">
                <h2>
                  <AnimatedStatValue target={stat.target} decimals={stat.decimals} suffix={stat.suffix} />
                </h2>
                <span className="stat-rune">✦</span>
              </div>
              <p>{stat.label}</p>
              <div className="mana-track">
                <motion.div
                  className="mana-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${stat.fill}%` }}
                  transition={{ duration: 1.4, delay: 0.75 + idx * 0.12, ease: 'easeOut' }}
                />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
