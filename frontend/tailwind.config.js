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
        'bg-base': 'var(--bg-base)',
        'bg-elevated': 'var(--bg-elevated)',
        'content-primary': 'var(--content-primary)',
        'content-secondary': 'var(--content-secondary)',
        'theme-primary': 'var(--theme-primary)',
      },
      boxShadow: {
        'neu-raised': 'var(--shadow-neu-raised)',
        'neu-raised-sm': 'var(--shadow-neu-raised-sm)',
        'neu-sunken': 'var(--shadow-neu-sunken)',
        'neu-sunken-subtle': 'var(--shadow-neu-sunken-subtle)',
      },
    },
  },
  plugins: [],
}
