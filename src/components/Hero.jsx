export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content reveal">
            <div className="hero-label">
              <span className="accent-line-left"></span>
              PORTFOLIO 2026
            </div>
            
            <h1 className="hero-name">Dinraj K Dinesh</h1>
            <div className="hero-role-title">
              AI ENGINEER <span style={{color: 'var(--accent-coral)'}}>·</span> FULL-STACK SOFTWARE ENGINEER
            </div>
            
            <h2 className="hero-headline">
              I build intelligent software that solves real problems.
            </h2>
            
            <p className="hero-supporting">
              Full-Stack Software Engineer and MERN Stack Developer delivering production-grade software across enterprise e-commerce platforms, AI-powered SaaS applications, and Python automation systems.
            </p>
            
            <div className="hero-cta-group">
              <a href="#projects" className="btn btn-coral">
                View Projects
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
              <a href="#contact" className="btn btn-outline">
                Contact Me
              </a>
            </div>
            
            <div className="social-bar">
              <a href="https://github.com/dinraj910" target="_blank" rel="noopener noreferrer" className="social-link">
                GITHUB
              </a>
              <a href="https://linkedin.com/in/dinraj-k-dinesh-07956b254" target="_blank" rel="noopener noreferrer" className="social-link">
                LINKEDIN
              </a>
              <a href="https://dinrajkdinesh.vercel.app" target="_blank" rel="noopener noreferrer" className="social-link">
                WEBSITE
              </a>
            </div>
          </div>
          
          <div className="hero-visual reveal" style={{ transitionDelay: '0.2s' }}>
            <div className="hero-portrait-wrap">
              <div className="avatar-round-frame">
                <div className="avatar-inner">
                  <img src="/images/dinraj_myimage.jpg" alt="Dinraj K Dinesh" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div className="avatar-glow-ring"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
