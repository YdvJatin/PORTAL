import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] bg-gray-50 dark:bg-[#181820] transition-colors duration-300">
      <div className="w-full max-w-4xl rounded-2xl shadow-2xl p-10 mx-auto bg-white dark:bg-[#232336] transition-colors duration-300">
        <h1 className="text-5xl font-extrabold mb-4 text-gray-800 dark:text-accent drop-shadow-lg text-center">Welcome to <span className='text-primary dark:text-accent'>ProNexus</span></h1>
        <p className="text-lg text-gray-500 dark:text-gray-300 mb-8 max-w-xl mx-auto text-center">Find your dream job or hire the best talent. Experience a modern, AI-powered job portal with a beautiful, intuitive interface.</p>
        <div className="flex justify-center space-x-6 mt-4">
          <Link to="/register" className="px-8 py-3 rounded-full bg-primary text-white font-semibold shadow-lg hover:scale-105 hover:bg-secondary transition-all duration-200 dark:bg-accent dark:text-primary dark:hover:bg-primary dark:hover:text-accent">Get Started</Link>
          <Link to="/jobs" className="px-8 py-3 rounded-full bg-gray-100 text-gray-800 font-semibold shadow-lg hover:scale-105 hover:bg-gray-200 transition-all duration-200 dark:bg-[#353553] dark:text-accent dark:hover:bg-[#44446e]">Browse Jobs</Link>
        </div>
      </div>
    </div>
  );
};

export default Home;