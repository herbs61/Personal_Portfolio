import { useEffect, useRef, useState } from 'react';
import './Projects.css';

function Projects() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const projects = [
    {
      title: 'Full-Stack Developer',
      description: 'GitPlus Limited, Accra, Ghana (July 2024 - Present). Designed and developed scalable payment systems and internal business applications using Laravel, including backend logic, database architecture, responsive interfaces, and secure payment workflows.',
      technologies: ['Laravel', 'MySQL', 'Payment Integrations', 'REST APIs'],
      image: '💼',
      link: '#',
      github: 'https://github.com/herbs61/Student-Registration'
    },
    {
      title: 'Software Development Intern',
      description: 'Tollsoft, Accra, Ghana (July 2023 - October 2023). Contributed to Angular and ASP.NET projects by implementing features, fixing bugs, and supporting testing and debugging in an agile environment.',
      technologies: ['Angular', 'ASP.NET', 'Testing', 'Debugging'],
      image: '🧩',
      link: '#',
      github: '#'
    },
    {
      title: 'Intern Developer',
      description: 'Melvic Technologies, Accra, Ghana (February 2022 - March 2022). Developed and maintained WordPress-based client websites and created multimedia and marketing assets.',
      technologies: ['WordPress', 'Canva', 'Photoshop', 'Adobe Premiere Pro'],
      image: '🛠️',
      link: '#',
      github: '#'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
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
    <section id="experience" className="projects" ref={sectionRef}>
      <div className="container">
        <h2 className={`section-title ${isVisible ? 'visible' : ''}`}>
          Professional <span className="title-highlight">Experience</span>
        </h2>
        <p className={`section-subtitle ${isVisible ? 'visible' : ''}`}>
          Practical experience delivering production-ready solutions across the web stack
        </p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className={`project-card ${isVisible ? 'visible' : ''}`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="project-icon">{project.image}</div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              
              <div className="project-technologies">
                {project.technologies.map((tech, techIndex) => (
                  <span key={techIndex} className="tech-badge">{tech}</span>
                ))}
              </div>

              <div className="project-links">
                <a 
                  href={project.link} 
                  className="project-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Project Link</span>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M4.167 15.833L15.833 4.167M15.833 4.167H6.667M15.833 4.167V13.333" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
                <a 
                  href={project.github} 
                  className="project-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>GitHub</span>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M7.5 17.5C3.75 18.75 3.75 15.625 2.5 15M12.5 17.5V14.375C12.5418 13.9629 12.4832 13.5479 12.3292 13.1638C12.1752 12.7797 11.9302 12.4375 11.6125 12.1687C14.375 11.8437 17.1875 10.7812 17.1875 6.5625C17.1873 5.60813 16.8445 4.68798 16.2188 3.96875C16.6406 3.07812 16.625 2.03125 16.2188 1.25C16.2188 1.25 15.3438 0.96875 13.4375 2.34375C11.8438 1.90625 10.1562 1.90625 8.5625 2.34375C6.65625 0.96875 5.78125 1.25 5.78125 1.25C5.375 2.03125 5.39062 3.07812 5.8125 3.96875C5.18677 4.68798 4.84398 5.60813 4.84375 6.5625C4.84375 10.7812 7.65625 11.8437 10.4187 12.1687C10.1031 12.4362 9.85978 12.7764 9.70654 13.1581C9.5533 13.5398 9.49467 13.9522 9.5375 14.3625V17.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;

