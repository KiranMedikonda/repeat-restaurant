import React from 'react';
import { RESTAURANT_INFO, ORDERING_URL } from '../constants';
import { PUBLIC_IMAGES } from '../constants/images';

const Hero: React.FC = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="logo-container">
          <img src={PUBLIC_IMAGES.logo} alt={RESTAURANT_INFO.name} className="hero-logo" />
        </div>
        <h4 className="hero-subtitle">Available for Dine-In, Takeaway, and Delivery!</h4>
        <a 
          href={ORDERING_URL} 
          target="_blank" 
          rel="noopener noreferrer"
          className="btn btn-secondary btn-large"
        >
          Order Now!
        </a>
      </div>
    </section>
  );
};

export default Hero;