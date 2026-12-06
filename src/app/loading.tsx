import { SiteLayout } from '@/components/layout/SiteLayout';
import { ProductSkeletonGrid } from '@/components/shop/ProductSkeletonGrid';

export default function Loading() {
  return (
    <SiteLayout>
      <section className="section-pad">
        <div className="container-main space-y-6">
          <div className="h-10 w-64 rounded-xl bg-[var(--bg-elevated)] animate-pulse" />
          <ProductSkeletonGrid count={8} />
        </div>
      </section>
    </SiteLayout>
  );
}
