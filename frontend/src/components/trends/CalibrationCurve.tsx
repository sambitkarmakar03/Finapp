'use client'
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useAnalytics } from '@/lib/hooks'
import { axisProps, chartColors, tooltipStyle } from '@/lib/chartTheme'
import { Card } from '@/components/ui/Card'
import { DataState } from '@/components/ui/DataState'

export function CalibrationCurve() {
  const { calibration, isLoading, error } = useAnalytics()
  return (
    <Card title="Calibration" subtitle="Nominal quantile (x) vs observed frequency (y); closer to the diagonal is better">
      <DataState isLoading={isLoading} error={error} className="h-64 w-full">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart>
              <CartesianGrid stroke={chartColors.grid} />
              <XAxis type="number" dataKey="x" domain={[0, 1]} {...axisProps} />
              <YAxis type="number" dataKey="y" domain={[0, 1]} {...axisProps} width={36} />
              <Tooltip {...tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line data={calibration.perfect} dataKey="y" name="Perfect" stroke={chartColors.perfect} strokeDasharray="4 4" dot={false} />
              <Line data={calibration.baseline} dataKey="y" name="Baseline" stroke={chartColors.baseline} />
              <Line data={calibration.hybrid} dataKey="y" name="GARCH Hybrid" stroke={chartColors.hybrid} strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </DataState>
    </Card>
  )
}
