/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'sumi-black': '#0D0D0B',
        'basalt': '#1C1C18',
        'hinoki-gold': '#C9A96E',
        'glacial-blue': '#A8C4CC',
        'washi-cream': '#F0EBE0',
        'ash': '#6B6B60',
      },
      fontFamily: {
        shippori: ['"Shippori Mincho"', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        'dm-sans': ['"DM Sans"', 'sans-serif'],
      },
      letterSpacing: {
        'widest-ui': '0.15em',
        'extreme-ui': '0.2em',
      },
    },
  },
  plugins: [],
}
