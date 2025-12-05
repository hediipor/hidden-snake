module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        nird: {
          green: '#4CAF50', // Sustainable
          darkGreen: '#2E7D32',
          blue: '#2196F3', // Tech
          darkBlue: '#1565C0',
          orange: '#FF9800', // Resistance/Village
          paper: '#FFF3E0', // Comic background
          text: '#263238',
        }
      },
      fontFamily: {
        comic: ['"Comic Neue"', 'cursive', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
