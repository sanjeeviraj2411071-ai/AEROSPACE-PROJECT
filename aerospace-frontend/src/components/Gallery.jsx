import React, { useRef, useState } from 'react';
import './Gallery.css';

const Gallery = ({ isAdmin }) => {
  const scrollRef = useRef(null);
  // Example data - later this will come from Spring Boot
  const [images, setImages] = useState([
    { id: 1, url: 'https://via.placeholder.com/400x600', description: 'Supersonic Wind Tunnel' },
    { id: 2, url: 'https://via.placeholder.com/400x600', description: 'Propulsion Lab' },
    { id: 3, url: 'https://via.placeholder.com/400x600', description: 'Avionics Suite' },
  ]);

  const handleMouseMove = (e) => {
    const { clientX } = e;
    const width = window.innerWidth;
    const threshold = 150; // Distance from edge in pixels
    const speed = 10;

    if (clientX > width - threshold) {
      scrollRef.current.scrollLeft += speed;
    } else if (clientX < threshold) {
      scrollRef.current.scrollLeft -= speed;
    }
  };

  return (
    <div className="gallery-page" onMouseMove={handleMouseMove}>
      <div className="header-section">
        <h1>QUANTUM AEROSPACE</h1>
        <p className="subtitle">Exploration Through Innovation</p>
        <h2 className="gallery-title">Research Labs & Gallery</h2>
      </div>

      <div className="horizontal-scroll-wrapper" ref={scrollRef}>
        {images.map((img) => (
          <div key={img.id} className="gallery-item">
            <img src={img.url} alt={img.description} />
            <div className="item-overlay">
              <p>{img.description}</p>
              {isAdmin && <button className="delete-btn">Remove</button>}
            </div>
          </div>
        ))}
      </div>

      {isAdmin && (
        <button className="add-image-btn">
          <span>+</span> Add Lab Record
        </button>
      )}
    </div>
  );
};

export default Gallery;