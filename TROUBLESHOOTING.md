# Troubleshooting Registration Issues

## Quick Fix Steps

### 1. Check Database Connection

First, test if your database is connected properly:

1. Make sure your Next.js dev server is running (`npm run dev`)
2. Open your browser and go to: `http://localhost:3000/api/test-db`
3. You should see a JSON response

**If you see an error:**
- Check if MySQL is running
- Verify your `.env.local` file exists and has correct credentials
- Make sure the database `movixflix` exists

### 2. Verify Environment Variables

Create or check your `.env.local` file in the root directory:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_actual_mysql_password
DB_NAME=movixflix
JWT_SECRET=your-secret-key-here
```

**Important:**
- No spaces around the `=` sign
- Replace `your_actual_mysql_password` with your real MySQL password
- If your MySQL has no password, leave it empty: `DB_PASSWORD=`

### 3. Check Database Setup

Make sure the database and tables exist:

1. Open MySQL command line or MySQL Workbench
2. Run: `SHOW DATABASES;` - you should see `movixflix`
3. Run: `USE movixflix;`
4. Run: `SHOW TABLES;` - you should see tables like `users`, `movies`, etc.

If tables don't exist, run the schema:
```bash
mysql -u root -p movixflix < database/schema.sql
```

### 4. Check Server Console

When you try to register, check the terminal where `npm run dev` is running. You should see error messages like:

- `Database query error: ...` - This shows the actual database error
- `Registration error: ...` - This shows what went wrong

### 5. Common Error Messages

**"Cannot connect to database"**
- MySQL service is not running
- Start MySQL service (Windows: Services → MySQL)

**"Database access denied"**
- Wrong username or password in `.env.local`
- Check your MySQL credentials

**"Database does not exist"**
- Run: `CREATE DATABASE movixflix;`
- Then import the schema

**"Table 'users' doesn't exist"**
- Import the schema: `mysql -u root -p movixflix < database/schema.sql`

**"Email already registered"**
- Try a different email address
- Or delete the existing user from database

### 6. Test Database Connection Manually

You can test the connection using the test endpoint:

```bash
# In browser or using curl
curl http://localhost:3000/api/test-db
```

Or visit: `http://localhost:3000/api/test-db` in your browser

### 7. Check Browser Console

1. Open browser Developer Tools (F12)
2. Go to Console tab
3. Try to register again
4. Look for any JavaScript errors

### 8. Verify MySQL is Running

**Windows:**
- Open Services (Win + R, type `services.msc`)
- Find "MySQL" service
- Make sure it's "Running"
- If not, right-click → Start

**Or using Command Prompt:**
```bash
net start MySQL
```

### 9. Reset Database (if needed)

If you want to start fresh:

```sql
DROP DATABASE IF EXISTS movixflix;
CREATE DATABASE movixflix;
```

Then import schema again:
```bash
mysql -u root -p movixflix < database/schema.sql
```

### 10. Check File Permissions

Make sure:
- `.env.local` file is readable
- You have write permissions in the project directory
- MySQL user has proper permissions

## Still Having Issues?

1. **Check the terminal output** when you try to register - it will show the exact error
2. **Check browser console** (F12 → Console tab) for client-side errors
3. **Test database connection** using `/api/test-db` endpoint
4. **Verify all environment variables** are set correctly
5. **Make sure MySQL is running** and accessible

## Getting Help

When asking for help, provide:
- The error message from the terminal
- The error message from browser console
- Your `.env.local` configuration (without the password)
- MySQL version
- Operating system




