/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          950: '#070a11',
          900: '#0b0f19',
          850: '#111827',
          800: '#1e293b',
          700: '#334155',
          600: '#475569',
        },
        cyber: {
          blue: '#06b6d4',
          neon: '#3b82f6',
          purple: '#8b5cf6',
          danger: '#ef4444',
          warning: '#f59e0b',
          success: '#10b981',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace']
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glow-blue': '0 0 20px rgba(6, 182, 212, 0.25)',
        'glow-danger': '0 0 20px rgba(239, 68, 68, 0.25)',
        'glow-neon': '0 0 20px rgba(59, 130, 246, 0.25)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      }
    },
  },
  plugins: [],
}
