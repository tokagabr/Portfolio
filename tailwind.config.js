/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#07080b',
        card: '#0e1014',
        line: '#1f232b',
        ink: '#f2f4f7',
        'ink-dim': '#8b93a1',
        mint: '#34f5b5',
        mauve: '#a78bfa',
      },
    },
  },
  plugins: [],
};
