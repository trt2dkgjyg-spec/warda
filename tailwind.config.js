/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        silk: '#FDFBF7',
        pearl: '#F6F1E7',
        champagne: '#E5D8BF',
        ink: '#161513',
        emeraldRoyal: {
          DEFAULT: '#0E3822',
          deep: '#072013',
          mid: '#144D2F',
          soft: '#1F6A43',
        },
        ruby: {
          DEFAULT: '#B01420',
          deep: '#7D0A13',
          bright: '#D11B29',
        },
        gold: {
          DEFAULT: '#C89B3C',
          light: '#ECD189',
          dark: '#8C681F',
        },
      },
      fontFamily: {
        serifEn: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sansEn: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serifAr: ['"Amiri"', 'Georgia', 'serif'],
        sansAr: ['"Tajawal"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
