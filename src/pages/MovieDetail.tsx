// src/pages/MovieDetail.tsx
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const movies = [
  {
    id: 1,
    title: 'Inception',
    posterUrl: 'https://image.tmdb.org/t/p/w300/qmDpIHrmpJINaRKAfWQfftjCdyi.jpg',
    rating: 8.8,
    description: 'A thief who steals corporate secrets through dream-sharing technology...',
  },
  {
    id: 2,
    title: 'The Matrix',
    posterUrl: 'https://image.tmdb.org/t/p/w300/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
    rating: 8.7,
    description: 'A hacker learns about the true nature of his reality...',
  },
  {
    id: 3,
    title: 'Interstellar',
    posterUrl: 'https://image.tmdb.org/t/p/w300/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg',
    rating: 8.6,
    description: 'Explorers travel through a wormhole in space to save humanity.',
  },
];

const MovieDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const movie = movies.find(m => m.id === Number(id));

  if (!movie) return <div>Movie not found</div>;

  return (
    <div style={{ padding: 20 }}>
      <button onClick={() => navigate(-1)}>⬅ Back</button>
      <h1>{movie.title}</h1>
      <img src={movie.posterUrl} alt={movie.title} style={{ maxWidth: '100%' }} />
      <p><strong>Rating:</strong> {movie.rating}</p>
      <p>{movie.description}</p>
    </div>
  );
};

export default MovieDetail;
