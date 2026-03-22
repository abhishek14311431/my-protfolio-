/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#080A0D',
        surface: '#0F1217',
        card: '#141820',
        accent: '#B8FF3C',
        accent2: '#3CFFD1',
        text: '#EEE9E0',
        muted: '#7A7A72',
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        sans: ['Syne', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
