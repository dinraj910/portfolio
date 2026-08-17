export default function TechStack() {
  const categories = [
    {
      title: 'Programming Languages',
      techs: [
        { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
        { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
        { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
        { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
        { name: 'C', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg' },
        { name: 'C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
        { name: 'PHP', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
        { name: 'SQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
        { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
        { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' }
      ],
    },
    {
      title: 'Frontend Development',
      techs: [
        { name: 'React.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
        { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
        { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
        { name: 'Redux', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg' },
        { name: 'Three.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/threejs/threejs-original.svg' },
        { name: 'React Native', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' }
      ],
    },
    {
      title: 'Backend Development',
      techs: [
        { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
        { name: 'Express.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
        { name: 'Flask', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg' },
        { name: 'FastAPI', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg' }
      ],
    },
    {
      title: 'AI & Machine Learning',
      techs: [
        { name: 'TensorFlow', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg' },
        { name: 'PyTorch', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg' },
        { name: 'Keras', icon: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/Keras_logo.svg' },
        { name: 'Scikit-learn', icon: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg' },
        { name: 'OpenCV', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg' },
        { name: 'Hugging Face', icon: 'https://huggingface.co/front/assets/huggingface_logo-noborder.svg' }
      ],
    },
    {
      title: 'Databases',
      techs: [
        { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
        { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
        { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
        { name: 'Oracle', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg' },
        { name: 'Supabase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg' }
      ],
    },
    {
      title: 'Cloud & DevOps',
      techs: [
        { name: 'AWS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
        { name: 'Azure', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg' },
        { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
        { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
        { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' }
      ],
    }
  ];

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
            {categories.map((category, idx) => (
              <div className="tech-category-card reveal" key={idx}>
                <h3 className="tech-category-title">
                  <span>//</span> {category.title}
                </h3>
                <div className="tech-items-flex">
                  {category.techs.map((tech, i) => (
                    <span className="tech-item-badge" key={i}>
                      <img src={tech.icon} alt={tech.name} style={{ width: '18px', height: '18px', display: 'block' }} loading="lazy" />
                      {tech.name}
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
