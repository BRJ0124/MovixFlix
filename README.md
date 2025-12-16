# MovixFlix - Netflix-like Streaming Platform

A full-stack Next.js application for streaming movies and series, similar to Netflix/LokLok.

## Features

- **User Authentication**: Secure sign up and sign in with password validation
- **Movie Library**: Browse movies, series, anime, K-dramas by category
- **Premium Subscription**: Upgrade to premium for full access
- **Search Functionality**: Search for movies and series
- **Watch History**: Track what you've watched
- **Profile Management**: Update profile with picture upload
- **Rankings**: Hot list, high score, and latest releases
- **Categories**: Horror, Romance, Fantasy, Comedy, Variety Show, and more

## Technology Stack

- **Frontend**: Next.js 16 (React 19)
- **Backend**: Next.js API Routes
- **Database**: MySQL
- **Styling**: Tailwind CSS
- **Icons**: React Icons

## Database Schema

The application uses 8 relational tables:
1. `users` - User accounts and profiles
2. `categories` - Content categories
3. `movies` - Movies and series content
4. `episodes` - Episodes for series
5. `subscriptions` - Premium subscriptions
6. `watch_history` - User watch history
7. `favorites` - User favorite content
8. `ratings` - User ratings for content

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Database Setup

1. Make sure MySQL is installed and running on your system
2. Create a new database:
   ```sql
   CREATE DATABASE movixflix;
   ```
3. Run the schema file to create tables and insert sample data:
   ```bash
   mysql -u root -p movixflix < database/schema.sql
   ```

### 3. Environment Variables

Create a `.env.local` file in the root directory:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=movixflix
JWT_SECRET=your-secret-key-change-in-production
```

### 4. Run the Application

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Project Structure

```
movixflix/
├── app/
│   ├── api/              # API routes
│   │   ├── auth/         # Authentication endpoints
│   │   ├── movies/       # Movie endpoints
│   │   ├── categories/   # Category endpoints
│   │   ├── subscriptions/# Subscription endpoints
│   │   └── user/         # User profile endpoints
│   ├── dashboard/        # Dashboard page
│   ├── library/          # Library page
│   ├── profile/          # Profile page
│   ├── signin/           # Sign in page
│   ├── signup/           # Sign up page
│   └── watch/            # Watch page
├── components/
│   ├── auth/             # Authentication components
│   └── dashboard/        # Dashboard components
├── lib/
│   ├── db.js            # Database connection
│   └── auth.js           # Authentication utilities
├── database/
│   └── schema.sql       # Database schema
└── public/              # Static assets
```

## Password Requirements

- Password must start with a capital letter
- Minimum 8 characters
- Must match confirm password

## Premium Features

- Unlimited access to all content
- HD and 4K quality streaming
- Watch on multiple devices
- Download for offline viewing
- Ad-free experience
- Early access to new releases

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Movies
- `GET /api/movies` - Get movies (with filters)
- `GET /api/movies/[id]` - Get movie details

### Categories
- `GET /api/categories` - Get all categories

### Rankings
- `GET /api/rankings?type=hot` - Get hot list
- `GET /api/rankings?type=high_score` - Get high score
- `GET /api/rankings?type=latest` - Get latest

### Subscriptions
- `POST /api/subscriptions` - Create subscription
- `GET /api/subscriptions` - Get user subscriptions

### User Profile
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile

### Watch History
- `POST /api/watch-history` - Update watch history
- `GET /api/watch-history` - Get watch history

## Development

The application uses:
- Next.js App Router
- Server Components and Client Components
- API Routes for backend functionality
- MySQL connection pooling for database operations
- JWT for authentication
- bcryptjs for password hashing

## Notes

- Sample data is included in the schema.sql file (23 movies)
- Images use placeholder URLs from Unsplash
- In production, implement proper image upload to cloud storage
- Video playback integration needed (Video.js, Plyr, etc.)
- Add proper error boundaries and loading states
- Implement rate limiting for API routes
- Add email verification for user registration

## License

This project is for educational purposes.
