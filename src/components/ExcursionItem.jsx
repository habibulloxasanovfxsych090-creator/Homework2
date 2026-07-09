import React from 'react';
import './ExcursionItem.css';

function ExcursionItem({ icon, title, description }) {
  return (
    <div className="excursion-item">
      <div className="excursion-icon">{icon}</div>
      <div className="excursion-text">
        <h4>{title}</h4>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default ExcursionItem;