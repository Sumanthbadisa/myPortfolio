import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: "Music Streaming Platform",
      stack: "React.js, Spring Boot, REST APIs",
      description: "Built a full-stack music streaming application. Implemented user authentication, playlists, and audio streaming with a responsive UI and smooth playback experience.",
      github: "https://github.com/Sumanthbadisa",
      live: "#"
    },
    {
      title: "Weather App",
      stack: "React.js, JavaScript, REST APIs",
      description: "Developed a real-time weather app using external APIs. Implemented location-based search and created dynamic UI updates for better UX.",
      github: "https://github.com/Sumanthbadisa",
      live: "#"
    },
    {
      title: "Collision Warning System",
      stack: "Python, Machine Learning, LiDAR, Radar, Raspberry Pi",
      description: "Built a real-time obstacle detection system using Random Forest for collision prediction. Implemented vibration alerts and sensor fusion for improved accuracy.",
      github: "https://github.com/Sumanthbadisa",
      live: "#"
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-stack">{project.stack}</p>
                <p className="project-desc">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
