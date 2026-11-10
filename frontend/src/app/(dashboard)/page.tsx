import { KPICards } from '@/components/dashboard/KPICards'
import { TickerBanner } from '@/components/dashboard/TickerBanner'
import { VolatilityHeatmap } from '@/components/dashboard/VolatilityHeatmap'
import { TopRiskPanel } from '@/components/dashboard/TopRiskPanel'

export default function DashboardPage() {
  return (
    <>
      <TickerBanner />
      <KPICards />
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2"><VolatilityHeatmap /></div>
        <TopRiskPanel />
      </div>
    </>
  )
}
