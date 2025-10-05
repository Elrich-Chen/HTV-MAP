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
        primary: '#4F46E5', // Indigo - high contrast
        secondary: '#10B981', // Green
        accent: '#F59E0B', // Amber
        danger: '#EF4444', // Red
      },
      fontSize: {
        // Larger, more readable sizes for accessibility
        'base': '18px',
        'lg': '20px',
        'xl': '24px',
        '2xl': '28px',
        '3xl': '32px',
      },
    },
  },
  plugins: [],
}
export default config