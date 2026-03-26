import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <p className="greeting">Hi, my name is</p>
          <h1 className="name">Badisa Venkata Sumanth.</h1>
          <h2 className="role">B.Tech Computer Science Student.</h2>
          <p className="tagline">
            Turning ideas into real-world software solutions through problem solving.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
