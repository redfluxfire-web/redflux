/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#F5F1E9',
          alt: '#EDE6D6',
        },
        ink: {
          DEFAULT: '#1C1410',
          soft: '#584C40',
          faint: '#8C8071',
        },
        blush: {
          DEFAULT: '#F2D9CC',
          dark: '#E9C4B2',
        },
        mist: {
          DEFAULT: '#DCE4E1',
          dark: '#C9D6D1',
        },
        brand: {
          DEFAULT: '#D6402B',
          red: '#E50914',
          dark: '#B7331F',
        },
        brass: {
          DEFAULT: '#B9853A',
          light: '#D3A868',
        },
        line: '#E1D8C6',
      },
      fontFamily: {
        display: ['"Archivo"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
};
