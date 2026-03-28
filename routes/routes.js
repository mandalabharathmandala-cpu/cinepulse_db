const express = require('express');
const router = express.Router();
const {
  MovieController,
  BookingController,
  CinemaController,
  AuthController,
} = require('../controllers/controller');

// ─── MOVIE ROUTES ───
// Get all movies
router.get('/movies', MovieController.getAllMovies);

// Get movies by language
router.get('/movies/language/:language', MovieController.getMoviesByLanguage);

// Get movies by genre
router.get('/movies/genre/:genre', MovieController.getMoviesByGenre);

// Get single movie details
router.get('/movies/:id', MovieController.getMovieDetail);

// Get coming soon movies
router.get('/movies/upcoming/all', MovieController.getComingSoonMovies);

// Search movies
router.get('/search', MovieController.searchMovies);

// Get TMDB poster for a movie by name
router.get('/tmdb/poster', MovieController.getTMDBPoster);

// Get showtimes
router.get('/showtimes', MovieController.getShowtimes);

// ─── BOOKING ROUTES ───
// Create new booking
router.post('/bookings', BookingController.createBooking);

// Get user bookings
router.get('/bookings/user/:userId', BookingController.getUserBookings);

// Get booking details
router.get('/bookings/:id', BookingController.getBookingDetail);

// Cancel booking
router.patch('/bookings/:id/cancel', BookingController.cancelBooking);

// ─── CINEMA ROUTES ───
// Get all cities
router.get('/cities', CinemaController.getAllCities);

// Get cinemas by city
router.get('/cinemas/city/:city', CinemaController.getCinemasByCity);

// Get cinema details
router.get('/cinemas/:id', CinemaController.getCinemaDetail);

// ─── AUTHENTICATION ROUTES ───
// Sign up
router.post('/auth/signup', AuthController.signUp);

// Sign in
router.post('/auth/signin', AuthController.signIn);

// Get user profile
router.get('/auth/profile/:userId', AuthController.getUserProfile);

// Update user profile
router.put('/auth/profile/:userId', AuthController.updateProfile);

// Sign out
router.post('/auth/signout', AuthController.signOut);

// Health check
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: '🎬 CinePulse API is running',
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
