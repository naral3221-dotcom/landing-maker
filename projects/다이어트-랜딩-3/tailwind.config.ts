import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    screens: {
      'xs': '375px',
      'sm': '600px',
    },
    extend: {
      maxWidth: {
        'mobile': '600px',
      },
      colors: {
        dark: {
          DEFAULT: '#1a1a1a',
          100: '#2a2a2a',
          200: '#3a3a3a',
          300: '#4a4a4a',
        },
        light: {
          DEFAULT: '#f8f9fa',
          100: '#f1f3f4',
          200: '#e8eaed',
          300: '#dadce0',
        },
        gray: {
          DEFAULT: '#5f6368',
          light: '#9aa0a6',
          dark: '#3c4043',
        },
        accent: {
          pink: '#ff6b9d',
          coral: '#ff7f7f',
          mint: '#7fdfdf',
        },
        neon: {
          pink: '#ff6b9d',
          purple: '#c678ff',
          blue: '#64b5ff',
          green: '#64ffb5',
          yellow: '#ffd764',
        },
        coral: {
          50: '#fff5f5',
          100: '#ffe3e3',
          200: '#ffc9c9',
          300: '#ffa8a8',
          400: '#ff8787',
          500: '#ff6b6b',
          600: '#fa5252',
          700: '#f03e3e',
          800: '#e03131',
          900: '#c92a2a',
        },
        primary: {
          50: '#fef7f0',
          100: '#fcecd8',
          200: '#f9d5b0',
          300: '#f5b87d',
          400: '#f09248',
          500: '#ec7424',
          600: '#dd5a1a',
          700: '#b74417',
          800: '#92371b',
          900: '#762f19',
        },
      },
      fontFamily: {
        heading: ['Pretendard', 'SUIT', 'sans-serif'],
        body: ['Pretendard', '-apple-system', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-up': 'slideUp 0.5s ease-out',
        'fade-in': 'fadeIn 0.6s ease-out',
        'bounce-gentle': 'bounceGentle 2s infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'typing': 'typing 0.8s steps(20) forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255, 107, 157, 0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(255, 107, 157, 0.8)' },
        },
        typing: {
          'from': { width: '0' },
          'to': { width: '100%' },
        },
      },
      boxShadow: {
        'glow-pink': '0 0 30px rgba(255, 107, 157, 0.4)',
        'glow-purple': '0 0 30px rgba(198, 120, 255, 0.4)',
        'glow-blue': '0 0 30px rgba(100, 181, 255, 0.4)',
        'card': '0 10px 40px rgba(0,0,0,0.3)',
      },
    },
  },
  plugins: [],
}
export default config
