import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I am a Computer Science undergraduate passionate about software development and problem solving. I enjoy building real-world applications and working with modern technologies.
            </p>
            <p>
              Currently studying B.Tech in Computer Science at KL University with a CGPA of 9.53/10. I continuously strive to improve my skills and apply them to impactful projects.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
