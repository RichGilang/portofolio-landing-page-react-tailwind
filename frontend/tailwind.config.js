export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      boxShadow: {
        soft: '0 25px 80px rgba(15, 23, 42, 0.12)',
        glow: '0 0 40px rgba(99, 102, 241, 0.18)'
      }
    }
  },
  plugins: []
}
