/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e8e8e8',   // Light gray from palette
          100: '#d4d4d4',
          200: '#a8d5a8',  // Light mint green
          300: '#7ec99e',  // Mint green
          400: '#5dbc8e',  // Medium mint
          500: '#4db380',  // Teal green
          600: '#3d9970',  // Medium teal
          700: '#2d7a5f',  // Darker teal
          800: '#1f5a4a',  // Deep teal
          900: '#164438',  // Darkest teal/green
        },
        success: '#5dbc8e',
        warning: '#f59e0b',
        error: '#ef4444',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(77, 179, 128, 0.5)' },
          '50%': { boxShadow: '0 0 20px rgba(77, 179, 128, 0.8)' },
        },
      },
    },
  },
  plugins: [],
}
