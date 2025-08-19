import React from 'react';
import { Heart, ArrowUp } from 'lucide-react';
import './Footer.css';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-main">
            <div className="footer-brand">
              <h3>David Hartz</h3>
              <p>Passionate Web & Software Developer</p>
            </div>

            <div className="footer-links">
              <div className="footer-section">
                <h4>Navigation</h4>
                <ul>
                  <li><a href="#home">Home</a></li>
                  <li><a href="#about">About</a></li>
                  <li><a href="#skills">Skills</a></li>
                  <li><a href="#projects">Projects</a></li>
                  <li><a href="#contact">Contact</a></li>
                </ul>
              </div>

              <div className="footer-section">
                <h4>Services</h4>
                <ul>
                  <li>Web Development</li>
                  <li>UI/UX Design</li>
                  <li>Frontend Development</li>
                  <li>Backend Development</li>
                  <li>Consultation</li>
                </ul>
              </div>

              <div className="footer-section">
                <h4>Technologies</h4>
                <ul>
                  <li>React & React Native.js</li>
                  <li>Node.js & Express</li>
                  <li>TypeScript</li>
                  <li>PostgreSQL & MongoDB</li>
                  <li>AWS & Docker</li>
                  <li>FireBase</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-copyright">
              <p>
                © {currentYear} David Hartz. Made with <Heart size={16} className="heart" /> 
                using React & CSS.
              </p>
            </div>

            <button className="scroll-top" onClick={scrollToTop} aria-label="Scroll to top">
              <ArrowUp size={20} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;