import type { Metadata } from 'next';
import { Bricolage_Grotesque, DM_Sans } from 'next/font/google';
import { ThemeProvider } from '@/context/theme-context';
import { ToastProvider } from '@/context/toast-context';
import { AuthProvider } from '@/context/auth-context';
import { ShopProvider } from '@/context/shop-context';
import './globals.css';

const bricolage = Bricolage_Grotesque({
  variable: '--font-display',
  subsets: ['latin'],
  display: 'swap',
  weight: ['600', '700', '800'],
});

const dmSans = DM_Sans({
  variable: '--font-body',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '700'],
});

export const metadata: Metadata = {
  title: 'ShopIQ — Compare Smarter. Buy Better.',
  description:
    'Modern price-comparison storefront. Compare live store offers across Amazon, Flipkart, Myntra, Croma, Reliance Digital, and more.',
  icons: {
    icon: [{ url: '/shopiq-icon.svg?v=2', type: 'image/svg+xml' }],
    shortcut: '/shopiq-icon.svg?v=2',
    apple: '/shopiq-icon.svg?v=2',
  },
  openGraph: {
    title: 'ShopIQ — Compare Smarter. Buy Better.',
    description:
      'Find the best prices across Amazon, Flipkart, Myntra, Croma, Reliance Digital & more with real-time store comparisons.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-200 font-sans">
        <AuthProvider>
          <ThemeProvider>
            <ToastProvider>
              <ShopProvider>{children}</ShopProvider>
            </ToastProvider>
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
