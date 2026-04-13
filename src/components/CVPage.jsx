import './CVPage.css';

function CVPage() {
  const handleDownloadPdf = () => {
    window.print();
  };

  const technicalSkills = [
    'Languages & Frameworks: Python (Django, FastAPI), PHP (Laravel), C# (ASP.NET), JavaScript/TypeScript (React, Angular), HTML, CSS',
    'Frontend: React (Vite), Angular, Bootstrap',
    'Databases: MySQL, SQL Server',
    'Dev Tools: Git, GitHub, Docker, Cursor, REST API integration',
    'Other Skills: WordPress, video editing (Premiere Pro), graphic design (Canva/Photoshop), hardware/software troubleshooting',
    'Soft Skills: Teamwork, fast learning, creative thinking, self-motivation, problem solving'
  ];

  const professionalExperience = [
    {
      role: 'GitPlus Limited - Full-Stack Developer',
      meta: 'Accra, Ghana | July 2024 - Present',
      bullets: [
        'Developed and maintained payment-related systems and internal web platforms with Laravel.',
        'Built full-stack features covering backend logic, database operations, and responsive frontend pages.',
        'Collaborated on secure integration flows and routine bug fixing for production readiness.'
      ]
    },
    {
      role: 'Tollsoft - Software Development Intern',
      meta: 'Accra, Ghana | July 2023 - October 2023',
      bullets: [
        'Supported Angular and ASP.NET modules by implementing features and fixing defects.',
        'Assisted with testing and debugging workflows in a team environment.'
      ]
    },
    {
      role: 'Melvic Technologies - Intern Developer',
      meta: 'Accra, Ghana | February 2022 - March 2022',
      bullets: [
        'Supported client website development with WordPress.',
        'Designed marketing flyers and edited promotional media assets.'
      ]
    }
  ];

  const selectedProjects = [
    'Personal Portfolio (React + Vite + JavaScript) - Built and deployed a modern portfolio app; configured a fast local development setup and iterative UI refinement.',
    'Aluta Docker (Docker) - Created and maintained Docker-based project setup to standardize local development and improve reproducibility.',
    'GitPlus Mail (Laravel/Blade) - Implemented backend-driven web features for email-related workflows and dashboard interactions.',
    'Contact Management System (Laravel/PHP) - Developed CRUD-based contact modules with backend validation and organized project structure.',
    'Laravel Chat App (PHP/Laravel) - Built chat-oriented backend/frontend flows as part of real-time web app practice.',
    'Django Godu (Python/Django) - Built and refined Django components for web functionality and backend handling.',
    'FastAPI Beginner (Python/FastAPI) - Created API practice endpoints and explored lightweight Python service architecture.',
    'Payment ASP.NET (C# / ASP.NET + frontend integration) - Worked on payment-related integration patterns between backend services and web UI.'
  ];

  const additionalHighlights = [
    'Campus Ministry Web App (Django + HTML/CSS/JavaScript + Bootstrap): Streamlined announcements and member engagement workflows.',
    'NAGLS Membership Portal (Laravel): Built registration and admin approval pipeline.',
    'Student Registration System (Django + Angular): Implemented backend validation with responsive frontend experiences.'
  ];

  const education = [
    'BSc in Information Technology - Central University, Miotso - Dahwenya, Ghana | 2021 - 2024',
    'Certificate in Software Development (CSD) - Ghana-India Kofi Annan Centre of Excellence in ICT, Accra | Aug 2022 - Sep 2022',
    'English Intensive Course - Bauhaus University, Weimar, Germany | Aug 2024',
    'General Arts 2 - Akosombo International School, Ghana | 2018 - 2020'
  ];

  const additionalCompetencies = [
    'Practical use of Cursor for faster refactoring, debugging, and feature iteration.',
    'GitHub-based project tracking, version control, and continuous learning through public repositories.',
    'Strong interest in building useful tools that solve real-life problems.'
  ];

  return (
    <section className="cv-page" id="cv">
      <div className="cv-container">
        <div className="cv-actions no-print">
          <button type="button" className="cv-download-btn" onClick={handleDownloadPdf}>
            Download PDF
          </button>
        </div>
        <header className="cv-header">
          <h1>Herbert Nana Yaw Owusu</h1>
          <p className="cv-role-title">Full-Stack Software Developer</p>
          <p>
            Accra, Ghana | +233 257975980 / +233 503188400 | herbertowusu61@gmail.com
          </p>
          <p>
            GitHub: <a href="https://github.com/herbs61" target="_blank" rel="noreferrer">github.com/herbs61</a> | LinkedIn:{' '}
            <a href="https://linkedin.com/in/herbert-nana-yaw-owusu-620b44215" target="_blank" rel="noreferrer">
              linkedin.com/in/herbert-nana-yaw-owusu-620b44215
            </a>
          </p>
          <div className="cv-quick-tags">
            <span>2+ Years Experience</span>
            <span>Full-Stack Development</span>
            <span>Open to Opportunities</span>
          </div>
        </header>

        <div className="cv-section cv-section-summary">
          <h2>Professional Summary</h2>
          <p>
            Full-stack software developer with 2+ years of experience building web applications across Laravel,
            Django, ASP.NET, Angular, and React ecosystems. I use modern AI-assisted workflows (Cursor) together
            with Git/GitHub to ship features faster, improve code quality, and maintain clear project history.
            Strong in backend development, frontend integration, and practical problem-solving for real users.
          </p>
        </div>

        <div className="cv-grid-2">
          <div className="cv-section">
            <h2>Technical Skills</h2>
            <ul>
              {technicalSkills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>

          <div className="cv-section">
            <h2>Additional Competencies</h2>
            <ul>
              {additionalCompetencies.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="cv-section">
          <h2>Professional Experience</h2>
          {professionalExperience.map((experience) => (
            <div className="cv-role" key={experience.role}>
              <span className="cv-role-marker"></span>
              <h3>{experience.role}</h3>
              <p className="cv-meta">{experience.meta}</p>
              <ul>
                {experience.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="cv-grid-2">
          <div className="cv-section">
            <h2>Selected Projects</h2>
            <ul>
              {selectedProjects.map((project) => (
                <li key={project}>{project}</li>
              ))}
            </ul>
          </div>

          <div className="cv-section">
            <h2>Additional Project Highlights</h2>
            <ul>
              {additionalHighlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="cv-section">
          <h2>Education</h2>
          <ul>
            {education.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default CVPage;
