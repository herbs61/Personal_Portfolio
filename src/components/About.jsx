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
          About <span className="title-highlight">Me</span>
        </h2>
        
        <div className="about-content">
          <div className={`about-text ${isVisible ? 'visible' : ''}`}>
            <p className="about-intro">
              I'm a passionate developer who loves turning complex problems into simple, 
              beautiful, and intuitive solutions. With a keen eye for design and a love 
              for clean code, I bring ideas to life through technology.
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
              When I'm not coding, you can find me exploring new technologies, 
              contributing to open-source projects, or sharing knowledge with the 
              developer community. I believe in continuous learning and staying 
              updated with the latest trends in web development.
            </p>
          </div>

          <div className={`about-stats ${isVisible ? 'visible' : ''}`}>
            <div className="stat-card">
              <div className="stat-number" data-target="50">8</div>
              <div className="stat-label">Projects</div>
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

