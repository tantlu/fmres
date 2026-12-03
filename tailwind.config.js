/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Barlow Condensed"', '"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        background: '#F1F4F8',
        surface: '#FAFBFC',
        surfaceHighlight: '#E8EEF5',
        surfaceCard: '#FAFBFC',
        primary: '#2563EB',
        secondary: '#D97706',
        accent: '#1D4ED8',
        pitch: {
          canvas: '#F1F4F8',
          panel: '#FAFBFC',
          elevated: '#E8EEF5',
          ink: '#0F172A',
          muted: '#475569',
          subtle: '#64748B',
          cobalt: '#2563EB',
          royal: '#1D4ED8',
          amber: '#B45309',
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}