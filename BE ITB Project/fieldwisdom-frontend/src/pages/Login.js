import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import { useLanguage } from '../context/LanguageContext';

const Login = ({ setIsLoggedIn, setUserRole }) => {
  const { language, translate } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [credentials, setCredentials] = useState({
    email: '',
    password: '',
    role: 'admin', // Changed from 'client' to match dropdown options
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    if (!credentials.email || !credentials.password || !credentials.role) {
      setError('Please enter email, password, and role');
      setIsLoading(false);
      return;
    }

    try {
      const authService = (await import('../services/authService')).authService;
      const data = await authService.login(credentials);

      localStorage.setItem('token', data.data.token);
      localStorage.setItem('user', JSON.stringify(data.data.user));
      localStorage.setItem('userSession', JSON.stringify(data));

      setIsLoggedIn(true);
      setUserRole(data.data.user.role);

      navigate('/dashboard');
    } catch (error) {
      console.error('Login error:', error);
      setError(error.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };


  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <nav className="fixed top-0 w-full z-40 bg-black/30 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-violet-500 to-pink-500 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">FW</span>
              </div>
              <h1 className="text-2xl font-bold text-white">{translate('fieldWisdom', language)}</h1>
            </div>
            <Link to="/" className="px-6 py-2 rounded-lg border border-white/30 text-white hover:bg-white/10 transition-all duration-300">
              {translate('home', language)}
            </Link>
          </div>
        </div>
      </nav>

      <div className="relative z-10 w-full max-w-md px-4">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-2xl">FW</span>
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">{translate('welcomeBack', language) || 'Welcome Back'}</h2>
            <p className="text-gray-300">{translate('signInContinue', language) || 'Sign in to continue to FieldWisdom'}</p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2" htmlFor="email">
                {translate('emailAddress', language) || 'Email Address'}
              </label>
              <input
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all duration-300"
                id="email"
                type="email"
                placeholder={translate('enterEmail', language) || 'Enter your email'}
                value={credentials.email}
                onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2" htmlFor="password">
                {translate('password', language)}
              </label>
              <input
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all duration-300"
                id="password"
                type="password"
                placeholder={translate('enterPassword', language) || 'Enter your password'}
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
              />
            </div>

            <div className="relative">
              <label className="block text-gray-300 text-sm font-medium mb-2" htmlFor="role">
                Role *
              </label>
              <select
                id="role"
                value={credentials.role}
                onChange={(e) => setCredentials({ ...credentials, role: e.target.value })}
                className="w-full px-4 pr-10 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all duration-300 appearance-none cursor-pointer"
              >
                <option value="admin">Admin</option>
                <option value="junior_technician">Junior Technician</option>
                <option value="technician_expert">Experienced Technician</option>
              </select>
              <div className="pointer-events-none absolute right-3 top-10 text-gray-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-500 bg-white/10 text-violet-500 focus:ring-violet-500" />
                <span className="ml-2 text-gray-300 text-sm">{translate('rememberMe', language)}</span>
              </label>
              <Link to="/forgot-password" className="text-sm text-violet-400 hover:text-violet-300 transition-colors">
                {translate('forgotPassword', language)}
              </Link>
            </div>

            <button
              className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-violet-500 to-pink-500 text-white font-semibold hover:shadow-lg hover:shadow-pink-500/50 transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? (translate('signingIn', language) || 'Signing in...') : (translate('signIn', language))}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-300">
              {translate('dontHaveAccount', language)}{' '}
              <Link to="/register" className="text-violet-400 hover:text-violet-300 font-medium transition-colors">
                {translate('signUp', language)}
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
          <p className="text-gray-400 text-xs text-center mb-2">{translate('demoCredentials', language) || 'Demo Credentials'}</p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="bg-white/5 rounded-lg p-2">
              <p className="text-gray-500">{translate('admin', language)}</p>
              <p className="text-gray-300">admin@fieldwisdom.com</p>
            </div>
            <div className="bg-white/5 rounded-lg p-2">
              <p className="text-gray-500">{translate('technician', language) || 'Technician'}</p>
              <p className="text-gray-300">tech@fieldwisdom.com</p>
            </div>
          </div>
          <p className="text-gray-500 text-xs text-center mt-2">{translate('passwordAny', language) || 'Password: any'}</p>
        </div>
      </div>
    </div>
  );
};

export default Login;