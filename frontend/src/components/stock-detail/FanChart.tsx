'use client'
import { Area, CartesianGrid, ComposedChart, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useFanChart } from '@/lib/hooks'
import { axisProps, chartColors, tooltipStyle } from '@/lib/chartTheme'
import { fmtVol } from '@/lib/utils'
import { Card } from '@/components/ui/Card'
import { DataState } from '@/components/ui/DataState'

export function FanChart({ symbol }: { symbol: string }) {
  const { fan, isLoading, error } = useFanChart(symbol)
  const data = fan.map((p) => ({ ...p, band: [p.q10, p.q90] as [number, number] }))
  return (
    <Card title="Volatility forecast fan" subtitle="Q10–Q90 band, Q50, GARCH and realised volatility">
      <DataState isLoading={isLoading} error={error} className="h-72 w-full">
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data}>
              <CartesianGrid stroke={chartColors.grid} vertical={false} />
              <XAxis dataKey="date" {...axisProps} minTickGap={32} />
              <YAxis {...axisProps} tickFormatter={(v: number) => fmtVol(v)} width={52} />
              <Tooltip {...tooltipStyle} formatter={(v) => (Array.isArray(v) ? `${fmtVol(Number(v[0]))} – ${fmtVol(Number(v[1]))}` : fmtVol(Number(v)))} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area dataKey="band" name="Q10–Q90" stroke="none" fill={chartColors.band} fillOpacity={0.2} />
              <Line dataKey="q50" name="Q50" stroke={chartColors.q50} dot={false} strokeWidth={1.5} />
              <Line dataKey="garch_vol" name="GARCH" stroke={chartColors.garch} dot={false} strokeWidth={1.5} />
              <Line dataKey="actual_vol" name="Realised" stroke={chartColors.actual} dot={false} strokeWidth={1.5} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </DataState>
    </Card>
  )
}
