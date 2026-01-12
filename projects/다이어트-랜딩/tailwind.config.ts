import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0891B2',
        'primary-dark': '#0E7490',
        'primary-light': '#22D3EE',
        accent: '#10B981',
        'accent-light': '#34D399',
      },
      fontFamily: {
        heading: ['Pretendard', 'SUIT', 'sans-serif'],
        body: ['Pretendard', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
