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
      'sm': '600px',  // 모바일 최대 너비 기준
    },
    extend: {
      maxWidth: {
        'mobile': '600px',
      },
      colors: {
        // 따뜻하고 프리미엄한 컬러 팔레트
        primary: {
          50: '#fef7f0',
          100: '#fdf0e3',
          200: '#fadcc4',
          300: '#f6c49a',
          400: '#f0a06e',
          500: '#e8834a',  // 메인 - 따뜻한 오렌지
          600: '#d96830',
          700: '#b55028',
          800: '#914127',
          900: '#753924',
        },
        secondary: {
          50: '#fdf8f6',
          100: '#f9ede8',
          200: '#f5ddd3',
          300: '#ecc5b5',
          400: '#dfa58f',
          500: '#cf866e',  // 따뜻한 핑크 베이지
          600: '#bb6c57',
          700: '#9c5747',
          800: '#81493d',
          900: '#6b4036',
        },
        accent: {
          50: '#f3faf6',
          100: '#e0f5e9',
          200: '#c3ead4',
          300: '#96d8b5',
          400: '#64bd90',
          500: '#42a872',  // 건강한 그린
          600: '#31875b',
          700: '#2a6c4a',
          800: '#25563d',
          900: '#204734',
        },
        coral: {
          50: '#fff5f3',
          100: '#ffe9e4',
          200: '#ffd6cd',
          300: '#ffb9a8',
          400: '#ff9175',
          500: '#f86f4d',  // 생동감 있는 코랄
          600: '#e55433',
          700: '#c14226',
          800: '#9f3a24',
          900: '#833523',
        },
        // 따뜻한 중립 컬러
        warm: {
          50: '#fefdfb',
          100: '#fdfaf6',
          200: '#f9f3eb',
          300: '#f3e9db',
          400: '#e8d6c3',
          500: '#d9c0a5',
          600: '#c5a585',
          700: '#a98968',
          800: '#8a7053',
          900: '#6f5b45',
        },
        // 배경색
        cream: '#FFFBF5',
        ivory: '#FFF9F0',
        dark: '#2d2a26',
      },
      fontFamily: {
        heading: ['Pretendard', 'SUIT', 'sans-serif'],
        body: ['Pretendard', '-apple-system', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'fade-in': 'fadeIn 0.6s ease-out',
        'bounce-gentle': 'bounceGentle 2s infinite',
        'scale-in': 'scaleIn 0.3s ease-out',
        'shimmer': 'shimmer 2s linear infinite',
        'count-up': 'countUp 0.5s ease-out forwards',
        'slide-in-right': 'slideInRight 0.4s ease-out',
        'slide-in-left': 'slideInLeft 0.4s ease-out',
        'pop': 'pop 0.3s ease-out',
        'wiggle': 'wiggle 0.5s ease-in-out',
        'pulse-ring': 'pulseRing 2s ease-out infinite',
        'scroll-bounce': 'scrollBounce 1.5s ease-in-out infinite',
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
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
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
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideInLeft: {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        pop: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '50%': { transform: 'scale(1.05)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.8)', opacity: '1' },
          '100%': { transform: 'scale(2)', opacity: '0' },
        },
        scrollBounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(8px)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(180deg, #FFFBF5 0%, #FFF9F0 50%, #f9f3eb 100%)',
        'card-gradient': 'linear-gradient(180deg, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.4) 100%)',
        'warm-gradient': 'linear-gradient(135deg, #fef7f0 0%, #fff5f3 50%, #f3faf6 100%)',
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(0,0,0,0.05)',
        'soft-lg': '0 8px 40px rgba(0,0,0,0.08)',
        'warm': '0 4px 20px rgba(232, 131, 74, 0.15)',
        'warm-lg': '0 8px 40px rgba(232, 131, 74, 0.2)',
        'card': '0 4px 24px rgba(0,0,0,0.06)',
        'card-hover': '0 8px 40px rgba(0,0,0,0.1)',
      },
    },
  },
  plugins: [],
}
export default config
