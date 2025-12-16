'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FaUser, FaEnvelope, FaLock, FaPhone, FaCheck } from 'react-icons/fa';

export default function SignUpForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    agreeTerms: false
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      newErrors.email = 'Valid email is required';
    }
    
    if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/[A-Z]/.test(formData.password.charAt(0))) {
      newErrors.password = 'First letter must be capital';
    }
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (!formData.agreeTerms) {
      newErrors.agreeTerms = 'You must agree to the terms';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formErrors = validateForm();
    
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }
    
    setLoading(true);
    setErrors({});
    
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email.trim(), // Trim email before sending
          password: formData.password,
          full_name: formData.fullName.trim(),
          phone_number: formData.phone ? formData.phone.trim() : null
        })
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        // Show the specific error message from the server
        throw new Error(data.error || 'Registration failed');
      }
      
      // Verify we have token and user data
      if (!data.token || !data.user) {
        throw new Error('Registration successful but missing user data');
      }
      
      // Store token and user data in localStorage
      try {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      
        // Verify storage worked
        const storedToken = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');
        
        if (!storedToken || !storedUser) {
          throw new Error('Failed to store authentication data');
        }
      } catch (storageError) {
        console.error('LocalStorage error:', storageError);
        throw new Error('Failed to save authentication. Please try again.');
      }
      
      // Clear any previous errors
      setErrors({});
      
      // Redirect to sign in page after successful registration
      // Use window.location for a hard redirect to ensure it works
      window.location.href = '/signin';
      
    } catch (error) {
      console.error('Registration error:', error);
      setErrors({ submit: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-900 to-black p-4">
      <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl shadow-2xl p-8 w-full max-w-md border border-gray-700">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-red-600 mb-2">MovixFlix</h1>
          <p className="text-gray-300">Create Your Account</p>
          <p className="text-sm text-gray-400 mt-2">Join millions watching unlimited movies & series</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="flex items-center text-gray-300 mb-2">
              <FaUser className="mr-2" /> Full Name
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg bg-gray-900 border ${errors.fullName ? 'border-red-500' : 'border-gray-700'} text-white focus:outline-none focus:ring-2 focus:ring-red-600`}
              placeholder="Enter your full name"
            />
            {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
          </div>
          
          <div>
            <label className="flex items-center text-gray-300 mb-2">
              <FaEnvelope className="mr-2" /> Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg bg-gray-900 border ${errors.email ? 'border-red-500' : 'border-gray-700'} text-white focus:outline-none focus:ring-2 focus:ring-red-600`}
              placeholder="you@example.com"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>
          
          <div>
            <label className="flex items-center text-gray-300 mb-2">
              <FaPhone className="mr-2" /> Phone Number (Optional)
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-red-600"
              placeholder="+1 234 567 8900"
            />
          </div>
          
          <div>
            <label className="flex items-center text-gray-300 mb-2">
              <FaLock className="mr-2" /> Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg bg-gray-900 border ${errors.password ? 'border-red-500' : 'border-gray-700'} text-white focus:outline-none focus:ring-2 focus:ring-red-600`}
              placeholder="Password (Capital first letter)"
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
          </div>
          
          <div>
            <label className="flex items-center text-gray-300 mb-2">
              <FaLock className="mr-2" /> Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg bg-gray-900 border ${errors.confirmPassword ? 'border-red-500' : 'border-gray-700'} text-white focus:outline-none focus:ring-2 focus:ring-red-600`}
              placeholder="Confirm Password"
            />
            {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
          </div>
          
          <div className="flex items-center">
            <input
              type="checkbox"
              name="agreeTerms"
              checked={formData.agreeTerms}
              onChange={handleChange}
              className="h-5 w-5 text-red-600 rounded focus:ring-red-500"
              id="agreeTerms"
            />
            <label htmlFor="agreeTerms" className="ml-2 text-gray-300">
              I understand the terms & policy
            </label>
          </div>
          {errors.agreeTerms && <p className="text-red-500 text-sm">{errors.agreeTerms}</p>}
          
          {errors.submit && (
            <div className="bg-red-900/50 border border-red-700 text-red-200 p-3 rounded-lg">
              {errors.submit}
            </div>
          )}
          
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-linear-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3 px-4 rounded-lg transition duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating Account...' : 'SIGN UP'}
          </button>
          
          <div className="text-center mt-6">
            <p className="text-gray-400">
              Have an account?{' '}
              <Link href="/signin" className="text-red-500 hover:text-red-400 font-semibold">
                SIGN IN
              </Link>
            </p>
          </div>
        </form>
        
        <div className="mt-8 pt-6 border-t border-gray-700">
          <p className="text-xs text-gray-500 text-center">
            By signing up, you agree to our Terms of Service and Privacy Policy. 
            MovixFlix may use your email to send you news and recommendations.
          </p>
        </div>
      </div>
    </div>
  );
}