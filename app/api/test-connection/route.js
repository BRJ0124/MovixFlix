// app/api/test-connection/route.js
import { query } from '@/lib/db';

export async function GET() {
  try {
    // Test 1: Basic connection
    const test1 = await query('SELECT 1+1 as result');
    
    // Test 2: Check users table
    const users = await query('SELECT COUNT(*) as count FROM users');
    
    // Test 3: Get Jay's data (ID 1)
    const jay = await query('SELECT * FROM users WHERE id = 1');
    
    return Response.json({
      success: true,
      message: '✅ Database connection SUCCESSFUL!',
      tests: {
        connection: '✅ Working',
        usersTable: `✅ Found ${users[0].count} users`,
        userJay: jay.length > 0 ? '✅ Found user Jay' : '❌ Jay not found'
      },
      jayData: jay[0] || null
    });
  } catch (error) {
    return Response.json({
      success: false,
      error: error.message,
      code: error.code,
      sqlState: error.sqlState,
      help: [
        '1. Make sure MySQL is running (XAMPP/WAMP)',
        '2. Check if movixflix database exists',
        '3. Verify username: root, password: (empty)',
        '4. Check port 3306 is open'
      ]
    }, { status: 500 });
  }
}