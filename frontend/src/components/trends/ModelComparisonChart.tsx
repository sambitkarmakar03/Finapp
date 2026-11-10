'use client'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useAnalytics } from '@/lib/hooks'
import { axisProps, chartColors, tooltipStyle } from '@/lib/chartTheme'
import { Card } from '@/components/ui/Card'
import { DataState } from '@/components/ui/DataState'

export function ModelComparisonChart() {
  const { modelMetrics, isLoading, error } = useAnalytics()
  return (
    <Card title="Model comparison" subtitle="Lower is better: baseline vs GARCH-hybrid LSTM">
      <DataState isLoading={isLoading} error={error} className="h-64 w-full">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={modelMetrics}>
              <CartesianGrid stroke={chartColors.grid} vertical={false} />
              <XAxis dataKey="metric" {...axisProps} />
              <YAxis {...axisProps} width={52} tickFormatter={(v: number) => v.toFixed(3)} />
              <Tooltip {...tooltipStyle} formatter={(v) => Number(v).toFixed(6)} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="baseline" name="Baseline" fill={chartColors.baseline} radius={[4, 4, 0, 0]} />
              <Bar dataKey="hybrid" name="GARCH Hybrid" fill={chartColors.hybrid} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </DataState>
    </Card>
  )
}
