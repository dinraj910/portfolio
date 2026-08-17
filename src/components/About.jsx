export default function About() {
  return (
    <section className="intro-section" id="about" style={{ paddingBottom: '6rem' }}>
      <div className="container">
        <div className="editorial-statement-grid">
          <div className="editorial-statement reveal">
            <h2 className="editorial-big-text">
              I specialize in bridging the gap between state-of-the-art AI research and scalable production systems.
            </h2>
            
            <a href="/DinrajKDinesh_Resume_v6.pdf" download="DinrajKDinesh_Resume_v6.pdf" className="btn btn-coral" style={{ marginTop: '3rem' }}>
              Download Resume
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '8px' }}>
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            </a>
          </div>
          
          <div className="editorial-body-wrap reveal" style={{ transitionDelay: '0.15s' }}>
            <p className="editorial-body">
              My engineering approach is rooted in delivering measurable impact. I don't just train models in isolation; I build full-stack architectures, design intuitive APIs, and deploy containerized solutions that integrate seamlessly into real-world workflows.
            </p>
            <p className="editorial-body">
              With experience across enterprise e-commerce platforms, multi-tenant SaaS products, and deep-tech computer vision pipelines, I build software that is robust, performant, and intelligent by design.
            </p>
            
            <div className="credible-stats-grid">
              <div className="stat-box">
                <div className="stat-num">80<span>+</span></div>
                <div className="stat-lbl">GitHub Projects</div>
              </div>
              <div className="stat-box">
                <div className="stat-num">5<span>+</span></div>
                <div className="stat-lbl">Live Deployments</div>
              </div>
              <div className="stat-box">
                <div className="stat-num">3</div>
                <div className="stat-lbl">Industry Internships</div>
              </div>
            </div>
          </div>
        </div>

        {/* Notable Achievements Section */}
        <div className="achievements-container reveal" style={{ marginTop: '8rem', paddingTop: '4rem', borderTop: '1px solid var(--border-subtle)' }}>
          <div className="section-header">
            <span className="section-eyebrow">Highlights</span>
            <h2 className="section-title">Notable Achievements</h2>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem', marginTop: '3rem' }}>
            <div className="achievement-card" style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--accent-coral)', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>80+ GitHub Projects</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>Actively maintained open-source portfolio of full-stack, AI-integrated, and systems projects across JavaScript, Python, and C++.</p>
            </div>
            
            <div className="achievement-card" style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--accent-coral)', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>3 Industry Internships Completed</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>Delivered production-level software at an AI and Deep Tech company (2026), a Kochi IT park (2025), and a Kottayam tech firm (2024) across 3 consecutive years.</p>
            </div>
            
            <div className="achievement-card" style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--accent-coral)', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>5+ Live Production Deployments</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>VitaCraft AI, Astrosphere, MediTrack, Road Damage AI, and Structural Damage Assessor are publicly accessible, live applications.</p>
            </div>
            
            <div className="achievement-card" style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--accent-coral)', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>5+ Industry Certifications</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>Credentialed by Oracle, IBM (x2), and Infosys in cloud infrastructure, containerization, and data science.</p>
            </div>
            
            <div className="achievement-card" style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--accent-coral)', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>Multi-Stack Project Portfolio</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>Independently shipped full-stack MERN applications, REST API backends, SaaS platforms, and AI-powered web tools from design to deployment.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
