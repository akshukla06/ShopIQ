import { SiteLayout } from '@/components/layout/SiteLayout';

export default function ProductDetailLoading() {
  return (
    <SiteLayout>
      <section className="section-pad">
        <div className="container-main grid grid-cols-1 lg:grid-cols-12 gap-8 animate-pulse">
          <div className="lg:col-span-5 aspect-square rounded-2xl bg-[var(--bg-elevated)]" />
          <div className="lg:col-span-7 space-y-4">
            <div className="h-8 w-3/4 rounded-xl bg-[var(--bg-elevated)]" />
            <div className="h-6 w-1/3 rounded-xl bg-[var(--bg-elevated)]" />
            <div className="h-44 w-full rounded-2xl bg-[var(--bg-elevated)]" />
            <div className="h-44 w-full rounded-2xl bg-[var(--bg-elevated)]" />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
