/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#E8ECF2',
          100: '#D1D9E5',
          200: '#A3B3CB',
          300: '#758DB1',
          400: '#476797',
          500: '#1B2B4B',
          600: '#162241',
          700: '#111937',
          800: '#0C112D',
          900: '#070923',
        },
        accent: {
          50: '#FDF6E8',
          100: '#FAEDD1',
          200: '#F5DBA3',
          300: '#F0C975',
          400: '#EBB747',
          500: '#C8972A',
          600: '#A37A22',
          700: '#7E5D1A',
          800: '#594012',
          900: '#34230A',
        },
        background: '#F7F8FA',
        surface: '#FFFFFF',
        text: {
          primary: '#1A1A2E',
          muted: '#6B7280',
        },
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '100': '25rem',
      },
      borderRadius: {
        'card': '6px',
        'input': '4px',
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(27, 43, 75, 0.08)',
        'card': '0 4px 12px rgba(27, 43, 75, 0.1)',
        'elevated': '0 8px 24px rgba(27, 43, 75, 0.12)',
      },
    },
  },
  plugins: [],
};
