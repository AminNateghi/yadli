/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['apps/client/src/**/*.{html,js,ts}'],
  plugins: [require('daisyui')],
  daisyui: {
    themes: true,
    darkTheme: 'dim',
  },
};
