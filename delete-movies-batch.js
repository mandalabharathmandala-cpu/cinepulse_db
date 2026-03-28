const pool = require('./config/dbConfig');

async function deleteMovies() {
  try {
    const moviesToDelete = ['Wuthering Heights', 'Swan Song'];
    
    for (const title of moviesToDelete) {
      const query = 'DELETE FROM movies WHERE title = ?';
      const [result] = await pool.query(query, [title]);
      console.log(`Deleted "${title}" - Rows affected: ${result.affectedRows}`);
    }
    
    const [rows] = await pool.query('SELECT COUNT(*) as total FROM movies');
    console.log(`\nTotal movies in database now: ${rows[0].total}`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error deleting movies:', error.message);
    process.exit(1);
  }
}

deleteMovies();
