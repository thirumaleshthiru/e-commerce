import React, { useState } from 'react';
import axiosInstance from '../utils/axiosInstance';

const Register = ({ onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await axiosInstance.post('/api/auth/register', formData);
      
      // Show success message
      setSuccess('Registration successful! Please login to continue.');
      
      // Clear form
      setFormData({
        name: '',
        email: '',
        password: ''
      });
      
      // Optional: Auto-switch to login after a delay
      setTimeout(() => {
        if (onSwitchToLogin) {
          onSwitchToLogin();
        }
      }, 2000);
      
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="w-full max-w-md">
        <div className="border border-black p-8">
          <h2 className="text-2xl font-bold text-center mb-8 text-black">
            REGISTER
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-black bg-white text-black placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-colors"
              />
            </div>
            
            <div>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-black bg-white text-black placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-colors"
              />
            </div>
            
            <div>
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength="6"
                className="w-full px-4 py-3 border border-black bg-white text-black placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-colors"
              />
            </div>

            {error && (
              <div className="text-center text-black bg-red-50 py-2 px-4 border border-red-300">
                {error}
              </div>
            )}

            {success && (
              <div className="text-center text-black bg-green-50 py-2 px-4 border border-green-300">
                {success}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-3 px-4 hover:bg-gray-800 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
            >
              {loading ? 'REGISTERING...' : 'REGISTER'}
            </button>
          </form>
          
          <div className="mt-8 text-center">
            <button
              onClick={onSwitchToLogin}
              className="text-black hover:underline font-medium"
            >
              Already have an account? Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;