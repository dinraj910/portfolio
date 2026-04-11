import { useState, useEffect } from 'react';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNav = (e, id) => {
        e.preventDefault();
        setMobileOpen(false);
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
            <div className="navbar-inner">
                <a href="#" className="navbar-logo">
                    DK<span className="accent">D</span>
                </a>

                <div className={`navbar-links ${mobileOpen ? 'open' : ''}`}>
                    <a href="#about" onClick={(e) => handleNav(e, 'about')}>About</a>
                    <a href="#tech-stack" onClick={(e) => handleNav(e, 'tech-stack')}>Tech Stack</a>
                    <a href="#projects" onClick={(e) => handleNav(e, 'projects')}>Projects</a>
                    <a href="#ai-lab" onClick={(e) => handleNav(e, 'ai-lab')}>Expertise</a>
                    <a href="#achievements" onClick={(e) => handleNav(e, 'achievements')}>Achievements</a>
                    <a
                        href="/DinrajkDineshResume_v5.pdf"
                        download="DinrajkDinesh_Resume.pdf"
                        className="navbar-resume"
                        id="navbar-resume-link"
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{display:'inline',verticalAlign:'middle',marginRight:'5px'}}>
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="7 10 12 15 17 10" />
                            <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                        Resume
                    </a>
                    <a href="#contact" onClick={(e) => handleNav(e, 'contact')} className="navbar-cta">Contact</a>
                </div>

                <button
                    className="mobile-toggle"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle navigation menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </nav>
    );
}
