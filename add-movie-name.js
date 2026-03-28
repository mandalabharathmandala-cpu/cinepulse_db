const pool = require('./config/dbConfig');

async function addMovieNameToBookings() {
  try {
    console.log('🔄 Adding movie_name column to bookings table...');
    
    // Check if column already exists
    const [columns] = await pool.query(
      `SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS 
       WHERE TABLE_NAME = 'bookings' AND COLUMN_NAME = 'movie_name'`
    );
    
    if (columns.length > 0) {
      console.log('✅ Column movie_name already exists');
      return;
    }
    
    // Add the column after movie_id
    await pool.query(`
      ALTER TABLE bookings 
      ADD COLUMN movie_name VARCHAR(255) AFTER movie_id
    `);
    
    console.log('✅ Column movie_name added successfully');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  }
}

addMovieNameToBookings();
