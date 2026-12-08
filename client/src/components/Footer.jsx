import React from 'react';
import { ArrowUp } from 'lucide-react';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="hp-footer">
      <div className="container hp-footer-inner">
        <div className="footer-brand">
          <h3>RAKHI BADHAN</h3>
          <p>CSE Undergraduate @ NIT Hamirpur • Full Stack Developer Intern</p>
        </div>

        <div className="footer-actions">
          <div className="footer-links">
            <a href="https://linkedin.com/in/rakhi-badhan-b411a0348" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="https://github.com/Rakhi-web579" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>

          <button type="button" className="ascendio-btn" onClick={scrollToTop}>
            BACK TO TOP <ArrowUp size={15} />
          </button>
        </div>
      </div>

      <div className="hp-footer-bottom">
        <span>✦ &copy; {CURRENT_YEAR} RAKHI BADHAN • ALL RIGHTS RESERVED ✦</span>
      </div>
    </footer>
  );
};

export default Footer;
