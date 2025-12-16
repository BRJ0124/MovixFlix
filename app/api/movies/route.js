import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const genre = searchParams.get('genre');
    const search = searchParams.get('search');
    const limit = parseInt(searchParams.get('limit')) || 23;

    let sql = 'SELECT m.*, c.name as category_name FROM movies m LEFT JOIN categories c ON m.category_id = c.id WHERE 1=1';
    const params = [];

    if (category) {
      sql += ' AND c.name = ?';
      params.push(category);
    }

    if (genre) {
      sql += ' AND m.genre = ?';
      params.push(genre);
    }

    if (search) {
      sql += ' AND (m.title LIKE ? OR m.description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    sql += ' ORDER BY m.view_count DESC, m.rating DESC LIMIT ?';
    params.push(limit);

    const movies = await query(sql, params);

    // Convert rating and view_count to numbers (MySQL DECIMAL returns as string)
    const formattedMovies = movies.map(movie => ({
      ...movie,
      rating: movie.rating ? parseFloat(movie.rating) : 0,
      view_count: movie.view_count ? parseInt(movie.view_count) : 0
    }));

    return NextResponse.json({ movies: formattedMovies });

  } catch (error) {
    console.error('Movies fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch movies' },
      { status: 500 }
    );
  }
}





