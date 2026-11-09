/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        page: '#090D0B',
        'page-alt': '#0C1310',
        surface: '#101814',
        'surface-elevated': '#15221B',
        'accent-primary': '#86EFAC',
        'accent-secondary': '#5EEAD4',
        'accent-soft': '#BBF7D0',
        'accent-deep': '#16A34A',
        'text-heading': '#F2FDF8',
        'text-body': '#B4C7BD',
        'text-muted': '#7A9286',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 30px rgba(134, 239, 172, 0.15)',
        'glow-lg': '0 0 45px rgba(134, 239, 172, 0.25)',
        'glow-sm': '0 0 15px rgba(134, 239, 172, 0.12)',
        'glow-subtle': '0 0 20px rgba(134, 239, 172, 0.08)',
      },
      backgroundImage: {
        'green-gradient': 'linear-gradient(135deg, #BBF7D0 0%, #86EFAC 50%, #4ADE80 100%)',
        'green-gradient-hover': 'linear-gradient(135deg, #86EFAC 0%, #4ADE80 50%, #22C55E 100%)',
      },
      borderColor: {
        subtle: 'rgba(134, 239, 172, 0.12)',
        'subtle-hover': 'rgba(134, 239, 172, 0.35)',
      }
    },
  },
  plugins: [],
}
