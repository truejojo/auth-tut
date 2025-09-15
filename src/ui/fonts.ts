import { Inter, Merriweather } from 'next/font/google';

export const inter = Inter({
  subsets: ['latin'],

  variable: '--font-inter-sans',
});

export const merriweather = Merriweather({
  subsets: ['latin'],
  variable: '--font-merriweather-serif',
  weight: '300',
});
