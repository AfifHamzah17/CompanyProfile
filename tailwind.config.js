/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ice: {
          50:  '#f0fbff',
          100: '#e0f7ff',
          200: '#b8eeff',
          300: '#7adeff',
          400: '#35caff',
          500: '#0ab0ef',
          600: '#008ecc',
          700: '#0071a5',
          800: '#005e88',
          900: '#074e70',
          950: '#04334d',
        },
        frost: {
          50:  '#edfcfd',
          100: '#d2f6f9',
          200: '#aaedf4',
          300: '#6ee0ec',
          400: '#2dc7dc',
          500: '#11a9c2',
          600: '#1087a3',
          700: '#136d84',
          800: '#18586c',
          900: '#194a5c',
          950: '#0a3040',
        },
        snow: '#f8fbff',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      backgroundImage: {
        'ice-gradient': 'linear-gradient(135deg, #0ab0ef 0%, #11a9c2 50%, #074e70 100%)',
        'frost-gradient': 'linear-gradient(180deg, #e0f7ff 0%, #f8fbff 100%)',
        'hero-gradient': 'linear-gradient(135deg, #04334d 0%, #0071a5 40%, #008ecc 70%, #0ab0ef 100%)',
      },
      boxShadow: {
        'ice': '0 8px 32px 0 rgba(10, 176, 239, 0.25)',
        'frost': '0 4px 24px 0 rgba(10, 176, 239, 0.15)',
        'card': '0 2px 20px 0 rgba(4, 51, 77, 0.10)',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-up': 'fadeUp 0.6s ease-out both',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
