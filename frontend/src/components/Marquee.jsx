import React from 'react';

const Marquee = () => {
  return (
    <div className="marquee-section">
      <div className="marquee-track" id="marquee-track">
        <div className="marquee-item"><span className="marquee-dot"></span>MERN Stack</div>
        <div className="marquee-item"><span class="marquee-dot"></span>Python Developer</div>
        <div className="marquee-item"><span class="marquee-dot"></span>Power BI & Tableau</div>
        <div className="marquee-item"><span class="marquee-dot"></span>Full Stack Engineer</div>
        <div className="marquee-item"><span class="marquee-dot"></span>React & Node.js</div>
        <div className="marquee-item"><span class="marquee-dot"></span>UI/UX Enthusiast</div>
        <div className="marquee-item"><span class="marquee-dot"></span>AWS Cloud</div>
        <div className="marquee-item"><span class="marquee-dot"></span>Data Visualization</div>
        {/* Duplicate for seamless loop */}
        <div className="marquee-item"><span class="marquee-dot"></span>MERN Stack</div>
        <div className="marquee-item"><span class="marquee-dot"></span>Python Developer</div>
        <div className="marquee-item"><span class="marquee-dot"></span>Power BI & Tableau</div>
        <div className="marquee-item"><span class="marquee-dot"></span>Full Stack Engineer</div>
        <div className="marquee-item"><span class="marquee-dot"></span>React & Node.js</div>
        <div className="marquee-item"><span class="marquee-dot"></span>UI/UX Enthusiast</div>
        <div className="marquee-item"><span class="marquee-dot"></span>AWS Cloud</div>
        <div className="marquee-item"><span class="marquee-dot"></span>Data Visualization</div>
      </div>
    </div>
  );
};

export default Marquee;
