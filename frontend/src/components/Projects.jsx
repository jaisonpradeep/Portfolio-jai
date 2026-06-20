import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FALLBACK_PROJECTS = [
  {
    title: "MERN E-Commerce",
    tag: "Full Stack",
    desc: "A complete e-commerce platform with product management, cart, auth, payments integration, and admin dashboard built on MERN stack.",
    tech: ["React", "Node.js", "MongoDB", "Express", "JWT", "Stripe"],
    color: "#4F46E5"
  },
  {
    title: "AI Resume Builder",
    tag: "AI Powered",
    desc: "Intelligent resume generator using OpenAI API. Analyzes job descriptions and tailors resume content with live preview and PDF export.",
    tech: ["React", "Python", "OpenAI", "FastAPI", "PDF.js"],
    color: "#7C3AED"
  },
  {
    title: "Portfolio Website",
    tag: "Design + Dev",
    desc: "An immersive, cinematic personal portfolio featuring advanced animations, cursor effects, 3D interactions and cinematic scroll reveals.",
    tech: ["HTML", "CSS", "GSAP", "Vanilla JS", "ScrollTrigger"],
    color: "#818CF8"
  },
  {
    title: "Power BI Dashboard",
    tag: "Data Viz",
    desc: "Interactive business intelligence dashboard with real-time KPIs, drill-through analytics, and executive-level reporting automation.",
    tech: ["Power BI", "DAX", "SQL", "Python", "Azure"],
    color: "#6366F1"
  }
];

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const containerRef = useRef(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL || ''}/api/projects`);
        if (response.data && response.data.length > 0) {
          setProjects(response.data);
        } else {
          setProjects(FALLBACK_PROJECTS);
        }
      } catch (err) {
        console.warn('Could not fetch projects from API, using fallback data:', err.message);
        setProjects(FALLBACK_PROJECTS);
      }
    };

    fetchProjects();
  }, []);

  useEffect(() => {
    if (projects.length === 0) return;

    // Scroll trigger animation for project cards
    const cards = containerRef.current.querySelectorAll('.project-card');
    cards.forEach((card) => {
      gsap.fromTo(card,
        { opacity: 0, y: 50, filter: 'blur(6px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.vars.trigger && trigger.vars.trigger.className && trigger.vars.trigger.className.includes('project-card')) {
          trigger.kill();
        }
      });
    };
  }, [projects]);

  const handleMouseMove = (e, card) => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 16;
    const y = -((e.clientY - r.top) / r.height - 0.5) * 16;
    gsap.to(card, {
      rotateX: y,
      rotateY: x,
      scale: 1.02,
      duration: 0.3,
      ease: 'power2.out',
      boxShadow: `${-x * 0.5}px ${y * 0.5}px 40px rgba(79, 70, 229, 0.2)`
    });
  };

  const handleMouseLeave = (card) => {
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      boxShadow: 'none',
      duration: 0.5,
      ease: 'elastic.out(1, 0.5)'
    });
  };

  return (
    <section id="projects">
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <span className="section-label reveal-el" style={{ textAlign: 'center', display: 'block' }}>Selected Work</span>
        <h2 className="section-heading reveal-el" style={{ textAlign: 'center' }}>Featured Projects</h2>
        <div className="projects-grid" id="projects-grid" ref={containerRef}>
          {projects.map((p, idx) => (
            <div
              className="project-card"
              key={idx}
              onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
              onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
            >
              <div className="project-gradient-bar"></div>
              <div className="project-card-inner">
                <span className="project-tag">{p.tag}</span>
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.desc}</p>
                <div className="project-tech">
                  {p.tech.map((t, tIdx) => (
                    <span className="tech-chip" key={tIdx}>{t}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={p.demoUrl || '#'} className="project-link">View Project →</a>
                  <a href={p.githubUrl || '#'} className="project-link">GitHub ↗</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
