# MovixFlix Setup Checklist

Use this checklist to verify your installation is complete and working.

## Pre-Installation

- [ ] Node.js installed (v18 or higher)
- [ ] MySQL installed and running
- [ ] Code editor ready (VS Code recommended)

## Installation Steps

- [ ] Run `npm install` successfully
- [ ] Created `.env.local` file with database credentials
- [ ] Database `movixflix` created
- [ ] Schema imported (ran `database/schema.sql` or `npm run init-db`)
- [ ] MySQL service is running

## Application Testing

### Home Page
- [ ] Home page loads at `http://localhost:3000`
- [ ] Shows MovixFlix branding
- [ ] "Get Started" button works
- [ ] "Sign In" button works

### Sign Up Page
- [ ] Navigate to `/signup`
- [ ] Form displays correctly
- [ ] All fields visible (Name, Email, Password, Confirm Password, Phone)
- [ ] Terms checkbox present
- [ ] "SIGN UP" button functional
- [ ] "Have an account? SIGN IN" link works
- [ ] Password validation works (capital first letter)
- [ ] Can create new account successfully
- [ ] Redirects to dashboard after signup

### Sign In Page
- [ ] Navigate to `/signin`
- [ ] Form displays correctly
- [ ] Email and Password fields visible
- [ ] "SIGN IN" button functional
- [ ] "Don't have an account? SIGN UP" link works
- [ ] Can login with created account
- [ ] Redirects to dashboard after login

### Dashboard
- [ ] Dashboard loads after login
- [ ] Hamburger menu (☰) visible in top-left
- [ ] Search bar visible
- [ ] Premium button visible (if not premium)
- [ ] Slideshow displays (6 images)
- [ ] Limited time offer banner visible
- [ ] Movie sections display:
  - [ ] Trending Now
  - [ ] HOT LIST
  - [ ] HIGH SCORE
  - [ ] The Time is Running
  - [ ] Latest Hit Series
  - [ ] Popular Fantasy Series
- [ ] Movies display with images
- [ ] Can click on movies
- [ ] Premium content shows lock icon

### Hamburger Menu
- [ ] Click hamburger menu opens sidebar
- [ ] User profile visible in sidebar
- [ ] Categories listed:
  - [ ] Home
  - [ ] Anime
  - [ ] K-Drama
  - [ ] Movies
  - [ ] Horror
  - [ ] Romance
  - [ ] Fantasy
  - [ ] Variety Show
- [ ] Library section visible:
  - [ ] Full Drama Series
  - [ ] Movies
  - [ ] Anime
  - [ ] Variety Shows
  - [ ] Talk Shows
- [ ] Categories section visible
- [ ] Profile link works
- [ ] Logout button works

### Search Functionality
- [ ] Type in search bar
- [ ] Search results display
- [ ] Can click on search results
- [ ] Search works across titles

### Category Navigation
- [ ] Click on category in sidebar
- [ ] Dashboard filters by category
- [ ] Movies update based on category
- [ ] Can navigate between categories

### Library Page
- [ ] Navigate to `/library`
- [ ] Page loads correctly
- [ ] Categories section visible
- [ ] Movies display with cover images
- [ ] Can filter by type (movies, anime, variety, talk)

### Premium Features
- [ ] Click Premium button
- [ ] Premium modal opens
- [ ] Monthly and Yearly plans visible
- [ ] Can select plan
- [ ] Subscribe button works
- [ ] After subscription, premium status updates
- [ ] Premium content becomes accessible

### Limited Access Modal
- [ ] Click on premium content (non-premium user)
- [ ] Limited access modal appears
- [ ] Shows movie title
- [ ] "Upgrade Now" button works
- [ ] "Maybe Later" button closes modal

### Profile Page
- [ ] Navigate to `/profile`
- [ ] Profile page loads
- [ ] User information displays
- [ ] Can update name
- [ ] Can update phone number
- [ ] Can upload profile picture
- [ ] Update button works
- [ ] Changes save successfully

### Watch Page
- [ ] Click on a movie
- [ ] Navigate to `/watch/[id]`
- [ ] Movie details display
- [ ] Cover image visible
- [ ] Description visible
- [ ] Rating and view count visible
- [ ] Play button visible
- [ ] Episodes list (if series)
- [ ] Can select episodes

## Database Verification

- [ ] Users table exists
- [ ] Categories table exists
- [ ] Movies table exists
- [ ] Episodes table exists
- [ ] Subscriptions table exists
- [ ] Watch_history table exists
- [ ] Favorites table exists
- [ ] Ratings table exists
- [ ] Sample data inserted (23 movies)
- [ ] Categories populated (9 categories)

## API Endpoints Testing

- [ ] POST `/api/auth/register` - Creates user
- [ ] POST `/api/auth/login` - Logs in user
- [ ] GET `/api/movies` - Returns movies
- [ ] GET `/api/movies/[id]` - Returns movie details
- [ ] GET `/api/categories` - Returns categories
- [ ] GET `/api/rankings?type=hot` - Returns hot list
- [ ] GET `/api/rankings?type=high_score` - Returns high score
- [ ] GET `/api/rankings?type=latest` - Returns latest
- [ ] POST `/api/subscriptions` - Creates subscription
- [ ] GET `/api/subscriptions` - Returns user subscriptions
- [ ] GET `/api/user/profile` - Returns user profile
- [ ] PUT `/api/user/profile` - Updates user profile
- [ ] POST `/api/watch-history` - Updates watch history
- [ ] GET `/api/watch-history` - Returns watch history

## Common Issues & Solutions

### Database Connection Error
- Check MySQL is running
- Verify credentials in `.env.local`
- Ensure database `movixflix` exists

### Port Already in Use
- Change port: `npm run dev -- -p 3001`
- Or kill process using port 3000

### Module Not Found
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

### Images Not Loading
- Images use placeholder URLs
- Check internet connection
- In production, implement proper image hosting

### Authentication Not Working
- Check JWT_SECRET in `.env.local`
- Verify token storage in localStorage
- Check browser console for errors

## Success Criteria

✅ All checklist items completed
✅ Can sign up new users
✅ Can sign in existing users
✅ Dashboard displays movies
✅ Search works
✅ Premium subscription works
✅ Profile updates work
✅ Navigation flows correctly

## Next Steps

After completing the checklist:
1. Test with multiple user accounts
2. Add more sample content
3. Customize styling
4. Prepare for production deployment
5. Implement video streaming
6. Add payment processing





