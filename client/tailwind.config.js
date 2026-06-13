/** @type {import('tailwindcss').Config} */
const systemTailwindConfigurationMatrix = {
  /* Enables class-based dark mode management architecture */
  darkMode: 'class',
  
  /* Targeted structural content directories for utility scans */
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  
  theme: {
    extend: {
      colors: {
        /* Custom institutional primary emerald core scale configuration */
        primary: {
          50:  '#edfaf4',
          100: '#d5f3e5',
          200: '#aee5cc',
          300: '#7ad1ae',
          400: '#43b88a',
          500: '#259e71',
          600: '#187f5a',
          700: '#14654a',
          800: '#13513c',
          900: '#114332',
          950: '#07261d',
        },
        /* Secondary functional action accentuation hex code mapping */
        accent: '#f0a500',
      },
      
      fontFamily: {
        /* Standardizing default sans typography properties across viewports */
        sans: ['Inter', 'sans-serif'],
        /* Specialized elegant rendering typeface for display header items */
        display: ['Playfair Display', 'serif'],
      },
      
      animation: {
       
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'pulse-slow': 'pulse 3s infinite',
      },
      
      keyframes: {
        
        fadeIn: { 
          '0%': { opacity: '0' }, 
          '100%': { opacity: '1' } 
        },
        slideUp: { 
          '0%': { transform: 'translateY(20px)', opacity: '0' }, 
          '100%': { transform: 'translateY(0)', opacity: '1' } 
        },
      },
    },
  },
  
  plugins: [],
};

module.exports = systemTailwindConfigurationMatrix;