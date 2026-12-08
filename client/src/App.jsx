import React, { useState, useEffect } from 'react';
import MagicalEffects from './components/MagicalEffects';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [house, setHouse] = useState('hogwarts');
  const [lumos, setLumos] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-house', house);
  }, [house]);

  useEffect(() => {
    document.documentElement.setAttribute('data-lumos', String(lumos));
  }, [lumos]);

  return (
    <div className="app-wrapper">
      <MagicalEffects house={house} lumos={lumos} />
      <Navbar house={house} setHouse={setHouse} lumos={lumos} setLumos={setLumos} />

      <main className="main-stage">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
