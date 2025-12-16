import React, { useState } from 'react';
import { RESTAURANT_INFO } from '../constants';

const BookTableButton: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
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
    setIsModalOpen(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      <button className="book-table-btn" onClick={() => setIsModalOpen(true)}>
        Book Table
      </button>

      {isModalOpen && (
        <div className="booking-modal" onClick={() => setIsModalOpen(false)}>
          <div className="booking-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setIsModalOpen(false)}>×</button>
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
        </div>
      )}
    </>
  );
};

export default BookTableButton;