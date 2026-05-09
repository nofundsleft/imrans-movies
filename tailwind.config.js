/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: '#e8b44b',
        crimson: '#c8413d',
        cinema: {
          bg: '#0a0a0a',
          card: '#141414',
          border: '#222222',
          surface: '#1a1a1a',
        },
      },
      fontFamily: {
        bebas: ['var(--font-bebas)', 'Impact', 'sans-serif'],
        dm: ['var(--font-dm)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
