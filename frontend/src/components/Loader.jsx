import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

const Loader = ({ onComplete }) => {
  const [percent, setPercent] = useState(0);
  const loaderRef = useRef(null);
  const ringRef = useRef(null);
  const nameRef = useRef(null);
  const titleRef = useRef(null);
  const pctRef = useRef(null);

  useEffect(() => {
    // GSAP Intro Animation
    const tl = gsap.timeline();
    tl.to(ringRef.current, { opacity: 1, duration: 0.4 })
      .to(nameRef.current, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' })
      .to(titleRef.current, { opacity: 1, duration: 0.5, ease: 'power2.out' }, '-=0.3')
      .to(pctRef.current, { opacity: 1, duration: 0.3 }, '-=0.3');

    // Percentage counter logic
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 8 + 2;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setPercent(100);
        
        // Outro Animation
        setTimeout(() => {
          gsap.to(loaderRef.current, {
            clipPath: 'circle(0% at 50% 50%)',
            duration: 1,
            ease: 'power3.inOut',
            onComplete: onComplete
          });
        }, 300);
      } else {
        setPercent(Math.floor(p));
      }
    }, 80);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div id="loader" ref={loaderRef}>
      <svg className="loader-ring" ref={ringRef} viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="26" strokeDasharray="163.4" strokeDashoffset="0" />
      </svg>
      <div className="loader-name" ref={nameRef}>Jaison</div>
      <div className="loader-title" ref={titleRef}>Full Stack Developer</div>
      <div className="loader-pct" ref={pctRef}>{percent}%</div>
    </div>
  );
};

export default Loader;
