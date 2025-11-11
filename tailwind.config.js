/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'gn-background': '#F9F9F9',
        'gn-surface': '#FFFFFF',
        'gn-text-primary': '#1A1A1A',
        'gn-text-secondary': '#666666',
        'gn-border': '#E0E0E0',
        'gn-interactive': '#007AFF',
        'gn-highlight': '#FFF7B7',
        'bias-far-left': '#2D5D82',
        'bias-left': '#5E9AD1',
        'bias-center': '#CCCCCC',
        'bias-right': '#C95959',
        'bias-far-right': '#A62A2A',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
