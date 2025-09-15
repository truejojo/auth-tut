import type { Metadata } from 'next';
import { inter, merriweather } from '@/ui/fonts';
import '@/ui/globals.css';
import Footer from '@/components/site/footer';

export const metadata: Metadata = {
  title: {
    template: '%s | FBG',
    default: 'FBG',
  },
  description: 'Übungsplattform für Grundschulkinder',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body
        className={`${inter.variable} ${merriweather.variable} antialiased text-white text-lg fgb-grid bg-emerald-300`}
      >
        {children}
        <Footer />
      </body>
    </html>
  );
}
