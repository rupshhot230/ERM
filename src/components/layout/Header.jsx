import React, { useState } from 'react';
import { Menu, Bell, Search, LogOut, User } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { Moon, Sun } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Header = ({ toggleSidebar }) => {
  const { isDarkMode, toggleTheme } = useTheme();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const navigate = useNavigate();

  const currentUser = (() => {
    try {
      return JSON.parse(localStorage.getItem('erm-user') || '{}');
    } catch {
      return {};
    }
  })();

  const handleLogout = () => {
    localStorage.removeItem('erm-token');
    localStorage.removeItem('erm-user');
    navigate('/login');
  };

  const userName = currentUser.name || 'Admin User';
  const userRole = currentUser.role || 'SuperAdmin';
  const userSubtext = currentUser.employeeId 
    ? `[${currentUser.employeeId}] ${currentUser.email || ''}`
    : (currentUser.email || 'admin@company.com');
  const userAvatar = currentUser.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(userName)}&background=2563EB&color=fff`;

  return (
    <header className="h-16 bg-white dark:bg-dark-surface border-b border-light-border dark:border-dark-border flex items-center justify-between px-4 lg:px-6 transition-colors duration-200 sticky top-0 z-40">
      <div className="flex items-center flex-1">
        <button 
          onClick={toggleSidebar}
          className="lg:hidden p-2 rounded-md text-gray-500 hover:bg-gray-100 dark:hover:bg-dark-border dark:text-gray-400 focus:outline-none"
        >
          <Menu size={24} />
        </button>
        
        <div className="hidden sm:flex items-center max-w-md w-full ml-4 lg:ml-0">
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-400" />
            </div>
            <input 
              type="text" 
              className="block w-full pl-10 pr-3 py-2 border border-light-border dark:border-dark-border rounded-md leading-5 bg-gray-50 dark:bg-dark-bg text-light-text dark:text-dark-text placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-secondary focus:border-secondary sm:text-sm transition-colors duration-200" 
              placeholder="Search..." 
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-dark-border dark:text-gray-400 transition-colors"
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button className="relative p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-dark-border dark:text-gray-400 transition-colors">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-danger ring-2 ring-white dark:ring-dark-surface"></span>
        </button>

        <div className="relative">
          <button 
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2 focus:outline-none p-1 rounded-full hover:bg-gray-100 dark:hover:bg-dark-border transition-colors"
          >
            <img 
              className="h-8 w-8 rounded-full object-cover border-2 border-secondary" 
              src={userAvatar} 
              alt={userName} 
            />
            <span className="hidden md:block text-xs font-semibold text-primary dark:text-white">
              {userName}
            </span>
          </button>

          {showProfileMenu && (
            <>
              <div 
                className="fixed inset-0 z-40" 
                onClick={() => setShowProfileMenu(false)}
              ></div>
              <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-dark-surface rounded-md shadow-lg py-1 border border-light-border dark:border-dark-border z-50">
                <div className="px-4 py-2 border-b border-light-border dark:border-dark-border">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium text-light-text dark:text-dark-text truncate">{userName}</p>
                    <span className="text-[10px] bg-secondary/10 text-secondary font-semibold px-2 py-0.5 rounded-full">
                      {userRole}
                    </span>
                  </div>
                  <p className="text-xs text-light-muted dark:text-dark-muted truncate">{userSubtext}</p>
                </div>
                <button 
                  onClick={handleLogout}
                  className="flex w-full items-center px-4 py-2 text-sm text-danger hover:bg-red-50 dark:hover:bg-red-900/10"
                >
                  <LogOut size={16} className="mr-2" /> Sign out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
