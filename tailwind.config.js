/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0033A0',
          50: '#E5EFFF',
          100: '#CCE0FF',
          200: '#99C1FF',
          300: '#66A2FF',
          400: '#3383FF',
          500: '#0033A0',
          600: '#002980',
          700: '#001F60',
          800: '#001540',
          900: '#000B20',
        },
        secondary: {
          DEFAULT: '#0A0F2C',
          50: '#F2F3F7',
          100: '#E6E8EF',
          200: '#CDD1DF',
          300: '#B4BACF',
          400: '#9BA3BF',
          500: '#0A0F2C',
          600: '#090D27',
          700: '#070B22',
          800: '#05081D',
          900: '#030618',
        },
        accent: {
          DEFAULT: '#00BFFF',
          50: '#E5F9FF',
          100: '#CCF3FF',
          200: '#99E7FF',
          300: '#66DBFF',
          400: '#33CFFF',
          500: '#00BFFF',
          600: '#009FCC',
          700: '#007F99',
          800: '#005F66',
          900: '#003F33',
        },
        success: '#00C853',
        danger: '#D50000',
      },
      fontFamily: {
        'executive': ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'subtle-pulse': 'pulse 3s ease-in-out infinite',
        'ticker': 'ticker 30s linear infinite',
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
      },
      boxShadow: {
        'institutional': '0 4px 6px -1px rgba(0, 51, 160, 0.1), 0 2px 4px -1px rgba(0, 51, 160, 0.06)',
      },
    },
  },
  plugins: [],
}