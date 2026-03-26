import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; {new Date().getFullYear()} Badisa Venkata Sumanth. All rights reserved.</p>
        <div className="footer-links">
          <a href="https://github.com/Sumanthbadisa" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/badisa-sumanth-4aa885331/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://leetcode.com/u/klu2300030061/" target="_blank" rel="noreferrer">LeetCode</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
