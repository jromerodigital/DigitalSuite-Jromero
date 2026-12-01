/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: '#090D1A',
        alabaster: '#F4F6FA',
        brand: {
          blue: '#2563EB',
          blueDeep: '#1D4ED8',
          purple: '#7C3AED',
          purpleDeep: '#6D28D9',
          ice: '#93C5FD',
          indigoIce: '#A5B4FC',
          navy: '#0F172A',
          cobalt: '#1E40AF',
        },
      },
      boxShadow: {
        'brand-glow': '0 0 32px -6px rgba(37, 99, 235, 0.35), 0 0 20px -8px rgba(124, 58, 237, 0.45)',
        'brand-glow-light': '0 14px 34px -10px rgba(37, 99, 235, 0.22), 0 8px 20px -8px rgba(124, 58, 237, 0.22)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
      animation: {
        shimmer: 'shimmer 6s ease infinite',
      },
    },
  },
  plugins: [],
};
