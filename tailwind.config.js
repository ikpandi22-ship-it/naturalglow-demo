/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: 'rgb(var(--color-cream) / <alpha-value>)',
        'warm-white': 'rgb(var(--color-warm-white) / <alpha-value>)',
        sage: 'rgb(var(--color-sage) / <alpha-value>)',
        'soft-sage': 'rgb(var(--color-soft-sage) / <alpha-value>)',
        forest: 'rgb(var(--color-forest) / <alpha-value>)',
        'deep-forest': 'rgb(var(--color-deep-forest) / <alpha-value>)',
        gold: 'rgb(var(--color-gold) / <alpha-value>)',
        'muted-ink': 'rgb(var(--color-muted-ink) / <alpha-value>)',
        hairline: 'rgb(var(--color-hairline) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      borderRadius: {
        card: '18px',
        'card-sm': '14px',
        'card-lg': '20px',
      },
      boxShadow: {
        soft: '0 8px 30px -10px rgba(30, 51, 40, 0.07)',
        'soft-hover': '0 18px 40px -12px rgba(30, 51, 40, 0.12)',
        floating: '0 20px 50px -15px rgba(30, 51, 40, 0.16)',
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
      },
    },
  },
  plugins: [],
};
