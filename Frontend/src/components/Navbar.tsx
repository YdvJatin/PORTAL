import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

interface UserType {
  id?: string;
  name?: string;
  email?: string;
  role?: string;
}

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user: UserType = JSON.parse(localStorage.getItem('user') || '{}');
  const [darkMode, setDarkMode] = useState<boolean>(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
    window.dispatchEvent(new Event('themeChange'));
  }, [darkMode]);

  const handleLogout = (): void => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <nav className="bg-white dark:bg-[#232336] shadow p-4 sticky top-0 z-50 transition-colors duration-300">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center text-primary dark:text-accent hover:scale-105 transition-transform duration-200">
          <img src="/logo.svg" alt="ProNexus" className="w-10 h-10 mr-3 drop-shadow-lg" />
          <span className="text-2xl font-extrabold tracking-wide">ProNexus</span>
        </Link>
        <div className="flex space-x-6 items-center">
          <Link to="/" className="text-gray-800 dark:text-accent hover:text-primary dark:hover:text-white font-medium transition-colors duration-200">Home</Link>
          <Link to="/jobs" className="text-gray-800 dark:text-accent hover:text-primary dark:hover:text-white font-medium transition-colors duration-200">Jobs</Link>
          {token ? (
            <>
              <Link to="/dashboard" className="text-gray-800 dark:text-accent hover:text-primary dark:hover:text-white font-medium transition-colors duration-200">Dashboard</Link>
              {user.role === 'admin' && (
                <Link to="/admin" className="text-gray-800 dark:text-accent hover:text-primary dark:hover:text-white font-medium transition-colors duration-200 px-3 py-1 bg-purple-100 dark:bg-purple-900 rounded-lg">Admin</Link>
              )}
              <Link to="/profile" className="text-gray-800 dark:text-accent hover:text-primary dark:hover:text-white font-medium transition-colors duration-200">Profile</Link>
              <button onClick={handleLogout} className="text-gray-800 dark:text-accent hover:text-primary dark:hover:text-white font-medium transition-colors duration-200">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-800 dark:text-accent hover:text-primary dark:hover:text-white font-medium transition-colors duration-200">Login</Link>
              <Link to="/register" className="text-gray-800 dark:text-accent hover:text-primary dark:hover:text-white font-medium transition-colors duration-200">Register</Link>
            </>
          )}
          <button
            aria-label="Toggle Dark Mode"
            onClick={(): void => setDarkMode((d: boolean) => !d)}
            className="ml-4 p-2 rounded-full bg-gray-100 dark:bg-[#353553] hover:bg-gray-200 dark:hover:bg-[#44446e] transition-colors duration-200 shadow"
          >
            {darkMode ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m8.66-8.66l-.71.71M4.05 19.07l-.71.71M21 12h-1M4 12H3m16.95 7.07l-.71-.71M6.34 6.34l-.71-.71" /></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z" /></svg>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;