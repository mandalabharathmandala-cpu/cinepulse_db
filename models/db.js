const pool = require('../config/dbConfig');

class MovieModel {
  // Get all movies
  static async getAllMovies() {
    const query = 'SELECT * FROM movies WHERE now_showing = 1 ORDER BY rating DESC LIMIT 100';
    const [rows] = await pool.query(query);
    return rows;
  }

  // Get movies by language
  static async getMoviesByLanguage(language) {
    const query = 'SELECT * FROM movies WHERE now_showing = 1 AND languages LIKE ? ORDER BY rating DESC';
    const [rows] = await pool.query(query, [`%${language}%`]);
    return rows;
  }

  // Get movies by genre
  static async getMoviesByGenre(genre) {
    const query = 'SELECT * FROM movies WHERE now_showing = 1 AND genres LIKE ? ORDER BY rating DESC';
    const [rows] = await pool.query(query, [`%${genre}%`]);
    return rows;
  }

  // Get single movie by ID
  static async getMovieById(movieId) {
    const query = 'SELECT * FROM movies WHERE id = ?';
    const [rows] = await pool.query(query, [movieId]);
    return rows[0] || null;
  }

  // Get coming soon movies
  static async getComingSoonMovies() {
    const query = 'SELECT * FROM movies WHERE now_showing = 0 ORDER BY release_date ASC';
    const [rows] = await pool.query(query);
    return rows;
  }

  // Search movies
  static async searchMovies(searchQuery) {
    const query = 'SELECT * FROM movies WHERE title LIKE ? AND now_showing = 1 ORDER BY rating DESC';
    const [rows] = await pool.query(query, [`%${searchQuery}%`]);
    return rows;
  }

  // Get showtimes for a movie
  static async getShowtimes(movieId, date, city) {
    const query = `
      SELECT st.*, c.name as cinema_name, c.address 
      FROM showtimes st
      JOIN cinemas c ON st.cinema_id = c.id
      WHERE st.movie_id = ? AND DATE(st.show_date) = ? AND c.city = ?
      ORDER BY st.show_time ASC
    `;
    const [rows] = await pool.query(query, [movieId, date, city]);
    return rows;
  }
}

class BookingModel {
  // Create a new booking
  static async createBooking(bookingData) {
    const query = `
      INSERT INTO bookings (user_id, movie_id, movie_name, showtime_id, num_tickets, total_price, booking_date)
      VALUES (?, ?, ?, ?, ?, ?, NOW())
    `;
    const [result] = await pool.query(query, [
      bookingData.userId,
      bookingData.movieId,
      bookingData.movieName || '',
      bookingData.showtimeId,
      bookingData.numTickets,
      bookingData.totalPrice,
    ]);
    return result.insertId;
  }

  // Get user bookings
  static async getUserBookings(userId) {
    const query = `
      SELECT b.*, m.title, m.poster, st.show_date, st.show_time, c.name as cinema_name
      FROM bookings b
      JOIN movies m ON b.movie_id = m.id
      JOIN showtimes st ON b.showtime_id = st.id
      JOIN cinemas c ON st.cinema_id = c.id
      WHERE b.user_id = ?
      ORDER BY b.booking_date DESC
    `;
    const [rows] = await pool.query(query, [userId]);
    return rows;
  }

  // Get booking by ID
  static async getBookingById(bookingId) {
    const query = 'SELECT * FROM bookings WHERE id = ?';
    const [rows] = await pool.query(query, [bookingId]);
    return rows[0] || null;
  }

  // Cancel booking
  static async cancelBooking(bookingId) {
    const query = 'UPDATE bookings SET status = "cancelled" WHERE id = ?';
    const [result] = await pool.query(query, [bookingId]);
    return result.affectedRows > 0;
  }
}

class CinemaModel {
  // Get all cities
  static async getAllCities() {
    const query = 'SELECT DISTINCT city FROM cinemas ORDER BY city ASC';
    const [rows] = await pool.query(query);
    return rows.map(row => row.city);
  }

  // Get cinemas by city
  static async getCinemasByCity(city) {
    const query = 'SELECT * FROM cinemas WHERE city = ? ORDER BY name ASC';
    const [rows] = await pool.query(query, [city]);
    return rows;
  }

  // Get cinema by ID
  static async getCinemaById(cinemaId) {
    const query = 'SELECT * FROM cinemas WHERE id = ?';
    const [rows] = await pool.query(query, [cinemaId]);
    return rows[0] || null;
  }
}

module.exports = {
  MovieModel,
  BookingModel,
  CinemaModel,
};
