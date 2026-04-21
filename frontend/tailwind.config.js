/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        page: '#000000',
        card: '#0d0d0d',
        elevated: '#1a1a1a',
        accent: '#00ff88',
        'text-primary': '#ffffff',
        'text-secondary': '#888888',
        'text-muted': '#444444',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        card: '8px',
        input: '6px',
        pill: '999px',
      },
      transitionProperty: {
        'micro': 'all',
      },
      transitionTimingFunction: {
        'micro': 'ease',
      },
      transitionDuration: {
        'micro': '200ms',
      }
    },
  },
  plugins: [],
}
