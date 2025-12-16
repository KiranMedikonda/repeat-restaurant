import React from 'react';
import { RESTAURANT_INFO } from '../constants';
import { PUBLIC_IMAGES } from '../constants/images';

const About: React.FC = () => {
  return (
    <section id="aboutus" className="about-section">
      <div className="about-content">
        <div className="about-image">
          <img src={PUBLIC_IMAGES.restaurantImage} alt="Restaurant interior" />
        </div>
        <div className="about-text">
          <h2>Welcome to {RESTAURANT_INFO.name}</h2>
          <h4>"Our aim is to provide good food & good service to all our customers"</h4>
          <p>
            {RESTAURANT_INFO.name} is a culinary gem known for its rich, aromatic dishes that transport diners to the heart of India.
          </p>
          <p>
            The menu is a celebration of traditional Indian flavors, featuring a variety of curries, tandoori specialties, and freshly baked naan.
            Each dish is crafted with care, using authentic spices and ingredients to create a truly memorable dining experience.
          </p>
          <p>
            The warm and inviting atmosphere, combined with attentive service, ensures that every visit is a delightful journey through the diverse and vibrant world of Indian cuisine.
          </p>
          <p>
            Whether you're a fan of spicy vindaloos or creamy butter chicken, {RESTAURANT_INFO.name} offers something to tantalize every palate.
          </p>
          <p><em>ALLERGIES & INTOLERANCES:</em></p>
          <p><em>If you have any dietary restriction eg nuts, dairy products, etc please inform us. Any dish not on the menu can be prepared on request.</em></p>
        </div>
      </div>
    </section>
  );
};

export default About;