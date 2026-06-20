import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const BUBBLES = [
  "Hi, I'm Jaison 👋",
  "Full Stack Developer",
  "MERN Stack Engineer",
  "Python Developer",
  "Power BI & Tableau Enthusiast",
  "Building digital experiences",
  "Let's build something amazing ✨"
];

const B_POSITIONS = [
  { top: '5%', right: '-10%', left: 'auto', bottom: 'auto' },
  { top: 'auto', bottom: '10%', right: '-12%', left: 'auto' },
  { top: '5%', left: '-14%', right: 'auto', bottom: 'auto' },
  { top: 'auto', bottom: '5%', left: '-10%', right: 'auto' },
];

const Hero = () => {
  const bubbleRef = useRef(null);
  const imgZoneRef = useRef(null);
  const imgWrapRef = useRef(null);

  useEffect(() => {
    // 1. Speech Bubble cycling
    let bIdx = 0;
    let bubbleTimeline;

    const showBubble = () => {
      if (!bubbleRef.current) return;
      const pos = B_POSITIONS[bIdx % B_POSITIONS.length];
      bubbleRef.current.textContent = BUBBLES[bIdx % BUBBLES.length];

      // Assign position styling styles
      Object.assign(bubbleRef.current.style, {
        top: '', bottom: '', left: '', right: '', ...pos
      });

      bubbleTimeline = gsap.fromTo(bubbleRef.current,
        { opacity: 0, y: 8, scale: 0.95, filter: 'blur(4px)' },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.6,
          ease: 'power2.out',
          onComplete: () => {
            gsap.to(bubbleRef.current, {
              opacity: 0,
              y: -8,
              filter: 'blur(4px)',
              duration: 0.5,
              delay: 2.2,
              onComplete: () => {
                bIdx++;
                showBubble();
              }
            });
          }
        }
      );
    };

    // Delay start of speech bubble until intro completes
    const startTimeout = setTimeout(showBubble, 2000);

    // 2. 3D Image Tilt
    const imgZone = imgZoneRef.current;
    const imgWrap = imgWrapRef.current;

    const onMouseMove = (e) => {
      if (!imgZone || !imgWrap) return;
      const rect = imgZone.getBoundingClientRect();
      const cx2 = rect.left + rect.width / 2;
      const cy2 = rect.top + rect.height / 2;
      const rx = ((e.clientY - cy2) / rect.height) * 25;
      const ry = -((e.clientX - cx2) / rect.width) * 25;

      gsap.to(imgWrap, {
        rotateX: rx,
        rotateY: ry,
        boxShadow: `${-ry * 0.5}px ${rx * 0.5}px 60px rgba(79, 70, 229, 0.35)`,
        duration: 0.4,
        ease: 'power2.out'
      });
      document.body.classList.add('cursor-img');
    };

    const onMouseLeave = () => {
      if (!imgWrap) return;
      gsap.to(imgWrap, {
        rotateX: 0,
        rotateY: 0,
        boxShadow: '0 30px 80px rgba(0, 0, 0, 0.6)',
        duration: 0.6,
        ease: 'elastic.out(1, 0.5)'
      });
      document.body.classList.remove('cursor-img');
    };

    if (imgZone) {
      imgZone.addEventListener('mousemove', onMouseMove);
      imgZone.addEventListener('mouseleave', onMouseLeave);
    }

    // 3. Magnetic effect on buttons inside Hero
    const setupMagneticButtons = () => {
      const btns = document.querySelectorAll('.hero-btns a');
      btns.forEach(btn => {
        const mouseMoveHandler = (e) => {
          const r = btn.getBoundingClientRect();
          const bx = (e.clientX - r.left - r.width / 2) * 0.3;
          const by = (e.clientY - r.top - r.height / 2) * 0.3;
          gsap.to(btn, { x: bx, y: by, duration: 0.3, ease: 'power2.out' });
        };
        const mouseLeaveHandler = () => {
          gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
        };
        const clickHandler = (e) => {
          const r = document.createElement('span');
          r.className = 'btn-ripple';
          const rect = btn.getBoundingClientRect();
          const size = Math.max(rect.width, rect.height) * 2;
          r.style.cssText = `width:${size}px;height:${size}px;top:${e.clientY - rect.top - size / 2}px;left:${e.clientX - rect.left - size / 2}px;`;
          btn.appendChild(r);
          setTimeout(() => r.remove(), 600);
        };

        btn.addEventListener('mousemove', mouseMoveHandler);
        btn.addEventListener('mouseleave', mouseLeaveHandler);
        btn.addEventListener('click', clickHandler);

        btn._heroMouseMove = mouseMoveHandler;
        btn._heroMouseLeave = mouseLeaveHandler;
        btn._heroClick = clickHandler;
      });
    };

    const magneticTimeout = setTimeout(setupMagneticButtons, 1000);

    return () => {
      clearTimeout(startTimeout);
      clearTimeout(magneticTimeout);
      if (bubbleTimeline) bubbleTimeline.kill();
      if (imgZone) {
        imgZone.removeEventListener('mousemove', onMouseMove);
        imgZone.removeEventListener('mouseleave', onMouseLeave);
      }
      document.querySelectorAll('.hero-btns a').forEach(btn => {
        if (btn._heroMouseMove) btn.removeEventListener('mousemove', btn._heroMouseMove);
        if (btn._heroMouseLeave) btn.removeEventListener('mouseleave', btn._heroMouseLeave);
        if (btn._heroClick) btn.removeEventListener('click', btn._heroClick);
      });
    };
  }, []);

  return (
    <section id="hero">
      <div className="hero-inner">
        <div className="hero-text">
          <div className="hero-greeting">Available for opportunities</div>
          <h1 className="hero-name">Jaison<br /><em style={{ fontStyle: 'italic', fontWeight: 400 }}>Pradeep </em></h1>
          <p className="hero-tagline">Full Stack Developer crafting immersive digital experiences with MERN, Python, and data visualization.</p>
          <div className="hero-btns">
            <a href="#projects" className="btn-primary">View My Work ↓</a>
            <a href="#contact" className="btn-secondary">Let's Talk</a>
          </div>
        </div>

        <div className="hero-image-zone" id="hero-image-zone" ref={imgZoneRef}>
          <div className="orb-container" id="orb-container">
            <div className="orb-glow"></div>
            <div className="orb-ring"></div>
            <div className="orb-ring"></div>
            <div className="orb-ring"></div>
            <div className="blob blob-1"></div>
            <div className="blob blob-2"></div>
            <div className="blob blob-3"></div>
            <div className="profile-img-wrap" id="profile-img-wrap" ref={imgWrapRef}>
              <img src="/jaison_profile_under_1mb.jpg" alt="Jaison Thomas — Full Stack Developer" id="profile-img" />
            </div>
          </div>
          {/* Speech bubble */}
          <div className="bubble" id="bubble" ref={bubbleRef} style={{ top: '5%', right: '-10%' }}>Hi, I'm Jaison 👋</div>
        </div>
      </div>
      <div className="scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
};

export default Hero;
