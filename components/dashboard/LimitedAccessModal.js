'use client';
import { FaLock, FaCrown, FaTimes } from 'react-icons/fa';

export default function LimitedAccessModal({ isOpen, onClose, onUpgrade, movieTitle }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/80" onClick={onClose} />
      <div className="relative bg-gray-900 rounded-2xl p-8 max-w-md w-full border border-gray-700 text-center">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white"
        >
          <FaTimes className="text-xl" />
        </button>

        <div className="mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-red-600 rounded-full mb-4">
            <FaLock className="text-2xl text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Limited Access</h2>
          <p className="text-gray-400">
            You have limited access for {movieTitle}. Get the chance to access the full movies and series with Premium.
          </p>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 mb-6">
          <p className="text-gray-300 text-sm mb-2">Premium Benefits:</p>
          <ul className="text-left text-sm text-gray-400 space-y-1">
            <li>• Unlimited access to all content</li>
            <li>• HD and 4K quality</li>
            <li>• Watch on multiple devices</li>
            <li>• Ad-free experience</li>
          </ul>
        </div>

        <div className="flex gap-4">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
          >
            Maybe Later
          </button>
          <button
            onClick={onUpgrade}
            className="flex-1 px-6 py-3 bg-linear-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <FaCrown /> Upgrade Now
          </button>
        </div>
      </div>
    </div>
  );
}





