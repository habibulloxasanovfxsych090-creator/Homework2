import React from 'react';
import './Gallery.css';

function Gallery() {
  const images = [
    { id: 1, cName: "g-1", url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=400" },
    { id: 2, cName: "g-2", url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=400" },
    { id: 3, cName: "g-3", url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=400" },
    { id: 4, cName: "g-4", url: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?q=80&w=400" },
    { id: 5, cName: "g-5", url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=400" },
    { id: 6, cName: "g-6", url: "https://i.ibb.co/dJjSF06B/72a94ca2ac0828d6438b37174c54c9ce73763cc1.jpg" },
    { id: 7, cName: "g-7", url: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=400" }
  ];

  return (
    <section className="gallery-section">
      <div className="gallery-layout">
        {images.map(img => (
          <div key={img.id} className={`gallery-box ${img.cName}`}>
            <img src={img.url} alt="travel" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;