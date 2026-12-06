import { Metadata } from 'next';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { Breadcrumbs } from '@/components/shop/Breadcrumbs';
import { RebelAuth } from '@/components/rebel-auth';

export const metadata: Metadata = {
  title: 'Create Account — ShopIQ',
  description: 'Join ShopIQ to track prices across 17+ Indian stores with real-time drop alerts.',
};

export default function JoinPage() {
  return (
    <SiteLayout>
      <section className="section-pad hero-ambient">
        <div className="container-main">
          <Breadcrumbs items={[{ label: 'Create Account' }]} />
          <div className="max-w-4xl mx-auto">
            <RebelAuth initialMode="signup" />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
