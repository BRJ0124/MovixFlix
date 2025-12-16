'use client';
import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Sidebar from '@/components/dashboard/Sidebar';
import MovieCard from '@/components/dashboard/MovieCard';
import { FaFilm, FaTv, FaLaugh } from 'react-icons/fa';

export default function Library() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [user, setUser] = useState(null);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const type = searchParams.get('type');

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      router.push('/signin');
      return;
    }

    try {
      setUser(JSON.parse(userData));
    } catch (e) {
      router.push('/signin');
    }

    fetchMovies();
  }, [type, router]);

  const fetchMovies = async () => {
    try {
      let category = null;
      if (type === 'movies') category = 'Movies';
      else if (type === 'anime') category = 'Anime';
      else if (type === 'variety') category = 'Variety Show';
      else if (type === 'talk') category = 'Variety Show';

      const params = new URLSearchParams();
      if (category) params.append('category', category);
      params.append('limit', '23');

      const response = await fetch(`/api/movies?${params}`);
      const data = await response.json();
      
      if (data.movies) {
        setMovies(data.movies);
      }
    } catch (error) {
      console.error('Error fetching movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePlay = (movie) => {
    if (movie.is_premium && !user?.is_premium) {
      alert('This content requires Premium subscription');
      return;
    }
    router.push(`/watch/${movie.id}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  const getTitle = () => {
    if (type === 'movies') return 'Movies';
    if (type === 'anime') return 'Anime';
    if (type === 'variety') return 'Variety Shows';
    if (type === 'talk') return 'Talk Shows';
    return 'Full Drama Series';
  };

  const categories = [
    { name: 'Romance', genre: 'Romance' },
    { name: 'Fantasy', genre: 'Fantasy' },
    { name: 'Horror', genre: 'Horror' },
    { name: 'Comedy', genre: 'Comedy' },
    { name: 'Variety Show', genre: 'Variety Show' }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <Sidebar currentCategory="Library" user={user} />
      
      <div className="ml-16 p-6">
        <h1 className="text-4xl font-bold mb-8">{getTitle()}</h1>

        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Categories</h2>
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => router.push(`/dashboard?genre=${cat.genre}`)}
                className="px-6 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {movies.map((movie) => (
            <div key={movie.id} className="group">
              <div className="relative h-80 w-full mb-3">
                <img
                  src={movie.cover_image || 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800'}
                  alt={movie.title}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
              <h3 className="text-white font-semibold text-center">{movie.title}</h3>
            </div>
          ))}
        </div>

        {movies.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-xl">No content found in this category</p>
          </div>
        )}
      </div>
    </div>
  );
}





