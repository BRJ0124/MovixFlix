'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { FaPlay, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

export default function Slideshow({ movies, onPlay }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % movies.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [movies.length]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + movies.length) % movies.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % movies.length);
  };

  if (movies.length === 0) return null;

  const currentMovie = movies[currentIndex];

  return (
    <div className="relative h-[500px] w-full overflow-hidden rounded-lg">
      <Image
        src={currentMovie.cover_image || 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920'}
        alt={currentMovie.title}
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-colors"
      >
        <FaChevronLeft />
      </button>
      
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-colors"
      >
        <FaChevronRight />
      </button>

      <div className="absolute bottom-0 left-0 right-0 p-8">
        <h2 className="text-4xl font-bold text-white mb-4">{currentMovie.title}</h2>
        <p className="text-gray-300 mb-6 line-clamp-2 max-w-2xl">{currentMovie.description}</p>
        <button
          onClick={() => onPlay(currentMovie)}
          className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition-colors"
        >
          <FaPlay /> Watch Now
        </button>
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {movies.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentIndex ? 'w-8 bg-red-600' : 'w-2 bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}





