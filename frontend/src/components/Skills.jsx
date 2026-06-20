import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FALLBACK_SKILLS = [
  { name: "HTML", pct: 92, color: "#E34F26" },
  { name: "CSS", pct: 88, color: "#1572B6" },
  { name: "JavaScript", pct: 85, color: "#F7DF1E" },
  { name: "React", pct: 82, color: "#61DAFB" },
  { name: "Node.js", pct: 78, color: "#339933" },
  { name: "Express", pct: 76, color: "#818CF8" },
  { name: "MongoDB", pct: 75, color: "#47A248" },
  { name: "MySQL", pct: 72, color: "#4479A1" },
  { name: "Python", pct: 80, color: "#3776AB" },
  { name: "Power BI", pct: 74, color: "#F2C811" },
  { name: "Tableau", pct: 70, color: "#E97627" },
  { name: "Git", pct: 85, color: "#F05032" },
  { name: "AWS", pct: 60, color: "#FF9900" },
];

const R = 48;
const CIRC = 2 * Math.PI * R;

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const containerRef = useRef(null);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL || ''}/api/skills`);
        if (response.data && response.data.length > 0) {
          setSkills(response.data);
        } else {
          setSkills(FALLBACK_SKILLS);
        }
      } catch (err) {
        console.warn('Could not fetch skills from API, using fallback data:', err.message);
        setSkills(FALLBACK_SKILLS);
      }
    };

    fetchSkills();
  }, []);

  useEffect(() => {
    if (skills.length === 0) return;

    // Set up scroll triggers for each skill item once loaded
    const items = containerRef.current.querySelectorAll('.skill-item');
    items.forEach((item) => {
      const arc = item.querySelector('.skill-ring-arc');
      const dash = parseFloat(arc.getAttribute('data-dash'));

      ScrollTrigger.create({
        trigger: item,
        start: 'top 88%',
        onEnter: () => {
          gsap.fromTo(item, 
            { opacity: 0, y: 30 }, 
            { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
          );
          gsap.to(arc, {
            strokeDashoffset: CIRC - dash,
            duration: 1.4,
            ease: 'power2.out',
            delay: 0.1
          });
        },
        once: true
      });
    });

    // Clean up
    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.vars.trigger && trigger.vars.trigger.className && trigger.vars.trigger.className.includes('skill-item')) {
          trigger.kill();
        }
      });
    };
  }, [skills]);

  return (
    <section id="skills">
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <span className="section-label reveal-el" style={{ textAlign: 'center', display: 'block' }}>Expertise</span>
        <h2 className="section-heading reveal-el" style={{ textAlign: 'center' }}>Skills & Technologies</h2>
        <div className="skills-grid" id="skills-grid" ref={containerRef}>
          {skills.map((s, idx) => {
            const dash = CIRC * (s.pct / 100);
            return (
              <div className="skill-item" key={idx}>
                <div className="skill-ring-wrap">
                  <svg width="110" height="110" viewBox="0 0 110 110">
                    <circle className="skill-ring-bg" cx="55" cy="55" r={R} />
                    <circle
                      className="skill-ring-arc"
                      cx="55"
                      cy="55"
                      r={R}
                      stroke={s.color}
                      strokeDasharray={CIRC}
                      strokeDashoffset={CIRC}
                      data-dash={dash}
                      style={{ filter: `drop-shadow(0 0 6px ${s.color}88)` }}
                    />
                  </svg>
                  <div className="skill-icon">{s.pct}%</div>
                </div>
                <div className="skill-name">{s.name}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
