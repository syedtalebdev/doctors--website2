/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Monvit-inspired healthcare palette: deep teal + coral + white.
        // Token names kept (cream/navy/sand/accent/rose) so existing
        // utility classes throughout the codebase pick up the new look
        // without mass-renaming.
        ink: '#0f1b1f',
        navy: {
          50: '#f0f6f8',
          100: '#daeaee',
          200: '#b1d2da',
          300: '#7fb1bf',
          400: '#4f8e9f',
          500: '#2f7384',
          600: '#1f5d6e',
          700: '#194b59',
          800: '#143b46',
          900: '#0c2930',
          950: '#071a1f',
        },
        cream: '#ffffff',
        sand: '#f3f6f8',
        accent: '#ff6b4a',
        rose: '#ffe1d7',
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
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
