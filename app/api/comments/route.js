import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { verifyToken } from '@/lib/auth';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const movie_id = searchParams.get('movie_id');
    const episode_id = searchParams.get('episode_id');

    if (!movie_id) {
      return NextResponse.json(
        { error: 'Movie ID is required' },
        { status: 400 }
      );
    }

    let sql = `
      SELECT c.*, u.full_name, u.profile_picture,
        (SELECT COUNT(*) FROM comment_ratings WHERE comment_id = c.id AND rating_type = 'like') as likes,
        (SELECT COUNT(*) FROM comment_ratings WHERE comment_id = c.id AND rating_type = 'dislike') as dislikes
      FROM comments c
      JOIN users u ON c.user_id = u.id
      WHERE c.movie_id = ?
    `;
    const params = [movie_id];

    if (episode_id) {
      sql += ' AND (c.episode_id = ? OR c.episode_id IS NULL)';
      params.push(episode_id);
    }

    sql += ' ORDER BY c.created_at DESC';

    const comments = await query(sql, params);

    return NextResponse.json({ comments });

  } catch (error) {
    console.error('Comments fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch comments' },
      { status: 500 }
    );
  }
}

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
    const { movie_id, episode_id, comment_text } = body;

    if (!movie_id || !comment_text) {
      return NextResponse.json(
        { error: 'Movie ID and comment text are required' },
        { status: 400 }
      );
    }

    const result = await query(
      'INSERT INTO comments (user_id, movie_id, episode_id, comment_text) VALUES (?, ?, ?, ?)',
      [decoded.userId, movie_id, episode_id || null, comment_text]
    );

    // Get the created comment with user info
    const comments = await query(
      `SELECT c.*, u.full_name, u.profile_picture,
        (SELECT COUNT(*) FROM comment_ratings WHERE comment_id = c.id AND rating_type = 'like') as likes,
        (SELECT COUNT(*) FROM comment_ratings WHERE comment_id = c.id AND rating_type = 'dislike') as dislikes
       FROM comments c
       JOIN users u ON c.user_id = u.id
       WHERE c.id = ?`,
      [result.insertId]
    );

    return NextResponse.json({
      message: 'Comment added successfully',
      comment: comments[0]
    }, { status: 201 });

  } catch (error) {
    console.error('Comment creation error:', error);
    return NextResponse.json(
      { error: 'Failed to add comment' },
      { status: 500 }
    );
  }
}

