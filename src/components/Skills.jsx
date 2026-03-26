import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      skills: ["Java", "C", "SQL", "JavaScript", "HTML", "CSS"]
    },
    {
      title: "Technologies",
      skills: ["React.js", "Spring Boot", "Docker"]
    },
    {
      title: "Tools",
      skills: ["VS Code", "GitHub", "Postman"]
    },
    {
      title: "Core Concepts",
      skills: ["Data Structures & Algorithms", "OOP", "DBMS", "OS"]
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Skills & Expertise</h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-card">
              <h3>{category.title}</h3>
              <div className="skill-tags">
                {category.skills.map((skill, idx) => (
                  <span key={idx} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
