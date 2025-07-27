// src/components/MovieCard.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

interface MovieCardProps {
  id: number;
  title: string;
  posterUrl: string;
  rating: number;
}

const MovieCard: React.FC<MovieCardProps> = ({ id, title, posterUrl, rating }) => {
  const navigate = useNavigate();

  return (
    <div 
      style={{
        width: 200,
        margin: '1rem',
        cursor: 'pointer',
        border: '1px solid #ccc',
        borderRadius: 8,
        overflow: 'hidden',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      }}
      onClick={() => navigate(`/movie/${id}`)}
    >
      <img src={posterUrl} alt={title} style={{ width: '100%' }} />
      <div style={{ padding: '0.5rem' }}>
        <h3>{title}</h3>
        <p>⭐ {rating}</p>
      </div>
    </div>
  );
};

export default MovieCard;
