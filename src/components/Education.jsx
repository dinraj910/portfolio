export default function Education() {
  return (
    <section className="experience-section" id="education" style={{ paddingTop: '4rem' }}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Academic Background</span>
          <h2 className="section-title">Education</h2>
        </div>
        
        <div className="experience-list">
          <div className="role-card reveal">
            <div className="role-header">
              <div>
                <h3 className="role-title">Integrated Master of Computer Applications (MCA)</h3>
                <div className="role-company">Saintgits College of Engineering, Kottayam</div>
                <div style={{ marginTop: '0.5rem', fontFamily: 'var(--font-heading)', color: 'var(--text-white)' }}>
                  APJ Abdul Kalam Technological University
                </div>
              </div>
              <div className="role-date">Sept. 2022 – Sept. 2027</div>
            </div>
            
            <ul className="journey-timeline" style={{ marginTop: '1.5rem' }}>
              <li className="timeline-node">
                <p className="node-stage">CGPA: 9.10</p>
                <p className="node-desc">Focusing on Full-Stack Development, Machine Learning, Data Structures, and System Architecture.</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
