/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canva: {
          bg: '#FFFFFF',
          topbar: '#DCDCDC',
          pill: '#FDE7B8',
          pillHover: '#FCD79B',
          cardGray: '#D9D9D9',
          footerGray: '#D8D8D8',
          dark: '#1C1C1A',
          subtext: '#666666',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        handwriting: ['"Caveat"', 'cursive'],
        mono: ['monospace']
      },
      letterSpacing: {
        widest: '.2em',
        ultra: '.25em',
        super: '.3em',
      }
    },
  },
  plugins: [],
}
