import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Sparkles, Eye, X, CheckCircle2 } from 'lucide-react';
import collegemsImg from '../assets/collegems.jpg';
import hackonhillsImg from '../assets/hackonhills.webp';
import focustubeImg from '../assets/focustube.webp';
import './Projects.css';

const projects = [
  {
    num: 'PROJECT 01',
    rarity: 'FULL STACK • MERN',
    category: 'Full Stack',
    status: 'DEPLOYED',
    title: 'CollegeMS',
    desc: 'College Management System',
    summary:
      'A comprehensive MERN stack platform for streamlining academic administration. Features role-based dashboards, attendance tracking, and secure data management.',
    highlights: [
      'Role-based access portals for students, faculty, and administrators.',
      'Real-time attendance logging, notices, and academic record synchronization.',
      'RESTful Express & MongoDB backend engineered for secure data operations.',
    ],
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    link: 'https://collegems-zeta.vercel.app',
    backdrop: 'radial-gradient(circle at 50% 45%, rgba(229, 185, 76, 0.22), rgba(14, 17, 30, 0.96) 75%)',
    image: collegemsImg,
  },
  {
    num: 'PROJECT 02',
    rarity: 'EVENT PLATFORM • UI',
    category: 'Event UI',
    status: 'LIVE',
    title: 'HackOnHills 7.0',
    desc: 'Event Website Design & Development',
    summary:
      'The official responsive event platform for HackOnHills. Built to handle user registrations, live schedule tracking, and seamless cross-device performance.',
    highlights: [
      'Responsive event hub crafted for NIT Hamirpur’s flagship hackathon.',
      'Interactive schedule timeline, FAQ accordions, and registration routing.',
      'Optimized media assets and fluid CSS architecture across mobile & desktop.',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    link: 'https://rakhi-web579.github.io/app-team',
    backdrop: 'radial-gradient(circle at 50% 45%, rgba(98, 216, 232, 0.2), rgba(12, 15, 26, 0.96) 75%)',
    image: hackonhillsImg,
  },
  {
    num: 'PROJECT 03',
    rarity: 'AI PLATFORM • EDTECH',
    category: 'AI Platform',
    status: 'IN PROGRESS',
    title: 'FocusTube',
    desc: 'AI-Powered Learning Platform',
    summary:
      'An intelligent, distraction-free educational environment utilizing AI recommendations to optimize learning paths and track student engagement.',
    highlights: [
      'Distraction-free video learning workspace eliminating unrelated feeds.',
      'AI-curated topic recommendations & structured milestone tracking.',
      'Designed around deep-focus study sessions and retention metrics.',
    ],
    tech: ['React', 'AI APIs', 'Node.js', 'Tailwind'],
    link: '',
    backdrop: 'radial-gradient(circle at 50% 45%, rgba(168, 124, 255, 0.22), rgba(14, 15, 27, 0.96) 75%)',
    image: focustubeImg,
  },
];

const CATEGORIES = ['All Projects', 'Full Stack', 'Event UI', 'AI Platform'];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All Projects');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === 'All Projects'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section className="hp-projects" id="projects">
      <div className="container">
        {/* Systematic Header + Interactive Category Filter */}
        <div className="quests-header">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
          >
            <div className="section-kicker">
              <span>✦</span> CHAPTER 02 • SELECTED WORK
            </div>
            <h2 className="section-title">
              FEATURED <span className="gold-highlight">PROJECTS</span>
            </h2>
          </motion.div>

          <motion.div
            className="quest-filter-bar"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
          >
            {CATEGORIES.map((cat) => (
              <button
                type="button"
                key={cat}
                className={`quest-filter-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Project Cards */}
        <motion.div layout className="quests-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj, index) => (
              <motion.article
                layout
                key={proj.title}
                className="arcane-panel quest-card"
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -8 }}
              >
                <div className="quest-card-top">
                  <span className="quest-num">{proj.num}</span>
                  <span className="quest-rarity">{proj.rarity}</span>
                </div>

                <div className="quest-media-stage" style={{ background: proj.backdrop }}>
                  <span className="corner-bracket tl" />
                  <span className="corner-bracket tr" />
                  <span className="corner-bracket bl" />
                  <span className="corner-bracket br" />

                  <img src={proj.image} alt={proj.title} className="quest-image" />
                  <span className="quest-status-badge">● {proj.status}</span>
                </div>

                <div className="quest-body">
                  <h3 className="quest-title">{proj.title}</h3>
                  <p className="quest-subtitle">{proj.desc}</p>
                  <p className="quest-summary">{proj.summary}</p>

                  <div className="quest-runes">
                    {proj.tech.map((t) => (
                      <span className="rune-pill" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="quest-actions">
                    <button
                      type="button"
                      className="quest-action-btn inspect"
                      onClick={() => setSelectedProject(proj)}
                    >
                      <Eye size={15} /> VIEW DETAILS
                    </button>

                    {proj.link ? (
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noreferrer"
                        className="quest-action-btn launch"
                      >
                        LIVE DEMO <ArrowUpRight size={15} />
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="quest-action-btn launch"
                        onClick={() => setSelectedProject(proj)}
                      >
                        PREVIEW <Sparkles size={15} />
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="quest-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="arcane-panel quest-modal"
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close Project Details"
              >
                <X size={20} />
              </button>

              <div className="modal-grid">
                <div className="modal-media" style={{ background: selectedProject.backdrop }}>
                  <img src={selectedProject.image} alt={selectedProject.title} />
                </div>
                <div className="modal-info">
                  <span className="quest-rarity">
                    {selectedProject.num} • {selectedProject.rarity}
                  </span>
                  <h3 className="modal-title">{selectedProject.title}</h3>
                  <p className="quest-subtitle">{selectedProject.desc}</p>
                  <p className="modal-summary">{selectedProject.summary}</p>

                  <div className="modal-highlights">
                    <h4>KEY HIGHLIGHTS</h4>
                    <ul>
                      {selectedProject.highlights.map((h, i) => (
                        <li key={i}>
                          <CheckCircle2 size={15} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="quest-runes" style={{ marginBottom: 22 }}>
                    {selectedProject.tech.map((t) => (
                      <span className="rune-pill" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>

                  {selectedProject.link ? (
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-arcane btn-arcane-primary"
                    >
                      OPEN LIVE PROJECT <ArrowUpRight size={16} />
                    </a>
                  ) : (
                    <span className="forging-note">
                      ✦ Currently in active development &amp; refinement
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
