'use client'
import { Bar, BarChart, CartesianGrid, Cell, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useZscoreHistory } from '@/lib/hooks'
import { axisProps, chartColors, tooltipStyle } from '@/lib/chartTheme'
import { Card } from '@/components/ui/Card'
import { DataState } from '@/components/ui/DataState'

export function VolumeZscoreChart({ symbol }: { symbol: string }) {
  const { zscores, isLoading, error } = useZscoreHistory(symbol)
  return (
    <Card title="Volume Z-score" subtitle="Dashed lines: 1.5σ (elevated) and 2.0σ (volume spike)">
      <DataState isLoading={isLoading} error={error} className="h-56 w-full">
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={zscores}>
              <CartesianGrid stroke={chartColors.grid} vertical={false} />
              <XAxis dataKey="date" {...axisProps} minTickGap={24} />
              <YAxis {...axisProps} width={36} />
              <Tooltip {...tooltipStyle} formatter={(v) => `${Number(v).toFixed(2)}σ`} />
              <ReferenceLine y={1.5} stroke="#eab308" strokeDasharray="4 4" />
              <ReferenceLine y={2} stroke="#ef4444" strokeDasharray="4 4" />
              <Bar dataKey="z" name="Z-score">
                {zscores.map((p, i) => (
                  <Cell key={i} fill={p.z >= 2 ? '#ef4444' : p.z >= 1.5 ? '#eab308' : '#3b82f6'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </DataState>
    </Card>
  )
}
