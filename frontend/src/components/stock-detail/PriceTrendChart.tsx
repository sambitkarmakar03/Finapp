'use client'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { usePriceHistory } from '@/lib/hooks'
import { axisProps, chartColors, tooltipStyle } from '@/lib/chartTheme'
import { fmtPrice } from '@/lib/utils'
import { Card } from '@/components/ui/Card'
import { DataState } from '@/components/ui/DataState'

export function PriceTrendChart({ symbol }: { symbol: string }) {
  const { prices, isLoading, error } = usePriceHistory(symbol)
  return (
    <Card title="Price trend" subtitle="Last 252 trading days (synthetic history, anchored to the live quote)">
      <DataState isLoading={isLoading} error={error} className="h-64 w-full">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={prices}>
              <CartesianGrid stroke={chartColors.grid} vertical={false} />
              <XAxis dataKey="date" {...axisProps} minTickGap={48} />
              <YAxis {...axisProps} domain={['auto', 'auto']} tickFormatter={(v: number) => `$${v.toFixed(0)}`} width={52} />
              <Tooltip {...tooltipStyle} formatter={(v) => fmtPrice(Number(v))} />
              <Area dataKey="price" name="Price" stroke={chartColors.price} fill={chartColors.price} fillOpacity={0.12} dot={false} strokeWidth={1.5} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </DataState>
    </Card>
  )
}
