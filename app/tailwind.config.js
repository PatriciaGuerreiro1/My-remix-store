module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./routes/**/*.{js,jsx,ts,tsx}"
  ],
  theme: { 
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '15': ['15px', '20px'], // font-size: 15px, line-height: 20px
        '16': ['16px', '16px'], // font-size: 16px, line-height: 100% (16px)
        '24': ['24px', '24px'], // font-size: 24px, line-height: 100% (24px)
        '28': ['28px', { lineHeight: '32px', letterSpacing: '-0.01em' }], // font-size: 28px, line-height: 32px, letter-spacing: -1%
        '32': ['32px', '32px'], // font-size: 32px, line-height: 100% (32px)
      },
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
        },
        custom: {
          'dark-blue': '#1F3044',
        }
      }
    } 
  },
  plugins: [],
};
