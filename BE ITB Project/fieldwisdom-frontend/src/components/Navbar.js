import React, { useState } from 'react';
import {
  BellIcon,
  SunIcon,
  MoonIcon,
  ChevronDownIcon,
  UserCircleIcon,
  ArrowRightOnRectangleIcon,
} from '@heroicons/react/24/outline';
import { getRoleDisplayName } from '../utils/rolePermissions';
import { useTheme } from '../context/ThemeContext';
import Button from './ui/Button';
import LanguageSelector from './LanguageSelector';

const Navbar = ({ setIsLoggedIn, userRole }) => {
  const { theme, toggleTheme } = useTheme();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  return (
    <nav className="glass border-b border-white/30 px-6 py-4 fixed top-0 left-0 w-full z-50">
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          {/* Logo */}
          <div className="flex items-center">
            <div className="h-8 w-8 bg-accent-emphasis rounded-md flex items-center justify-center mr-3">
              <span className="text-fg-onEmphasis font-bold text-sm">FW</span>
            </div>
            <h1 className="text-xl font-semibold text-fg-default">FieldWisdom</h1>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Language Selector */}
          <LanguageSelector />

          {/* Theme Toggle */}
          <Button variant="secondary" size="sm" onClick={toggleTheme} className="p-2">
            {theme === 'light' ? <MoonIcon className="h-5 w-5" /> : <SunIcon className="h-5 w-5" />}
          </Button>

          {/* Notifications */}
          <Button variant="secondary" size="sm" className="p-2 hidden sm:flex">
            <BellIcon className="h-5 w-5" />
          </Button>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              className="flex items-center space-x-2 p-2 rounded-md hover:bg-canvas-inset transition-colors"
            >
              <UserCircleIcon className="h-8 w-8 text-fg-muted" />
              <div className="hidden sm:block text-left">
                <p className="text-sm font-medium text-fg-default">{getRoleDisplayName(userRole)}</p>
              </div>
              <ChevronDownIcon className="h-4 w-4 text-fg-muted" />
            </button>

            {isUserMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-canvas-overlay border border-border-default rounded-md shadow-large z-50">
                <div className="py-1">
                  <button
                    onClick={() => setIsLoggedIn(false)}
                    className="flex items-center w-full px-4 py-2 text-sm text-fg-default hover:bg-canvas-inset"
                  >
                    <ArrowRightOnRectangleIcon className="h-4 w-4 mr-2" />
                    Sign out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
