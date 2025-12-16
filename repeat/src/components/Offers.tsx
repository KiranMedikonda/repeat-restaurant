import React from 'react';
import { RESTAURANT_INFO } from '../constants';
import { OFFER_IMAGES } from '../constants/images';

const Offers: React.FC = () => {
  return (
    <section id="offers" className="offers-section">
      <div className="offers-content">
        <h2>{RESTAURANT_INFO.name} Special Offers</h2>
        
        <div className="offers-grid">
          <div className="offer-card">
            <img src={OFFER_IMAGES.delivery} alt="Free Home Delivery" />
            <div className="offer-text">
              <h4>Free Home Delivery</h4>
              <p>(On orders over £12)</p>
            </div>
          </div>
          
          <div className="offer-card">
            <img src={OFFER_IMAGES.dinner} alt="Dinner Special" />
            <div className="offer-text">
              <h4>Dinner Special</h4>
              <p>(Dine for £10.95 only)</p>
            </div>
          </div>
          
          <div className="offer-card">
            <img src={OFFER_IMAGES.setMeals} alt="repEat Set Meals" />
            <div className="offer-text">
              <h4>{RESTAURANT_INFO.name} Set Meals</h4>
              <p>(4 Special Set Meals)</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Offers;