import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(request) {
  try {
    // Test database connection
    const result = await query('SELECT 1 as test');
    return NextResponse.json({
      success: true,
      message: 'Database connection successful',
      test: result
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error.message,
      code: error.code,
      sqlState: error.sqlState,
      message: 'Database connection failed. Please check:',
      checks: [
        '1. MySQL service is running',
        '2. .env.local file exists with correct credentials',
        '3. Database "movixflix" exists',
        '4. User has proper permissions'
      ]
    }, { status: 500 });
  }
}




