import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-[#232336] p-6 mt-12 shadow-inner rounded-t-xl animate-fade-in-up transition-colors duration-300">
      <div className="container mx-auto text-center text-gray-400 dark:text-gray-300">
        <p className="text-sm tracking-wide">&copy; 2026 ProNexus Job Portal. All rights reserved.</p>
        <div className="flex justify-center mt-2 space-x-4">
          <a href="#" className="hover:text-primary dark:hover:text-accent transition-colors duration-200">Privacy Policy</a>
          <a href="#" className="hover:text-primary dark:hover:text-accent transition-colors duration-200">Terms</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;