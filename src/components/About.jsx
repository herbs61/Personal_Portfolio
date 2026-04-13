import { useEffect, useRef, useState } from 'react';
import './About.css';

function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section id="about" className="about" ref={sectionRef}>
      <div className="container">
        <h2 className={`section-title ${isVisible ? 'visible' : ''}`}>
          Professional <span className="title-highlight">Summary</span>
        </h2>
        
        <div className="about-content">
          <div className={`about-text ${isVisible ? 'visible' : ''}`}>
            <p className="about-intro">
              Results-driven Full-Stack Software Developer with over 2 years of
              experience designing and building scalable web applications using
              Laravel, Django, ASP.NET, React, and Angular.
            </p>
            
            <div className="about-details">
              <div className="detail-item">
                <span className="detail-label">Location:</span>
                <span className="detail-value">Greater Accra, Ghana</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Email:</span>
                <span className="detail-value">herbertowusu61@gmail.com</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Available:</span>
                <span className="detail-value">Open to opportunities</span>
              </div>
            </div>

            <p className="about-description">
              Adept at delivering efficient backend systems, seamless frontend
              experiences, and API integrations. Passionate about solving real-world
              problems, improving system performance, and leveraging AI-assisted
              development tools to accelerate delivery while maintaining high-quality code.
            </p>
          </div>

          <div className={`about-stats ${isVisible ? 'visible' : ''}`}>
            <div className="stat-card">
              <div className="stat-number" data-target="50">8</div>
              <div className="stat-label">Key Projects</div>
            </div>
            <div className="stat-card">
              <div className="stat-number" data-target="5">2</div>
              <div className="stat-label">Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

