import React from 'react';
import { Outlet } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { Moon, Sun } from 'lucide-react';

const AuthLayout = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text flex items-center justify-center p-4 transition-colors duration-200">
      <div className="absolute top-4 right-4">
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-full bg-white dark:bg-dark-surface border border-light-border dark:border-dark-border shadow-sm hover:bg-gray-50 dark:hover:bg-dark-border transition-colors"
        >
          {isDarkMode ? <Sun size={20} className="text-warning" /> : <Moon size={20} className="text-secondary" />}
        </button>
      </div>
      <div className="w-full max-w-md">
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
