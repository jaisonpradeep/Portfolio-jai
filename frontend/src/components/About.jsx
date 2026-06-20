import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const stat1Ref = useRef(null);
  const stat2Ref = useRef(null);

  useEffect(() => {
    const stats = [
      { ref: stat1Ref, target: 2 },
      { ref: stat2Ref, target: 15 }
    ];

    stats.forEach(({ ref, target }) => {
      const el = ref.current;
      if (!el) return;

      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        onEnter: () => {
          let start = 0;
          const dur = 1500; // ms
          const step = () => {
            start += dur / 60;
            const val = Math.min(Math.round((start / dur) * target), target);
            if (el) {
              el.textContent = val + '+';
            }
            if (val < target) {
              requestAnimationFrame(step);
            }
          };
          requestAnimationFrame(step);
        },
        once: true
      });
    });

    // Reveal elements scroll trigger
    const revealElements = document.querySelectorAll('.reveal-el');
    revealElements.forEach(el => {
      gsap.fromTo(el,
        { opacity: 0, y: 40, filter: 'blur(8px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

  }, []);

  return (
    <section id="about">
      <div className="about-grid">
        <div className="about-content">
          <span className="section-label reveal-el">About Me</span>
          <h2 className="section-heading reveal-el">Building the future,<br /><em>one commit</em> at a time.</h2>
          <p className="section-sub reveal-el" style={{ marginBottom: '20px' }}>I'm a passionate Full Stack Developer with expertise in the MERN stack and Python. I blend technical precision with creative problem-solving to build robust, scalable applications.</p>
          <p className="section-sub reveal-el">From crafting pixel-perfect UIs to designing data-driven dashboards, I thrive at the intersection of code and creativity.</p>
          
          <div className="about-stats">
            <div className="stat-card reveal-el">
              <div className="stat-number" ref={stat1Ref}>0</div>
              <div className="stat-label">Years of Learning</div>
            </div>
            <div className="stat-card reveal-el">
              <div className="stat-number" ref={stat2Ref}>0</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat-card reveal-el">
              <div className="stat-number" style={{ fontSize: '1.4rem' }}>MERN</div>
              <div className="stat-label">Stack Expert</div>
            </div>
            <div className="stat-card reveal-el">
              <div className="stat-number" style={{ fontSize: '1.4rem' }}>Python</div>
              <div className="stat-label">Developer</div>
            </div>
          </div>
        </div>

        <div className="about-img-wrap reveal-el">
          <img src="/jaison_profile_under_1mb.jpg" alt="Jaison Pradeep" />
          <div className="about-img-overlay"></div>
          <div style={{ position: 'absolute', bottom: '30px', left: '30px', right: '30px', display: 'flex', gap: '12px' }}>
            <div style={{ flex: 1, background: 'rgba(10,10,20,0.7)', backdropFilter: 'blur(20px)', border: '1px solid rgba(79,70,229,0.3)', borderRadius: '12px', padding: '16px' }}>
              <div style={{ fontSize: '.7rem', letterSpacing: '.1em', color: 'var(--indigo-light)', textTransform: 'uppercase', marginBottom: '6px' }}>Status</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '.85rem' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px #22c55e', display: 'inline-block' }}></span>
                Open to work
              </div>
            </div>
            <div style={{ flex: 1, background: 'rgba(10,10,20,0.7)', backdropFilter: 'blur(20px)', border: '1px solid rgba(79,70,229,0.3)', borderRadius: '12px', padding: '16px' }}>
              <div style={{ fontSize: '.7rem', letterSpacing: '.1em', color: 'var(--indigo-light)', textTransform: 'uppercase', marginBottom: '6px' }}>Location</div>
              <div style={{ fontSize: '.85rem' }}>India 🇮🇳</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
