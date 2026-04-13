import { useEffect, useState } from 'react';
import './Hero.css';

function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>
      
      <div className={`hero-content ${isVisible ? 'visible' : ''}`}>
        <div className="hero-text">
          <div className="hero-status">
            <span className="status-dot"></span>
            Available for opportunities
          </div>
          <h1 className="hero-name">
            <span className="name-highlight">
              Full Stack Developer crafting fast, elegant, and scalable products.
            </span>
          </h1>
          <p className="hero-description">
            Results-driven Full-Stack Software Developer with over 2 years of experience
            building scalable web applications using Laravel, Django, ASP.NET, React, and Angular.
          </p>
          <div className="hero-buttons">
            <a className="btn btn-primary" href="#/cv">
              View CV
            </a>
            <button 
              className="btn btn-secondary"
              onClick={() => scrollToSection('contact')}
            >
              Get In Touch
            </button>
          </div>
          <div className="hero-tags">
            <span>Fast delivery</span>
            <span>Clean architecture</span>
            <span>User-focused</span>
          </div>
          <div className="hero-metrics">
            <div className="metric-card">
              <strong>2+</strong>
              <small>Years Experience</small>
            </div>
            <div className="metric-card">
              <strong>8+</strong>
              <small>Projects</small>
            </div>
            <div className="metric-card">
              <strong>100%</strong>
              <small>Commitment</small>
            </div>
          </div>
        </div>
        
        <div className="hero-image">
          <div className="code-card">
            <div className="code-card-head">
              <div className="code-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <div className="code-file">developer.tsx</div>
            </div>
            <div className="code-lines">
              <p><span className="line-key">const</span> developer = {'{'}</p>
              <p>  name: <span className="line-value">'Herbert Nana Yaw Owusu'</span>,</p>
              <p>  role: <span className="line-value">'Full Stack Developer'</span>,</p>
              <p>  stack: <span className="line-value">['React', 'Laravel', 'Django', 'ASP.NET']</span>,</p>
              <p>  mindset: <span className="line-value">'Build clean. Ship fast.'</span></p>
              <p>{'}'}</p>
            </div>
            <div className="code-panels">
              <div className="panel panel-cyan">
                <h4>Backend Systems</h4>
                <p>APIs, auth, databases</p>
              </div>
              <div className="panel panel-fuchsia">
                <h4>Modern Frontend</h4>
                <p>Responsive interfaces</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <div className="arrow">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </section>
  );
}

export default Hero;

