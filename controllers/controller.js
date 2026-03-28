const { MovieModel, BookingModel, CinemaModel } = require('../models/db');
const { UserModel } = require('../models/userModel');
const { searchMovieOnTMDB, getTMDBPosterUrl } = require('../utils/tmdbService');

class MovieController {
  // Get all movies
  static async getAllMovies(req, res) {
    try {
      const movies = await MovieModel.getAllMovies();
      res.status(200).json({
        success: true,
        data: movies,
        message: 'Movies fetched successfully',
      });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Get movies by language
  static async getMoviesByLanguage(req, res) {
    try {
      const { language } = req.params;
      const movies = await MovieModel.getMoviesByLanguage(language);
      res.status(200).json({
        success: true,
        data: movies,
        message: `${language} movies fetched successfully`,
      });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Get movies by genre
  static async getMoviesByGenre(req, res) {
    try {
      const { genre } = req.params;
      const movies = await MovieModel.getMoviesByGenre(genre);
      res.status(200).json({
        success: true,
        data: movies,
        message: `${genre} movies fetched successfully`,
      });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Get single movie details
  static async getMovieDetail(req, res) {
    try {
      const { id } = req.params;
      const movie = await MovieModel.getMovieById(id);
      if (!movie) {
        return res.status(404).json({ success: false, error: 'Movie not found' });
      }
      res.status(200).json({ success: true, data: movie });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Get coming soon movies
  static async getComingSoonMovies(req, res) {
    try {
      const movies = await MovieModel.getComingSoonMovies();
      res.status(200).json({
        success: true,
        data: movies,
        message: 'Coming soon movies fetched successfully',
      });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Search movies
  static async searchMovies(req, res) {
    try {
      const { q } = req.query;
      if (!q) {
        return res.status(400).json({ success: false, error: 'Search query is required' });
      }
      const movies = await MovieModel.searchMovies(q);
      res.status(200).json({
        success: true,
        data: movies,
        message: `Search results for "${q}"`,
      });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Get showtimes
  static async getShowtimes(req, res) {
    try {
      const { movieId, date, city } = req.query;
      if (!movieId || !date || !city) {
        return res.status(400).json({
          success: false,
          error: 'movieId, date, and city are required',
        });
      }
      const showtimes = await MovieModel.getShowtimes(movieId, date, city);
      res.status(200).json({
        success: true,
        data: showtimes,
        message: 'Showtimes fetched successfully',
      });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Get TMDB poster for a movie
  static async getTMDBPoster(req, res) {
    try {
      const { movieName } = req.query;
      if (!movieName) {
        return res.status(400).json({ success: false, error: 'Movie name is required' });
      }
      
      const result = await searchMovieOnTMDB(movieName);
      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
}

class BookingController {
  // Create booking
  static async createBooking(req, res) {
    try {
      const { userId, movieId, movieName, showtimeId, numTickets, totalPrice } = req.body;

      if (!userId || !movieId || !showtimeId || !numTickets || !totalPrice) {
        return res.status(400).json({ success: false, error: 'Missing required fields' });
      }

      const bookingId = await BookingModel.createBooking({
        userId,
        movieId,
        movieName,
        showtimeId,
        numTickets,
        totalPrice,
      });

      res.status(201).json({
        success: true,
        data: { bookingId },
        message: 'Booking created successfully',
      });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Get user bookings
  static async getUserBookings(req, res) {
    try {
      const { userId } = req.params;
      const bookings = await BookingModel.getUserBookings(userId);
      res.status(200).json({
        success: true,
        data: bookings,
        message: 'User bookings fetched successfully',
      });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Get booking details
  static async getBookingDetail(req, res) {
    try {
      const { id } = req.params;
      const booking = await BookingModel.getBookingById(id);
      if (!booking) {
        return res.status(404).json({ success: false, error: 'Booking not found' });
      }
      res.status(200).json({ success: true, data: booking });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Cancel booking
  static async cancelBooking(req, res) {
    try {
      const { id } = req.params;
      const result = await BookingModel.cancelBooking(id);
      if (!result) {
        return res.status(404).json({ success: false, error: 'Booking not found' });
      }
      res.status(200).json({ success: true, message: 'Booking cancelled successfully' });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
}

class CinemaController {
  // Get all cities
  static async getAllCities(req, res) {
    try {
      const cities = await CinemaModel.getAllCities();
      res.status(200).json({
        success: true,
        data: cities,
        message: 'Cities fetched successfully',
      });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Get cinemas by city
  static async getCinemasByCity(req, res) {
    try {
      const { city } = req.params;
      const cinemas = await CinemaModel.getCinemasByCity(city);
      res.status(200).json({
        success: true,
        data: cinemas,
        message: `Cinemas in ${city} fetched successfully`,
      });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Get cinema details
  static async getCinemaDetail(req, res) {
    try {
      const { id } = req.params;
      const cinema = await CinemaModel.getCinemaById(id);
      if (!cinema) {
        return res.status(404).json({ success: false, error: 'Cinema not found' });
      }
      res.status(200).json({ success: true, data: cinema });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
}

class AuthController {
  // Sign up - Register new user
  static async signUp(req, res) {
    try {
      const { name, email, password, confirmPassword, phone, city } = req.body;

      // Validation
      if (!name || !email || !password || !confirmPassword) {
        return res.status(400).json({
          success: false,
          error: 'Name, email, and password are required'
        });
      }

      if (password !== confirmPassword) {
        return res.status(400).json({
          success: false,
          error: 'Passwords do not match'
        });
      }

      if (password.length < 6) {
        return res.status(400).json({
          success: false,
          error: 'Password must be at least 6 characters'
        });
      }

      // Check if email already exists
      const existingUser = await UserModel.getUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({
          success: false,
          error: 'Email already registered'
        });
      }

      // Create user (in production, password should be hashed)
      const userId = await UserModel.createUser({
        name,
        email,
        password, // In production, hash this with bcrypt
        phone: phone || null,
        city: city || 'Chennai'
      });

      res.status(201).json({
        success: true,
        data: { userId, email },
        message: 'Sign up successful! Please sign in.'
      });

    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Sign in - Authenticate user
  static async signIn(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          success: false,
          error: 'Email and password are required'
        });
      }

      // Get user with password for authentication
      const user = await UserModel.getUserForAuth(email);

      if (!user) {
        return res.status(401).json({
          success: false,
          error: 'Invalid email or password'
        });
      }

      // Simple password check (in production, use bcrypt.compare)
      if (user.password_hash !== password) {
        return res.status(401).json({
          success: false,
          error: 'Invalid email or password'
        });
      }

      // In production, generate JWT token here
      const sessionToken = Buffer.from(`${user.id}:${email}:${Date.now()}`).toString('base64');

      res.status(200).json({
        success: true,
        data: {
          userId: user.id,
          name: user.name,
          email: user.email,
          sessionToken
        },
        message: 'Sign in successful!'
      });

    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Get user profile
  static async getUserProfile(req, res) {
    try {
      const { userId } = req.params;

      const user = await UserModel.getUserById(userId);
      if (!user) {
        return res.status(404).json({
          success: false,
          error: 'User not found'
        });
      }

      res.status(200).json({
        success: true,
        data: user
      });

    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Update user profile
  static async updateProfile(req, res) {
    try {
      const { userId } = req.params;
      const { name, phone, city } = req.body;

      const updated = await UserModel.updateUser(userId, { name, phone, city });

      if (!updated) {
        return res.status(404).json({
          success: false,
          error: 'User not found'
        });
      }

      const user = await UserModel.getUserById(userId);

      res.status(200).json({
        success: true,
        data: user,
        message: 'Profile updated successfully'
      });

    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Sign out (client-side primarily, but can clear server-side sessions if needed)
  static async signOut(req, res) {
    try {
      // In production, invalidate the JWT token or session
      res.status(200).json({
        success: true,
        message: 'Signed out successfully'
      });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
}

module.exports = {
  MovieController,
  BookingController,
  CinemaController,
  AuthController
};
