'use client';
import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Sidebar from '@/components/dashboard/Sidebar';
import SearchBar from '@/components/dashboard/SearchBar';
import Slideshow from '@/components/dashboard/Slideshow';
import MovieSection from '@/components/dashboard/MovieSection';
import PremiumModal from '@/components/dashboard/PremiumModal';
import LimitedAccessModal from '@/components/dashboard/LimitedAccessModal';
import { FaCrown } from 'react-icons/fa';

export default function Dashboard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [user, setUser] = useState(null);
  const [movies, setMovies] = useState([]);
  const [slideshowMovies, setSlideshowMovies] = useState([]);
  const [hotList, setHotList] = useState([]);
  const [highScore, setHighScore] = useState([]);
  const [latest, setLatest] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [searchResults, setSearchResults] = useState(null);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [showLimitedModal, setShowLimitedModal] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const category = searchParams.get('category');
  const genre = searchParams.get('genre');
  const premium = searchParams.get('premium');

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

    if (premium === 'true') {
      setShowPremiumModal(true);
    }

    fetchMovies();
    fetchRankings();
  }, [category, genre, router, premium]);

  const fetchMovies = async () => {
    try {
      const token = localStorage.getItem('token');
      const params = new URLSearchParams();
      if (category) params.append('category', category);
      if (genre) params.append('genre', genre);
      params.append('limit', '23');

      const response = await fetch(`/api/movies?${params}`);
      const data = await response.json();
      
      if (data.movies) {
        setMovies(data.movies);
        setSlideshowMovies(data.movies.slice(0, 6));
      }
    } catch (error) {
      console.error('Error fetching movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRankings = async () => {
    try {
      const [hotRes, scoreRes, latestRes] = await Promise.all([
        fetch('/api/rankings?type=hot'),
        fetch('/api/rankings?type=high_score'),
        fetch('/api/rankings?type=latest')
      ]);

      const [hotData, scoreData, latestData] = await Promise.all([
        hotRes.json(),
        scoreRes.json(),
        latestRes.json()
      ]);

      setHotList(hotData.rankings || []);
      setHighScore(scoreData.rankings || []);
      setLatest(latestData.rankings || []);
      
      // Recommended list (mix of hot and high score)
      const recommended = [...(hotData.rankings || []), ...(scoreData.rankings || [])]
        .slice(0, 10);
      setRecommended(recommended);
    } catch (error) {
      console.error('Error fetching rankings:', error);
    }
  };

  const handleSearch = async (searchTerm) => {
    if (!searchTerm.trim()) {
      setSearchResults(null);
      return;
    }

    try {
      const response = await fetch(`/api/movies?search=${encodeURIComponent(searchTerm)}`);
      const data = await response.json();
      setSearchResults(data.movies || []);
    } catch (error) {
      console.error('Search error:', error);
    }
  };

  const handlePlay = (movie) => {
    if (movie.is_premium && !user?.is_premium) {
      setSelectedMovie(movie);
      setShowLimitedModal(true);
    } else {
      // Navigate to movie detail page or play video
      router.push(`/watch/${movie.id}`);
    }
  };

  const handleSubscribe = async (planType, amount, paymentMethod) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/subscriptions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ 
          plan_type: planType, 
          amount,
          payment_method: paymentMethod 
        })
      });

      const data = await response.json();
      
      if (response.ok) {
        // Update user premium status
        const updatedUser = { ...user, is_premium: true };
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
        setShowPremiumModal(false);
        setShowLimitedModal(false);
        alert('Premium subscription activated!');
      } else {
        alert(data.error || 'Subscription failed');
      }
    } catch (error) {
      console.error('Subscription error:', error);
      alert('Subscription failed. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  const displayMovies = searchResults !== null ? searchResults : movies;

  return (
    <div className="min-h-screen bg-black text-white">
      <Sidebar currentCategory={category} user={user} />
      
      <div className="ml-16 p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-red-600">MovixFlix</h1>
          <div className="flex items-center gap-4">
            <SearchBar onSearch={handleSearch} />
            {!user?.is_premium && (
              <button
                onClick={() => setShowPremiumModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 rounded-lg transition-colors"
              >
                <FaCrown /> Premium
              </button>
            )}
          </div>
        </div>

        {searchResults !== null ? (
          <div>
            <h2 className="text-2xl font-bold mb-6">Search Results</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {displayMovies.map((movie) => (
                <div
                  key={movie.id}
                  onClick={() => handlePlay(movie)}
                  className="bg-gray-800 rounded-lg overflow-hidden cursor-pointer hover:scale-105 transition-transform"
                >
                  <div className="relative h-64 w-full">
                    <img
                      src={movie.cover_image || 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800'}
                      alt={movie.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold truncate">{movie.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            {!category && !genre && (
              <>
                <Slideshow movies={slideshowMovies} onPlay={handlePlay} />
                
                <div className="mt-8 mb-8 bg-gradient-to-r from-yellow-600 to-yellow-700 rounded-lg p-6 text-center">
                  <h2 className="text-2xl font-bold mb-2">Limited Time Offer!</h2>
                  <p className="text-gray-200 mb-4">Get Premium access and unlock all movies and series</p>
                  <button
                    onClick={() => setShowPremiumModal(true)}
                    className="bg-white text-yellow-700 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors"
                  >
                    Get Premium Now
                  </button>
                </div>
              </>
            )}

            <MovieSection
              title={category || genre || "Trending Now"}
              movies={displayMovies}
              onPlay={handlePlay}
              isPremium={user?.is_premium}
            />

            {!category && !genre && (
              <>
                <MovieSection
                  title="HOT LIST"
                  movies={hotList}
                  onPlay={handlePlay}
                  isPremium={user?.is_premium}
                />

                <MovieSection
                  title="HIGH SCORE"
                  movies={highScore}
                  onPlay={handlePlay}
                  isPremium={user?.is_premium}
                />

                <MovieSection
                  title="The Time is Running"
                  movies={latest.slice(0, 10)}
                  onPlay={handlePlay}
                  isPremium={user?.is_premium}
                />

                <MovieSection
                  title="Latest Hit Series"
                  movies={latest}
                  onPlay={handlePlay}
                  isPremium={user?.is_premium}
                />

                <MovieSection
                  title="Popular Fantasy Series"
                  movies={movies.filter(m => m.genre === 'Fantasy').slice(0, 10)}
                  onPlay={handlePlay}
                  isPremium={user?.is_premium}
                />
              </>
            )}
          </>
        )}
      </div>

      <PremiumModal
        isOpen={showPremiumModal}
        onClose={() => setShowPremiumModal(false)}
        onSubscribe={handleSubscribe}
      />

      <LimitedAccessModal
        isOpen={showLimitedModal}
        onClose={() => setShowLimitedModal(false)}
        onUpgrade={() => {
          setShowLimitedModal(false);
          setShowPremiumModal(true);
        }}
        movieTitle={selectedMovie?.title}
      />
    </div>
  );
}





