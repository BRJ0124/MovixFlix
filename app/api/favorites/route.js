import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { verifyToken } from '@/lib/auth';

export async function POST(request) {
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

    const body = await request.json();
    const { movie_id } = body;

    if (!movie_id) {
      return NextResponse.json(
        { error: 'Movie ID is required' },
        { status: 400 }
      );
    }

    // Check if already in favorites
    const existing = await query(
      'SELECT * FROM favorites WHERE user_id = ? AND movie_id = ?',
      [decoded.userId, movie_id]
    );

    if (existing.length > 0) {
      // Remove from favorites
      await query(
        'DELETE FROM favorites WHERE user_id = ? AND movie_id = ?',
        [decoded.userId, movie_id]
      );
      return NextResponse.json({
        message: 'Removed from favorites',
        is_favorite: false
      });
    } else {
      // Add to favorites
      await query(
        'INSERT INTO favorites (user_id, movie_id) VALUES (?, ?)',
        [decoded.userId, movie_id]
      );
      return NextResponse.json({
        message: 'Added to favorites',
        is_favorite: true
      });
    }

  } catch (error) {
    console.error('Favorite error:', error);
    return NextResponse.json(
      { error: 'Failed to update favorites' },
      { status: 500 }
    );
  }
}

export async function GET(request) {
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

    const { searchParams } = new URL(request.url);
    const movie_id = searchParams.get('movie_id');

    if (movie_id) {
      // Check if specific movie is favorited
      const favorites = await query(
        'SELECT * FROM favorites WHERE user_id = ? AND movie_id = ?',
        [decoded.userId, movie_id]
      );
      return NextResponse.json({
        is_favorite: favorites.length > 0
      });
    } else {
      // Get all favorites
      const favorites = await query(
        'SELECT f.*, m.title, m.cover_image FROM favorites f JOIN movies m ON f.movie_id = m.id WHERE f.user_id = ? ORDER BY f.created_at DESC',
        [decoded.userId]
      );
      return NextResponse.json({ favorites });
    }

  } catch (error) {
    console.error('Favorites fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch favorites' },
      { status: 500 }
    );
  }
}

