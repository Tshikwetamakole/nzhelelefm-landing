/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#122018',
        'forest-soft': '#20372a',
        leaf: '#347f37',
        'leaf-bright': '#67b94c',
        cream: '#f7f7f1',
        mist: '#eef2eb',
        ink: '#17221b',
        muted: '#5e6b60',
        amber: '#d89a47',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'ui-sans-serif', 'sans-serif'],
      },
      boxShadow: {
        card: '0 20px 50px rgba(18, 32, 24, 0.08)',
      },
    },
  },
  plugins: [],
};
