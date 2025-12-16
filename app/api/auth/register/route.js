import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { hashPassword, generateToken } from '@/lib/auth';

export async function POST(request) {
  try {
    const body = await request.json();
    const { full_name, email, password, phone_number } = body;

    // Validation
    if (!full_name || !email || !password) {
      return NextResponse.json(
        { error: 'Full name, email, and password are required' },
        { status: 400 }
      );
    }

    // Normalize email (trim and lowercase)
    const normalizedEmail = email.trim().toLowerCase();
    
    if (!normalizedEmail.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Check if password starts with capital letter
    if (password.charAt(0) !== password.charAt(0).toUpperCase()) {
      return NextResponse.json(
        { error: 'Password must start with a capital letter' },
        { status: 400 }
      );
    }

    // Check if email already exists (case-insensitive)
    try {
      const result = await query(
        'SELECT id FROM users WHERE LOWER(email) = ?',
        [normalizedEmail]
      );
      
      // The query function returns an array directly
      // Check if we got any results
      if (result && Array.isArray(result) && result.length > 0) {
        console.log('Email already registered:', normalizedEmail);
        return NextResponse.json(
          { error: 'Email already registered. Please use a different email.' },
          { status: 400 }
        );
      }
    } catch (dbError) {
      console.error('Database error checking email:', dbError);
      // If table doesn't exist, that's OK - we'll create it
      if (dbError.code !== 'ER_NO_SUCH_TABLE') {
        throw dbError;
      }
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Insert user (store email in normalized form)
    const result = await query(
      'INSERT INTO users (full_name, email, password, phone_number) VALUES (?, ?, ?, ?)',
      [full_name, normalizedEmail, hashedPassword, phone_number || null]
    );

    const userId = result.insertId;

    // Get user data
    const users = await query('SELECT id, full_name, email, phone_number, profile_picture, is_premium FROM users WHERE id = ?', [userId]);
    
    if (!users || users.length === 0) {
      return NextResponse.json(
        { error: 'Failed to retrieve user data after registration' },
        { status: 500 }
      );
    }

    const user = users[0];

    // Generate token
    const token = generateToken(user);

    return NextResponse.json({
      message: 'Registration successful',
      token,
      user: user
    }, { status: 201 });

  } catch (error) {
    console.error('Registration error:', error);
    
    // Provide more specific error messages
    let errorMessage = 'Registration failed. Please try again.';
    
    if (error.code === 'ECONNREFUSED') {
      errorMessage = 'Cannot connect to database. Please check if MySQL is running.';
    } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      errorMessage = 'Database access denied. Please check your database credentials in .env.local';
    } else if (error.code === 'ER_BAD_DB_ERROR') {
      errorMessage = 'Database does not exist. Please create the database first.';
    } else if (error.code === 'ER_DUP_ENTRY') {
      errorMessage = 'Email already registered. Please use a different email.';
    } else if (error.message) {
      errorMessage = `Registration error: ${error.message}`;
    }
    
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}


