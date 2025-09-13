import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about-page">
      <h2>About Shrubliss</h2>
      <p className="intro-text">
        Welcome to Shrubliss , where every chocolate tells a story of passion, precision, and luxury. Since 2001, we’ve been dedicated to creating exceptional chocolates using only the finest ingredients sourced from around the world. Our chocolates are more than just a treat—they are an experience, wrapped in elegance and crafted with love.
      </p>

      <div className="image-container">
        <img
          src="https://source.unsplash.com/800x400/?chocolate-factory"
          
          className="about-image"
        />
      </div>

      <div className="premium-experience">
        <h3>Our Commitment to Excellence</h3>
        <p>
          At Shrubliss, we take pride in every piece of chocolate we create. From farm to factory, we ensure that every step of the process is meticulously designed to preserve the highest standards of quality. Our range includes handcrafted artisan chocolates, organic dark chocolate, and premium milk chocolates, each with its own distinctive taste and texture.
        </p>
      </div>

      <div className="sustainability">
        <h3>Sustainability at Heart</h3>
        <p>
          We are not just about luxury; we’re also about making a difference. We believe in sustainability and ethical sourcing. By working closely with local farmers and using eco-friendly packaging, we ensure that each bite of ChocoWorld chocolate is a step toward a better, more sustainable future.
        </p>
      </div>
    </div>
  );
}

export default About;
