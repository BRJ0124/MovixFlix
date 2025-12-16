# MovixFlix Setup Guide

## Quick Start

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Set Up MySQL Database

1. **Install MySQL** (if not already installed)
   - Windows: Download from https://dev.mysql.com/downloads/installer/
   - Or use XAMPP/WAMP which includes MySQL

2. **Start MySQL Service**
   - Windows: Open Services and start MySQL service
   - Or use XAMPP Control Panel to start MySQL

3. **Create Database**
   ```sql
   CREATE DATABASE movixflix;
   ```

4. **Import Schema**
   ```bash
   mysql -u root -p movixflix < database/schema.sql
   ```
   
   Or using MySQL Workbench:
   - Open MySQL Workbench
   - Connect to your MySQL server
   - File → Open SQL Script → Select `database/schema.sql`
   - Execute the script

### Step 3: Configure Environment Variables

Create `.env.local` file in the root directory:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password_here
DB_NAME=movixflix
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

**Important**: Replace `your_mysql_password_here` with your actual MySQL root password.

### Step 4: Run the Application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Default Test Accounts

After running the schema, you can:
1. Sign up with a new account
2. Or use the sample data that's already in the database

## Troubleshooting

### Database Connection Error
- Make sure MySQL is running
- Check your database credentials in `.env.local`
- Verify the database `movixflix` exists

### Port Already in Use
- Change the port: `npm run dev -- -p 3001`

### Module Not Found Errors
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

### Image Loading Issues
- Images use placeholder URLs from Unsplash
- In production, implement proper image hosting

## Windows-Specific Notes

1. **MySQL Installation**:
   - Use MySQL Installer for Windows
   - Or use XAMPP (includes MySQL, Apache, PHP)
   - Default MySQL port: 3306

2. **Command Line**:
   - Use PowerShell or Command Prompt
   - For MySQL commands, add MySQL to PATH or use full path

3. **Environment Variables**:
   - Create `.env.local` in the project root
   - Make sure there are no spaces around `=`

## Next Steps

1. Sign up for a new account
2. Browse the dashboard
3. Try searching for movies
4. Upgrade to Premium to access all content
5. Update your profile

## Production Deployment

Before deploying to production:
1. Change `JWT_SECRET` to a strong random string
2. Use environment variables for all sensitive data
3. Set up proper image hosting (AWS S3, Cloudinary, etc.)
4. Implement video streaming service
5. Add SSL/HTTPS
6. Set up proper error logging
7. Add rate limiting to API routes





