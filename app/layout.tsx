import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'G.HOME - Votre Chef Privé',
  description: 'Redéfinissez l\'excellence culinaire. La haute gastronomie s\'installe chez vous pour vos événements les plus exclusifs.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${outfit.variable} font-sans`}>
      <body className="bg-coolgrey-50 text-navy-900 selection:bg-emerald-500 selection:text-white antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
