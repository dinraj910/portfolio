const projects = [
  {
    number: "01",
    title: "VitaCraft AI",
    category: "Full-Stack SaaS | AI Integration",
    description: "Production-grade multi-tenant SaaS web application leveraging cloud-hosted LLM APIs to generate professional resumes, cover letters, and career documents, supporting 50 concurrent user sessions. Implemented multi-tenancy with role-based access control and subscription tier logic using Node.js and Express.js, enabling fully isolated user workspaces.",
    technologies: ["React.js", "Node.js", "Express.js", "LLM APIs", "Supabase", "PostgreSQL"],
    image: "/images/vitacraft.png",
    githubLink: "https://github.com/dinraj910/vitacraft-ai-saas-platform",
    liveLink: "https://vitacraft-ai.vercel.app/"
  },
  {
    number: "02",
    title: "MediTrack – Health and Medicine Tracker",
    category: "Full-Stack MERN | Healthcare App",
    description: "Full-stack MERN health and medicine tracking web application enabling users to log medications, monitor health metrics, and manage appointment schedules with a responsive React.js dashboard. Developed RESTful API endpoints in Node.js and Express.js with MongoDB for persistent user health data storage.",
    technologies: ["React.js", "Node.js", "MongoDB", "Express.js"],
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=800&q=80",
    githubLink: "https://github.com/dinraj910/Health-Tracker-App",
    liveLink: "https://meditrack-ecru.vercel.app/"
  },
  {
    number: "03",
    title: "Road Damage AI",
    category: "Computer Vision | Production AI",
    description: "Designed and deployed a 3-model YOLOv8 ensemble pipeline with Cross-Model Non-Maximum Suppression and consensus scoring for high-precision road damage detection. Built a full-stack Flask web application with a server-side rendered image upload dashboard and a live camera detection mode.",
    technologies: ["YOLOv8 Ensemble", "Python", "Flask", "OpenCV", "JavaScript", "Docker"],
    image: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=800&q=80",
    githubLink: "https://github.com/dinraj910/pothole-intelligence-system",
    liveLink: "https://huggingface.co/spaces/dinraj/road-damage-ai"
  },
  {
    number: "04",
    title: "Astrosphere",
    category: "Web Application",
    description: "Full-stack MERN space encyclopedia integrating 3 NASA public APIs to surface real-time astronomical data, planetary profiles, and space media for 120 active users. Designed a performance-optimized, interactive UI using Three.js and React.js that reduced bounce rate by 30%.",
    technologies: ["React.js", "Node.js", "MongoDB", "Express.js"],
    image: "/images/astrosphere.png",
    githubLink: "https://github.com/dinraj910/Astrosphere",
    liveLink: "https://astrosphere.onrender.com"
  },
  {
    number: "05",
    title: "Structural Damage Severity Assessment",
    category: "Deep Learning & Inspection",
    description: "Developed and deployed a CNN-based Flask web application for automated visual severity classification of structural damage in building photographs, achieving 88% accuracy and processing 1,200 images per batch. Designed REST API endpoints for image upload and inference.",
    technologies: ["CNN", "TensorFlow", "Python", "Flask", "OpenCV"],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
    githubLink: "https://github.com/dinraj910/Structural-Damage-Severity-Assessment-CNN",
    liveLink: ""
  },
  {
    number: "06",
    title: "HateGuard AI",
    category: "NLP | Deep Learning",
    description: "Built an end-to-end NLP hate speech detection system using BiLSTM and GRU neural networks, achieving 91% classification accuracy on a 12,500-sample test set. Deployed as a full-stack Flask web application with a REST API inference endpoint serving real-time text classification predictions.",
    technologies: ["BiLSTM", "GRU", "TensorFlow", "Python", "Flask"],
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80",
    githubLink: "https://github.com/dinraj910",
    liveLink: ""
  },
  {
    number: "07",
    title: "AI Face Emotion Detection",
    category: "Computer Vision | Emotion AI",
    description: "Trained a deep CNN on the FER2013 dataset (35,887 labeled images) for 7-class real-time emotion recognition, achieving 67% test accuracy on par with published benchmarks. Integrated a live OpenCV webcam inference pipeline delivering real-time emotion overlays at 25 FPS.",
    technologies: ["CNN", "TensorFlow", "OpenCV", "FER2013"],
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    githubLink: "https://github.com/dinraj910/AI-Real-time-Face-Emotion-Detection",
    liveLink: ""
  }
];

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Flagship Work</span>
          <h2 className="section-title">Production-Grade Projects</h2>
        </div>
        
        <div className="projects-stack">
          {projects.map((project, idx) => (
            <div className={`project-editorial-card reveal ${idx % 2 !== 0 ? 'reverse' : ''}`} key={project.number}>
              <div className="project-editorial-content" style={{ order: idx % 2 !== 0 ? 2 : 1 }}>
                <div className="project-meta-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-category-tag">{project.category}</span>
                </div>
                
                <h3 className="project-title">{project.title}</h3>
                
                <div className="project-tech-stack">
                  {project.technologies.map((tech, i) => (
                    <span className="tech-logo-badge" key={i}>
                      {tech}
                    </span>
                  ))}
                </div>
                
                <p className="project-summary">
                  {project.description}
                </p>
                
                <div className="project-btn-group">
                  {project.liveLink && (
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="btn btn-coral">
                      Live App ↗
                    </a>
                  )}
                  {project.githubLink && (
                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                      GitHub
                    </a>
                  )}
                </div>
              </div>
              
              <div className="project-visual-frame" style={{ order: idx % 2 !== 0 ? 1 : 2 }}>
                <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
