/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red: {
            50: '#fdf3f2',
            100: '#fbe5e3',
            200: '#f6c7c3',
            300: '#eda099',
            400: '#e27267',
            500: '#d24b3c',
            600: '#c1272d',
            700: '#a11f26',
            800: '#821e25',
            900: '#6b1f24',
          },
          gold: {
            50: '#fdf8ed',
            100: '#f9edcd',
            200: '#f2d997',
            300: '#eabf5e',
            400: '#e5a836',
            500: '#d9921f',
            600: '#c17217',
            700: '#a15418',
            800: '#82421b',
            900: '#6c371a',
          },
          ink: {
            50: '#f6f5f4',
            100: '#e7e5e2',
            200: '#cfcbc5',
            300: '#b0aaa1',
            400: '#8a8278',
            500: '#6f665c',
            600: '#5a524a',
            700: '#49433d',
            800: '#3c3833',
            900: '#272220',
            950: '#171413',
          },
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
