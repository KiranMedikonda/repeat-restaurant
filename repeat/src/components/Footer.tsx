import React from 'react';
import { RESTAURANT_INFO, ORDERING_URL } from '../constants';
import { PUBLIC_IMAGES } from '../constants/images';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="footer-section">
      <div className="footer-content">
        <div className="footer-logo">
          <img src={PUBLIC_IMAGES.logoWhite} alt={RESTAURANT_INFO.name} />
          <p>Available for Dine-In, Takeaway, and Delivery!</p>
          <a 
            href={ORDERING_URL} 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-tertiary"
          >
            Order Now
          </a>
        </div>
        
        <div className="footer-info">
          <div className="info-section">
            <h4>Store Hours</h4>
            <p>{RESTAURANT_INFO.hours}</p>
          </div>
          
          <div className="info-section">
            <h4>Contact Us</h4>
            <p>📍 {RESTAURANT_INFO.address}</p>
            <p>📞 {RESTAURANT_INFO.phone}</p>
          </div>
        </div>
        
        <div className="footer-map">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2461.8!2d-0.4197839!3d51.8779325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTHCsDUyJzQwLjYiTiAwwrAyNScxMS4yIlc!5e0!3m2!1sen!2suk!4v1234567890"
            width="100%"
            height="200"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={`${RESTAURANT_INFO.name} Location`}
          />
        </div>
      </div>
      
      <div className="footer-bottom">
        <hr />
        <p>© NextOrder 2025</p>
      </div>
    </footer>
  );
};

export default Footer;