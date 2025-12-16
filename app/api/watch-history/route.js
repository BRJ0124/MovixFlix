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
    const { movie_id, episode_id, watch_time, completed } = body;

    // Check if history exists
    const existing = await query(
      'SELECT id FROM watch_history WHERE user_id = ? AND movie_id = ? AND episode_id = ?',
      [decoded.userId, movie_id, episode_id || null]
    );

    if (existing.length > 0) {
      await query(
        'UPDATE watch_history SET watch_time = ?, completed = ?, last_watched_at = NOW() WHERE id = ?',
        [watch_time, completed || false, existing[0].id]
      );
    } else {
      await query(
        'INSERT INTO watch_history (user_id, movie_id, episode_id, watch_time, completed) VALUES (?, ?, ?, ?, ?)',
        [decoded.userId, movie_id, episode_id || null, watch_time, completed || false]
      );
    }

    return NextResponse.json({ message: 'Watch history updated' });

  } catch (error) {
    console.error('Watch history error:', error);
    return NextResponse.json(
      { error: 'Failed to update watch history' },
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

    const history = await query(
      `SELECT wh.*, m.title, m.cover_image, m.category_id 
       FROM watch_history wh 
       JOIN movies m ON wh.movie_id = m.id 
       WHERE wh.user_id = ? 
       ORDER BY wh.last_watched_at DESC 
       LIMIT 50`,
      [decoded.userId]
    );

    return NextResponse.json({ history });

  } catch (error) {
    console.error('Watch history fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch watch history' },
      { status: 500 }
    );
  }
}





