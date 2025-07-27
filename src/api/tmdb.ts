const API_KEY = '4ac498137da11f17ddc6c75db75860ed'; // Replace with your actual TMDB API key

export async function fetchPopularMovies() {
  const response = await fetch(
    `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US&page=1`
  );
  const data = await response.json();
  return data.results;
}
