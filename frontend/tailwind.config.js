module.exports = {
  content: [
    "./src/**/*.{html,js}",
    "src/**/*.{html,js}",
    "./src/*.html",
    "src/*.html"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f9ff',
          100: '#eaf2ff',
          200: '#cfe3ff',
          300: '#a6cbff',
          400: '#75adff',
          500: '#4b8dff',
          600: '#2e6af3',
          700: '#224fd0',
          800: '#1e41a8',
          900: '#1e3a8a'
        }
      },
      boxShadow: {
        card: '0 10px 25px -10px rgba(2,6,23,0.2)'
      },
      animation: {
        'blob': 'blob 7s infinite',
        'fade-in': 'fade-in 1s ease-out forwards',
      },
      keyframes: {
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}

