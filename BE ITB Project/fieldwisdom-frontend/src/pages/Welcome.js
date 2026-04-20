import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

const Welcome = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const slides = [
    {
      title: 'Field Service Excellence',
      description: 'Empower your technicians with AI-driven knowledge and real-time support',
      image: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      icon: '🔧',
    },
    {
      title: 'Real-Time Assistance',
      description: 'Get instant solutions with voice, text, and image recognition technology',
      image: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      icon: '💬',
    },
    {
      title: 'Smart Knowledge Base',
      description: 'Access a comprehensive, AI-powered knowledge repository in multiple languages',
      image: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      icon: '📚',
    },
    {
      title: 'Analytics & Insights',
      description: 'Track performance, improve efficiency, and make data-driven decisions',
      image: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      icon: '📊',
    },
  ];

  useEffect(() => {
    if (!autoPlay) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5001);

    return () => clearInterval(interval);
  }, [autoPlay, slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setAutoPlay(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setAutoPlay(false);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setAutoPlay(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black animate-fade-in">
      {/* Navigation Bar */}
      <nav className="fixed top-0 w-full z-40 bg-black/30 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-violet-500 to-pink-500 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">FW</span>
              </div>
              <h1 className="text-2xl font-bold text-white">FieldWisdom</h1>
            </div>
            <Link
              to="/login"
              className="px-6 py-2 rounded-lg border border-white/30 text-white hover:bg-white/10 transition-all duration-300"
            >
              Sign In
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Carousel Section */}
      <div className="pt-20 min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Carousel Container */}
        <div className="relative w-full h-full max-h-[600px]">
          {/* Slides */}
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
              onMouseEnter={() => setAutoPlay(false)}
              onMouseLeave={() => setAutoPlay(true)}
            >
              {/* Background Gradient */}
              <div
                className="absolute inset-0"
                style={{ background: slide.image }}
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8">
                <div className="text-7xl sm:text-8xl md:text-9xl mb-6 animate-bounce">
                  {slide.icon}
                </div>
                <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 max-w-4xl">
                  {slide.title}
                </h2>
                <p className="text-xl sm:text-2xl text-gray-200 max-w-2xl mb-8">
                  {slide.description}
                </p>
              </div>
            </div>
          ))}

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/40 backdrop-blur-sm p-3 rounded-full transition-all duration-300 text-white"
            aria-label="Previous slide"
          >
            <ChevronLeftIcon className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/40 backdrop-blur-sm p-3 rounded-full transition-all duration-300 text-white"
            aria-label="Next slide"
          >
            <ChevronRightIcon className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'bg-white w-8'
                    : 'bg-white/50 w-3 hover:bg-white/70'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-b from-transparent to-black py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <div className="text-5xl mb-4">🚀</div>
              <h3 className="text-xl font-bold text-white mb-2">Quick Deployment</h3>
              <p className="text-gray-400">Get your team started in minutes with our intuitive platform</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🤖</div>
              <h3 className="text-xl font-bold text-white mb-2">AI-Powered</h3>
              <p className="text-gray-400">Machine learning models trained on field expertise</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🌍</div>
              <h3 className="text-xl font-bold text-white mb-2">Multi-Language</h3>
              <p className="text-gray-400">Support for 20+ regional languages and dialects</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Link
              to="/login"
              className="px-8 py-4 rounded-lg bg-gradient-to-r from-violet-500 to-pink-500 text-white font-semibold hover:shadow-2xl hover:shadow-pink-500/50 transition-all duration-300 text-center text-lg transform hover:scale-105"
            >
              🚀 Get Started
            </Link>
            <button
              onClick={() => {
                document.getElementById('learn-more').scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-4 rounded-lg border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition-all duration-300 text-lg"
            >
              📖 Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Learn More Section */}
      <div id="learn-more" className="bg-black py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-white text-center mb-16">
            Why Choose FieldWisdom?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            {/* Feature 1 */}
            <div className="bg-gradient-to-br from-violet-500/20 to-pink-500/20 backdrop-blur-sm rounded-xl p-8 border border-white/10 hover:border-white/30 transition-all duration-300">
              <div className="text-4xl mb-4">🧠</div>
              <h3 className="text-2xl font-bold text-white mb-4">Intelligent Assistance</h3>
              <p className="text-gray-300">
                Our AI system understands complex technical problems and provides accurate, contextual solutions in real-time.
              </p>
              <ul className="mt-6 space-y-2 text-gray-300 text-sm">
                <li>✓ Voice & text input support</li>
                <li>✓ Image recognition for diagnostics</li>
                <li>✓ Semantic search capabilities</li>
              </ul>
            </div>

            {/* Feature 2 */}
            <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-sm rounded-xl p-8 border border-white/10 hover:border-white/30 transition-all duration-300">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-2xl font-bold text-white mb-4">Analytics Dashboard</h3>
              <p className="text-gray-300">
                Comprehensive analytics to track technician performance, identify training needs, and optimize operations.
              </p>
              <ul className="mt-6 space-y-2 text-gray-300 text-sm">
                <li>✓ Real-time performance metrics</li>
                <li>✓ Graphical insights & reports</li>
                <li>✓ Trend analysis & forecasting</li>
              </ul>
            </div>

            {/* Feature 3 */}
            <div className="bg-gradient-to-br from-green-500/20 to-teal-500/20 backdrop-blur-sm rounded-xl p-8 border border-white/10 hover:border-white/30 transition-all duration-300">
              <div className="text-4xl mb-4">🎓</div>
              <h3 className="text-2xl font-bold text-white mb-4">Continuous Learning</h3>
              <p className="text-gray-300">
                Adaptive learning system that personalizes training based on individual technician profiles and performance.
              </p>
              <ul className="mt-6 space-y-2 text-gray-300 text-sm">
                <li>✓ Personalized training modules</li>
                <li>✓ Interactive scenarios & simulations</li>
                <li>✓ Progress tracking & certification</li>
              </ul>
            </div>

            {/* Feature 4 */}
            <div className="bg-gradient-to-br from-orange-500/20 to-red-500/20 backdrop-blur-sm rounded-xl p-8 border border-white/10 hover:border-white/30 transition-all duration-300">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-2xl font-bold text-white mb-4">Security First</h3>
              <p className="text-gray-300">
                Enterprise-grade security with role-based access control, encryption, and compliance with industry standards.
              </p>
              <ul className="mt-6 space-y-2 text-gray-300 text-sm">
                <li>✓ End-to-end encryption</li>
                <li>✓ Role-based access control</li>
                <li>✓ Audit logs & compliance</li>
              </ul>
            </div>
          </div>

          {/* Final CTA */}
          <div className="text-center">
            <p className="text-xl text-gray-400 mb-8">
              Ready to transform your field service operations?
            </p>
            <Link
              to="/login"
              className="inline-block px-10 py-4 rounded-lg bg-gradient-to-r from-violet-500 to-pink-500 text-white font-semibold hover:shadow-2xl hover:shadow-pink-500/50 transition-all duration-300 text-lg transform hover:scale-105"
            >
              Get Started Now →
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-black/50 border-t border-white/10 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>© 2026 FieldWisdom. Empowering Field Service Excellence.</p>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
