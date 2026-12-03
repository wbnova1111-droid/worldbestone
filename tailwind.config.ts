import type { Config } from 'tailwindcss';

export default {
  content: [
    './app.vue',
    './components/**/*.{vue,js,ts}',
    './composables/**/*.{js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f7f4ee',
          100: '#ede6d9',
          500: '#b0915f',
          600: '#9a7d4f',
          700: '#7d6540',
          900: '#2a2420',
        },
        wb: {
          primary: '#a88b5c',
          dark: '#141414',
          footer: '#0b0b0b',
          mint: '#f5f1ea',
          slate: '#7a756d',
          ink: '#111111',
        },
        lux: {
          black: '#0b0b0b',
          ink: '#141414',
          char: '#1c1c1c',
          ivory: '#f4efe4',
          bone: '#ebe4d6',
          paper: '#f8f6f1',
          stone: '#8c867c',
          gold: '#c2a878',
          bronze: '#a88b5c',
        },
        ink: '#111827',
      },
      boxShadow: {
        soft: '0 16px 40px rgba(15, 23, 42, 0.12)',
      },
      fontFamily: {
        sans: ['Pretendard', 'Manrope', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Paperlogy', 'Pretendard', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translate3d(0, 16px, 0)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0)' },
        },
        caret: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        caret: 'caret 0.9s steps(1, end) infinite',
      },
    },
  },
} satisfies Config;
