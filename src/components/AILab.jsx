export default function AILab() {
    const domains = [
        {
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                </svg>
            ),
            title: 'Computer Vision',
            desc: 'YOLO object detection, image classification, anomaly detection, medical imaging',
        },
        {
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    <path d="M8 10h.01" />
                    <path d="M12 10h.01" />
                    <path d="M16 10h.01" />
                </svg>
            ),
            title: 'NLP & Text Intelligence',
            desc: 'Sentiment analysis, spam detection, fake news classification, LSTM & Bi-LSTM',
        },
        {
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v4" />
                    <path d="M12 18v4" />
                    <path d="m4.93 4.93 2.83 2.83" />
                    <path d="m16.24 16.24 2.83 2.83" />
                    <path d="M2 12h4" />
                    <path d="M18 12h4" />
                    <path d="m4.93 19.07 2.83-2.83" />
                    <path d="m16.24 7.76 2.83-2.83" />
                </svg>
            ),
            title: 'Deep Learning',
            desc: 'CNN, ResNet, Autoencoders, GANs, Transfer Learning, sequence modeling',
        },
        {
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
            ),
            title: 'Web Development',
            desc: 'Full-stack MERN apps, React, Node.js, Flask, FastAPI, REST APIs',
        },
        {
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
                    <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
                    <line x1="6" y1="6" x2="6.01" y2="6" />
                    <line x1="6" y1="18" x2="6.01" y2="18" />
                </svg>
            ),
            title: 'System Design',
            desc: 'Scalable architectures, microservices, database design, API design patterns',
        },
        {
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 3v18h18" />
                    <path d="m19 9-5 5-4-4-3 3" />
                </svg>
            ),
            title: 'Predictive Analytics',
            desc: 'Time series forecasting, LSTM predictions, financial & weather analytics',
        },
        {
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                    <line x1="12" y1="18" x2="12.01" y2="18" />
                </svg>
            ),
            title: 'Mobile & Cross-Platform',
            desc: 'React Native apps, responsive interfaces, cross-platform experiences',
        },
        {
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
            ),
            title: 'Real-Time AI Systems',
            desc: 'Live inference pipelines, real-time detection, edge deployment, streaming',
        },
        {
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M11 2a2 2 0 0 0-2 2v5H4a2 2 0 0 0-2 2v2c0 1.1.9 2 2 2h5v5c0 1.1.9 2 2 2h2a2 2 0 0 0 2-2v-5h5a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-5V4a2 2 0 0 0-2-2h-2z" />
                </svg>
            ),
            title: 'Healthcare AI',
            desc: 'Brain tumor MRI analysis, skin lesion classification, medical imaging systems',
        },
        {
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                </svg>
            ),
            title: 'Safety & Industrial AI',
            desc: 'Traffic monitoring, defect inspection, wildlife monitoring, loss prevention',
        },
        {
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                    <path d="M18.375 2.625a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4Z" />
                </svg>
            ),
            title: 'MLOps & Deployment',
            desc: 'Docker, Kubernetes, CI/CD pipelines, model serving, production deployment',
        },
        {
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                </svg>
            ),
            title: 'UI/UX Engineering',
            desc: 'Modern web design, interactive interfaces, responsive layouts, Figma to code',
        },
    ];

    const stats = [
        { number: '80+', label: 'AI Projects Built' },
        { number: '40+', label: 'Deep Learning Systems' },
        { number: '10+', label: 'Real-Time AI Deployments' },
        { number: '20+', label: 'Web Projects' },
    ];

    return (
        <section className="ai-lab" id="ai-lab">
            <div className="container">
                <div className="ai-lab-header reveal">
                    <span className="section-label">AI Systems Lab</span>
                    <h2 className="section-title">Domains of Expertise</h2>
                    <p className="section-subtitle">
                        The areas I specialize in — from building AI models to designing scalable systems and beautiful interfaces.
                    </p>
                </div>

                <div className="ai-lab-grid">
                    {domains.map((d, i) => (
                        <div className="lab-card reveal" key={i}>
                            <div className="lab-card-icon">{d.icon}</div>
                            <h3 className="lab-card-title">{d.title}</h3>
                            <p className="lab-card-desc">{d.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="stats-row">
                    {stats.map((s, i) => (
                        <div className="stat-card reveal" key={i}>
                            <div className="stat-number">{s.number}</div>
                            <div className="stat-label">{s.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
