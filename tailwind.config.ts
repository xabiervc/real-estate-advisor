import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Dark mode (brand default)
        surface: '#1A1A1A',
        'surface-muted': '#242424',
        'surface-hover': '#2D2D2D',
        border: '#3D3D3D',
        'border-muted': '#2D2D2D',
        text: '#F5F1EA',
        'text-muted': '#A8A098',
        'text-inverse': '#1A1A1A',
        primary: '#C9A227',
        'primary-hover': '#D4B035',
        'primary-muted': '#8B701E',
        error: '#C0392B',
        success: '#27AE60',
        warning: '#F39C12',

        // Legacy aliases (will be deprecated)
        ink: '#1A1A1A',
        cream: '#F5F1EA',
        gold: '#C9A227',
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Georgia', 'Cambria', '"Times New Roman"', 'Times', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', '"Fira Code"', 'Menlo', 'Consolas', 'monospace'],
      },
      spacing: {
        '0': '0',
        '1': '0.5rem',
        '2': '0.75rem',
        '3': '1rem',
        '4': '1.25rem',
        '5': '1.5rem',
        '6': '2rem',
        '7': '2.5rem',
        '8': '3rem',
        '9': '4rem',
        '10': '5rem',
        '11': '6rem',
        '12': '8rem',
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '16px',
        xl: '24px',
        '2xl': '32px',
        full: '9999px',
      },
      boxShadow: {
        'elevation-1': '0 1px 2px 0 rgb(0 0 0 / 0.12), 0 1px 3px 1px rgb(0 0 0 / 0.08)',
        'elevation-2': '0 4px 6px -1px rgb(0 0 0 / 0.12), 0 2px 4px -2px rgb(0 0 0 / 0.08)',
        'elevation-3': '0 10px 15px -3px rgb(0 0 0 / 0.12), 0 4px 6px -4px rgb(0 0 0 / 0.08)',
        'elevation-4': '0 20px 25px -5px rgb(0 0 0 / 0.12), 0 8px 10px -6px rgb(0 0 0 / 0.08)',
      },
      transitionTimingFunction: {
        'ease-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'ease-out': 'cubic-bezier(0, 0, 0.2, 1)',
        'ease-in': 'cubic-bezier(0.4, 0, 1, 1)',
      },
      transitionDuration: {
        fast: '150ms',
        normal: '250ms',
        slow: '400ms',
      },
      zIndex: {
        hide: '-1',
        base: '0',
        dropdown: '100',
        sticky: '200',
        overlay: '300',
        modal: '400',
        popover: '500',
        tooltip: '600',
        toast: '700',
      },
    },
  },
  plugins: [],
} satisfies Config;