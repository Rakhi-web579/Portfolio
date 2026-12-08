import React, { useEffect, useRef } from 'react';
import './MagicalEffects.css';

const HOUSE_RGB = {
  hogwarts: '229, 185, 76',
  gryffindor: '230, 92, 79',
  ravenclaw: '91, 155, 255',
  slytherin: '61, 220, 151',
  hufflepuff: '243, 193, 58',
};

const MagicalEffects = ({ house = 'hogwarts', lumos = false }) => {
  const canvasRef = useRef(null);
  const wandAuraRef = useRef(null);
  const themeRef = useRef({ house, lumos });

  useEffect(() => {
    themeRef.current = { house, lumos };
  }, [house, lumos]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animId;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Great Hall twinkling stars
    const stars = Array.from({ length: 85 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.4,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.02 + 0.008,
    }));

    // Floating candle embers rising gently
    const embers = Array.from({ length: 34 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vy: -(Math.random() * 0.45 + 0.18),
      vx: (Math.random() - 0.5) * 0.25,
      size: Math.random() * 2.4 + 1,
      alpha: Math.random() * 0.55 + 0.25,
    }));

    // Interactive wand sparkles
    const sparks = [];
    let lastTrailTime = 0;

    const spawnSparks = (x, y, count, burst = false) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = burst ? Math.random() * 3.4 + 1.1 : Math.random() * 1.1 + 0.2;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (burst ? 0.4 : 0.2),
          life: 1,
          decay: burst ? Math.random() * 0.02 + 0.018 : Math.random() * 0.025 + 0.022,
          size: burst ? Math.random() * 3 + 1.5 : Math.random() * 2.2 + 0.9,
          cyan: Math.random() > 0.72,
        });
      }
      // Cap particles to keep 60fps silky smooth
      if (sparks.length > 160) {
        sparks.splice(0, sparks.length - 160);
      }
    };

    const handleMouseMove = (e) => {
      if (wandAuraRef.current) {
        wandAuraRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        wandAuraRef.current.style.opacity = '1';
      }
      const now = performance.now();
      if (now - lastTrailTime > 28) {
        lastTrailTime = now;
        spawnSparks(e.clientX, e.clientY, 2, false);
      }
    };

    const handleMouseDown = (e) => {
      spawnSparks(e.clientX, e.clientY, 16, true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const { house: activeHouse, lumos: isLumos } = themeRef.current;
      const rgb = HOUSE_RGB[activeHouse] || HOUSE_RGB.hogwarts;
      const boost = isLumos ? 1.45 : 1;

      // Stars
      for (const s of stars) {
        s.phase += s.speed;
        const opacity = Math.min(0.9, (0.2 + 0.55 * (0.5 + 0.5 * Math.sin(s.phase))) * boost);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(246, 239, 226, ${opacity})`;
        ctx.fill();
      }

      // Floating embers
      for (const em of embers) {
        em.y += em.vy;
        em.x += em.vx + Math.sin(em.y * 0.015) * 0.15;
        if (em.y < -10) {
          em.y = height + 10;
          em.x = Math.random() * width;
        }
        if (em.x < -10) em.x = width + 10;
        if (em.x > width + 10) em.x = -10;

        const a = Math.min(0.95, em.alpha * boost);
        const grad = ctx.createRadialGradient(em.x, em.y, 0, em.x, em.y, em.size * 3.2);
        grad.addColorStop(0, `rgba(${rgb}, ${a})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(em.x, em.y, em.size * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Wand sparkles
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vy += 0.025; // subtle gravity
        sp.life -= sp.decay;

        if (sp.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        const color = sp.cyan ? '98, 216, 232' : rgb;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * sp.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, ${sp.life * 0.9})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="magical-canvas" aria-hidden="true" />
      <div className="arcane-sky-rings" aria-hidden="true">
        <div className="sky-ring sky-ring-outer" />
        <div className="sky-ring sky-ring-inner" />
      </div>
      <div
        ref={wandAuraRef}
        className={`wand-cursor-aura ${lumos ? 'lumos-active' : ''}`}
        aria-hidden="true"
      />
    </>
  );
};

export default MagicalEffects;
