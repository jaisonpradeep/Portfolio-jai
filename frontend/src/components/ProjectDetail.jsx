import { useEffect } from 'react';
import gsap from 'gsap';

const ProjectDetail = ({ project, onBack }) => {
  useEffect(() => {
    // Scroll to top immediately when mounting
    window.scrollTo(0, 0);

    // Fade-in animation for project detail contents
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    
    tl.fromTo('.project-detail-back', 
      { opacity: 0, x: -20 },
      { opacity: 1, x: 0, duration: 0.6 }
    )
    .fromTo('.project-detail-hero',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8 },
      '-=0.4'
    )
    .fromTo('.project-detail-body',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8 },
      '-=0.5'
    )
    .fromTo('.project-detail-links-section',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6 },
      '-=0.4'
    );

    // Clean up cursor hover class on unmount
    return () => {
      document.body.classList.remove('cursor-img');
    };
  }, [project]);

  const handleHoverStart = () => document.body.classList.add('cursor-img');
  const handleHoverEnd = () => document.body.classList.remove('cursor-img');

  const handleBackClick = (e) => {
    e.preventDefault();
    handleHoverEnd();
    
    // Animate out before returning back
    gsap.to('.project-detail-container', {
      opacity: 0,
      y: 20,
      duration: 0.4,
      ease: 'power2.in',
      onComplete: onBack
    });
  };

  return (
    <div className="project-detail-container">
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '120px 24px 80px' }}>
        
        {/* BACK NAVIGATION */}
        <div className="project-detail-back">
          <a 
            href="#" 
            onClick={handleBackClick} 
            className="back-btn-link"
            onMouseEnter={handleHoverStart}
            onMouseLeave={handleHoverEnd}
          >
            <span className="back-arrow">←</span> Back to Portfolio
          </a>
        </div>

        {/* HERO SECTION */}
        <div className="project-detail-hero">
          <div className="project-detail-header">
            <span className="project-tag" style={{ border: `1px solid ${project.color}`, background: `${project.color}15`, color: project.color }}>
              {project.tag}
            </span>
            <h1 className="project-detail-title">{project.title}</h1>
            <p className="project-detail-subtitle">{project.desc}</p>
          </div>
          
          {project.image && (
            <div className="project-detail-image-wrap">
              <img src={project.image} alt={project.title} className="project-detail-image" />
              <div className="project-detail-image-glow" style={{ background: `radial-gradient(circle, ${project.color}25 0%, transparent 70%)` }}></div>
            </div>
          )}
        </div>

        {/* BODY & DESCRIPTION CONTENT */}
        <div className="project-detail-body">
          <div className="project-detail-content-card">
            <div className="project-gradient-bar" style={{ background: `linear-gradient(90deg, ${project.color}, #7C3AED, ${project.color}c0)` }}></div>
            <div className="project-detail-content-inner">
              <h2 className="project-detail-section-title">Project Overview</h2>
              <p className="project-detail-long-desc">
                {project.detailedDesc || project.desc}
              </p>

              <h2 className="project-detail-section-title" style={{ marginTop: '40px' }}>Technologies Used</h2>
              <div className="project-tech" style={{ marginBottom: '0' }}>
                {project.tech.map((t, idx) => (
                  <span 
                    className="tech-chip" 
                    key={idx}
                    style={{ 
                      borderColor: `${project.color}30`, 
                      background: 'rgba(255,255,255,0.02)',
                      color: 'rgba(255,255,255,0.85)'
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* LINKS SECTION */}
        <div className="project-detail-links-section">
          <h2 className="project-detail-links-heading">Ready to explore?</h2>
          <p className="project-detail-links-sub">Check out the project live in action or browse the codebase.</p>
          
          <div className="project-detail-btns">
            {project.demoUrl && project.demoUrl !== '#' && (
              <a 
                href={project.demoUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-primary"
                onMouseEnter={handleHoverStart}
                onMouseLeave={handleHoverEnd}
                style={{
                  background: `linear-gradient(135deg, ${project.color}, #7C3AED)`,
                  boxShadow: `0 0 30px ${project.color}35`
                }}
              >
                Visit Live Site <span style={{ marginLeft: '4px' }}>→</span>
              </a>
            )}
            {project.githubUrl && project.githubUrl !== '#' && (
              <a 
                href={project.githubUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-secondary"
                onMouseEnter={handleHoverStart}
                onMouseLeave={handleHoverEnd}
              >
                View Source on GitHub <span style={{ marginLeft: '4px' }}>↗</span>
              </a>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProjectDetail;
