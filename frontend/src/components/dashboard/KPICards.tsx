'use client'
import { useAlerts, useAnalytics, useUniverse } from '@/lib/hooks'
import { Card } from '@/components/ui/Card'
import { Skeleton } from '@/components/ui/skeleton'

export function KPICards() {
  const { tickers, isLoading, error } = useUniverse()
  const { alerts } = useAlerts()
  const { coverage } = useAnalytics()

  if (isLoading) return <Skeleton className="h-24 w-full rounded-xl" />
  if (error) return <div className="p-4 text-red-400">Failed to load data. Is the backend running?</div>

  const count = (sev: string) => tickers.filter((t) => t.severity === sev).length
  const cards = [
    { label: 'Tickers monitored', value: String(tickers.length), sub: 'Equity + ETF universe' },
    { label: 'High-risk tickers', value: String(count('HIGH')), sub: `${count('MEDIUM')} medium · ${count('ELEVATED')} elevated` },
    { label: 'Active alerts', value: String(alerts.length), sub: 'Not yet dismissed' },
    { label: 'Hybrid Q10–Q90 coverage', value: `${coverage.hybrid.toFixed(1)}%`, sub: `Target ${coverage.target}% · baseline ${coverage.baseline.toFixed(1)}%` },
  ]
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {cards.map((c) => (
        <Card key={c.label}>
          <div className="text-xs text-gray-500">{c.label}</div>
          <div className="mt-1 text-2xl font-semibold">{c.value}</div>
          <div className="mt-1 text-xs text-gray-500">{c.sub}</div>
        </Card>
      ))}
    </div>
  )
}
