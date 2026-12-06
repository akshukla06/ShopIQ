import { SiteLayout } from '@/components/layout/SiteLayout';
import { ProductSkeletonGrid } from '@/components/shop/ProductSkeletonGrid';

export default function PriceDropsLoading() {
  return (
    <SiteLayout>
      <section className="section-pad">
        <div className="container-main space-y-6">
          <div className="h-32 w-full rounded-2xl bg-[var(--bg-elevated)] animate-pulse" />
          <ProductSkeletonGrid count={8} />
        </div>
      </section>
    </SiteLayout>
  );
}
