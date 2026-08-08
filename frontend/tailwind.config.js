/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        blueprint: {
          950: '#081B32',
          900: '#0B2545',
          800: '#123361',
          700: '#1B4B85',
          600: '#2563A6',
        },
        tape: {
          DEFAULT: '#F2B705',
          dark: '#D69E00',
        },
        concrete: {
          50: '#F6F5F2',
          100: '#EDEBE5',
          200: '#DAD6CC',
          400: '#9C978A',
          700: '#514D44',
        },
        rebar: '#D64545',
      },
      fontFamily: {
        display: ['"Big Shoulders Display"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        blueprintGrid:
          'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '28px 28px',
      },
    },
  },
  plugins: [],
};
