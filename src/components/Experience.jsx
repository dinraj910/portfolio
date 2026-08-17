const experiences = [
  {
    role: "Software Engineer Intern – AI & Deep Tech",
    company: "Xapien Innovatus Private Limited",
    location: "Remote",
    date: "May 2026 – Present",
    technologies: ["PHP", "JavaScript", "React.js", "MySQL", "OpenSearch", "Git", "Magento 2", "WooCommerce"],
    responsibilities: [
      "Contributing to the development and cross-platform integration of an AI-powered Virtual Try-On (VTON) product across Magento 2, Fynd, and WooCommerce, building platform-specific plugins that extend core storefront functionality with computer-vision-driven sizing and fit features.",
      "Engineered merchant onboarding workflows, subscription management modules, and storefront customization layers using PHP, JavaScript, and React.js, reducing merchant setup time and enabling self-serve configuration for 3 distinct e-commerce platforms.",
      "Integrated REST APIs for product configuration, sizing intelligence, and real-time data synchronization between the VTON engine and platform catalogues, ensuring consistent inventory and variant data across all storefront touchpoints.",
      "Collaborated within an Agile development team across sprint planning, debugging, end-to-end testing, and technical documentation cycles, working with MySQL, OpenSearch, and Git-based enterprise version control workflows."
    ]
  },
  {
    role: "Python Developer Intern",
    company: "Spectrum Softtech Solutions Pvt. Ltd.",
    location: "Kochi, Kerala",
    date: "June 2025 – July 2025",
    technologies: ["Python", "REST APIs", "Automation Scripting", "Git"],
    responsibilities: [
      "Engineered 5 modular Python applications integrating REST APIs and automation scripting, reducing manual data processing time by 35% for internal workflows.",
      "Developed reusable utility modules and scripts that eliminated 4 hours of repetitive weekly processing tasks, directly improving team throughput in a professional IT park environment.",
      "Maintained Git-based version control across shared repositories with structured branching and commit conventions, cutting integration conflicts by 40% across a 4-developer team."
    ]
  },
  {
    role: "Full-Stack Developer Intern",
    company: "Tisser Technologies LLP",
    location: "Kottayam, Kerala",
    date: "June 2024 – July 2024",
    technologies: ["React.js", "Node.js", "Express.js", "Redux", "MERN Stack"],
    responsibilities: [
      "Built 12 responsive React.js UI components and developed RESTful backend endpoints using Node.js and Express.js, reducing average page load time by 28% on key application views.",
      "Integrated frontend-backend workflows with structured Redux state management, cutting cross-component data inconsistencies by 40% and improving application stability.",
      "Delivered 3 end-to-end features across the full MERN stack within sprint deadlines, applying component-based architecture patterns and participating in weekly code review cycles."
    ]
  }
];

export default function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Career Journey</span>
          <h2 className="section-title">Professional Experience</h2>
        </div>
        
        <div className="experience-list">
          {experiences.map((exp, idx) => (
            <div className="role-card reveal" key={idx}>
              <div className="role-header">
                <div>
                  <h3 className="role-title">{exp.role}</h3>
                  <div className="role-company">{exp.company} — {exp.location}</div>
                </div>
                <div className="role-date">{exp.date}</div>
              </div>
              
              <ul className="journey-timeline">
                {exp.responsibilities.map((resp, i) => (
                  <li className="timeline-node" key={i}>
                    <p className="node-desc">{resp}</p>
                  </li>
                ))}
              </ul>

              <div className="tech-grid-chips">
                {exp.technologies.map((tech, i) => (
                  <span className="tech-item-badge" style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem' }} key={i}>{tech}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
