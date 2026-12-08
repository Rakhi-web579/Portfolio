import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import './Experience.css';

const toolkit = [
  { name: 'HTML5', icon: 'devicon-html5-plain', category: 'Frontend', spell: 'Semantic Markup', level: 95 },
  { name: 'CSS3', icon: 'devicon-css3-plain', category: 'Frontend', spell: 'Modern Styling', level: 94 },
  { name: 'JavaScript', icon: 'devicon-javascript-plain', category: 'Frontend', spell: 'ES6+ Logic', level: 92 },
  { name: 'TypeScript', icon: 'devicon-typescript-plain', category: 'Frontend', spell: 'Type Safety', level: 84 },
  { name: 'React', icon: 'devicon-react-original', category: 'Frontend', spell: 'Component UI', level: 94 },
  { name: 'Next.js', icon: 'devicon-nextjs-plain', category: 'Frontend', spell: 'SSR Framework', level: 85 },
  { name: 'Tailwind', icon: 'devicon-tailwindcss-original', category: 'Frontend', spell: 'Utility CSS', level: 92 },
  { name: 'Node.js', icon: 'devicon-nodejs-plain', category: 'Backend', spell: 'Backend Runtime', level: 90 },
  { name: 'MongoDB', icon: 'devicon-mongodb-plain', category: 'Backend', spell: 'NoSQL Database', level: 89 },
  { name: 'GitHub', icon: 'devicon-github-original', category: 'Tools', spell: 'Version Control', level: 91 },
  { name: 'Figma', icon: 'devicon-figma-plain', category: 'Tools', spell: 'UI Prototyping', level: 86 },
  { name: 'VS Code', icon: 'devicon-vscode-plain', category: 'Tools', spell: 'Code Editor', level: 96 },
];

const processSteps = [
  {
    num: '01',
    ritual: 'RESEARCH',
    title: 'DISCOVER',
    desc: 'Understanding goals, user needs, and system requirements before writing the first line of code.',
    output: 'System Blueprint & Scope',
  },
  {
    num: '02',
    ritual: 'ARCHITECTURE',
    title: 'DESIGN',
    desc: 'Crafting wireframes, visual hierarchy, and cohesive interactive layouts that communicate clearly.',
    output: 'Interactive UI Architecture',
  },
  {
    num: '03',
    ritual: 'ENGINEERING',
    title: 'DEVELOP',
    desc: 'Building clean, modular MERN components, secure APIs, and responsive state flows.',
    output: 'Production Full-Stack Code',
  },
  {
    num: '04',
    ritual: 'DEPLOYMENT',
    title: 'DELIVER',
    desc: 'Testing edge cases, tuning performance, and launching polished digital experiences.',
    output: 'Deployed & Verified Build',
  },
];

const SKILL_TABS = ['All', 'Frontend', 'Backend', 'Tools'];

const Experience = () => {
  const [skillTab, setSkillTab] = useState('All');
  const [activeStep, setActiveStep] = useState(0);

  const visibleSkills =
    skillTab === 'All' ? toolkit : toolkit.filter((s) => s.category === skillTab);

  return (
    <section className="hp-spellbook-section" id="experience">
      <div className="container">
        <motion.div
          className="spellbook-section-header"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
        >
          <div className="section-kicker">
            <span>✦</span> CHAPTER 03 • TOOLKIT &amp; WORKFLOW
          </div>
          <h2 className="section-title">
            TECH STACK &amp; <span className="gold-highlight">PROCESS</span>
          </h2>
          <div className="rune-divider">
            <span>✦</span>
          </div>
        </motion.div>

        <div className="spellbook-bento-grid">
          {/* Pillar 1: My Toolkit */}
          <motion.div
            className="arcane-panel toolkit-panel"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <div className="panel-head-row">
              <div>
                <span className="panel-sub-tag">12 CORE TECHNOLOGIES</span>
                <h3 className="panel-heading">MY TOOLKIT</h3>
              </div>
              <div className="skill-filter-pills">
                {SKILL_TABS.map((tab) => (
                  <button
                    type="button"
                    key={tab}
                    className={`skill-tab-btn ${skillTab === tab ? 'active' : ''}`}
                    onClick={() => setSkillTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <motion.div layout className="skills-spell-grid">
              <AnimatePresence mode="popLayout">
                {visibleSkills.map((skill) => (
                  <motion.div
                    layout
                    key={skill.name}
                    className="spell-skill-card"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.25 }}
                    whileHover={{ y: -4 }}
                  >
                    <div className="spell-skill-top">
                      <div className="spell-icon-badge">
                        <i className={`${skill.icon} spell-devicon`} />
                      </div>
                      <div className="spell-meta">
                        <span className="spell-name">{skill.name}</span>
                        <span className="spell-alias">{skill.spell}</span>
                      </div>
                    </div>
                    <div className="spell-mastery-bar">
                      <div className="spell-mastery-fill" style={{ width: `${skill.level}%` }} />
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </motion.div>

          {/* Pillar 2: Interactive Work Process */}
          <motion.div
            className="arcane-panel process-panel"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.12 }}
          >
            <span className="panel-sub-tag">SYSTEMATIC WORKFLOW</span>
            <h3 className="panel-heading">WORK PROCESS</h3>

            <div className="alchemical-timeline">
              {processSteps.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    type="button"
                    key={step.num}
                    className={`alchemy-step ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveStep(idx)}
                    onMouseEnter={() => setActiveStep(idx)}
                  >
                    <div className="alchemy-num">{step.num}</div>
                    <div className="alchemy-body">
                      <div className="alchemy-title-row">
                        <span className="alchemy-ritual">{step.ritual}</span>
                        <h4>{step.title}</h4>
                      </div>
                      <p>{step.desc}</p>
                      {isActive && (
                        <motion.span
                          className="alchemy-output-chip"
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                        >
                          ✦ {step.output}
                        </motion.span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Pillar 3: Collaboration CTA */}
          <motion.div
            className="summoning-portal-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.24 }}
          >
            <div className="portal-ring-bg" aria-hidden="true" />
            <div className="portal-content">
              <span className="portal-badge">
                <Sparkles size={14} /> OPEN FOR 2026 INTERNSHIPS
              </span>
              <h3 className="portal-title">
                LET&apos;S BUILD SOMETHING <span className="portal-highlight">AMAZING</span> TOGETHER.
              </h3>
              <p className="portal-desc">
                Looking for a dedicated Full Stack Developer intern or collaborator for ambitious web applications?
              </p>
              <a href="#contact" className="btn-arcane btn-arcane-primary portal-cta-btn">
                GET IN TOUCH <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
