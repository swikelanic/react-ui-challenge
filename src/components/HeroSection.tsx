// src/components/HeroSection.tsx
import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <section
      style={{
        backgroundImage: 'url(https://image.tmdb.org/t/p/original/8Y43POKjjKDGI9MH89NW0NAzzp8.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: 'white',
        padding: '4rem 2rem',
        textAlign: 'center',
        textShadow: '2px 2px 4px rgba(0,0,0,0.7)',
      }}
    >
      <h2>Featured Movie</h2>
      <p>Watch the latest blockbuster hit now!</p>
    </section>
  );
};

export default HeroSection;
