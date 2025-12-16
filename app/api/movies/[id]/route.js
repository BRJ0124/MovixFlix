import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(request, { params }) {
  try {
    const { id } = params;

    const movies = await query(
      'SELECT m.*, c.name as category_name FROM movies m LEFT JOIN categories c ON m.category_id = c.id WHERE m.id = ?',
      [id]
    );

    if (movies.length === 0) {
      return NextResponse.json(
        { error: 'Movie not found' },
        { status: 404 }
      );
    }

    // Get episodes if it's a series
    const episodes = await query(
      'SELECT * FROM episodes WHERE movie_id = ? ORDER BY episode_number',
      [id]
    );

    // Convert rating and view_count to numbers
    const movie = {
      ...movies[0],
      rating: movies[0].rating ? parseFloat(movies[0].rating) : 0,
      view_count: movies[0].view_count ? parseInt(movies[0].view_count) : 0
    };

    return NextResponse.json({
      movie: movie,
      episodes: episodes
    });

  } catch (error) {
    console.error('Movie fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch movie' },
      { status: 500 }
    );
  }
}





