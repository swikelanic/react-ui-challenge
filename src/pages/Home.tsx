// src/pages/Home.tsx
import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import MovieList from '../components/MovieList';

const Home: React.FC = () => {
  return (
    <>
      <Header />
      <HeroSection />
      <MovieList />
    </>
  );
};

export default Home;
