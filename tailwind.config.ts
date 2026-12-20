import type { Config } from 'tailwindcss';

/**
 * Design tokens live in `src/app/globals.css` as CSS variables so that the
 * palette can be re-themed (or extended with a light theme) without touching
 * component code. Tailwind maps those variables to utility classes here.
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: 'rgb(var(--background) / <alpha-value>)',
        surface: {
          DEFAULT: 'rgb(var(--surface) / <alpha-value>)',
          raised: 'rgb(var(--surface-raised) / <alpha-value>)',
        },
        foreground: 'rgb(var(--foreground) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        accent: {
          DEFAULT: 'rgb(var(--accent) / <alpha-value>)',
          foreground: 'rgb(var(--accent-foreground) / <alpha-value>)',
        },
        border: {
          DEFAULT: 'rgb(var(--border) / <alpha-value>)',
          strong: 'rgb(var(--border-strong) / <alpha-value>)',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        display: ['clamp(2.75rem, 7vw, 4.5rem)', { lineHeight: '1.02', letterSpacing: 'var(--tracking-display)' }],
        h1: ['clamp(1.9rem, 3.4vw, 2.5rem)', { lineHeight: '1.12', letterSpacing: 'var(--tracking-heading)' }],
        h2: ['1.5rem', { lineHeight: '1.25', letterSpacing: 'var(--tracking-heading)' }],
        h3: ['1.125rem', { lineHeight: '1.4', letterSpacing: 'var(--tracking-heading)' }],
        body: ['1rem', { lineHeight: '1.65', letterSpacing: 'var(--tracking-body)' }],
        small: ['0.875rem', { lineHeight: '1.6', letterSpacing: 'var(--tracking-body)' }],
        eyebrow: ['0.75rem', { lineHeight: '1.4', letterSpacing: 'var(--tracking-eyebrow)' }],
      },
      maxWidth: {
        content: '76rem',
        prose: '38rem',
      },
      borderRadius: {
        sm: '6px',
        DEFAULT: '8px',
        lg: '12px',
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
