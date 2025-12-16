import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Offers from '../components/Offers';
import Booking from '../components/Booking';
import Gallery from '../components/Gallery';

const HomePage: React.FC = () => {
  return (
    <>
      <Hero />
      <About />
      <Offers />
      <Booking />
      <Gallery />
    </>
  );
};

export default HomePage;