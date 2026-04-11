export default function Education() {
    const education = [
        {
            degree: 'Master of Computer Applications (MCA)',
            school: 'Saintgits College of Engineering, Kottayam, Kerala',
            university: 'APJ Abdul Kalam Technological University',
            period: 'Sept 2022 – Sept 2027',
            status: 'Integrated 5-Year Program',
            highlights: [
                'Specialization in Artificial Intelligence & Machine Learning',
                'Built 80+ projects spanning AI, Deep Learning, and Full-Stack Development',
                'Self-driven research in Computer Vision, NLP, and Healthcare AI',
            ],
        },
    ];

    return (
        <section className="education" id="education">
            <div className="container">
                <div className="education-header reveal">
                    <span className="section-label">Education</span>
                    <h2 className="section-title">Academic Background</h2>
                    <p className="section-subtitle">
                        Building a strong foundation in computer science while pursuing deep expertise in AI engineering.
                    </p>
                </div>

                <div className="education-cards">
                    {education.map((edu, i) => (
                        <div className="education-card reveal" key={i}>
                            <div className="education-card-left">
                                <div className="education-icon">
                                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                                        <path d="M6 12v5c0 1.657 2.686 3 6 3s6-1.343 6-3v-5" />
                                    </svg>
                                </div>
                                <div className="education-period">
                                    <span className="education-years">{edu.period}</span>
                                    {edu.status && (
                                        <span className="education-status">{edu.status}</span>
                                    )}
                                </div>
                            </div>

                            <div className="education-card-right">
                                <h3 className="education-degree">{edu.degree}</h3>
                                <p className="education-school">{edu.school}</p>
                                {edu.university && (
                                    <p className="education-university">{edu.university}</p>
                                )}
                                <ul className="education-highlights">
                                    {edu.highlights.map((h, j) => (
                                        <li key={j}>{h}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
