import React from 'react';
import './Profiles.css';

const Profiles = () => {
  const profiles = [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/badisa-sumanth-4aa885331/",
      icon: "👔", 
      color: "#0077b5"
    },
    {
      name: "GitHub",
      url: "https://github.com/Sumanthbadisa",
      icon: "💻", 
      color: "#f0f6fc"
    },
    {
      name: "LeetCode",
      url: "https://leetcode.com/u/klu2300030061/",
      icon: "⌨️", 
      color: "#ffa116"
    }
  ];

  return (
    <section id="profiles" className="profiles">
      <div className="container">
        <h2 className="section-title">Coding Profiles</h2>
        <div className="profiles-container">
          {profiles.map((profile, index) => (
            <a 
              key={index} 
              href={profile.url} 
              target="_blank" 
              rel="noreferrer" 
              className="profile-card"
              style={{ '--hover-color': profile.color }}
            >
              <div className="profile-icon">{profile.icon}</div>
              <h3>{profile.name}</h3>
              <p>View Profile &rarr;</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Profiles;
