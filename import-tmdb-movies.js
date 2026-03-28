/**
 * Fetch movies from TMDB and insert into local database
 * Fetches popular movies across multiple pages (60-100 movies)
 */

const pool = require('./config/dbConfig');

const TMDB_API_KEY = process.env.TMDB_API_KEY || 'd303b5f1e427c896ab42a2ac68fe3b83';
const TMDB_API_URL = 'https://api.themoviedb.org/3';

// Fetch genres from TMDB
async function fetchGenres() {
  try {
    const url = `${TMDB_API_URL}/genre/movie/list?api_key=${TMDB_API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    
    const genreMap = {};
    data.genres.forEach(g => {
      genreMap[g.id] = g.name;
    });
    return genreMap;
  } catch (error) {
    console.error('Error fetching genres:', error.message);
    return {};
  }
}

// Fetch popular movies from TMDB
async function fetchPopularMovies(pages = 5) {
  try {
    console.log(`📺 Fetching popular movies from TMDB (${pages} pages)...`);
    const movies = [];
    
    for (let page = 1; page <= pages; page++) {
      const url = `${TMDB_API_URL}/movie/popular?api_key=${TMDB_API_KEY}&page=${page}&language=en-US`;
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.results) {
        movies.push(...data.results);
        console.log(`✅ Fetched page ${page}: ${data.results.length} movies (Total so far: ${movies.length})`);
      }
      
      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    return movies;
  } catch (error) {
    console.error('Error fetching movies:', error.message);
    return [];
  }
}

// Insert movies into database
async function insertMoviesToDB(movies, genreMap) {
  try {
    console.log(`\n📥 Inserting ${movies.length} movies into database...`);
    let insertedCount = 0;
    let skippedCount = 0;
    
    for (const movie of movies) {
      try {
        // Skip if no title or rating
        if (!movie.title || movie.vote_average === undefined) {
          skippedCount++;
          continue;
        }
        
        // Extract genres from the movie object
        const genreNames = movie.genre_ids 
          ? movie.genre_ids.map(id => genreMap[id] || 'General').filter(g => g !== undefined)
          : ['General'];
        
        const genres = JSON.stringify(genreNames.slice(0, 3)); // Get top 3 genres
        
        // Default languages (since TMDB doesn't provide this in popular list)
        const languages = JSON.stringify(['English']);
        
        // Prepare data
        const title = movie.title || 'Unknown';
        const description = movie.overview || '';
        const certification = 'UA'; // Default certification
        const rating = parseFloat(movie.vote_average) || 0;
        const votes = `${movie.vote_count || 0}`;
        const posterUrl = movie.poster_path 
          ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
          : 'https://via.placeholder.com/500x750?text=No+Image';
        const imagePath = posterUrl; // Use TMDB URL as image path
        const releaseDate = movie.release_date || 'N/A';
        const nowShowing = 1; // All newly added movies are now showing
        
        // Insert into database
        const query = `
          INSERT INTO movies (title, description, languages, genres, certification, rating, votes, price, poster_url, image_path, release_date, now_showing)
          VALUES (?, ?, ?, ?, ?, ?, ?, 250, ?, ?, ?, ?)
        `;
        
        const params = [
          title,
          description,
          languages,
          genres,
          certification,
          rating,
          votes,
          posterUrl,
          imagePath,
          releaseDate,
          nowShowing
        ];
        
        await pool.query(query, params);
        insertedCount++;
        
        if (insertedCount % 10 === 0) {
          console.log(`✅ Inserted ${insertedCount} movies...`);
        }
        
      } catch (insertError) {
        // Log actual error for first few failures
        if (skippedCount < 3) {
          console.log(`⚠️  Skipped: ${movie.title || 'Unknown'} - ${insertError.message.split('\n')[0]}`);
        }
        skippedCount++;
      }
    }
    
    console.log(`\n📊 Insertion Summary:`);
    console.log(`   ✅ Successfully inserted: ${insertedCount} movies`);
    console.log(`   ⏭️  Skipped/Errors: ${skippedCount}`);
    
  } catch (error) {
    console.error('Error inserting movies:', error.message);
  }
}

// Main function
async function main() {
  try {
    console.log('🎬 CinePulse - TMDB Movie Importer\n');
    
    // Fetch 5 pages = ~100 movies
    const movies = await fetchPopularMovies(5);
    console.log(`\n🎥 Total movies fetched from TMDB: ${movies.length}`);
    
    if (movies.length === 0) {
      console.error('❌ No movies fetched from TMDB');
      process.exit(1);
    }
    
    // Fetch genres for reference
    const genreMap = await fetchGenres();
    
    // Insert into database
    await insertMoviesToDB(movies, genreMap);
    
    // Show final stats
    const [rows] = await pool.query('SELECT COUNT(*) as total FROM movies');
    console.log(`\n📈 Total movies in database now: ${rows[0].total}`);
    
    console.log('\n✅ Movie import completed successfully!');
    process.exit(0);
    
  } catch (error) {
    console.error('❌ Fatal error:', error.message);
    process.exit(1);
  }
}

main();
