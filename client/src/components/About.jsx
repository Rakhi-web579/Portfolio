import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Code, Terminal, Zap, ScrollText, GraduationCap, Compass, Briefcase } from 'lucide-react';
import './About.css';

const disciplines = [
  {
    icon: <Layout className="discipline-icon" size={28} />,
    spell: 'UI CRAFT',
    title: 'WEB DESIGN',
    desc: 'Pixel-perfect interfaces that unite editorial storytelling with crystal-clear user flow.',
    num: '01',
    power: '94%',
  },
  {
    icon: <Code className="discipline-icon" size={28} />,
    spell: 'FULL STACK',
    title: 'WEB DEVELOPMENT',
    desc: 'Clean, modular full-stack engineering powered by MongoDB, Express, React, and Node.js.',
    num: '02',
    power: '96%',
  },
  {
    icon: <Terminal className="discipline-icon" size={28} />,
    spell: 'EXPERIENCE',
    title: 'UI/UX ARCHITECTURE',
    desc: 'Intuitive journeys, responsive grids, and interactive game-inspired feedback on every action.',
    num: '03',
    power: '91%',
  },
  {
    icon: <Zap className="discipline-icon" size={28} />,
    spell: 'PERFORMANCE',
    title: 'OPTIMIZATION',
    desc: 'Lightweight bundles, rapid rendering, SEO structure, and rock-solid cross-device stability.',
    num: '04',
    power: '90%',
  },
];

const dossierSpecs = [
  { icon: <GraduationCap size={16} />, label: 'INSTITUTE', value: 'NIT Hamirpur • B.Tech CSE' },
  { icon: <ScrollText size={16} />, label: 'YEAR & CGPA', value: '3rd Year • 8.85 CGPA' },
  { icon: <Compass size={16} />, label: 'SPECIALTY', value: 'MERN Stack & AI Systems' },
  { icon: <Briefcase size={16} />, label: 'OPPORTUNITY', value: 'Full Stack Developer Intern' },
];

const About = () => {
  const handleCardSpotlight = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="hp-about" id="about">
      <div className="container">
        {/* Top Row: Narrative + Profile Summary Card */}
        <div className="chronicle-grid">
          <motion.div
            className="chronicle-story"
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <div className="section-kicker">
              <span>✦</span> CHAPTER 01 • ABOUT ME
            </div>
            <h2 className="section-title">
              ABOUT <span className="gold-highlight">ME</span>
            </h2>
            <div className="rune-divider">
              <span>✦</span>
            </div>

            <div className="chronicle-prose">
              <p>
                Hi, I&apos;m <strong>Rakhi Badhan</strong>, currently a 3rd-year Computer Science and Engineering
                student at <strong>NIT Hamirpur</strong>.
              </p>
              <p>
                I specialize in <strong>MERN stack development</strong>, crafting everything from structured
                college management systems and large-scale event platforms to distraction-free AI-powered learning
                environments. Passionate about blending robust engineering with captivating interfaces, I am actively
                seeking <strong>Full Stack Developer Internship</strong> opportunities.
              </p>
            </div>
          </motion.div>

          {/* Profile Specs Card */}
          <motion.div
            className="arcane-panel dossier-card"
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.12 }}
          >
            <div className="dossier-header">
              <span className="dossier-tag">PROFILE SUMMARY • #NITH-CSE</span>
              <span className="dossier-status">● ACTIVE</span>
            </div>
            <div className="dossier-list">
              {dossierSpecs.map((item, idx) => (
                <div className="dossier-row" key={idx}>
                  <div className="dossier-k">
                    <span className="dossier-icon">{item.icon}</span>
                    <span>{item.label}</span>
                  </div>
                  <span className="dossier-v">{item.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Row: 4 Discipline Cards */}
        <div className="disciplines-grid">
          {disciplines.map((srv, index) => (
            <motion.div
              className="arcane-panel discipline-card"
              key={index}
              onMouseMove={handleCardSpotlight}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="spotlight-layer" aria-hidden="true" />
              <div className="discipline-top">
                <div className="discipline-icon-wrap">{srv.icon}</div>
                <span className="discipline-num">{srv.num}</span>
              </div>
              <span className="discipline-spell">{srv.spell}</span>
              <h3 className="discipline-title">{srv.title}</h3>
              <p className="discipline-desc">{srv.desc}</p>
              <div className="discipline-footer">
                <div className="discipline-bar">
                  <div className="discipline-bar-fill" style={{ width: srv.power }} />
                </div>
                <span className="discipline-power">{srv.power}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
