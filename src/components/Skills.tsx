import React from 'react';
import './Skills.css';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: [
        { name: 'React', level: 85 },
        { name: 'TypeScript', level: 85 },
        { name: 'JavaScript', level: 85 },
        { name: 'HTML/CSS', level: 98 },
        { name: 'Tailwind CSS', level: 85 },
        { name: 'React Native', level: 90 }
      ]
    },
    {
      title: 'Backend Development',
      skills: [
        { name: 'Node.js', level: 85 },
        { name: 'Express.js', level: 85 },
        { name: 'Python', level: 10 },
        { name: 'PostgreSQL', level: 50 },
        { name: 'MongoDB', level: 85 },
        { name: 'REST APIs', level: 85 }
      ]
    },
    {
      title: 'Tools & Technologies',
      skills: [
        { name: 'Git & GitHub', level: 80 },
        { name: 'Docker', level: 75 },
        { name: 'Redux', level: 80 },
        { name: 'Figma', level: 85 },
        { name: 'Jest', level: 80 },
        { name: 'Webpack', level: 75 }
      ]
    }
  ];

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <h2 className="section-title">Skills & Expertise</h2>
        
        <div className="skills-intro">
          <p>
            I'm constantly learning and adapting to new technologies. Here's a snapshot of my 
            current skill set and proficiency levels across different areas of development.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="skill-category">
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress"
                        style={{ 
                          width: `${skill.level}%`,
                          animationDelay: `${categoryIndex * 0.2 + skillIndex * 0.1}s`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="skills-additional">
          <div className="additional-skills">
            <h3>Additional Skills</h3>
            <div className="tags">
              <span className="tag">Responsive Design</span>
              <span className="tag">Performance Optimization</span>
              <span className="tag">Code Review</span>
              <span className="tag">Team Leadership</span>
              <span className="tag">Agile/Scrum</span>
              <span className="tag">Technical Writing</span>
              <span className="tag">Mentoring</span>
              <span className="tag">Problem Solving</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;