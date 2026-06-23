import { useEffect, useState, useRef } from 'react';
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
    color: "#4F46E5",
    image: "/projects/mern_ecommerce.png",
    demoUrl: "https://ecommerce.jaisonthomas.com",
    githubUrl: "https://github.com/jaisonpradeep/mern-ecommerce",
    detailedDesc: "A state-of-the-art MERN (MongoDB, Express, React, Node.js) E-Commerce platform built to deliver an exceptionally smooth, modern shopping experience. The frontend features a sleek glassmorphic interface, dynamic product filters, and real-time shopping cart synchronization. The backend implements secure JWT authentication, password hashing, and role-based access control (RBAC) to protect administration routes. Stripe is fully integrated to handle processing transactions securely, including webhook listening to verify payments. The admin dashboard offers intensive product inventory management, order status tracking, and sales analytics visualization."
  },
  {
    title: "AI Resume Builder",
    tag: "AI Powered",
    desc: "Intelligent resume generator using OpenAI API. Analyzes job descriptions and tailors resume content with live preview and PDF export.",
    tech: ["React", "Python", "OpenAI", "FastAPI", "PDF.js"],
    color: "#7C3AED",
    image: "/projects/ai_resume_builder.png",
    demoUrl: "https://resume.jaisonthomas.com",
    githubUrl: "https://github.com/jaisonpradeep/ai-resume-builder",
    detailedDesc: "An AI-powered web application that revolutionizes resume writing. Users input their professional history and paste target job descriptions, and the system leverages OpenAI's GPT-4 API to dynamically tailor bullet points, extract key skills, and generate optimized professional summaries. Built with a React frontend and FastAPI backend, it provides a real-time side-by-side rendering preview of the LaTeX-inspired resume template. It features automatic PDF exportation using PDF.js/html2pdf and allows users to export clean, ATS-friendly resume formats instantly."
  },
  {
    title: "Portfolio Website",
    tag: "Design + Dev",
    desc: "An immersive, cinematic personal portfolio featuring advanced animations, cursor effects, 3D interactions and cinematic scroll reveals.",
    tech: ["HTML", "CSS", "GSAP", "Vanilla JS", "ScrollTrigger"],
    color: "#818CF8",
    image: "/projects/portfolio_website.png",
    demoUrl: "https://jaisonthomas.com",
    githubUrl: "https://github.com/jaisonpradeep/portfolio-website",
    detailedDesc: "A cinematic, immersive developer portfolio designed to make a stellar first impression. Utilizing standard CSS variables, modern glassmorphic overlays, and GSAP/ScrollTrigger for advanced orchestrations, it offers smooth physics-based cursor interactions, magnetic buttons, and animated SVG wave separators. Under the hood, the frontend hooks up to an Express/MongoDB backend to display dynamic projects and skills, while nodemailer manages an active, SMTP-backed contact form. It includes high-performance particle canvas backgrounds and micro-interaction-driven styling to create an interactive experience."
  },
  {
    title: "Power BI Dashboard",
    tag: "Data Viz",
    desc: "Interactive business intelligence dashboard with real-time KPIs, drill-through analytics, and executive-level reporting automation.",
    tech: ["Power BI", "DAX", "SQL", "Python", "Azure"],
    color: "#6366F1",
    image: "/projects/power_bi_dashboard.png",
    demoUrl: "https://dashboards.jaisonthomas.com/powerbi",
    githubUrl: "https://github.com/jaisonpradeep/power-bi-sales-dashboard",
    detailedDesc: "A highly interactive, enterprise-grade business intelligence dashboard developed to visualize complex corporate sales and finance datasets. Built using Microsoft Power BI, DAX queries, and SQL database backends, it automates daily data ingestion via Azure pipelines. The dashboard features high-impact KPI cards, interactive cross-filtering, multi-level drill-through analytics, and dynamic forecasting models. It simplifies C-suite decision-making by consolidating fragmented operations reports into a single, automated, and unified point of truth."
  }
];

const Projects = ({ onViewProject }) => {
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
              {p.image && (
                <div className="project-image-wrap">
                  <img src={p.image} alt={p.title} className="project-card-image" />
                  <div className="project-image-overlay"></div>
                </div>
              )}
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
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      if (onViewProject) onViewProject(p);
                    }}
                    className="project-link"
                  >
                    View Project →
                  </a>
                  <a href={p.githubUrl || '#'} target="_blank" rel="noopener noreferrer" className="project-link">GitHub ↗</a>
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
