const pool = require('./config/dbConfig');

async function checkDatabase() {
  try {
    console.log('🔍 Checking CinePulse Database...\n');
    
    // Check total movies
    const [totalMovies] = await pool.query('SELECT COUNT(*) as count FROM movies');
    console.log(`📊 Total movies in database: ${totalMovies[0].count}`);
    
    // Check now showing movies
    const [nowShowing] = await pool.query('SELECT COUNT(*) as count FROM movies WHERE now_showing = 1');
    console.log(`🎬 Now showing movies: ${nowShowing[0].count}`);
    
    // Check coming soon
    const [comingSoon] = await pool.query('SELECT COUNT(*) as count FROM movies WHERE now_showing = 0');
    console.log(`📅 Coming soon movies: ${comingSoon[0].count}`);
    
    // Get first 3 movies to check data structure
    const [movies] = await pool.query('SELECT id, title, languages, genres, certification, rating, votes, price, image_path, poster_url, now_showing FROM movies LIMIT 3');
    
    console.log('\n📽️  Sample Movies:');
    movies.forEach((m, idx) => {
      console.log(`\n${idx + 1}. ${m.title}`);
      console.log(`   ID: ${m.id}`);
      console.log(`   Languages: ${m.languages}`);
      console.log(`   Genres: ${m.genres}`);
      console.log(`   Certification: ${m.certification}`);
      console.log(`   Rating: ${m.rating} (${m.votes} votes)`);
      console.log(`   Price: ₹${m.price}`);
      console.log(`   Image Path: ${m.image_path}`);
      console.log(`   Poster URL: ${m.poster_url}`);
      console.log(`   Now Showing: ${m.now_showing}`);
    });
    
    console.log('\n✅ Database check complete!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  }
}

checkDatabase();
