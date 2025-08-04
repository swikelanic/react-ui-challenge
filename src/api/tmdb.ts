export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
}

export const fetchPopularMovies = async (): Promise<Movie[]> => {
  const apiKey = process.env.REACT_APP_TMDB_API_KEY;
  console.log('🔑 API Key:', apiKey);

  if (!apiKey) {
    throw new Error('TMDB API key is missing. Check your .env or Vercel settings.');
  }

  const url = `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&language=en-US&page=1`;
  console.log('🌍 Fetching from URL:', url);

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch movies. Status: ${res.status}`);
  }

  const data = await res.json();
  console.log('🎬 Movie data:', data);
  return data.results;
};
