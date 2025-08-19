import React from 'react';
import { Award, Code, Coffee, Users } from 'lucide-react';
import './About.css';

const About: React.FC = () => {
  const stats = [
  { icon: <Code size={24} />, number: '10+', label: 'Creative Projects' },
  { icon: <Users size={24} />, number: '15+', label: 'Collaborations' },
  { icon: <Award size={24} />, number: '8+', label: 'Design Showcases' },
  { icon: <Coffee size={24} />, number: '∞', label: 'Ideas Brewed' }
];

  

  return (
    <section id="about" className="about section">
      <div className="container">
        <h2 className="section-title">About Me</h2>

        <div className="about-content">
          <div className="about-text">
            <div className="text-content">
              <h3>Passionate Web & Software Developer</h3>
              <p>
                I'm a junior mern stack developer with a passion for creating innovative web and mobile solutions 
                that bridge the gap between functionality and aesthetics. My journery started in 2019 when my bro introduced me to
                html, css and JavaScript. I later on started learning React Native for cross platform app developement and React for modern web development.
              </p>
              <p>
                What drives me is the endless opportunity to learn and grow. I believe in writing 
                clean, maintainable code and creating user experiences that are not just functional, 
                but delightful. When I'm not coding, you'll find me exploring new technologies, 
                contributing to open source, or mentoring aspiring developers.
              </p>
              <p>
                I specialize in modern technologies including React, React Native, Node.js, TypeScript, 
                and cloud platforms.
              </p>

              <div className="about-highlights">
                <div className="highlight-item">
                  <span className="highlight-title">Focus Areas:</span>
                  <span>Frontend Development, Cross platform development(iOS/Android app development)</span>
                </div>
                <div className="highlight-item">
                  <span className="highlight-title">Current Role:</span>
                  <span>Junior React Native Developer </span>
                </div>
                <div className="highlight-item">
                  <span className="highlight-title">Education:</span>
                  <span>B.S. Computer Science</span>
                </div>
              </div>
            </div>
          </div>

          <div className="about-stats">
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <div key={index} className="stat-card">
                  <div className="stat-icon">
                    {stat.icon}
                  </div>
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="about-image">
              <div className="image-frame">
                <div className="placeholder-image">
                  <span>About Me</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;