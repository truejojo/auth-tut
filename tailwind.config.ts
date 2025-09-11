import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: '',
  theme: {
    extend: {
      colors: {
        dynamic100: 'var(--dynamic-100)',
        dynamic200: 'var(--dynamic-200)',
        dynamic400: 'var(--dynamic-400)',
        dynamic600: 'var(--dynamic-600)',
        dynamic700: 'var(--dynamic-700)',
        dynamic800: 'rgba(6, 95, 70, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
