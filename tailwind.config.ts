import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B0B0C',
        gold: '#D4A24C'
      }
    }
  },
  plugins: []
} satisfies Config;
