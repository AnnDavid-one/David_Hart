import React from 'react';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import './Hero.css';

const Hero: React.FC = () => {
  const handleScrollToAbout = () => {
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="hero-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>

      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title animate-fade-in-up">
              Hi, I'm <span className="highlight">David Hart</span>
            </h1>
            <h2 className="hero-subtitle animate-fade-in-up">
              Frontend End, React and React Native Developer
            </h2>
            <p className="hero-description animate-fade-in-up">
              David Hart is a results-driven software engineer with 
              a focus on building scalable, secure applications across 
              a range of industries. He thrives in collaborative environments,
               delivering innovative digital solutions that enhance user experiences
                and improve operational efficiency.
            </p>

            <div className="hero-buttons animate-fade-in-up">
              <a href="#projects" className="btn btn-primary">
                View My Work
                <ArrowDown size={20} />
              </a>
              <a href="#contact" className="getintouchbutton">
                Get In Touch
              </a>
            </div>

            <div className="hero-social">
              <a href="#" className="sociallink" aria-label="GitHub">
                <Github size={24} />
              </a>
              <a href="#" className="sociallink" aria-label="LinkedIn">
                <Linkedin size={24} />
              </a>
              <a href="#" className="sociallink" aria-label="Email">
                <Mail size={24} />
              </a>
            </div>
          </div>

          <div className="hero-image animate-slide-in-right" style={{ transition: 'all 5s', animationTimingFunction: 'ease-in-out' }}>
            <div className="image-container">
              <div className="image-placeholder">
                <div className="profile-avatar">
                  <img src='myPic.jpg' alt='Profile Avatar' className='profile-avatarr-image' />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="scroll-indicator" onClick={handleScrollToAbout}>
          <div className="scroll-text">Scroll Down</div>
          <div className="scroll-arrow">
            <ArrowDown size={20} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;