import React from 'react';
import './Achievements.css';

const Achievements = () => {
  return (
    <section id="achievements" className="achievements">
      <div className="container">
        <h2 className="section-title">Certifications & Achievements</h2>
        <div className="achievements-grid">
          
          <div className="achievement-card">
            <div className="card-header">
              <h3>Certifications</h3>
            </div>
            <div className="card-body">
              <div className="item">
                <h4>AWS Certified Cloud Practitioner (CLF-C02)</h4>
                <p>Amazon Web Services</p>
              </div>
            </div>
          </div>

          <div className="achievement-card">
            <div className="card-header">
              <h3>Achievements</h3>
            </div>
            <div className="card-body">
              <div className="item">
                <h4>HackXLerate Hackathon (ByteXL)</h4>
                <ul>
                  <li>Top 20 out of 200+ teams</li>
                  <li>Built a Web Scout AI Agent to gather and summarize web data</li>
                  <li>Worked in a team under strict deadlines</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Achievements;
