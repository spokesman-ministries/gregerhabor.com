/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./**/*.html', './assets/js/**/*.js', '!./node_modules/**'],
  // The original theme ships its own reset (see src/input.css), so Tailwind's
  // Preflight is switched off to guarantee nothing shifts visually.
  corePlugins: { preflight: false },
  theme: {
    // Max-width breakpoints that mirror the original theme's media queries.
    // Order matters: widest first, so narrower ones override.
    screens: {
      tab: { max: '1000px' },
      sm2: { max: '620px' },
      mob: { max: '560px' },
      xs: { max: '380px' },
    },
    extend: {
      colors: {
        paper: { DEFAULT: '#F7F2EA', 2: '#F0E8DA', 3: '#EAE0CF' },
        ink: { DEFAULT: '#16202C', 2: '#2C3947', soft: '#55636F' },
        gold: { DEFAULT: '#B5893C', lt: '#CBA456', deep: '#8C6526' },
        line: 'rgba(22,32,44,.14)',
        line2: 'rgba(22,32,44,.08)',
      },
      fontFamily: {
        // Body / UI
        ui: ["'Inter'", 'sans-serif'],
        // Headlines
        display: ["'Playfair Display'", 'serif'],
        // Editorial copy
        serif: ["'Cormorant Garamond'", 'serif'],
        // Signature
        hand: ["'Great Vibes'", 'cursive'],
      },
      transitionTimingFunction: {
        gre: 'cubic-bezier(.22,.61,.36,1)',
      },
    },
  },
  plugins: [],
};
