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
        brand: {
          50: '#FAF5FF',
          100: '#F3E8FF',
          200: '#E9D5FF',
          300: '#D8B4FE',
          400: '#C084FC',
          500: '#A855F7',
          600: '#9333EA', // Signature Purple
          700: '#7E22CE',
          800: '#6B21A8',
          900: '#581C87',
          950: '#3B0764',
        },
        crimson: {
          400: '#F87171',
          500: '#EF4444',
          600: '#DC2626',
          700: '#B91C1C',
          800: '#991B1B', // Signature Dark Red
          900: '#7F1D1D',
          950: '#450A0A',
        },
        flame: {
          400: '#FB923C',
          500: '#F97316', // Signature Orange
          600: '#EA580C',
          700: '#C2410C',
          950: '#431407',
        },
        aqua: {
          300: '#67E8F9',
          400: '#22D3EE', // Signature Aqua
          500: '#06B6D4',
          600: '#0891B2',
          950: '#083344',
        },
        emerald: {
          50: '#ECFDF5',
          100: '#D1FAE5',
          200: '#A7F3D0',
          300: '#6EE7B7',
          400: '#34D399',
          500: '#10B981', // Signature Green
          600: '#059669',
          700: '#047857',
        },
        amber: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
        },
        rose: {
          50: '#FFF1F2',
          100: '#FFE4E6',
          500: '#EF4444',
          600: '#DC2626',
        },
        obsidian: {
          750: '#151B2B',
          800: '#0F1422',
          850: '#0B0F19',
          900: '#06080F',
          950: '#04050A',
        }
      },
      fontFamily: {
        sans: ['Roboto', 'Noto Sans Devanagari', 'system-ui', 'sans-serif'],
        serif: ['Roboto', 'Noto Sans Devanagari', 'system-ui', 'sans-serif'],
        hindi: ['Noto Sans Devanagari', 'Roboto', 'sans-serif'],
        mono: ['Roboto Mono', 'monospace'],
      },
      boxShadow: {
        'soft': '0 10px 30px -10px rgba(0, 0, 0, 0.55)',
        'fluid': '0 20px 50px -15px rgba(0, 0, 0, 0.7), inset 0 1px 0 0 rgba(255, 255, 255, 0.08)',
        'glow-purple': '0 12px 35px -8px rgba(168, 85, 247, 0.42)',
        'glow-aqua': '0 12px 35px -8px rgba(34, 211, 238, 0.38)',
        'glow-emerald': '0 12px 35px -8px rgba(16, 185, 129, 0.38)',
        'glow-orange': '0 12px 35px -8px rgba(249, 115, 22, 0.4)',
        'glow-red': '0 12px 35px -8px rgba(220, 38, 38, 0.42)',
      },
      animation: {
        'flame': 'flame 1.5s ease-in-out infinite alternate',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        flame: {
          '0%': { transform: 'scale(1) rotate(-1deg)' },
          '100%': { transform: 'scale(1.1) rotate(2deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      }
    },
  },
  plugins: [],
}
