/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#f4ecdf',
        cream: '#fbf7f0',
        ink: '#1d2a22',
        yerba: { DEFAULT: '#2f4a36', light: '#4f6b4f', dark: '#1f3326' },
        terra: { DEFAULT: '#c4572f', light: '#e07b52' },
        sand: '#e6d7bf'
      },
      fontFamily: {
        display: ['"Fraunces Variable"', 'Fraunces', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif']
      },
      keyframes: {
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        slidein: { '0%': { transform: 'translateX(100%)' }, '100%': { transform: 'translateX(0)' } },
        fadein: { '0%': { opacity: 0, transform: 'translateY(6px)' }, '100%': { opacity: 1, transform: 'none' } }
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        slidein: 'slidein .28s ease-out',
        fadein: 'fadein .35s ease-out both'
      }
    }
  },
  plugins: []
}
