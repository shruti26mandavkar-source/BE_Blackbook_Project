import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light'); // 'light' or 'dark'
  const [themeVariant, setThemeVariant] = useState('default');

  useEffect(() => {
    // Load theme and variant from localStorage
    const savedTheme = localStorage.getItem('theme');
    const savedVariant = localStorage.getItem('themeVariant');

    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(prefersDark ? 'dark' : 'light');
    }

    if (savedVariant) {
      setThemeVariant(savedVariant);
    }
  }, []);

  useEffect(() => {
    // Apply theme to document
    const root = document.documentElement;
    root.classList.remove('dark', 'light', 'professional', 'modern', 'minimal');
    root.classList.add(theme, themeVariant);

    // Save to localStorage
    localStorage.setItem('theme', theme);
    localStorage.setItem('themeVariant', themeVariant);
  }, [theme, themeVariant]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const setThemeMode = (newTheme) => {
    setTheme(newTheme);
  };

  const setVariant = (variant) => {
    setThemeVariant(variant);
  };

  const value = {
    theme,
    themeVariant,
    toggleTheme,
    setThemeMode,
    setVariant,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};
