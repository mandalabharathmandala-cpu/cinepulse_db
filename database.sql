-- ═════════════════════════════════════════════════════════════
-- CinePulse Database Schema
-- Local MySQL Setup
-- ═════════════════════════════════════════════════════════════

-- Drop existing tables (if any)
-- DROP TABLE IF EXISTS bookings;
-- DROP TABLE IF EXISTS showtimes;
-- DROP TABLE IF EXISTS users;
-- DROP TABLE IF EXISTS cinemas;
-- DROP TABLE IF EXISTS movies;

-- ─── MOVIES TABLE ───
CREATE TABLE IF NOT EXISTS movies (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  languages JSON,
  genres JSON,
  certification VARCHAR(10),
  rating DECIMAL(3,1),
  votes VARCHAR(10),
  price INT,
  duration VARCHAR(10),
  poster_url VARCHAR(500),
  image_path VARCHAR(255) NOT NULL,
  release_date VARCHAR(50),
  now_showing BOOLEAN DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_now_showing (now_showing),
  INDEX idx_title (title)
);

-- ─── CINEMAS TABLE ───
CREATE TABLE IF NOT EXISTS cinemas (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  city VARCHAR(100) NOT NULL,
  address VARCHAR(500),
  phone VARCHAR(20),
  website VARCHAR(255),
  screens INT DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_city (city),
  INDEX idx_name (name)
);

-- ─── SHOWTIMES TABLE ───
CREATE TABLE IF NOT EXISTS showtimes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  movie_id INT NOT NULL,
  cinema_id INT NOT NULL,
  show_date DATE NOT NULL,
  show_time TIME NOT NULL,
  format VARCHAR(20) DEFAULT '2D',
  available_seats INT DEFAULT 150,
  total_seats INT DEFAULT 150,
  price INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
  FOREIGN KEY (cinema_id) REFERENCES cinemas(id) ON DELETE CASCADE,
  INDEX idx_movie_id (movie_id),
  INDEX idx_cinema_id (cinema_id),
  INDEX idx_show_date (show_date)
);

-- ─── USERS TABLE ───
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE,
  phone VARCHAR(20) UNIQUE,
  city VARCHAR(100),
  password_hash VARCHAR(255),
  is_verified BOOLEAN DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_phone (phone)
);

-- ─── BOOKINGS TABLE ───
CREATE TABLE IF NOT EXISTS bookings (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  movie_id INT NOT NULL,
  movie_name VARCHAR(255),
  showtime_id INT NOT NULL,
  num_tickets INT NOT NULL,
  total_price INT NOT NULL,
  status VARCHAR(20) DEFAULT 'confirmed',
  booking_date DATETIME DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
  FOREIGN KEY (showtime_id) REFERENCES showtimes(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_movie_id (movie_id),
  INDEX idx_status (status)
);

-- ─── SAMPLE DATA ───

-- Insert sample cinemas
INSERT INTO cinemas (name, city, address, phone, screens) VALUES
('PVR Cinemas Chennai', 'Chennai', '100 Feet Road, Kodambakkam, Chennai', '+91-44-4444-4444', 8),
('IMAX Mumbai Central', 'Mumbai', 'Fort, Mumbai', '+91-22-6666-6666', 6),
('Inox Delhi Ambience', 'Delhi-NCR', 'Ambience Mall, Vasant Kunj', '+91-11-4111-1111', 7),
('Cinepolis Bengaluru', 'Bengaluru', 'Forum Mall, Whitefield', '+91-80-2299-9999', 6),
('Cinemax Hyderabad', 'Hyderabad', 'Galleria Shopping Mall', '+91-40-6666-5555', 5),
('Kochi Cineplex', 'Kochi', 'Lulu Mall, Kochi', '+91-95-2222-1111', 4);

-- Insert sample users
INSERT INTO users (name, email, phone, city) VALUES
('Arjun Sharma', 'arjun.sharma@email.com', '9876543210', 'Chennai'),
('Priya Krishnan', 'priya.k@email.com', '9876543211', 'Chennai'),
('Ravi Kumar', 'ravi.kumar@email.com', '9876543212', 'Mumbai'),
('Ananya Iyer', 'ananya.iyer@email.com', '9876543213', 'Bengaluru'),
('Vikram Nair', 'vikram.nair@email.com', '9876543214', 'Hyderabad');

-- ═════════════════════════════════════════════════════════════
-- Useful Queries for Testing
-- ═════════════════════════════════════════════════════════════

-- Get all movies
-- SELECT * FROM movies LIMIT 10;

-- Get cinemas in a city
-- SELECT * FROM cinemas WHERE city = 'Chennai';

-- Get showtimes for a movie
-- SELECT st.*, m.title, c.name FROM showtimes st
-- JOIN movies m ON st.movie_id = m.id
-- JOIN cinemas c ON st.cinema_id = c.id
-- WHERE m.id = 1;

-- Get user bookings
-- SELECT b.*, m.title, c.name FROM bookings b
-- JOIN movies m ON b.movie_id = m.id
-- JOIN cinemas c ON st.cinema_id = c.id
-- WHERE b.user_id = 1;

-- Count bookings by status
-- SELECT status, COUNT(*) FROM bookings GROUP BY status;

-- ═════════════════════════════════════════════════════════════
