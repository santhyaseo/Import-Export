/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#123D2B', // Header, navbar, footer, primary forest green
          dark: '#0d2d20',
          light: '#184f38',
        },
        accentGreen: {
          DEFAULT: '#1F6848', // Secondary Green (links, icons, highlights)
          hover: '#165037',
        },
        sand: {
          DEFAULT: '#F3EBDD', // Sand Beige (Primary button bg)
          hover: '#E5D8C4',   // Button hover bg
        },
        ivory: {
          DEFAULT: '#F7F5EC', // Warm Ivory (Main website background)
        },
        sage: {
          DEFAULT: '#E5EDE5', // Soft Sage (Alternate sections)
          light: '#edf3ed',
        },
        charcoal: {
          DEFAULT: '#26352C', // Charcoal (Headings and text)
          dark: '#18241e',
        },
        mutedText: {
          DEFAULT: '#59645C', // Paragraph text
        },
        cardBg: {
          DEFAULT: '#FFFFFF', // Product cards
        },
        borderSage: {
          DEFAULT: '#DCE5DC', // Borders
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(18, 61, 43, 0.06)',
        'elevated': '0 12px 30px -4px rgba(18, 61, 43, 0.12)',
      },
    },
  },
  plugins: [],
}
