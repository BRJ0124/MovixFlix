'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FaPlay, FaFilm, FaTv, FaGhost, FaHeart, FaMagic, FaCrown } from 'react-icons/fa';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem('token');
    if (token) {
      router.push('/dashboard');
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
      {/* Hero Section */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-red-900/20 to-transparent" />
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
            MovixFlix
          </h1>
          <p className="text-2xl md:text-3xl mb-4 text-gray-300">
            Unlimited Movies, Series & More
          </p>
          <p className="text-lg md:text-xl mb-8 text-gray-400">
            Discover what inspires you. Watch anywhere. Cancel anytime.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors flex items-center justify-center gap-2"
            >
              <FaPlay /> Get Started
            </Link>
            <Link
              href="/signin"
              className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">What You Can Find</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-800/50 rounded-lg p-6 text-center">
              <FaFilm className="text-4xl text-red-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Movies</h3>
              <p className="text-gray-400">Latest blockbusters and classic films</p>
        </div>
            <div className="bg-gray-800/50 rounded-lg p-6 text-center">
              <FaTv className="text-4xl text-red-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">K-Drama</h3>
              <p className="text-gray-400">Popular Korean drama series</p>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-6 text-center">
              <FaMagic className="text-4xl text-red-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Anime</h3>
              <p className="text-gray-400">Japanese animated series and movies</p>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-6 text-center">
              <FaGhost className="text-4xl text-red-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Horror</h3>
              <p className="text-gray-400">Thrilling horror and suspense</p>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-6 text-center">
              <FaHeart className="text-4xl text-red-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Romance</h3>
              <p className="text-gray-400">Romantic movies and series</p>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-6 text-center">
              <FaCrown className="text-4xl text-yellow-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Premium</h3>
              <p className="text-gray-400">Unlock all content with Premium</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 px-4 bg-gradient-to-r from-red-900/30 to-transparent">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Watch?</h2>
          <p className="text-xl text-gray-400 mb-8">
            Join millions of users enjoying unlimited entertainment
          </p>
          <Link
            href="/signup"
            className="inline-block bg-red-600 hover:bg-red-700 text-white px-12 py-4 rounded-lg font-bold text-lg transition-colors"
          >
            Create Your Account
          </Link>
        </div>
      </div>
    </div>
  );
}

