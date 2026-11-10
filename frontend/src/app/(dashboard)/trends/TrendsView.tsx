'use client'
import { useAnalytics } from '@/lib/hooks'
import { ModelComparisonChart } from '@/components/trends/ModelComparisonChart'
import { CoverageComparison } from '@/components/trends/CoverageComparison'
import { DMTestTable } from '@/components/trends/DMTestTable'
import { CalibrationCurve } from '@/components/trends/CalibrationCurve'

export function TrendsView() {
  const { coverage, dmSummary } = useAnalytics()
  return (
    <>
      <div className="grid gap-4 lg:grid-cols-2">
        <ModelComparisonChart />
        <CoverageComparison coverage={coverage} dmSummary={dmSummary} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <CalibrationCurve />
        <DMTestTable />
      </div>
    </>
  )
}
