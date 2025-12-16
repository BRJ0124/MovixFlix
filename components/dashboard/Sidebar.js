'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  FaHome, FaBars, FaTimes, FaFilm, FaTv, FaGhost, 
  FaHeart, FaMagic, FaLaugh, FaSearch, FaUser, FaCrown 
} from 'react-icons/fa';

export default function Sidebar({ currentCategory, user }) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const categories = [
    { name: 'Home', icon: FaHome, path: '/dashboard' },
    { name: 'Anime', icon: FaFilm, path: '/dashboard?category=Anime' },
    { name: 'K-Drama', icon: FaTv, path: '/dashboard?category=K-Drama' },
    { name: 'Movies', icon: FaFilm, path: '/dashboard?category=Movies' },
    { name: 'Horror', icon: FaGhost, path: '/dashboard?category=Horror' },
    { name: 'Romance', icon: FaHeart, path: '/dashboard?category=Romance' },
    { name: 'Fantasy', icon: FaMagic, path: '/dashboard?category=Fantasy' },
    { name: 'Variety Show', icon: FaLaugh, path: '/dashboard?category=Variety Show' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/signin');
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed top-4 left-4 z-50 bg-gray-800 text-white p-3 rounded-lg hover:bg-gray-700 transition-colors"
      >
        <FaBars className="text-2xl" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-40 flex">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsOpen(false)} />
          <div className="relative w-64 bg-gray-900 text-white p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-2xl font-bold text-red-600">MovixFlix</h1>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                <FaTimes />
              </button>
            </div>

            <div className="mb-6 pb-6 border-b border-gray-700">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center text-white font-bold">
                  {user?.full_name?.charAt(0) || 'U'}
                </div>
                <div>
                  <p className="font-semibold">{user?.full_name || 'User'}</p>
                  <p className="text-sm text-gray-400">{user?.email}</p>
                </div>
              </div>
              {user?.is_premium ? (
                <div className="flex items-center gap-2 text-yellow-500">
                  <FaCrown /> <span className="text-sm">Premium Member</span>
                </div>
              ) : (
                <Link
                  href="/dashboard?premium=true"
                  className="flex items-center gap-2 text-yellow-500 hover:text-yellow-400"
                >
                  <FaCrown /> <span className="text-sm">Upgrade to Premium</span>
                </Link>
              )}
            </div>

            <nav className="space-y-2 mb-6">
              {categories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <Link
                    key={cat.name}
                    href={cat.path}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                      currentCategory === cat.name
                        ? 'bg-red-600 text-white'
                        : 'text-gray-300 hover:bg-gray-800'
                    }`}
                  >
                    <Icon /> {cat.name}
                  </Link>
                );
              })}
            </nav>

            <div className="mb-6 pb-6 border-b border-gray-700">
              <h3 className="text-sm font-semibold text-gray-400 mb-3">LIBRARY</h3>
              <Link
                href="/library"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 p-3 rounded-lg text-gray-300 hover:bg-gray-800 transition-colors"
              >
                <FaFilm /> Full Drama Series
              </Link>
              <Link
                href="/library?type=movies"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 p-3 rounded-lg text-gray-300 hover:bg-gray-800 transition-colors"
              >
                <FaFilm /> Movies
              </Link>
              <Link
                href="/library?type=anime"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 p-3 rounded-lg text-gray-300 hover:bg-gray-800 transition-colors"
              >
                <FaFilm /> Anime
              </Link>
              <Link
                href="/library?type=variety"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 p-3 rounded-lg text-gray-300 hover:bg-gray-800 transition-colors"
              >
                <FaFilm /> Variety Shows
              </Link>
              <Link
                href="/library?type=talk"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 p-3 rounded-lg text-gray-300 hover:bg-gray-800 transition-colors"
              >
                <FaFilm /> Talk Shows
              </Link>
            </div>

            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-400 mb-3">CATEGORIES</h3>
              <div className="flex flex-wrap gap-2">
                {['Romance', 'Fantasy', 'Horror', 'Comedy', 'Variety Show'].map((cat) => (
                  <Link
                    key={cat}
                    href={`/dashboard?genre=${cat}`}
                    onClick={() => setIsOpen(false)}
                    className="px-3 py-1 bg-gray-800 rounded-full text-sm text-gray-300 hover:bg-gray-700"
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Link
                href="/profile"
                className="flex items-center gap-3 p-3 rounded-lg text-gray-300 hover:bg-gray-800 transition-colors"
              >
                <FaUser /> Profile
              </Link>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 p-3 rounded-lg text-gray-300 hover:bg-gray-800 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}





