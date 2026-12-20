/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['DM Sans', 'sans-serif'], display: ['Space Grotesk', 'sans-serif'] },
      colors: { ink: '#09090b', panel: '#111114', line: '#25252b', accent: '#a3e635' },
      boxShadow: { glow: '0 0 70px rgba(163,230,53,.12)' }
    }
  },
  plugins: []
};
