import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type') || 'hot'; // hot, high_score, latest

    let sql = '';
    if (type === 'hot') {
      sql = 'SELECT m.*, c.name as category_name FROM movies m LEFT JOIN categories c ON m.category_id = c.id ORDER BY m.view_count DESC LIMIT 10';
    } else if (type === 'high_score') {
      sql = 'SELECT m.*, c.name as category_name FROM movies m LEFT JOIN categories c ON m.category_id = c.id ORDER BY m.rating DESC LIMIT 10';
    } else {
      sql = 'SELECT m.*, c.name as category_name FROM movies m LEFT JOIN categories c ON m.category_id = c.id ORDER BY m.created_at DESC LIMIT 10';
    }

    const rankings = await query(sql);
    
    // Convert rating and view_count to numbers
    const formattedRankings = rankings.map(movie => ({
      ...movie,
      rating: movie.rating ? parseFloat(movie.rating) : 0,
      view_count: movie.view_count ? parseInt(movie.view_count) : 0
    }));
    
    return NextResponse.json({ rankings: formattedRankings, type });

  } catch (error) {
    console.error('Rankings fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch rankings' },
      { status: 500 }
    );
  }
}





