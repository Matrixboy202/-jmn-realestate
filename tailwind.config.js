/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        jmn: {
          surface: '#f7f9fb',
          'surface-dim': '#d8dadc',
          'surface-lowest': '#ffffff',
          'surface-low': '#f2f4f6',
          'surface-container': '#eceef0',
          'surface-high': '#e6e8ea',
          'on-surface': '#191c1e',
          'on-surface-variant': '#45464d',
          'inverse-surface': '#2d3133',
          outline: '#76777d',
          'outline-variant': '#c6c6cd',
          primary: '#000000',
          'on-primary': '#ffffff',
          'primary-container': '#131b2e',
          'on-primary-container': '#7c839b',
          'inverse-primary': '#bec6e0',
          secondary: '#795916',
          'on-secondary': '#ffffff',
          'secondary-container': '#fdd183',
          tertiary: '#0b1c30',
          error: '#ba1a1a',
          'error-container': '#ffdad6',
          background: '#f7f9fb',
          'on-background': '#191c1e',
          // Dark mode
          'dark-surface': '#191c1e',
          'dark-container': '#2d3133',
          'dark-on-surface': '#eff1f3',
          // Role colors
          broker: '#2d6a4f',
          investor: '#6b1a1a',
        },
      },
      fontFamily: {
        serif: ['"IBM Plex Serif"', 'Georgia', 'serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 12px rgba(19, 27, 46, 0.06)',
        'card-hover': '0 8px 24px rgba(19, 27, 46, 0.1)',
        luxury: '0 0 0 2px rgba(121, 89, 22, 0.4)',
        modal: '0 20px 60px rgba(0, 0, 0, 0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        shimmer: 'shimmer 1.5s infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { transform: 'translateY(16px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
}
