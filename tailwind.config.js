/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Accent — muted teal/blue
        accent: {
          50: '#f0f7f8',
          100: '#daeef0',
          200: '#b8dde1',
          300: '#88c4cb',
          400: '#54a5af',
          500: '#3b8b96',
          600: '#32717b',
          700: '#2c5b64',
          800: '#284a52',
          900: '#243f46',
          950: '#16262c',
        },
        // Dark navy/charcoal
        ink: {
          50: '#f6f7f8',
          100: '#eceef1',
          200: '#d4d8de',
          300: '#aeb6c0',
          400: '#828e9d',
          500: '#647182',
          600: '#505a68',
          700: '#414955',
          800: '#393f49',
          900: '#1f242c',
          950: '#13171c',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px 0 rgb(0 0 0 / 0.04), 0 1px 3px 0 rgb(0 0 0 / 0.06)',
        card: '0 1px 3px 0 rgb(0 0 0 / 0.05), 0 1px 2px -1px rgb(0 0 0 / 0.04)',
        elevated: '0 10px 30px -12px rgb(0 0 0 / 0.12), 0 4px 12px -6px rgb(0 0 0 / 0.08)',
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.125rem',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-out',
        'slide-in': 'slide-in 0.25s ease-out',
        'scale-in': 'scale-in 0.2s ease-out',
      },
    },
  },
  plugins: [],
};
