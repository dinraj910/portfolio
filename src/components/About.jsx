export default function About() {
    return (
        <section className="about" id="about">
            <div className="container">
                <div className="about-grid">
                    <div className="about-visual reveal">
                        <div className="about-image-frame">
                            <div className="about-avatar">

                                <img src="/images/dinraj_myimage.jpg" alt="Dinraj" className="about-avatar-img" />

                            </div>
                            <div className="about-orb about-orb-1" />
                            <div className="about-orb about-orb-2" />
                            <div className="about-orb about-orb-3" />
                        </div>
                        <div className="about-visual-facts">
                            <div className="about-fact">
                                <span className="about-fact-number">80+</span>
                                <span className="about-fact-label">Projects Built</span>
                            </div>
                            <div className="about-fact">
                                <span className="about-fact-number">40+</span>
                                <span className="about-fact-label">Deep Learning Systems</span>
                            </div>
                            <div className="about-fact">
                                <span className="about-fact-number">10+</span>
                                <span className="about-fact-label">Deployed Solutions</span>
                            </div>
                        </div>
                    </div>

                    <div className="about-content reveal">
                        <span className="section-label">About Me</span>
                        <h2 className="section-title">
                            Hi, I'm Dinraj —<br />
                            <span className="about-highlight">I build things that think.</span>
                        </h2>
                        <div className="about-paragraphs">
                            <p>
                                I'm an AI Engineer and Full-Stack Developer who loves turning complex ideas
                                into real, working systems. From training deep learning models to deploying
                                web apps people actually use — I enjoy every step of the journey.
                            </p>
                            <p>
                                My work spans computer vision, NLP, predictive analytics, and full-stack
                                development. I've built over 80 projects — from medical imaging classifiers
                                and wildlife monitoring systems to interactive space encyclopedias and
                                real-time emotion detectors.
                            </p>
                            <p>
                                What drives me isn't just the technology — it's the impact. Whether it's
                                helping doctors detect tumors faster, making roads safer with traffic AI,
                                or building tools that other developers can use — I'm always looking for
                                problems worth solving.
                            </p>
                        </div>

                        <div className="about-interests">
                            <div className="about-interest-tag">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v4"/><path d="M12 18v4"/><path d="m4.93 4.93 2.83 2.83"/><path d="m16.24 16.24 2.83 2.83"/><path d="M2 12h4"/><path d="M18 12h4"/><path d="m4.93 19.07 2.83-2.83"/><path d="m16.24 7.76 2.83-2.83"/></svg>
                                Deep Learning
                            </div>
                            <div className="about-interest-tag">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                                Real-World AI
                            </div>
                            <div className="about-interest-tag">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                                Clean Design
                            </div>
                            <div className="about-interest-tag">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/></svg>
                                Building Products
                            </div>
                            <div className="about-interest-tag">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
                                Continuous Learning
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
