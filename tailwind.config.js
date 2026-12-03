/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0b0d0c',
        surface: '#121614',
        elevated: '#171c19',
        sage: {
          DEFAULT: '#34d399',
          soft: '#6ee7b7',
        },
        tungsten: '#f59e0b',
        sand: '#f3f1eb',
        stone: '#adb4ad',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
