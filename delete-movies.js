const pool = require('./config/dbConfig');

async function deleteMovies() {
  try {
    const moviesToDelete = ['Manjummel Boys 2', 'Naanu Karunakara', 'Animal Park'];
    
    for (const title of moviesToDelete) {
      const query = 'DELETE FROM movies WHERE title = ?';
      const [result] = await pool.query(query, [title]);
      console.log(`✅ Deleted "${title}" - Rows affected: ${result.affectedRows}`);
    }
    
    console.log('\n📋 Remaining movies count:');
    const [rows] = await pool.query('SELECT COUNT(*) as total FROM movies');
    console.log(`Total movies in database: ${rows[0].total}`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error deleting movies:', error.message);
    process.exit(1);
  }
}

deleteMovies();
