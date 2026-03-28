-- ═════════════════════════════════════════════════════════════
-- Sample/Seed Data for CinePulse - LOCAL MYSQL
-- Execute this after running database.sql
-- Movie images are stored in public/images/movies/ folder
-- ═════════════════════════════════════════════════════════════

-- Insert sample movies (Popular now-showing movies)
-- Image paths are relative to public/images/movies/
INSERT INTO movies (title, languages, genres, certification, rating, votes, price, duration, poster_url, image_path, release_date, now_showing) VALUES

-- HINDI
('Chhaava', '["Hindi"]', '["Historical","Action"]', 'UA', 9.1, '680K', 280, '3h 31m', 'https://image.tmdb.org/t/p/w342/x6LuZ5UYqJi0CAuDMqmRMJjDhqg.jpg', '/images/movies/chhaava.jpg', '2024-03-14', 1),
('Pushpa: The Rule', '["Hindi","Telugu","Tamil"]', '["Action","Crime"]', 'A', 9.2, '1.8M', 280, '2h 59m', 'https://image.tmdb.org/t/p/w342/jVr28YOT5QxoRWwUMlKrHHqcNEE.jpg', '/images/movies/pushpa-rule.jpg', '2024-02-20', 1),
('Stree 3', '["Hindi"]', '["Comedy","Horror"]', 'UA', 9.0, '890K', 240, '2h 24m', 'https://image.tmdb.org/t/p/w342/7c7SZKaLvOTwfMfS3GwU8TUKKhb.jpg', '/images/movies/stree-3.jpg', '2024-03-10', 1),
('Animal Park', '["Hindi","Telugu"]', '["Action","Drama"]', 'A', 8.4, '520K', 260, '2h 45m', 'https://image.tmdb.org/t/p/w342/mVXTSEiiFvUMEjNcnS5FjRMRFTl.jpg', '/images/movies/animal-park.jpg', '2024-02-14', 1),
('Jawan 2', '["Hindi","Tamil","Telugu"]', '["Action","Thriller"]', 'UA', 8.9, '650K', 280, '2h 53m', 'https://image.tmdb.org/t/p/w342/fqC5Q0MifGiVGcFm8ztBuqNi3Gb.jpg', '/images/movies/jawan-2.jpg', '2024-03-05', 1),

-- TAMIL
('Dhurandhar The Revenge', '["Tamil","Telugu","Hindi"]', '["Action","Thriller"]', 'A', 9.5, '329K', 220, '2h 48m', 'https://image.tmdb.org/t/p/w342/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg', '/images/movies/dhurandhar-revenge.jpg', '2024-01-15', 1),
('Youth', '["Tamil"]', '["Drama","Sports"]', 'UA', 9.0, '15K', 180, '2h 32m', 'https://image.tmdb.org/t/p/w342/xDMIl84Qo5Tsu62c9DGWhmPI67A.jpg', '/images/movies/youth-tamil.jpg', '2024-01-22', 1),
('Happy Raj', '["Tamil","Telugu"]', '["Comedy","Romance"]', 'UA', 8.2, '44K', 160, '2h 20m', 'https://image.tmdb.org/t/p/w342/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg', '/images/movies/happy-raj.jpg', '2024-02-05', 1),
('Thaai Kizhavi', '["Tamil"]', '["Family","Drama"]', 'U', 8.8, '8K', 150, '2h 15m', 'https://image.tmdb.org/t/p/w342/j7EPN3L3J6yYWvhFx2wEJlZpHul.jpg', '/images/movies/thaai-kizhavi.jpg', '2024-02-12', 1),
('Vikram 2', '["Tamil","Telugu","Hindi"]', '["Action","Crime"]', 'A', 9.3, '195K', 250, '2h 56m', 'https://image.tmdb.org/t/p/w342/u3B2YKUjh7eZXfBKRMcJFHMGPgO.jpg', '/images/movies/vikram-2.jpg', '2024-03-01', 1),

-- ENGLISH
('Mission: Impossible — The Final Reckoning', '["English","Hindi"]', '["Action","Thriller"]', 'UA', 9.2, '520K', 320, '3h 14m', 'https://image.tmdb.org/t/p/w342/z53D72EAOxGRqdr7KXXWp9dJiDe.jpg', '/images/movies/mission-impossible-final.jpg', '2024-03-08', 1),
('Project Hail Mary', '["English"]', '["Sci-Fi","Drama"]', 'UA', 9.4, '210K', 300, '2h 54m', 'https://image.tmdb.org/t/p/w342/xDMIl84Qo5Tsu62c9DGWhmPI67A.jpg', '/images/movies/project-hail-mary.jpg', '2024-03-15', 1),
('Avatar: Fire and Ash', '["English","Hindi","Tamil"]', '["Sci-Fi","Action"]', 'UA', 8.8, '680K', 380, '3h 12m', 'https://image.tmdb.org/t/p/w342/vL2l5eLxZbPVGOBpEcBKV22xOYN.jpg', '/images/movies/avatar-fire-ash.jpg', '2024-03-22', 1),
('Deadpool & Wolverine', '["English","Hindi"]', '["Action","Comedy"]', 'A', 8.7, '840K', 350, '2h 48m', 'https://image.tmdb.org/t/p/w342/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg', '/images/movies/deadpool-wolverine.jpg', '2024-02-28', 1),
('Oppenheimer', '["English"]', '["Biography","Drama"]', 'UA', 8.9, '1.2M', 280, '3h 1m', 'https://image.tmdb.org/t/p/w342/ptpr0kGAckfQkJeJIt8st5dglvd.jpg', '/images/movies/oppenheimer.jpg', '2024-01-10', 1),

-- TELUGU
('Biker', '["Telugu","Tamil"]', '["Action","Drama"]', 'UA', 8.5, '68K', 200, '2h 34m', 'https://image.tmdb.org/t/p/w342/xDMIl84Qo5Tsu62c9DGWhmPI67A.jpg', '/images/movies/biker-telugu.jpg', '2024-02-18', 1),
('GOAT', '["Telugu","Tamil","Hindi"]', '["Action","Thriller"]', 'UA', 8.2, '320K', 260, '3h 2m', 'https://image.tmdb.org/t/p/w342/j7EPN3L3J6yYWvhFx2wEJlZpHul.jpg', '/images/movies/goat-telugu.jpg', '2024-02-25', 1),
('Hanuman 2', '["Telugu","Tamil","Hindi"]', '["Action","Mythology"]', 'UA', 9.0, '580K', 260, '2h 41m', 'https://image.tmdb.org/t/p/w342/aosm8NMQ3UyoBVpSxyimorCQykC.jpg', '/images/movies/hanuman-2.jpg', '2024-03-20', 1),

-- MALAYALAM
('Naanu Karunakara', '["Malayalam"]', '["Comedy","Drama"]', 'UA', 8.6, '28K', 180, '2h 18m', 'https://image.tmdb.org/t/p/w342/4m1Au3H2RqE4hKGqDl0q7P3FNez.jpg', '/images/movies/naanu-karunakara.jpg', '2024-02-10', 1),
('Manjummel Boys 2', '["Malayalam","Tamil"]', '["Adventure","Thriller"]', 'UA', 9.1, '280K', 240, '2h 25m', 'https://image.tmdb.org/t/p/w342/7c7SZKaLvOTwfMfS3GwU8TUKKhb.jpg', '/images/movies/manjummel-boys-2.jpg', '2024-03-02', 1),

-- KANNADA
('Chiranjeevi Hanuman', '["Kannada","Hindi"]', '["Action","Mythology"]', 'UA', 8.8, '185K', 220, '2h 50m', 'https://image.tmdb.org/t/p/w342/oFEjBJDY0B2Qg1dB7mKTNdlLaCM.jpg', '/images/movies/chiranjeevi-hanuman.jpg', '2024-02-27', 1),
('KGF Chapter 3', '["Kannada","Hindi","Tamil","Telugu"]', '["Action","Crime"]', 'A', 9.6, '2.8M', 350, '3h 5m', 'https://image.tmdb.org/t/p/w342/aosm8NMQ3UyoBVpSxyimorCQykC.jpg', '/images/movies/kgf-chapter-3.jpg', '2024-03-18', 1);

-- Insert coming soon movies
INSERT INTO movies (title, languages, genres, certification, price, duration, poster_url, image_path, release_date, now_showing) VALUES
('Chiranjeevi Hanuman - The Eternal', '["Hindi","Kannada"]', '["Action","Mythology"]', 'UA', 260, '3h 15m', 'https://image.tmdb.org/t/p/w342/74xTEgt7R36Fpooo50r9T25onhq.jpg', '/images/movies/chiranjeevi-eternal.jpg', '2024-04-02', 0),
('Spider-Man: Brand New Day', '["English","Hindi"]', '["Action","Sci-Fi"]', 'UA', 380, '2h 58m', 'https://image.tmdb.org/t/p/w342/f3s2EL1UgPpyaJJqLkIPePFoYuG.jpg', '/images/movies/spiderman-brand-new.jpg', '2024-04-05', 0),
('RRR 2', '["Telugu","Tamil","Hindi"]', '["Action","Historical"]', 'UA', 350, '3h 8m', 'https://image.tmdb.org/t/p/w342/z53D72EAOxGRqdr7KXXWp9dJiDe.jpg', '/images/movies/rrr-2.jpg', '2024-04-10', 0);

-- Insert showtimes for movies (for Chennai PVR)
INSERT INTO showtimes (movie_id, cinema_id, show_date, show_time, format, available_seats, total_seats, price) VALUES
-- Movie 1 (Dhurandhar The Revenge) - Multiple dates & times
(1, 1, CURDATE(), '10:30:00', '2D', 38, 150, 220),
(1, 1, CURDATE(), '13:00:00', '2D', 6, 150, 220),
(1, 1, CURDATE(), '16:15:00', '2D', 0, 150, 220),
(1, 1, CURDATE(), '19:30:00', '2D', 28, 150, 220),
(1, 1, CURDATE(), '22:45:00', '2D', 45, 150, 220),
(1, 1, DATE_ADD(CURDATE(), INTERVAL 1 DAY), '10:30:00', '2D', 120, 150, 220),
(1, 1, DATE_ADD(CURDATE(), INTERVAL 1 DAY), '13:00:00', '2D', 115, 150, 220),

-- Movie 2 (Youth)
(2, 1, CURDATE(), '10:30:00', '2D', 50, 150, 180),
(2, 1, CURDATE(), '13:00:00', '2D', 85, 150, 180),
(2, 1, CURDATE(), '16:15:00', '2D', 40, 150, 180),

-- Movie 3 (Happy Raj)
(3, 1, CURDATE(), '10:30:00', '2D', 75, 150, 160),
(3, 1, CURDATE(), '13:00:00', '2D', 60, 150, 160),

-- Movie 5 (Vikram 2) in 3D
(5, 1, CURDATE(), '19:30:00', '3D', 95, 150, 280),
(5, 1, CURDATE(), '22:45:00', '3D', 110, 150, 280),

-- Movie 6 (Mission Impossible) in IMAX
(6, 2, CURDATE(), '18:00:00', 'IMAX', 45, 150, 380),
(6, 2, CURDATE(), '21:00:00', 'IMAX', 60, 150, 380);

-- Insert sample users
INSERT INTO users (name, email, phone, city) VALUES
('Arjun Sharma', 'arjun.sharma@email.com', '9876543210', 'Chennai'),
('Priya Krishnan', 'priya.k@email.com', '9876543211', 'Chennai'),
('Ravi Kumar', 'ravi.kumar@email.com', '9876543212', 'Mumbai'),
('Ananya Iyer', 'ananya.iyer@email.com', '9876543213', 'Bengaluru'),
('Vikram Nair', 'vikram.nair@email.com', '9876543214', 'Hyderabad'),
('Divya Menon', 'divya.menon@email.com', '9876543215', 'Kochi'),
('Karthik Rajan', 'karthik.r@email.com', '9876543216', 'Chennai'),
('Sneha Pillai', 'sneha.p@email.com', '9876543217', 'Pune'),
('Arun Babu', 'arun.babu@email.com', '9876543218', 'Delhi'),
('Nithya Suresh', 'nithya.s@email.com', '9876543219', 'Chennai');

-- Insert sample bookings
INSERT INTO bookings (user_id, movie_id, showtime_id, num_tickets, total_price, status) VALUES
(1, 1, 1, 2, 440, 'confirmed'),
(2, 1, 2, 3, 660, 'confirmed'),
(3, 6, 15, 4, 1520, 'confirmed'),
(4, 2, 8, 2, 360, 'confirmed'),
(5, 5, 13, 3, 840, 'confirmed'),
(1, 3, 10, 2, 320, 'confirmed'),
(6, 3, 11, 4, 640, 'confirmed'),
(7, 1, 7, 1, 220, 'confirmed'),
(8, 2, 9, 2, 360, 'pending'),
(9, 6, 16, 3, 1140, 'confirmed');

-- ═════════════════════════════════════════════════════════════
-- Verification Queries (Run these to verify data)
-- ═════════════════════════════════════════════════════════════

-- Count records
-- SELECT 
--   (SELECT COUNT(*) FROM movies) as total_movies,
--   (SELECT COUNT(*) FROM cinemas) as total_cinemas,
--   (SELECT COUNT(*) FROM showtimes) as total_showtimes,
--   (SELECT COUNT(*) FROM users) as total_users,
--   (SELECT COUNT(*) FROM bookings) as total_bookings;

-- Get all movies
-- SELECT title, rating, price FROM movies WHERE now_showing = 1;

-- Get showtimes with details
-- SELECT m.title, c.name, st.show_date, st.show_time, st.format, st.available_seats
-- FROM showtimes st
-- JOIN movies m ON st.movie_id = m.id
-- JOIN cinemas c ON st.cinema_id = c.id;

-- Get user bookings with details
-- SELECT u.name, m.title, c.name as cinema, st.show_date, st.show_time, b.num_tickets, b.total_price
-- FROM bookings b
-- JOIN users u ON b.user_id = u.id
-- JOIN movies m ON b.movie_id = m.id
-- JOIN showtimes st ON b.showtime_id = st.id
-- JOIN cinemas c ON st.cinema_id = c.id;
