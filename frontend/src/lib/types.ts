export type Severity = 'HIGH' | 'MEDIUM' | 'ELEVATED' | 'NORMAL'
export interface TickerData {
  ticker: string; price: number; change_pct: number
  high: number; low: number; volume: number
  rolling_vol: number; garch_vol: number
  q10: number; q50: number; q90: number
  volume_zscore: number; severity: Severity; reason: string
}
export interface AlertItem {
  id: string; ticker: string; severity: Severity
  reason: string; created_at: string   // ISO-8601 UTC
}
export interface FanPoint {
  date: string  // 'YYYY-MM-DD'
  actual_vol: number; q10: number; q50: number; q90: number; garch_vol: number
}
export interface PricePoint { date: string; price: number }
export interface ZScorePoint { date: string; z: number }
export interface DMTestResult {
  ticker: string; dm_stat: number; p_value: number
  significant: boolean; winner: 'GARCH Hybrid' | 'No significant difference'
}
export interface ModelMetric { metric: string; baseline: number; hybrid: number }
export interface CalibrationPoint { x: number; y: number }
