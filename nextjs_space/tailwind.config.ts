import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: '#C9A66B',
        navy: '#1E3A5F',
        cream: '#F8F5F0',
        'warm-white': '#FDFCFA',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
export default config
