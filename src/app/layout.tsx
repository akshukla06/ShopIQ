import type { Metadata } from 'next';
import { Inter, Manrope, Cinzel } from 'next/font/google';
import { ThemeProvider } from '@/context/theme-context';
import { ToastProvider } from '@/context/toast-context';
import { AuthProvider } from '@/context/auth-context';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const manrope = Manrope({
  variable: '--font-manrope',
  subsets: ['latin'],
  display: 'swap',
});

const cinzel = Cinzel({
  variable: '--font-cinzel',
  subsets: ['latin'],
  display: 'swap',
  weight: ['500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  title: 'ShopIQ — Compare Smarter. Buy Better.',
  description: 'Premium price-comparison platform. Find lowest prices, track price history, and buy with confidence across leading Indian retailers.',
  openGraph: {
    title: 'ShopIQ — Compare Smarter. Buy Better.',
    description: 'Find the best prices across Amazon, Flipkart, Croma, Reliance Digital & more with real-time price history & smart price intelligence.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} ${cinzel.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F8F3EA] text-[#4B382D] transition-colors duration-200 font-sans">
        <AuthProvider>
          <ThemeProvider>
            <ToastProvider>
              {children}
            </ToastProvider>
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

