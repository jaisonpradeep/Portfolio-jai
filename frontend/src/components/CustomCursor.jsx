import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const CustomCursor = () => {
  const cursorOuterRef = useRef(null);
  const cursorDotRef = useRef(null);
  const ambientLightRef = useRef(null);
  const trailRefs = useRef([]);
  const N_TRAIL = 12;

  useEffect(() => {
    let mx = 0;
    let my = 0;
    let cx = 0;
    let cy = 0;
    let ox = 0;
    let oy = 0;

    const handleMouseMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      cx = e.clientX;
      cy = e.clientY;

      // Update cursor dot immediately via GSAP
      gsap.to(cursorDotRef.current, { x: cx, y: cy, duration: 0.05 });

      // Update ambient light
      if (ambientLightRef.current) {
        ambientLightRef.current.style.left = `${e.clientX}px`;
        ambientLightRef.current.style.top = `${e.clientY}px`;
      }
    };

    document.addEventListener('mousemove', handleMouseMove);

    // Outer cursor smooth loop
    let outerId;
    const cursorLoop = () => {
      ox += (cx - ox) * 0.12;
      oy += (cy - oy) * 0.12;
      if (cursorOuterRef.current) {
        // preserve scale changes by using transform matrix or scale variable if hovering
        const isHovering = document.body.classList.contains('cursor-img');
        const scaleVal = isHovering ? 1.6 : 1;
        cursorOuterRef.current.style.transform = `translate(${ox}px, ${oy}px) translate(-50%, -50%) scale(${scaleVal})`;
      }
      outerId = requestAnimationFrame(cursorLoop);
    };
    cursorLoop();

    // Mouse trails loop
    const trails = trailRefs.current.map((el, i) => ({ el, x: 0, y: 0 }));
    let trailId;
    const trailLoop = () => {
      let px = mx;
      let py = my;
      trails.forEach((t, i) => {
        if (!t.el) return;
        const nx = px + (t.x - px) * 0.35;
        const ny = py + (t.y - py) * 0.35;
        t.x = nx;
        t.y = ny;
        t.el.style.transform = `translate(${nx}px, ${ny}px) translate(-50%, -50%)`;
        px = nx;
        py = ny;
      });
      trailId = requestAnimationFrame(trailLoop);
    };
    trailLoop();

    // Setup magnet listeners for standard buttons/links
    // Note: React elements can trigger custom events, but let's hook global selectors too.
    const setupListeners = () => {
      const elements = document.querySelectorAll('a, button, .project-card, .stat-card');
      elements.forEach(el => {
        const enterHandler = () => {
          document.body.classList.add('cursor-img');
        };
        const leaveHandler = () => {
          document.body.classList.remove('cursor-img');
        };
        el.addEventListener('mouseenter', enterHandler);
        el.addEventListener('mouseleave', leaveHandler);
        el._enterHandler = enterHandler;
        el._leaveHandler = leaveHandler;
      });
    };

    // Run setup after DOM renders
    const setupTimeout = setTimeout(setupListeners, 1000);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(outerId);
      cancelAnimationFrame(trailId);
      clearTimeout(setupTimeout);

      // Cleanup event listeners
      document.querySelectorAll('a, button, .project-card, .stat-card').forEach(el => {
        if (el._enterHandler) el.removeEventListener('mouseenter', el._enterHandler);
        if (el._leaveHandler) el.removeEventListener('mouseleave', el._leaveHandler);
      });
    };
  }, []);

  return (
    <>
      <div id="cursor-outer" ref={cursorOuterRef}></div>
      <div id="cursor-dot" ref={cursorDotRef}></div>
      
      {/* Render trail circles */}
      {Array.from({ length: N_TRAIL }).map((_, i) => (
        <div
          key={i}
          className="trail"
          ref={(el) => (trailRefs.current[i] = el)}
          style={{
            opacity: (1 - i / N_TRAIL) * 0.4,
            width: `${4 - i * 0.2}px`,
            height: `${4 - i * 0.2}px`
          }}
        ></div>
      ))}

      {/* Ambient cursor light */}
      <div
        ref={ambientLightRef}
        style={{
          position: 'fixed',
          pointerEvents: 'none',
          zIndex: 1,
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(79,70,229,0.06) 0%, transparent 70%)',
          transform: 'translate(-50%, -50%)',
          transition: 'left 0.15s, top 0.15s',
          top: '-1000px',
          left: '-1000px'
        }}
      ></div>
    </>
  );
};

export default CustomCursor;
