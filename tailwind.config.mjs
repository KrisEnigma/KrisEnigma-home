/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        'titillium': ['Titillium Web', 'sans-serif'],
        'aerovias': ['Aerovias Brasil NF', 'sans-serif'],
        'uni-neue': ['Uni Neue', 'sans-serif'],
      },
      colors: {
        'theme-primary': 'var(--kris-primary)',
        'theme-accent': 'var(--kris-accent)',
      },
    },
  },
  plugins: [],
};
