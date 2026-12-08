import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Sparkles, Sun, Moon, Menu, X, Palette } from 'lucide-react';
import './Navbar.css';

const THEMES = [
  { id: 'hogwarts', label: 'Royal Gold', color: '#e5b94c' },
  { id: 'gryffindor', label: 'Crimson Gold', color: '#e65c4f' },
  { id: 'ravenclaw', label: 'Midnight Blue', color: '#5b9bff' },
  { id: 'slytherin', label: 'Emerald', color: '#3ddc97' },
  { id: 'hufflepuff', label: 'Amber', color: '#f3c13a' },
];

const NAV_ITEMS = [
  { id: 'about', num: '01', label: 'About' },
  { id: 'projects', num: '02', label: 'Projects' },
  { id: 'experience', num: '03', label: 'Skills' },
  { id: 'contact', num: '04', label: 'Contact' },
];

const Navbar = ({ house, setHouse, lumos, setLumos }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [themeOpen, setThemeOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['home', 'about', 'projects', 'experience', 'contact'];
      const scrollPos = window.scrollY + 220;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activeTheme = THEMES.find((h) => h.id === house) || THEMES[0];

  return (
    <header className={`hud-navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container hud-nav-inner">
        {/* Left: Crest & Role Tag */}
        <a href="#home" className="hud-brand" aria-label="Rakhi Badhan Home">
          <div className="crest-emblem">
            <svg viewBox="0 0 48 48" className="crest-svg" aria-hidden="true">
              <circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" />
              <polygon points="24,6 40,34 8,34" fill="none" stroke="currentColor" strokeWidth="1.3" opacity="0.7" />
              <line x1="24" y1="6" x2="24" y2="34" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
            </svg>
            <span className="crest-letter">R</span>
          </div>
          <div className="brand-meta">
            <span className="brand-name">RAKHI BADHAN</span>
            <span className="brand-level">CSE • NIT HAMIRPUR</span>
          </div>
        </a>

        {/* Center: Systematic Chapter Links */}
        <nav className="hud-links" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`hud-link ${isActive ? 'active' : ''}`}
              >
                <span className="hud-link-num">{item.num}</span>
                <span className="hud-link-label">{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="hudActiveIndicator"
                    className="hud-active-bar"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Theme Accent & Glow Controls */}
        <div className="hud-controls">
          <div className="house-selector">
            <button
              type="button"
              className="hud-control-btn"
              onClick={() => setThemeOpen((prev) => !prev)}
              aria-expanded={themeOpen}
              title="Switch Accent Theme"
            >
              <Palette size={15} style={{ color: activeTheme.color }} />
              <span className="control-label">{activeTheme.label}</span>
            </button>

            <AnimatePresence>
              {themeOpen && (
                <motion.div
                  className="house-dropdown"
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="dropdown-header">
                    <Sparkles size={13} /> ACCENT THEME
                  </div>
                  {THEMES.map((h) => (
                    <button
                      type="button"
                      key={h.id}
                      className={`house-option ${house === h.id ? 'selected' : ''}`}
                      onClick={() => {
                        setHouse(h.id);
                        setThemeOpen(false);
                      }}
                    >
                      <span className="house-swatch" style={{ background: h.color, boxShadow: `0 0 10px ${h.color}` }} />
                      <span>{h.label}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            className={`hud-control-btn lumos-btn ${lumos ? 'active' : ''}`}
            onClick={() => setLumos((prev) => !prev)}
            title={lumos ? 'Dim Ambient Glow' : 'Boost Ambient Glow'}
          >
            {lumos ? <Sun size={15} /> : <Moon size={15} />}
            <span className="control-label">{lumos ? 'GLOW ON' : 'GLOW'}</span>
          </button>

          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-hud-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="mobile-drawer-inner">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="mobile-hud-link"
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="hud-link-num">{item.num}</span>
                  <span>{item.label}</span>
                </a>
              ))}
              <div className="mobile-houses-row">
                {THEMES.map((h) => (
                  <button
                    type="button"
                    key={h.id}
                    className={`mobile-house-dot ${house === h.id ? 'active' : ''}`}
                    style={{ background: h.color }}
                    onClick={() => setHouse(h.id)}
                    aria-label={h.label}
                    title={h.label}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Progress Conduit */}
      <motion.div className="scroll-conduit" style={{ scaleX }} />
    </header>
  );
};

export default Navbar;
