/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0faff',
          100: '#e0f4ff',
          200: '#bfe7ff',
          300: '#99d8ff',
          400: '#66c2ff',
          500: '#33abff',
          600: '#0b93f0',
          700: '#0871b8',
          800: '#074f7f',
          900: '#063a5f',
        },
      },
      boxShadow: { soft: '0 10px 30px rgba(0,0,0,0.08)' },
      container: {
        center: true,
        padding: '1rem',
        screens: { lg: '1024px', xl: '1200px', '2xl': '1400px' },
      },
    },
  },
  plugins: [],
}
