/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.{js,jsx,ts,tsx}',
    './screens/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './constants/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  darkMode: 'media', // follows the device system colour scheme automatically
  theme: {
    extend: {
      colors: {
        // Primary — deep indigo
        primary: {
          50:  '#EEF2FF',
          100: '#E0E7FF',
          200: '#C7D2FE',
          400: '#818CF8',
          500: '#4F46E5',
          700: '#3730A3',
          900: '#1E1B4B',
        },
        // Accent — amber
        accent: {
          300: '#FCD34D',
          400: '#FBBF24',
          500: '#F59E0B',
          700: '#B45309',
        },
        // ── Light theme semantic tokens ───────────────────────────────────
        background: '#F5F6FA',
        surface:    '#FFFFFF',
        border:     '#E5E7EB',
        divider:    '#F3F4F6',
        'text-primary':   '#1E1B4B',
        'text-secondary': '#6B7280',
        'text-muted':     '#9CA3AF',
        error:           '#DC2626',
        'error-light':   '#FEE2E2',
        success:         '#16A34A',
        'success-light': '#DCFCE7',
        // ── Dark theme counterparts ───────────────────────────────────────
        'background-dark': '#0F172A',  // slate-950
        'surface-dark':    '#1E293B',  // slate-800
        'border-dark':     '#334155',  // slate-700
        'divider-dark':    '#334155',
        'text-primary-dark':   '#F1F5F9',  // slate-100
        'text-secondary-dark': '#94A3B8',  // slate-400
        'text-muted-dark':     '#64748B',  // slate-500
        'error-light-dark':    '#450A0A',  // red-950
        'success-light-dark':  '#052E16',  // green-950
        // ── Highlight swatches (same in both themes) ─────────────────────
        'highlight-yellow': '#FDE68A',
        'highlight-blue':   '#BFDBFE',
        'highlight-green':  '#BBF7D0',
      },
    },
  },
  plugins: [],
};
