/**
 * TMDB (The Movie Database) API Service
 * Handles fetching movie data including posters from TMDB
 */

const TMDB_API_URL = 'https://api.themoviedb.org/3';
const TMDB_API_KEY = process.env.TMDB_API_KEY || 'd303b5f1e427c896ab42a2ac68fe3b83';
const TMDB_IMAGE_URL = 'https://image.tmdb.org/t/p/w500'; // 500px width for posters

/**
 * Search for a movie on TMDB by name
 * @param {string} movieName - The name/title of the movie
 * @returns {Promise<Object>} - TMDB movie data
 */
async function searchMovieOnTMDB(movieName) {
  try {
    if (!movieName || movieName.trim() === '') {
      throw new Error('Movie name is required');
    }

    const url = `${TMDB_API_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(movieName)}`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`TMDB API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    if (data.results && data.results.length > 0) {
      const movie = data.results[0]; // Get the first (most relevant) result
      return {
        success: true,
        movieId: movie.id,
        title: movie.title,
        posterPath: movie.poster_path,
        posterUrl: movie.poster_path ? `${TMDB_IMAGE_URL}${movie.poster_path}` : null,
        backdropPath: movie.backdrop_path,
        backdropUrl: movie.backdrop_path ? `${TMDB_IMAGE_URL}${movie.backdrop_path}` : null,
        releaseDate: movie.release_date,
        overview: movie.overview,
        rating: movie.vote_average,
        votes: movie.vote_count,
      };
    } else {
      return {
        success: false,
        error: `No results found for "${movieName}" on TMDB`,
        posterUrl: null,
      };
    }
  } catch (error) {
    console.error('❌ TMDB Service Error:', error.message);
    return {
      success: false,
      error: error.message,
      posterUrl: null,
    };
  }
}

/**
 * Get movie details by TMDB ID
 * @param {number} movieId - TMDB movie ID
 * @returns {Promise<Object>} - TMDB movie details
 */
async function getMovieDetailsByTMDBId(movieId) {
  try {
    const url = `${TMDB_API_URL}/movie/${movieId}?api_key=${TMDB_API_KEY}`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`TMDB API Error: ${response.status}`);
    }

    const movie = await response.json();
    
    return {
      success: true,
      movieId: movie.id,
      title: movie.title,
      posterPath: movie.poster_path,
      posterUrl: movie.poster_path ? `${TMDB_IMAGE_URL}${movie.poster_path}` : null,
      backdropPath: movie.backdrop_path,
      backdropUrl: movie.backdrop_path ? `${TMDB_IMAGE_URL}${movie.backdrop_path}` : null,
      releaseDate: movie.release_date,
      overview: movie.overview,
      rating: movie.vote_average,
      votes: movie.vote_count,
      genres: movie.genres,
      runtime: movie.runtime,
    };
  } catch (error) {
    console.error('❌ TMDB Service Error:', error.message);
    return {
      success: false,
      error: error.message,
      posterUrl: null,
    };
  }
}

/**
 * Get TMDB image URL for a movie
 * @param {string} movieName - Movie name to search
 * @returns {Promise<string>} - Full poster URL or null
 */
async function getTMDBPosterUrl(movieName) {
  const result = await searchMovieOnTMDB(movieName);
  return result.posterUrl || null;
}

module.exports = {
  searchMovieOnTMDB,
  getMovieDetailsByTMDBId,
  getTMDBPosterUrl,
  TMDB_IMAGE_URL,
};
