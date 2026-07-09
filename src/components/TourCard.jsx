import React from 'react';
import './TourCard.css';

function TourCard({ image, title, price, duration, description }) {
  return (
    <div className="tour-card">
      <div className="tour-image-wrapper">
        <img src={image} alt={title} className="tour-image" />
      </div>
      <div className="tour-info">
        <span className="tour-duration">{duration}</span>
        <h3 className="tour-title">{title}</h3>
        <p className="tour-price">{price}</p>
        <p className="tour-desc">{description}</p>
        <button className="btn-tour">Podrobnee</button>
      </div>
    </div>
  );
}

export default TourCard;