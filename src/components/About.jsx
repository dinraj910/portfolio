export default function About() {
  return (
    <section className="intro-section" id="about">
      <div className="container">
        <div className="editorial-statement-grid">
          <div className="editorial-statement reveal">
            <h2 className="editorial-big-text">
              I specialize in bridging the gap between state-of-the-art AI research and scalable production systems.
            </h2>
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
      </div>
    </section>
  );
}
