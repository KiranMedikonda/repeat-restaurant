import React from 'react';
import { Link } from 'react-router-dom';
import { RESTAURANT_INFO, ORDERING_URL, ROUTES } from '../constants';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-title">
          <Link to={ROUTES.HOME} className="site-title">{RESTAURANT_INFO.name}</Link>
        </div>
        <nav className="header-nav">
          <a href="#aboutus">About Us</a>
          <a href="#offers">Special Offers</a>
          <a href="#book">Book a Table</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact Us</a>
          <Link to={ROUTES.LOGIN}>Login</Link>
        </nav>
        <div className="header-actions">
          <a 
            href={ORDERING_URL} 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            See Full Menu
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;