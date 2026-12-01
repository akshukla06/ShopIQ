import { Metadata } from 'next';
import { RebelAuth } from '@/components/rebel-auth';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Welcome Back, Rebel! — ShopIQ Sign In',
  description: 'Sign in to access your synchronized price watchlists and deal alerts.',
};

export default function LoginPage() {
  return (
    <main className="min-h-screen rebel-parchment flex flex-col justify-center items-center p-4 sm:p-6 md:p-12 relative">
      <div className="w-full max-w-4xl mb-4 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#4B382D] hover:text-[#DF7149] uppercase tracking-wider transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to ShopIQ</span>
        </Link>
        <span className="text-[11px] font-extrabold tracking-widest text-[#DF7149] uppercase">
          // REBEL SIGN IN
        </span>
      </div>
      <div className="w-full max-w-4xl">
        <RebelAuth initialMode="signin" />
      </div>
    </main>
  );
}
