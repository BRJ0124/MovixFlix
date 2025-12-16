// Database Initialization Script
// Run this with: node scripts/init-db.js
// Make sure MySQL is running and credentials are correct

const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: '.env.local' });

async function initDatabase() {
  let connection;
  
  try {
    // Connect to MySQL server (without database)
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || ''
    });

    console.log('Connected to MySQL server');

    // Create database if it doesn't exist
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME || 'movixflix'}`);
    console.log(`Database '${process.env.DB_NAME || 'movixflix'}' created or already exists`);

    // Switch to the database
    await connection.query(`USE ${process.env.DB_NAME || 'movixflix'}`);

    // Read and execute schema file
    const schemaPath = path.join(__dirname, '..', 'database', 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    
    // Split by semicolons and execute each statement
    const statements = schema
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0 && !s.startsWith('--') && !s.startsWith('/*'));

    for (const statement of statements) {
      if (statement) {
        try {
          await connection.query(statement);
        } catch (error) {
          // Ignore errors for statements that might already exist
          if (!error.message.includes('already exists') && !error.message.includes('Duplicate')) {
            console.error('Error executing statement:', error.message);
          }
        }
      }
    }

    console.log('Database schema initialized successfully!');
    console.log('Sample data inserted!');
    console.log('\nYou can now start the application with: npm run dev');

  } catch (error) {
    console.error('Error initializing database:', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

initDatabase();





