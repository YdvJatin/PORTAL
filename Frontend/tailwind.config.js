/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#37353e',
        secondary: '#44444e',
        tertiary: '#715a5a',
        accent: '#d3dad9',
        darkbg: '#1a1a1a',
        textprimary: '#ffffff',
        textsecondary: '#cccccc',
        surface: '#2a2a2a',
        border: '#444444',
        focus: '#4a4a5a',
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-in',
        'fade-in-slow': 'fadeIn 2s ease-in',
        'fade-in-up': 'fadeInUp 1s ease-in',
        'slide-down': 'slideDown 0.7s cubic-bezier(0.4,0,0.2,1)',
        'pop': 'pop 0.4s cubic-bezier(0.4,0,0.2,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        fadeInUp: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: 0, transform: 'translateY(-30px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        pop: {
          '0%': { transform: 'scale(0.95)' },
          '100%': { transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}