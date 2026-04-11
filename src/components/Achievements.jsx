export default function Achievements() {
    const achievements = [
        {
            icon: (
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
                </svg>
            ),
            title: 'Built 70+ ML & AI Systems',
            desc: 'End-to-end machine learning solutions spanning computer vision, NLP, and predictive analytics.',
        },
        {
            icon: (
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2a4 4 0 0 0-4 4v2H6a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2v4a4 4 0 0 0 8 0v-4h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-2V6a4 4 0 0 0-4-4z" />
                    <circle cx="12" cy="10" r="2" />
                    <path d="M12 12v6" />
                </svg>
            ),
            title: 'Production Deep Learning Architectures',
            desc: 'Designed and deployed CNN, LSTM, YOLO, and Autoencoder-based networks for real-world use cases.',
        },
        {
            icon: (
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
            ),
            title: 'Real-Time AI Web Applications',
            desc: 'Deployed live inference systems with Flask, React, and TensorFlow Serving for instant predictions.',
        },
        {
            icon: (
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M11 2a2 2 0 0 0-2 2v5H4a2 2 0 0 0-2 2v2c0 1.1.9 2 2 2h5v5c0 1.1.9 2 2 2h2a2 2 0 0 0 2-2v-5h5a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-5V4a2 2 0 0 0-2-2h-2z" />
                </svg>
            ),
            title: 'Healthcare AI Systems',
            desc: 'Built medical imaging classifiers for Brain Tumor MRI analysis with multi-class classification.',
        },
        {
            icon: (
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                    <path d="M17 18h1" />
                    <path d="M12 18h1" />
                    <path d="M7 18h1" />
                </svg>
            ),
            title: 'Industrial AI Solutions',
            desc: 'Anomaly detection and defect inspection systems with explainable heatmap outputs.',
        },
        {
            icon: (
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                    <path d="m7 8 3 3 2-2 5 5" />
                    <polyline points="17 9 17 14 12 14" />
                </svg>
            ),
            title: 'Full-Stack AI Deployment',
            desc: 'Complete system development from data pipeline, model training, to production web deployment.',
        },
    ];

    return (
        <section className="achievements" id="achievements">
            <div className="container">
                <div className="achievements-header reveal">
                    <span className="section-label">Track Record</span>
                    <h2 className="section-title">Achievements & Expertise</h2>
                    <p className="section-subtitle">
                        A proven record of building, deploying, and scaling intelligent systems.
                    </p>
                </div>

                <div className="achievements-grid">
                    {achievements.map((a, i) => (
                        <div className="achievement-card reveal" key={i}>
                            <div className="achievement-icon">{a.icon}</div>
                            <h3 className="achievement-title">{a.title}</h3>
                            <p className="achievement-desc">{a.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
