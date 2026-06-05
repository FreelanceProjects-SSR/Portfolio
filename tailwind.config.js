/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#0B0F1A',
        panel: '#111827',
        line: 'rgba(255,255,255,0.12)',
        orange: '#FF7A00',
      },
      boxShadow: {
        glow: '0 24px 100px rgba(255, 122, 0, 0.18)',
        card: '0 20px 70px rgba(0, 0, 0, 0.36)',
      },
      backgroundImage: {
        radial: 'radial-gradient(circle at center, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};
