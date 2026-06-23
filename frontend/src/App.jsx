import { useState, useEffect } from 'react';
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import ParticlesBg from './components/ParticlesBg';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import ProjectDetail from './components/ProjectDetail';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [loaded, setLoaded] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    if (activeProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeProject]);

  useEffect(() => {
    if (!loaded) return;

    // Start Intro timeline animations when Loader finishes
    const tl = gsap.timeline({ defaults: { ease: 'elastic.out' } });
    tl.to('#main-nav', { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' })
      .to('.hero-greeting', { opacity: 1, y: 0, duration: 0.6 }, '-=0.4')
      .to('.hero-name', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.3')
      .to('.hero-tagline', { opacity: 1, y: 0, duration: 0.6 }, '-=0.4')
      .to('.hero-btns', { opacity: 1, y: 0, duration: 0.6 }, '-=0.3')
      .to('.hero-image-zone', { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.5');

    // Hero parallax scrolls
    gsap.to('#orb-container', {
      y: 80,
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5
      }
    });

    gsap.to('.hero-text', {
      y: 40,
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5
      }
    });

    // Refresh triggers
    const refreshTrigger = () => ScrollTrigger.refresh();
    window.addEventListener('load', refreshTrigger);
    
    // Refresh ScrollTrigger after a slight delay for sub-components loading APIs
    const timeoutId = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 1200);

    return () => {
      window.removeEventListener('load', refreshTrigger);
      clearTimeout(timeoutId);
    };
  }, [loaded]);

  return (
    <>
      {!loaded ? (
        <Loader onComplete={() => setLoaded(true)} />
      ) : (
        <>
          <CustomCursor />
          
          {/* NOISE & AURORA EFFECT */}
          <div id="noise"></div>
          <div className="aurora">
            <div className="aurora-blob"></div>
            <div className="aurora-blob"></div>
            <div className="aurora-blob"></div>
          </div>

          <ParticlesBg />
          
          <Navbar />
          <Hero />
          <Marquee />
          
          <About />

          {/* WAVE SEPARATOR */}
          <div className="wave-sep">
            <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
              <path d="M0,60 C360,120 1080,0 1440,60 L1440,120 L0,120 Z" fill="rgba(79,70,229,0.04)" />
            </svg>
          </div>

          <Skills />

          {/* WAVE SEPARATOR */}
          <div className="wave-sep">
            <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
              <path d="M0,60 C480,0 960,120 1440,60 L1440,120 L0,120 Z" fill="rgba(79,70,229,0.04)" />
            </svg>
          </div>

          <Projects onViewProject={setActiveProject} />
          <Contact />

          <footer>
            <p>Designed & Built by <span style={{ color: 'var(--indigo-light)' }}>Jaison Thomas</span> — 2025</p>
          </footer>

          {activeProject && (
            <ProjectDetail project={activeProject} onBack={() => setActiveProject(null)} />
          )}
        </>
      )}
    </>
  );
}

export default App;
