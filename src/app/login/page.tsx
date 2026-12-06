import { Metadata } from 'next';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { Breadcrumbs } from '@/components/shop/Breadcrumbs';
import { RebelAuth } from '@/components/rebel-auth';

export const metadata: Metadata = {
  title: 'Sign In — ShopIQ',
  description: 'Sign in to access your synchronized price watchlists and deal alerts.',
};

export default function LoginPage() {
  return (
    <SiteLayout>
      <section className="section-pad hero-ambient">
        <div className="container-main">
          <Breadcrumbs items={[{ label: 'Sign In' }]} />
          <div className="max-w-4xl mx-auto">
            <RebelAuth initialMode="signin" />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
