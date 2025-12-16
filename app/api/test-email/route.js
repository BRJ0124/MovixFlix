import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function POST(request) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();
    
    // Check if email exists
    const existingUser = await query(
      'SELECT id, email FROM users WHERE LOWER(TRIM(email)) = ?',
      [normalizedEmail]
    );

    return NextResponse.json({
      email: normalizedEmail,
      exists: Array.isArray(existingUser) && existingUser.length > 0,
      count: Array.isArray(existingUser) ? existingUser.length : 0,
      results: existingUser
    });

  } catch (error) {
    return NextResponse.json({
      error: error.message,
      code: error.code
    }, { status: 500 });
  }
}




