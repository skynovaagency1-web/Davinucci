/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Champagne / bronze / metallic gold palette, sampled from the mood reference.
        canvas: '#FAF4E7',
        white: '#FFFCF5',
        surface: '#FFFCF5',
        ink: '#38291B',
        muted: '#8A6A3A',
        line: '#E8DBBF',
        bronze: '#684E2E',
        gold: '#8A6A3A',
        brightgold: '#D4B06A',
        warmgold: '#E6C67A',
        softgold: '#EBCB7A',
        champagne: '#F9E7B7',
        // A muted olive-bronze keeps "fresh / live" status cues legible in a warm palette.
        sage: '#5F6B3C',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      boxShadow: {
        float: '0 18px 50px -18px rgba(56,41,27,0.26), 0 2px 8px -2px rgba(56,41,27,0.07)',
        pill: '0 8px 24px -8px rgba(56,41,27,0.3)',
        card: '0 12px 32px -16px rgba(56,41,27,0.34)',
        gold: '0 10px 26px -10px rgba(138,106,58,0.65), inset 0 1px 0 rgba(255,255,255,0.5)',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        pulsesoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.45' },
        },
      },
      animation: {
        shimmer: 'shimmer 2.2s infinite',
        pulsesoft: 'pulsesoft 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
