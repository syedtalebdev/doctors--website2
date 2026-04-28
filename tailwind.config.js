/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Reference site palette adapted for ortho doctor.
        bg: {
          DEFAULT: '#1c1c27', // page bg
          deep:    '#13131b', // deeper bg for sections
          card:    '#171721', // card bg
          soft:    '#22222e', // hover/highlight surfaces
        },
        accent: {
          DEFAULT: '#854ce6', // primary purple
          light:   '#9b5bff',
          glow:    'rgba(133, 76, 230, 0.35)',
        },
        ink: {
          DEFAULT:   '#f2f3f4', // primary text
          secondary: '#b1b2b3', // muted text
          dim:       '#7a7c80',
          line:      '#2a2a37', // borders / dividers
        },
      },
      fontFamily: {
        display: ['Poppins', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        sans: ['Poppins', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient':
          'radial-gradient(circle at 15% 20%, rgba(133, 76, 230, 0.18), transparent 55%), radial-gradient(circle at 85% 80%, rgba(155, 91, 255, 0.12), transparent 50%), linear-gradient(135deg, #13131b 0%, #1c1c27 60%, #171721 100%)',
      },
    },
  },
  plugins: [],
};
