import React from 'react';
import Header from './Header';
import Hero from './Hero';
import About from './About';
import Offers from './Offers';
import Booking from './Booking';
import Gallery from './Gallery';
import Footer from './Footer';

const LandingPage: React.FC = () => {
  return (
    <div className="landing-page">
      <Header />
      <main>
        <Hero />
        <About />
        <Offers />
        <Booking />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;