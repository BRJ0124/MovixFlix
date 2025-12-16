import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { verifyToken } from '@/lib/auth';

export async function POST(request, { params }) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);
    const decoded = verifyToken(token);

    if (!decoded) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      );
    }

    const { id } = params;
    const body = await request.json();
    const { rating } = body; // 1-5

    if (!rating || rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: 'Rating must be between 1 and 5' },
        { status: 400 }
      );
    }

    // Check if user already rated
    const existing = await query(
      'SELECT * FROM ratings WHERE user_id = ? AND movie_id = ?',
      [decoded.userId, id]
    );

    if (existing.length > 0) {
      // Update existing rating
      await query(
        'UPDATE ratings SET rating = ? WHERE user_id = ? AND movie_id = ?',
        [rating, decoded.userId, id]
      );
    } else {
      // Create new rating
      await query(
        'INSERT INTO ratings (user_id, movie_id, rating) VALUES (?, ?, ?)',
        [decoded.userId, id, rating]
      );
    }

    // Calculate average rating
    const ratings = await query(
      'SELECT AVG(rating) as avg_rating, COUNT(*) as count FROM ratings WHERE movie_id = ?',
      [id]
    );

    // Update movie rating
    await query(
      'UPDATE movies SET rating = ? WHERE id = ?',
      [ratings[0].avg_rating || 0, id]
    );

    return NextResponse.json({
      message: 'Rating saved',
      average_rating: parseFloat(ratings[0].avg_rating) || 0,
      total_ratings: ratings[0].count
    });

  } catch (error) {
    console.error('Rating error:', error);
    return NextResponse.json(
      { error: 'Failed to save rating' },
      { status: 500 }
    );
  }
}

