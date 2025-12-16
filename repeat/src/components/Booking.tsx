import React, { useState } from 'react';
import { RESTAURANT_INFO } from '../constants';

const Booking: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Booking submitted:', formData);
    alert('Thank you! We will contact you soon to confirm your booking.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="book" className="booking-section">
      <div className="booking-content">
        <h2>Reservations</h2>
        <p>Celebrate your special events with us at {RESTAURANT_INFO.name}!</p>
        
        <form onSubmit={handleSubmit} className="booking-form">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
          
          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            required
          />
          
          <input
            type="number"
            name="guests"
            placeholder="Number of Guests"
            value={formData.guests}
            onChange={handleChange}
            required
          />
          
          <textarea
            name="message"
            placeholder="Additional Message (e.g. request for high chair, prefer table near window, etc.)"
            value={formData.message}
            onChange={handleChange}
          />
          
          <button type="submit" className="btn btn-primary">Book</button>
        </form>
      </div>
    </section>
  );
};

export default Booking;