import React from 'react';
import { ExternalLink, Github, Eye } from 'lucide-react';
import './Projects.css';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'Blog Website',
      description: 'A blog website built with React and tailwindcss. Features include admin login, story preview, details page etc...',
      image: '/public/blog website.png',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'Redis'],
      githubUrl: 'https://github.com/AnnDavid-one',
      liveUrl: '#',
      featured: true
    },
    {
      title: 'Task Management App',
      description: 'A collaborative project management tool with real-time updates, drag-and-drop functionality, and team collaboration features.',
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['React', 'TypeScript', 'Socket.io', 'MongoDB'],
      githubUrl: '#',
      liveUrl: '#',
      featured: true
    },
    {
      title: 'Weather Dashboard',
      description: 'A responsive weather application that displays current conditions and forecasts using external APIs with beautiful visualizations.',
      image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['React', 'Chart.js', 'Weather API', 'CSS3'],
      githubUrl: '#',
      liveUrl: '#',
      featured: false
    },
    {
      title: 'Portfolio Website',
      description: 'A modern, responsive portfolio website built with React and custom CSS, featuring smooth animations and optimized performance.',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['React', 'CSS3', 'Vite', 'TypeScript'],
      githubUrl: '#',
      liveUrl: '#',
      featured: false
    },
    {
      title: 'Social Media Dashboard',
      description: 'An analytics dashboard for social media managers with data visualization, scheduling, and performance tracking capabilities.',
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['React', 'D3.js', 'Express', 'JWT'],
      githubUrl: '#',
      liveUrl: '#',
      featured: false
    },
    {
      title: 'Recipe Finder App',
      description: 'A mobile-first web application that helps users discover recipes based on ingredients they have at home.',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['React', 'PWA', 'Recipe API', 'IndexedDB'],
      githubUrl: '#',
      liveUrl: '#',
      featured: false
    }
  ];

  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        
        <div className="projects-intro">
          <p>
            Here are some of my recent projects that showcase my skills in full-stack development, 
            UI/UX design, and problem-solving. Each project represents a unique challenge and 
            learning opportunity.
          </p>
        </div>

        <div className="featured-projects">
          {featuredProjects.map((project, index) => (
            <div key={index} className="project-card featured-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <div className="project-actions">
                    <a href={project.liveUrl} className="action-btn" aria-label="View Live">
                      <Eye size={20} />
                    </a>
                    <a href={project.githubUrl} className="action-btn" aria-label="View Code">
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-technologies">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">{tech}</span>
                  ))}
                </div>
                
                <div className="project-links">
                  <a href={project.liveUrl} className="btn btn-primary">
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                  <a href={project.githubUrl} className="btn btn-outline">
                    <Github size={16} />
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="other-projects">
          <h3 className="projects-subtitle">Other Projects</h3>
          <div className="projects-grid">
            {otherProjects.map((project, index) => (
              <div key={index} className="project-card">
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                  <div className="project-overlay">
                    <div className="project-actions">
                      <a href={project.liveUrl} className="action-btn" aria-label="View Live">
                        <Eye size={20} />
                      </a>
                      <a href={project.githubUrl} className="action-btn" aria-label="View Code">
                        <Github size={20} />
                      </a>
                    </div>
                  </div>
                </div>
                
                <div className="project-content">
                  <h4 className="project-title">{project.title}</h4>
                  <p className="project-description">{project.description}</p>
                  
                  <div className="project-technologies">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;