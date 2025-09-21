/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220, 12%, 98%)',
        accent: 'hsl(160, 80%, 45%)',
        primary: 'hsl(210, 80%, 50%)',
        surface: 'hsl(0, 0%, 100%)',
        'text-primary': 'hsl(220, 12%, 15%)',
        'text-secondary': 'hsl(220, 12%, 45%)',
      },
      borderRadius: {
        'lg-custom': '16px',
        'md-custom': '10px',
        'sm-custom': '6px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 12%, 15%, 0.08)',
      },
      spacing: {
        'lg-custom': '20px',
        'md-custom': '12px',
        'sm-custom': '8px',
      }
    },
  },
  plugins: [],
}