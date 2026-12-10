/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Anton"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      colors: {
        obsidian: '#0a0a0b',
        surface: '#0f1013',
        elevated: '#16171c',
        ink: '#f3efe9',
        mute: '#a8a29a',
        faint: '#6b665f',
        line: '#232224',
      },
    },
  },
  plugins: [],
};
