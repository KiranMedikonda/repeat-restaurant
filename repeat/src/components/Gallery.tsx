import React, { useRef, useState } from 'react';
import { GALLERY_IMAGES } from '../constants/images';

const Gallery: React.FC = () => {
  const images = GALLERY_IMAGES;
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="gallery" className="gallery-section">
      <div className="gallery-container">
        <button className="gallery-arrow left" onClick={() => scroll('left')}>‹</button>
        <div className="gallery-scroll" ref={scrollRef}>
          {images.map((image, index) => (
            <div key={index} className="gallery-item">
              <img 
                src={image} 
                alt={`Food ${index + 1}`} 
                onClick={() => setSelectedImage(image)}
              />
            </div>
          ))}
        </div>
        <button className="gallery-arrow right" onClick={() => scroll('right')}>›</button>
      </div>
      
      {selectedImage && (
        <div className="image-modal" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} alt="Enlarged view" />
        </div>
      )}
    </section>
  );
};

export default Gallery;