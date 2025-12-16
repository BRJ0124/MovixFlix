'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/dashboard/Sidebar';
import { FaUser, FaEnvelope, FaPhone, FaCrown, FaUpload } from 'react-icons/fa';

export default function Profile() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    full_name: '',
    phone_number: '',
    profile_picture: ''
  });
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      router.push('/signin');
      return;
    }

    try {
      const userObj = JSON.parse(userData);
      setUser(userObj);
      setFormData({
        full_name: userObj.full_name || '',
        phone_number: userObj.phone_number || '',
        profile_picture: userObj.profile_picture || ''
      });
    } catch (e) {
      router.push('/signin');
    }

    fetchProfile();
  }, [router]);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/user/profile', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();
      if (data.user) {
        setUser(data.user);
        setFormData({
          full_name: data.user.full_name || '',
          phone_number: data.user.phone_number || '',
          profile_picture: data.user.profile_picture || ''
        });
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('Image size should be less than 5MB');
      return;
    }

    setUploading(true);

    // Convert to base64 for storage
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64Image = reader.result;
      
      // Update form data immediately for preview
      setFormData(prev => ({
        ...prev,
        profile_picture: base64Image
      }));

      // Immediately save to database
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('/api/user/profile', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            profile_picture: base64Image
          })
        });

        const data = await response.json();
        
        if (response.ok) {
          // Update user state and localStorage
          const updatedUser = { ...user, profile_picture: base64Image };
          setUser(updatedUser);
          localStorage.setItem('user', JSON.stringify(updatedUser));
          // No alert needed - silent update
        } else {
          alert(data.error || 'Failed to update profile picture');
          // Revert on error
          setFormData(prev => ({
            ...prev,
            profile_picture: user?.profile_picture || ''
          }));
        }
      } catch (error) {
        console.error('Update error:', error);
        alert('Failed to save profile picture. Please try again.');
        // Revert on error
        setFormData(prev => ({
          ...prev,
          profile_picture: user?.profile_picture || ''
        }));
      } finally {
        setUploading(false);
      }
    };
    
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      
      if (response.ok) {
        setUser(data.user);
        localStorage.setItem('user', JSON.stringify(data.user));
        alert('Profile updated successfully!');
      } else {
        alert(data.error || 'Update failed');
      }
    } catch (error) {
      console.error('Update error:', error);
      alert('Update failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Sidebar user={user} />
      
      <div className="ml-16 p-6 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Profile Settings</h1>

        <div className="bg-gray-900 rounded-lg p-8">
          <div className="flex items-center gap-6 mb-8">
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-gray-800 flex items-center justify-center overflow-hidden">
                {formData.profile_picture ? (
                  <img
                    src={formData.profile_picture}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <FaUser className="text-6xl text-gray-600" />
                )}
              </div>
              <label className="absolute bottom-0 right-0 bg-red-600 p-2 rounded-full cursor-pointer hover:bg-red-700 transition-colors">
                {uploading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <FaUpload />
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  disabled={uploading}
                />
              </label>
            </div>
            <div>
              <h2 className="text-2xl font-bold">{user?.full_name || 'User'}</h2>
              <p className="text-gray-400">{user?.email}</p>
              {user?.is_premium && (
                <div className="flex items-center gap-2 mt-2 text-yellow-500">
                  <FaCrown /> <span>Premium Member</span>
                </div>
              )}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="flex items-center text-gray-300 mb-2">
                <FaUser className="mr-2" /> Full Name
              </label>
              <input
                type="text"
                value={formData.full_name}
                onChange={(e) => setFormData(prev => ({ ...prev, full_name: e.target.value }))}
                className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-red-600"
              />
            </div>

            <div>
              <label className="flex items-center text-gray-300 mb-2">
                <FaEnvelope className="mr-2" /> Email
              </label>
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-gray-500 cursor-not-allowed"
              />
              <p className="text-sm text-gray-500 mt-1">Email cannot be changed</p>
            </div>

            <div>
              <label className="flex items-center text-gray-300 mb-2">
                <FaPhone className="mr-2" /> Phone Number
              </label>
              <input
                type="tel"
                value={formData.phone_number}
                onChange={(e) => setFormData(prev => ({ ...prev, phone_number: e.target.value }))}
                className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-red-600"
                placeholder="+1 234 567 8900"
              />
            </div>

            <button
              type="submit"
              disabled={uploading}
              className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3 px-4 rounded-lg transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {uploading ? 'Updating...' : 'Update Profile'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}





