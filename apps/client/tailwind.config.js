/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['apps/client/src/**/*.{html,js,ts}'],
  plugins: [require('@tailwindcss/typography'), require('daisyui')],
  daisyui: {
    themes: ['cupcake', 'retro', 'pastel', 'lemonade', 'dim', 'coffee', 'sunset', 'night'],
    darkTheme: 'dim',
  },
};
