import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Scroll progress bar
    const progressBar = document.getElementById('progressBar');
    const handleScrollProgress = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      if (progressBar) progressBar.style.width = progress + '%';
    };
    window.addEventListener('scroll', handleScrollProgress);

    // Scroll-reveal observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active'); // CSS uses .active in new design
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    // Custom Cursor tracking
    const cursor = document.getElementById('customCursor');
    const follower = document.getElementById('cursorFollower');
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;
    let animationFrameId;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (cursor) {
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
      }
    };

    const animateFollower = () => {
      followerX += (mouseX - followerX) * 0.15;
      followerY += (mouseY - followerY) * 0.15;
      if (follower) {
        follower.style.left = followerX + 'px';
        follower.style.top = followerY + 'px';
      }
      animationFrameId = requestAnimationFrame(animateFollower);
    };

    if (window.innerWidth > 1024) {
      document.addEventListener('mousemove', handleMouseMove);
      animateFollower();
      
      const setupHoverEffects = () => {
        const hoverTargets = document.querySelectorAll('a, button, .tech-pill, .capability-item, .tech-category-card');
        hoverTargets.forEach(target => {
          target.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
          target.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
        });

        const projectCards = document.querySelectorAll('.project-visual-frame');
        projectCards.forEach(card => {
          card.addEventListener('mouseenter', () => document.body.classList.add('cursor-view'));
          card.addEventListener('mouseleave', () => document.body.classList.remove('cursor-view'));
        });
      };
      
      // Delay to ensure components are mounted
      setTimeout(setupHoverEffects, 500);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollProgress);
      if (window.innerWidth > 1024) {
        document.removeEventListener('mousemove', handleMouseMove);
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <>
      <div className="scroll-progress-bar" id="progressBar"></div>
      <div className="grain-overlay"></div>
      <div className="custom-cursor" id="customCursor"></div>
      <div className="cursor-follower" id="cursorFollower"></div>
      
      <Navbar />
      <Hero />
      <TechStack />
      <Experience />
      <About />
      <Projects />
      <Education />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
