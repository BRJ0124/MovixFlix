'use client';
import MovieCard from './MovieCard';
import { FaChevronRight } from 'react-icons/fa';

export default function MovieSection({ title, movies, onPlay, isPremium }) {
  if (!movies || movies.length === 0) return null;

  return (
    <div className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">{title}</h2>
        <button className="text-red-500 hover:text-red-400 flex items-center gap-1">
          See All <FaChevronRight />
        </button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onPlay={onPlay}
            isPremium={isPremium}
          />
        ))}
      </div>
    </div>
  );
}





