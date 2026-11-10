import { Card } from '@/components/ui/Card'

// Server-safe: props only. Parent passes data from useAnalytics().
export function CoverageComparison({
  coverage, dmSummary,
}: {
  coverage: { hybrid: number; baseline: number; target: number }
  dmSummary: { statistic: number; p_value_display: string }
}) {
  const bars = [
    { label: 'GARCH Hybrid', value: coverage.hybrid, color: 'bg-blue-500' },
    { label: 'Baseline', value: coverage.baseline, color: 'bg-gray-500' },
  ]
  return (
    <Card title="Q10–Q90 coverage" subtitle={`Share of outcomes inside the forecast band (target ${coverage.target}%)`}>
      <div className="space-y-3">
        {bars.map((b) => (
          <div key={b.label}>
            <div className="mb-1 flex justify-between text-sm">
              <span>{b.label}</span><span className="text-gray-400">{b.value.toFixed(2)}%</span>
            </div>
            <div className="relative h-3 rounded-full bg-white/10">
              <div className={`h-3 rounded-full ${b.color}`} style={{ width: `${b.value}%` }} />
              <div className="absolute inset-y-[-3px] w-0.5 bg-white/70" style={{ left: `${coverage.target}%` }} title="Target" />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-gray-400">
        Pooled Diebold–Mariano statistic {dmSummary.statistic.toFixed(2)} ({dmSummary.p_value_display}) in favour of the hybrid model.
      </p>
    </Card>
  )
}
