-- MovixFlix Database Schema
-- Create database
CREATE DATABASE movixflix;
USE movixflix;

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  phone_number VARCHAR(20),
  profile_picture VARCHAR(500),
  is_premium BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Categories Table
CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Movies/Content Table
CREATE TABLE IF NOT EXISTS movies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  cover_image VARCHAR(500) NOT NULL,
  trailer_url VARCHAR(500),
  release_date DATE,
  duration INT, -- in minutes
  rating DECIMAL(3,1) DEFAULT 0.0,
  view_count INT DEFAULT 0,
  is_premium BOOLEAN DEFAULT FALSE,
  category_id INT,
  genre VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- 4. Episodes Table (for series)
CREATE TABLE IF NOT EXISTS episodes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  movie_id INT NOT NULL,
  episode_number INT NOT NULL,
  title VARCHAR(255),
  description TEXT,
  video_url VARCHAR(500),
  duration INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
  UNIQUE KEY unique_episode (movie_id, episode_number)
);

-- 5. Subscriptions Table
CREATE TABLE IF NOT EXISTS subscriptions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  plan_type VARCHAR(50) NOT NULL, -- 'monthly', 'yearly'
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  status VARCHAR(20) DEFAULT 'active', -- 'active', 'expired', 'cancelled'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 6. Watch History Table
CREATE TABLE IF NOT EXISTS watch_history (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  movie_id INT NOT NULL,
  episode_id INT,
  watch_time INT DEFAULT 0, -- seconds watched
  last_watched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  completed BOOLEAN DEFAULT FALSE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
  FOREIGN KEY (episode_id) REFERENCES episodes(id) ON DELETE SET NULL
);

-- 7. Favorites Table
CREATE TABLE IF NOT EXISTS favorites (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  movie_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
  UNIQUE KEY unique_favorite (user_id, movie_id)
);

-- 8. Ratings Table
CREATE TABLE IF NOT EXISTS ratings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  movie_id INT NOT NULL,
  rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
  UNIQUE KEY unique_rating (user_id, movie_id)
);

-- Insert default categories
INSERT INTO categories (name, description) VALUES
('Home', 'All content'),
('Anime', 'Japanese animated series and movies'),
('K-Drama', 'Korean drama series'),
('Movies', 'Feature films'),
('Horror', 'Horror and thriller content'),
('Romance', 'Romantic movies and series'),
('Fantasy', 'Fantasy and magical content'),
('Variety Show', 'Entertainment and variety shows'),
('Comedy', 'Comedy movies and series')
ON DUPLICATE KEY UPDATE name=name;

-- Insert sample movies (23 movies as requested) - HD Images
INSERT INTO movies (title, description, cover_image, category_id, genre, is_premium, rating, view_count) VALUES
('The Dark Knight', 'Batman faces the Joker in this epic superhero film', 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&q=90', 4, 'Action', FALSE, 9.0, 1500000),
('Inception', 'A mind-bending sci-fi thriller about dreams', 'https://images.unsplash.com/photo-1536440136628-6c2d2e5d3c71?w=1920&q=90', 4, 'Sci-Fi', TRUE, 8.8, 1200000),
('Parasite', 'A Korean thriller about class struggle', 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&q=90', 3, 'Thriller', FALSE, 8.6, 980000),
('Spirited Away', 'A magical anime adventure', 'https://images.unsplash.com/photo-1536440136628-6c2d2e5d3c71?w=1920&q=90', 2, 'Fantasy', FALSE, 9.2, 1100000),
('The Notebook', 'A timeless romantic love story', 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&q=90', 6, 'Romance', FALSE, 8.1, 850000),
('The Conjuring', 'A terrifying horror film based on true events', 'https://images.unsplash.com/photo-1536440136628-6c2d2e5d3c71?w=1920&q=90', 5, 'Horror', TRUE, 7.5, 650000),
('Game of Thrones', 'Epic fantasy series about power and politics', 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&q=90', 7, 'Fantasy', TRUE, 9.3, 2000000),
('Crash Landing on You', 'A romantic K-drama about star-crossed lovers', 'https://images.unsplash.com/photo-1536440136628-6c2d2e5d3c71?w=1920&q=90', 3, 'Romance', FALSE, 8.9, 950000),
('Attack on Titan', 'Intense anime about humanity vs titans', 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&q=90', 2, 'Action', TRUE, 9.5, 1800000),
('The Office', 'Hilarious workplace comedy series', 'https://images.unsplash.com/photo-1536440136628-6c2d2e5d3c71?w=1920&q=90', 9, 'Comedy', FALSE, 8.9, 1400000),
('Interstellar', 'Space exploration and time travel epic', 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&q=90', 4, 'Sci-Fi', TRUE, 8.6, 1050000),
('Squid Game', 'Deadly survival game K-drama', 'https://images.unsplash.com/photo-1536440136628-6c2d2e5d3c71?w=1920&q=90', 3, 'Thriller', FALSE, 8.7, 1900000),
('Your Name', 'Beautiful anime romance about time and fate', 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&q=90', 2, 'Romance', FALSE, 8.4, 920000),
('The Exorcist', 'Classic horror film about demonic possession', 'https://images.unsplash.com/photo-1536440136628-6c2d2e5d3c71?w=1920&q=90', 5, 'Horror', TRUE, 8.0, 750000),
('Harry Potter Series', 'Magical fantasy adventure series', 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&q=90', 7, 'Fantasy', TRUE, 8.7, 1600000),
('Goblin', 'Fantasy romance K-drama', 'https://images.unsplash.com/photo-1536440136628-6c2d2e5d3c71?w=1920&q=90', 3, 'Fantasy', FALSE, 8.8, 880000),
('One Piece', 'Epic anime adventure series', 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&q=90', 2, 'Adventure', TRUE, 9.0, 1700000),
('The Matrix', 'Revolutionary sci-fi action film', 'https://images.unsplash.com/photo-1536440136628-6c2d2e5d3c71?w=1920&q=90', 4, 'Sci-Fi', FALSE, 8.7, 1300000),
('It', 'Horrifying clown horror film', 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&q=90', 5, 'Horror', TRUE, 7.3, 680000),
('Titanic', 'Epic romantic disaster film', 'https://images.unsplash.com/photo-1536440136628-6c2d2e5d3c71?w=1920&q=90', 6, 'Romance', FALSE, 7.8, 1100000),
('Demon Slayer', 'Stunning anime about demon hunters', 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&q=90', 2, 'Action', TRUE, 9.1, 1500000),
('Stranger Things', 'Nostalgic sci-fi horror series', 'https://images.unsplash.com/photo-1536440136628-6c2d2e5d3c71?w=1920&q=90', 7, 'Horror', TRUE, 8.7, 1250000),
('The Witcher', 'Fantasy series about monster hunter', 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&q=90', 7, 'Fantasy', FALSE, 8.2, 980000)
ON DUPLICATE KEY UPDATE title=title;





