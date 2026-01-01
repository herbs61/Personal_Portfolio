import { useEffect, useRef, useState } from 'react';
import './Projects.css';

function Projects() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const projects = [
    {
      title: 'Student Registration System',
      description: 'A full-stack student registration system, a solution with a CRUD system which creates ,reads ,updates and deletes a student, user authentication, and admin dashboard.',
      technologies: ['Angular', 'Django', 'Mysqlite','Typescript'],
      image: '📚',
      link: '#',
      github: 'https://github.com/herbs61/Student-Registration'
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates and team collaboration features.',
      technologies: ['React', 'TypeScript', 'Firebase', 'Material-UI'],
      image: '📋',
      link: '#',
      github: '#'
    },
    {
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for social media metrics with data visualization and reporting tools.',
      technologies: ['Vue.js', 'Python', 'PostgreSQL', 'Chart.js'],
      image: '📊',
      link: '#',
      github: '#'
    },
    {
      title: 'Weather Forecast App',
      description: 'Beautiful weather application with location-based forecasts and interactive maps.',
      technologies: ['React', 'OpenWeather API', 'CSS3', 'Geolocation'],
      image: '🌤️',
      link: '#',
      github: '#'
    },
    {
      title: 'Blog Platform',
      description: 'Modern blogging platform with markdown support, syntax highlighting, and SEO optimization.',
      technologies: ['Next.js', 'MDX', 'Tailwind CSS', 'Vercel'],
      image: '✍️',
      link: '#',
      github: '#'
    },
    {
      title: 'Fitness Tracker',
      description: 'Comprehensive fitness tracking app with workout plans, progress tracking, and nutrition logging.',
      technologies: ['React Native', 'Node.js', 'MongoDB', 'GraphQL'],
      image: '💪',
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
    <section id="projects" className="projects" ref={sectionRef}>
      <div className="container">
        <h2 className={`section-title ${isVisible ? 'visible' : ''}`}>
          Featured <span className="title-highlight">Projects</span>
        </h2>
        <p className={`section-subtitle ${isVisible ? 'visible' : ''}`}>
          A collection of projects I've worked on, showcasing my skills and creativity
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
                  <span>Live Demo</span>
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

