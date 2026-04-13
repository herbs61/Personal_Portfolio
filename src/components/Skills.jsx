import { useEffect, useRef, useState } from 'react';
import './Skills.css';

function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const skillCategories = [
    {
      title: 'Programming & Frameworks',
      skills: [
        { name: 'Python (Django, FastAPI)', level: 90 },
        { name: 'PHP (Laravel)', level: 88 },
        { name: 'C# (ASP.NET)', level: 82 },
        { name: 'JavaScript / TypeScript', level: 85 },
        { name: 'React / Angular', level: 84 },
      ]
    },
    {
      title: 'Frontend & Databases',
      skills: [
        { name: 'React (Vite)', level: 85 },
        { name: 'Angular', level: 85 },
        { name: 'HTML / CSS / Bootstrap', level: 90 },
        { name: 'MySQL', level: 82 },
        { name: 'SQL Server', level: 75 },
      ]
    },
    {
      title: 'Tools & Others',
      skills: [
        { name: 'Git / GitHub', level: 90 },
        { name: 'Docker', level: 75 },
        { name: 'REST APIs', level: 88 },
        { name: 'WordPress', level: 80 },
        { name: 'IT Support & Troubleshooting', level: 84 },
      ]
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            // Animate skill bars
            const skillBars = entry.target.querySelectorAll('.skill-bar-fill');
            skillBars.forEach((bar) => {
              const width = bar.getAttribute('data-width');
              setTimeout(() => {
                bar.style.width = width + '%';
              }, 100);
            });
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
    <section id="skills" className="skills" ref={sectionRef}>
      <div className="container">
        <h2 className={`section-title ${isVisible ? 'visible' : ''}`}>
          Technical <span className="title-highlight">Skills</span>
        </h2>

        <div className="skills-grid">
          {skillCategories.map((category, categoryIndex) => (
            <div 
              key={categoryIndex} 
              className={`skill-category ${isVisible ? 'visible' : ''}`}
              style={{ transitionDelay: `${categoryIndex * 0.2}s` }}
            >
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-bar-fill"
                        data-width={skill.level}
                        style={{ width: '0%' }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={`tech-tags ${isVisible ? 'visible' : ''}`}>
          <h3 className="tags-title">Core Technologies</h3>
          <div className="tags-container">
            {['React', 'C#', 'TypeScript', 'Python', 'MySql', 'PostgreSQL', 
              'Laravel', 'Django', 'FastAPI', 'ASP.NET', 'Angular', 'Bootstrap',
              'MySQL', 'SQL Server', 'Docker', 'GitHub', 'REST API', 'Cursor',
              'WordPress', 'Canva', 'Photoshop', 'Adobe Premiere Pro'].map((tech, index) => (
              <span key={index} className="tech-tag">{tech}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;

