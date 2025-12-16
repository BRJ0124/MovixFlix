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
    const { rating_type } = body; // 'like' or 'dislike'

    if (!rating_type || !['like', 'dislike'].includes(rating_type)) {
      return NextResponse.json(
        { error: 'Invalid rating type' },
        { status: 400 }
      );
    }

    // Check if user already rated this comment
    const existing = await query(
      'SELECT * FROM comment_ratings WHERE user_id = ? AND comment_id = ?',
      [decoded.userId, id]
    );

    if (existing.length > 0) {
      // Update existing rating
      if (existing[0].rating_type === rating_type) {
        // Remove rating if clicking same type
        await query(
          'DELETE FROM comment_ratings WHERE user_id = ? AND comment_id = ?',
          [decoded.userId, id]
        );
      } else {
        // Change rating type
        await query(
          'UPDATE comment_ratings SET rating_type = ? WHERE user_id = ? AND comment_id = ?',
          [rating_type, decoded.userId, id]
        );
      }
    } else {
      // Create new rating
      await query(
        'INSERT INTO comment_ratings (user_id, comment_id, rating_type) VALUES (?, ?, ?)',
        [decoded.userId, id, rating_type]
      );
    }

    // Get updated counts
    const likes = await query(
      'SELECT COUNT(*) as count FROM comment_ratings WHERE comment_id = ? AND rating_type = "like"',
      [id]
    );
    const dislikes = await query(
      'SELECT COUNT(*) as count FROM comment_ratings WHERE comment_id = ? AND rating_type = "dislike"',
      [id]
    );

    return NextResponse.json({
      likes: likes[0].count,
      dislikes: dislikes[0].count
    });

  } catch (error) {
    console.error('Comment rating error:', error);
    return NextResponse.json(
      { error: 'Failed to rate comment' },
      { status: 500 }
    );
  }
}

