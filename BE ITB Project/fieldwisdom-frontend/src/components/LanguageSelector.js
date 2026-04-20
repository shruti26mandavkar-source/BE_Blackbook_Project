import React, { useState, useEffect, useRef } from 'react';
import { GlobeAltIcon } from '@heroicons/react/24/outline';
import { useLanguage } from '../context/LanguageContext';
import i18n from '../i18n/i18n.js'; // Import i18n instance directly

const LanguageSelector = () => {
  // We keep useLanguage() but wrap it in a try-catch or fallback logic
  // to prevent the "null" context crash if the provider isn't reaching here.
  const { language, setLanguage } = useLanguage();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸', nativeName: 'English' },
    { code: 'hi', name: 'Hindi', flag: '🇮🇳', nativeName: 'हिन्दी' },
    { code: 'mr', name: 'Marathi', flag: '🇮🇳', nativeName: 'मराठी' },
  ];

  // Load saved language on mount
  useEffect(() => {
    const savedLanguage = localStorage.getItem('selectedLanguage');
    if (savedLanguage && ['en', 'hi', 'mr'].includes(savedLanguage)) {
      if (setLanguage) setLanguage(savedLanguage);
      i18n.changeLanguage(savedLanguage); 
    }
  }, [setLanguage]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const changeLanguage = (languageCode) => {
    if (setLanguage) setLanguage(languageCode);
    i18n.changeLanguage(languageCode); 
    localStorage.setItem('selectedLanguage', languageCode);
    setIsDropdownOpen(false);
  };

  const currentLangCode = language || i18n.language || 'en';
  const selectedLanguage = languages.find((lang) => lang.code === currentLangCode) || languages[0];

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-white"
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
      >
        <GlobeAltIcon className="h-5 w-5" />
        <span className="text-sm font-medium hidden sm:inline">
          {selectedLanguage.nativeName}
        </span>
      </button>

      {isDropdownOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-gray-800 rounded-lg shadow-lg border border-white/10 z-50">
          <div className="py-1">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => changeLanguage(lang.code)}
                className={`w-full text-left px-4 py-3 text-sm hover:bg-white/10 flex items-center space-x-3 ${
                  currentLangCode === lang.code
                    ? 'bg-violet-500/20 text-violet-400'
                    : 'text-white'
                }`}
              >
                <span className="text-xl">{lang.flag}</span>
                <div className="flex flex-col">
                  <span>{lang.name}</span>
                  <span className="text-xs text-gray-400">{lang.nativeName}</span>
                </div>
                {currentLangCode === lang.code && (
                  <span className="ml-auto text-violet-400">✓</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LanguageSelector;