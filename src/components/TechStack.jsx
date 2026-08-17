const techCategories = [
  {
    title: "Programming Languages",
    skills: ["JavaScript", "TypeScript", "Python", "Java", "C", "C++", "SQL", "PHP", "HTML5", "CSS3"]
  },
  {
    title: "Frontend Development",
    skills: ["React.js", "Next.js", "Electron Js", "Three.js", "Tailwind CSS", "Redux", "React Native", "Socket.io"]
  },
  {
    title: "Backend Development",
    skills: ["Node.js", "Express.js", "PHP", "REST API Development", "Flask", "FastAPI", "WebSocket", "JWT Authentication"]
  },
  {
    title: "AI & Machine Learning",
    skills: ["TensorFlow", "PyTorch", "Keras", "Scikit-learn", "OpenCV", "Hugging Face", "YOLOv8"]
  },
  {
    title: "Databases",
    skills: ["MongoDB", "MySQL", "PostgreSQL", "Oracle Database", "Supabase"]
  },
  {
    title: "Cloud & DevOps",
    skills: ["AWS", "Azure", "Docker", "Git", "GitHub", "CI/CD", "Vercel", "Render"]
  }
];

export default function TechStack() {
  return (
    <>
      <div className="marquee-section">
        <div className="marquee-track">
          <div className="tech-pill">
            Python
            <div className="tech-pill-tooltip"><span>Expertise</span><strong>AI, Backend, Scripting</strong></div>
          </div>
          <div className="tech-pill">
            React.js
            <div className="tech-pill-tooltip"><span>Expertise</span><strong>Frontend, Single Page Apps</strong></div>
          </div>
          <div className="tech-pill">
            Node.js
            <div className="tech-pill-tooltip"><span>Expertise</span><strong>Backend, APIs, Real-time</strong></div>
          </div>
          <div className="tech-pill">
            PyTorch
            <div className="tech-pill-tooltip"><span>Expertise</span><strong>Deep Learning, Computer Vision</strong></div>
          </div>
          <div className="tech-pill">
            TensorFlow
            <div className="tech-pill-tooltip"><span>Expertise</span><strong>Neural Networks, NLP</strong></div>
          </div>
          <div className="tech-pill">
            Docker
            <div className="tech-pill-tooltip"><span>Expertise</span><strong>Containerization, Deployment</strong></div>
          </div>
          <div className="tech-pill">
            Next.js
            <div className="tech-pill-tooltip"><span>Expertise</span><strong>Full-stack React Framework</strong></div>
          </div>
          {/* duplicate for continuous marquee */}
          <div className="tech-pill">
            Python
            <div className="tech-pill-tooltip"><span>Expertise</span><strong>AI, Backend, Scripting</strong></div>
          </div>
          <div className="tech-pill">
            React.js
            <div className="tech-pill-tooltip"><span>Expertise</span><strong>Frontend, Single Page Apps</strong></div>
          </div>
          <div className="tech-pill">
            Node.js
            <div className="tech-pill-tooltip"><span>Expertise</span><strong>Backend, APIs, Real-time</strong></div>
          </div>
          <div className="tech-pill">
            PyTorch
            <div className="tech-pill-tooltip"><span>Expertise</span><strong>Deep Learning, Computer Vision</strong></div>
          </div>
        </div>
      </div>

      <section className="tech-stack-section" id="tech-stack">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-eyebrow">Technical Arsenal</span>
            <h2 className="section-title">Tools & Technologies</h2>
          </div>
          
          <div className="tech-stack-grid">
            {techCategories.map((category, idx) => (
              <div className="tech-category-card reveal" key={idx}>
                <h3 className="tech-category-title">
                  <span>//</span> {category.title}
                </h3>
                <div className="tech-items-flex">
                  {category.skills.map((skill, i) => (
                    <span className="tech-item-badge" key={i}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
