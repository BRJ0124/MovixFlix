'use client';
import Image from 'next/image';
import { useState } from 'react';
import { FaPlay, FaStar, FaLock } from 'react-icons/fa';

export default function MovieCard({ movie, onPlay, isPremium }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="group relative bg-gray-800 rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300 cursor-pointer">
      <div className="relative h-64 w-full">
        {!imageError ? (
          <Image
            src={movie.cover_image || '/placeholder.jpg'}
            alt={movie.title}
            fill
            className="object-cover"
          />

        ) : (
          <div className="w-full h-full bg-gray-700 flex items-center justify-center">
            <span className="text-gray-500">No Image</span>
          </div>
        )}
        {movie.is_premium && !isPremium && (
          <div className="absolute top-2 right-2 bg-yellow-500 text-black px-2 py-1 rounded text-xs font-bold flex items-center gap-1">
            <FaLock className="text-xs" /> PREMIUM
          </div>
        )}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button
            onClick={() => onPlay(movie)}
            className="bg-red-600 hover:bg-red-700 text-white rounded-full p-4 transform scale-0 group-hover:scale-100 transition-transform"
          >
            <FaPlay className="text-xl" />
          </button>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-white font-semibold truncate">{movie.title}</h3>
        <div className="flex items-center gap-2 mt-2">
          <FaStar className="text-yellow-500 text-sm" />
          <span className="text-gray-400 text-sm">
            {movie.rating 
              ? (typeof movie.rating === 'number' 
                  ? movie.rating.toFixed(1) 
                  : parseFloat(movie.rating)?.toFixed(1) || 'N/A')
              : 'N/A'}
          </span>
          <span className="text-gray-500 text-sm">•</span>
          <span className="text-gray-400 text-sm">
            {movie.view_count 
              ? (typeof movie.view_count === 'number' 
                  ? movie.view_count.toLocaleString() 
                  : parseInt(movie.view_count)?.toLocaleString() || 0)
              : 0} views
          </span>
        </div>
      </div>
    </div>
  );
}





