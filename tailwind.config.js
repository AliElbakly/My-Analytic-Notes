/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './assets/js/**/*.js'],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--bg-canvas)',
        surface: 'var(--bg-surface)',
        'surface-hover': 'var(--bg-surface-hover)',
        paper: 'var(--paper-bg)',
        ink: 'var(--paper-ink)',
        'brand-primary': 'var(--brand-primary)',
        'brand-teal': 'var(--brand-teal)',
        'brand-blue': 'var(--brand-blue)',
        'brand-amber': 'var(--brand-amber)',
        'brand-violet': 'var(--brand-violet)',
        'brand-danger': 'var(--brand-danger)',
        'brand-success': 'var(--brand-success)'
      },
      fontFamily: {
        arabic: ['Cairo', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'Cairo', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace']
      },
      boxShadow: {
        notebook: 'var(--shadow-notebook)',
        card: 'var(--shadow-card)',
        'card-hover': 'var(--shadow-card-hover)'
      }
    }
  },
  plugins: []
};
