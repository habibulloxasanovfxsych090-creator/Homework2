import React from 'react';
import Header from './sections/Header';
import Hero from './sections/Hero';
import PopularTours from './sections/PopularTours';
import AboutUs from './sections/AboutUs';
import ExcursionTypes from './sections/ExcursionTypes';
import Gallery from './sections/Gallery';

function App() {
  return (
    <div className="app-container">
      <Header />
      <Hero />
      <PopularTours />
      <AboutUs />
      <ExcursionTypes />
      <Gallery />
    </div>
  );
}

export default App;