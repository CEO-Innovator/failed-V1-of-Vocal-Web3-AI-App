/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}', './App.{js,ts,jsx,tsx}', './app/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'montserrat': ['Montserrat', 'sans-serif'],
        'sans': ['Montserrat', 'sans-serif'],
      },
      colors: {
        // Core color palette from prompt requirements
        'primary-bg': '#2245C1',
        'text-primary': '#FFFFFF',
        'accent-primary': '#4F46E5',
        'success': '#10B981',
        'warning': '#F59E0B',
        'error': '#EF4444',
        // Legacy support
        'vocal-primary': '#2245C1',
        'vocal-white': '#FFFFFF',
        'vocal-black': '#000000',
        'vivid-black': '#000000',
        'vocal-warning': '#F59E0B',
      },
      backgroundImage: {
        'vocal-gradient': 'linear-gradient(135deg, #2245C1 0%, #4A4A4A 100%)',
        'primary-gradient': 'linear-gradient(135deg, #2245C1 0%, #4A4A4A 100%)',
      },
      spacing: {
        // 8px spacing system
        '2': '8px',
        '4': '16px',
        '6': '24px',
        '8': '32px',
        '12': '48px',
        '16': '64px',
      },
      minHeight: {
        'touch-target': '44px',
      },
      minWidth: {
        'touch-target': '44px',
      }
    },
  },
  plugins: [
  function ({ addComponents }) {
    addComponents({
      '.btn': {
        backgroundColor: '#000000',
        color: '#ffffff',
        padding: '0.75rem 1.5rem',
        borderRadius: '0.5rem',
        fontWeight: '500',
        fontFamily: 'Montserrat, sans-serif',
        transition: 'background-color 0.2s ease',
        '&:hover': {
          backgroundColor: '#1a1a1a',
        },
        '&:disabled': {
          opacity: '0.5',
          cursor: 'not-allowed',
        },
        minHeight: '44px',
      },
    });
  },
],
};