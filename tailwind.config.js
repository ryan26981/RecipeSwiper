/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        premium: '0 24px 80px rgba(15, 23, 42, 0.18)',
      },
      colors: {
        ink: '#111827',
        mist: '#F5F6FB',
        sand: '#FAF7F2',
        accent: '#FF6B5A',
      },
    },
  },
  plugins: [],
};
