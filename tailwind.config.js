/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        snow: {
          50: '#F7FBFD',
          100: '#E6F4F1',
          200: '#D0E6EB',
          300: '#B5D8E3',
          400: '#9ACADB',
          500: '#7FBCD3',
          600: '#64AECB',
          700: '#49A0C3',
          800: '#2E92BB',
          900: '#1384B3',
        },
        ice: {
          50: '#F0F9FF',
          100: '#E0F2FE',
          200: '#BAE6FD',
          300: '#7DD3FC',
          400: '#38BDF8',
          500: '#00D0FF',
          600: '#0284C7',
          700: '#0369A1',
          800: '#075985',
          900: '#0C4A6E',
        },
        night: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
          800: '#1E293B',
          900: '#0B1A2A',
        },
        danger: {
          50: '#FFF0F3',
          100: '#FFE0E7',
          200: '#FFC0D3',
          300: '#FF9BBF',
          400: '#FF75AB',
          500: '#FF2A6D',
          600: '#E60052',
          700: '#CC0047',
          800: '#B2003C',
          900: '#990031',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'snow-fall': 'snow-fall 8s linear infinite',
        'ice-glow': 'ice-glow 2s ease-in-out infinite alternate',
        'aurora': 'aurora 10s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        'snow-fall': {
          '0%': { transform: 'translateY(-100vh) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(100vh) rotate(360deg)', opacity: '0' },
        },
        'ice-glow': {
          '0%': { boxShadow: '0 0 5px rgba(0, 208, 255, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(0, 208, 255, 0.8), 0 0 30px rgba(0, 208, 255, 0.6)' },
        },
        'aurora': {
          '0%, 100%': { 
            background: 'linear-gradient(45deg, rgba(0, 208, 255, 0.1), rgba(255, 255, 255, 0.05))',
            transform: 'translateX(-10px) translateY(-10px)'
          },
          '50%': { 
            background: 'linear-gradient(45deg, rgba(255, 255, 255, 0.05), rgba(0, 208, 255, 0.1))',
            transform: 'translateX(10px) translateY(10px)'
          },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'ice': '0 0 20px rgba(0, 208, 255, 0.3)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}