import React from 'react';
import './Education.css';

const Education = () => {
  const educations = [
    {
      institution: "KL University (KLU)",
      degree: "Bachelor of Technology in Computer Science",
      duration: "Aug 2023 – Present",
      location: "Guntur, Andhra Pradesh",
      grade: "CGPA: 9.53/10"
    },
    {
      institution: "Narayana Junior College",
      degree: "MPC",
      duration: "2023",
      location: "Guntur, Andhra Pradesh",
      grade: "96%"
    }
  ];

  return (
    <section id="education" className="education">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <div className="timeline">
          {educations.map((edu, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="duration">{edu.duration}</span>
                <h3 className="institution">{edu.institution}</h3>
                <h4 className="degree">{edu.degree}</h4>
                <p className="location">{edu.location}</p>
                <p className="grade">{edu.grade}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
