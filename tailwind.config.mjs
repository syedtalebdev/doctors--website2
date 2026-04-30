/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0c1f2c',
        navy: {
          50: '#f1f5f8',
          100: '#dde7ee',
          200: '#b8cbd9',
          300: '#86a6bd',
          400: '#557d9c',
          500: '#3a6082',
          600: '#2c4a6b',
          700: '#243c57',
          800: '#1a2d44',
          900: '#0a1d30',
          950: '#06121f',
        },
        cream: '#fbf8f3',
        sand: '#f1ebe0',
        accent: '#c8956d',
        rose: '#e8b4a8',
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'serif'],
        sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'fade-in': 'fadeIn 1s ease-out forwards',
        'slow-spin': 'spin 30s linear infinite',
        'shimmer': 'shimmer 3s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(24px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        shimmer: {
          '0%, 100%': { opacity: 0.4 },
          '50%': { opacity: 0.8 },
        },
      },
    },
  },
  plugins: [],
};
