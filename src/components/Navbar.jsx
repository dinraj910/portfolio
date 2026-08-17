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

  const toggleTheme = () => {
    const htmlEl = document.documentElement;
    const currentTheme = htmlEl.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', newTheme);
  };

  return (
    <>
      <header className={`header ${scrolled ? 'scrolled' : ''}`} id="header">
        <div className="container nav-wrapper">
          <a href="#" className="brand-logo">DK<span className="dot"></span></a>
          
          <div className="nav-controls">
            <ul className="nav-menu">
              <li><a href="#about" onClick={(e) => handleNav(e, 'about')} className="nav-link">About</a></li>
              <li><a href="#experience" onClick={(e) => handleNav(e, 'experience')} className="nav-link">Experience</a></li>
              <li><a href="#projects" onClick={(e) => handleNav(e, 'projects')} className="nav-link">Projects</a></li>
              <li><a href="#tech-stack" onClick={(e) => handleNav(e, 'tech-stack')} className="nav-link">Tech Stack</a></li>
              <li><a href="#education" onClick={(e) => handleNav(e, 'education')} className="nav-link">Education</a></li>
              <li><a href="#contact" onClick={(e) => handleNav(e, 'contact')} className="nav-link">Contact</a></li>
            </ul>

            <button className="theme-toggle-btn" id="themeToggle" onClick={toggleTheme} aria-label="Toggle Theme">
              <svg viewBox="0 0 24 24">
                <path d="M12 2.25a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75ZM7.5 12a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM18.894 6.166a.75.75 0 0 0-1.06-1.06l-1.591 1.59a.75.75 0 1 0 1.06 1.061l1.591-1.59ZM21.75 12a.75.75 0 0 1-.75.75h-2.25a.75.75 0 0 1 0-1.5H21a.75.75 0 0 1 .75.75ZM17.834 18.894a.75.75 0 0 0 1.06-1.06l-1.59-1.591a.75.75 0 1 0-1.061 1.06l1.59 1.591ZM12 18.75a.75.75 0 0 1 .75.75V21a.75.75 0 0 1-1.5 0v-1.5a.75.75 0 0 1 .75-.75ZM7.226 18.894a.75.75 0 0 0 1.06 1.06l1.591-1.59a.75.75 0 1 0-1.061-1.06l-1.59 1.59ZM2.25 12a.75.75 0 0 1 .75-.75H5.25a.75.75 0 0 1 0 1.5H3a.75.75 0 0 1-.75-.75ZM6.166 7.226a.75.75 0 0 0-1.06-1.06l-1.59 1.591a.75.75 0 1 0 1.061 1.06l1.59-1.591Z" />
              </svg>
            </button>

            <button 
              className={`mobile-menu-btn ${mobileOpen ? 'active' : ''}`} 
              id="mobileMenuBtn"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-drawer ${mobileOpen ? 'active' : ''}`} id="mobileDrawer">
        <ul className="mobile-nav-list">
          <li><a href="#about" onClick={(e) => handleNav(e, 'about')} className="mobile-nav-link">About</a></li>
          <li><a href="#experience" onClick={(e) => handleNav(e, 'experience')} className="mobile-nav-link">Experience</a></li>
          <li><a href="#projects" onClick={(e) => handleNav(e, 'projects')} className="mobile-nav-link">Projects</a></li>
          <li><a href="#tech-stack" onClick={(e) => handleNav(e, 'tech-stack')} className="mobile-nav-link">Tech Stack</a></li>
          <li><a href="#education" onClick={(e) => handleNav(e, 'education')} className="mobile-nav-link">Education</a></li>
          <li><a href="#contact" onClick={(e) => handleNav(e, 'contact')} className="mobile-nav-link">Contact</a></li>
        </ul>
      </div>
    </>
  );
}
