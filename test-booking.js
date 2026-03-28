const pool = require('./config/dbConfig');

async function testBooking() {
  try {
    console.log('🧪 Testing Booking with Movie Name...\n');
    
    // Check table structure
    const [columns] = await pool.query(
      `SELECT COLUMN_NAME, DATA_TYPE FROM INFORMATION_SCHEMA.COLUMNS 
       WHERE TABLE_NAME = 'bookings' ORDER BY ORDINAL_POSITION`
    );
    
    console.log('📋 Bookings Table Structure:');
    columns.forEach(col => {
      console.log(`  ✓ ${col.COLUMN_NAME} (${col.DATA_TYPE})`);
    });
    
    // Get a movie to test with
    const [movies] = await pool.query('SELECT id, title FROM movies LIMIT 1');
    const testMovie = movies[0];
    
    console.log(`\n📽️  Test Movie: "${testMovie.title}" (ID: ${testMovie.id})`);
    
    // Insert test booking
    console.log('\n📝 Inserting test booking...');
    const insertQuery = `
      INSERT INTO bookings (user_id, movie_id, movie_name, showtime_id, num_tickets, total_price, booking_date)
      VALUES (1, ?, ?, 1, 2, 440, NOW())
    `;
    
    const [result] = await pool.query(insertQuery, [testMovie.id, testMovie.title]);
    const bookingId = result.insertId;
    
    console.log(`✅ Booking created with ID: ${bookingId}`);
    
    // Retrieve and verify
    console.log('\n📖 Retrieving booking data...');
    const [bookings] = await pool.query(
      'SELECT id, movie_id, movie_name, num_tickets, total_price FROM bookings WHERE id = ?',
      [bookingId]
    );
    
    if (bookings.length > 0) {
      const booking = bookings[0];
      console.log(`\n📌 Booking Details:`);
      console.log(`  ID: ${booking.id}`);
      console.log(`  Movie ID: ${booking.movie_id}`);
      console.log(`  Movie Name: ${booking.movie_name}`);
      console.log(`  Tickets: ${booking.num_tickets}`);
      console.log(`  Total Price: ₹${booking.total_price}`);
      console.log(`\n✅ SUCCESS! Movie name is being saved in the database!`);
    } else {
      console.log('❌ Booking not found');
    }
    
    process.exit(0);
  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  }
}

testBooking();
