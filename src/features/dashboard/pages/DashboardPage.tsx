import { PageHeader } from '@/components/shared/PageHeader'

import { DashboardPreview } from '../components/DashboardPreview'

export function DashboardPage() {
  return (
    <section className="space-y-6">
      <PageHeader
        title="Sales overview"
        description="Monitor your business performance and key metrics."
      />

      <DashboardPreview />
    </section>
  )
}
