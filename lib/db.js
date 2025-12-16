import mysql from 'mysql2/promise';

// Load environment variables
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'movixflix',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

// Log configuration (without password) for debugging
console.log('Database Config:', {
  host: dbConfig.host,
  user: dbConfig.user,
  database: dbConfig.database,
  passwordSet: !!dbConfig.password
});

// Create connection pool
let pool;
try {
  pool = mysql.createPool(dbConfig);
} catch (error) {
  console.error('Failed to create database pool:', error);
  throw error;
}

export async function query(sql, params) {
  try {
    const [results] = await pool.execute(sql, params);
    return results;
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  }
}

export default pool;


