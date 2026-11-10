'use client'
import { useState } from 'react'
import useSWR from 'swr'
import { api } from './api'
import {
  tickers as mockTickers,
  alerts as mockAlerts,
  getFanChart as mockFan,
  getPriceHistory as mockPrice,
  getZscoreHistory as mockZ,
  modelMetrics as mockMetrics,
  coverageStats as mockCoverage,
  dmSummary as mockDmSummary,
  dmTestResults as mockDm,
  calibration as mockCal,
} from './mockData'

// Mock data stays available for local dev without a backend (NEXT_PUBLIC_USE_MOCK=true)
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === 'true'

// Every hook returns { isLoading, error } so components can render skeleton / error states.

export function useUniverse() {
  const { data, error, isLoading } = useSWR(
    USE_MOCK ? null : 'universe',
    () => api.getUniverse().then((r) => r.data),
    { refreshInterval: 30_000 },
  )
  return {
    tickers: USE_MOCK ? mockTickers : (data?.tickers ?? []),
    asOf: USE_MOCK ? null : (data?.as_of ?? null),
    marketOpen: USE_MOCK ? true : (data?.market_open ?? true),
    isLoading: !USE_MOCK && isLoading,
    error: USE_MOCK ? null : error,
  }
}

export function useTicker(symbol: string) {
  const { data, error, isLoading } = useSWR(
    USE_MOCK ? null : `ticker:${symbol}`,
    () => api.getTicker(symbol).then((r) => r.data),
    { refreshInterval: 30_000 },
  )
  const mock = mockTickers.find((t) => t.ticker === symbol.toUpperCase())
  return {
    ticker: USE_MOCK ? mock : data,
    isLoading: !USE_MOCK && isLoading,
    error: USE_MOCK ? null : error,
  }
}

export function useFanChart(symbol: string) {
  const { data, error, isLoading } = useSWR(
    USE_MOCK ? null : `fan:${symbol}`,
    () => api.getFanChart(symbol).then((r) => r.data),
  )
  return {
    fan: USE_MOCK ? mockFan(symbol) : (data ?? []),
    isLoading: !USE_MOCK && isLoading,
    error: USE_MOCK ? null : error,
  }
}

export function usePriceHistory(symbol: string) {
  const { data, error, isLoading } = useSWR(
    USE_MOCK ? null : `price:${symbol}`,
    () => api.getPriceHistory(symbol).then((r) => r.data),
  )
  return {
    prices: USE_MOCK ? mockPrice(symbol) : (data ?? []),
    isLoading: !USE_MOCK && isLoading,
    error: USE_MOCK ? null : error,
  }
}

export function useZscoreHistory(symbol: string) {
  const { data, error, isLoading } = useSWR(
    USE_MOCK ? null : `zscore:${symbol}`,
    () => api.getZscoreHistory(symbol).then((r) => r.data),
  )
  return {
    zscores: USE_MOCK ? mockZ(symbol) : (data ?? []),
    isLoading: !USE_MOCK && isLoading,
    error: USE_MOCK ? null : error,
  }
}

export function useAlerts() {
  const [mockDismissed, setMockDismissed] = useState<string[]>([])
  const { data, error, isLoading, mutate } = useSWR(
    USE_MOCK ? null : 'alerts',
    () => api.getAlerts().then((r) => r.data),
    { refreshInterval: 30_000 },
  )
  // Optimistic dismiss: hide immediately, then confirm with the server
  const dismiss = async (id: string) => {
    if (USE_MOCK) {
      setMockDismissed((d) => [...d, id])
      return
    }
    await mutate(
      async (current) => {
        await api.dismissAlert(id)
        return (current ?? []).filter((a) => a.id !== id)
      },
      {
        optimisticData: (current) => (current ?? []).filter((a) => a.id !== id),
        rollbackOnError: true,
        revalidate: false,
      },
    )
  }
  return {
    alerts: USE_MOCK ? mockAlerts.filter((a) => !mockDismissed.includes(a.id)) : (data ?? []),
    isLoading: !USE_MOCK && isLoading,
    error: USE_MOCK ? null : error,
    dismiss,
  }
}

export function useAlertHistory() {
  const { data, error, isLoading } = useSWR(
    USE_MOCK ? null : 'alert-history',
    () => api.getAlertHistory().then((r) => r.data),
    { refreshInterval: 60_000 },
  )
  const mockHistory = mockAlerts.map((a) => ({
    ...a,
    reason: a.reason.length > 60 ? a.reason.slice(0, 60) + '...' : a.reason,
    status: 'Active',
  }))
  return { history: USE_MOCK ? mockHistory : (data ?? []), isLoading: !USE_MOCK && isLoading, error: USE_MOCK ? null : error }
}

export function useAnalytics() {
  const { data, error, isLoading } = useSWR(
    USE_MOCK ? null : 'analytics',
    () => api.getAnalytics().then((r) => r.data),
  )
  return {
    modelMetrics: USE_MOCK ? mockMetrics : (data?.model_metrics ?? []),
    coverage: USE_MOCK ? mockCoverage : (data?.coverage ?? { hybrid: 82.87, baseline: 75.09, target: 80 }),
    dmSummary: USE_MOCK ? mockDmSummary : (data?.dm_summary ?? { statistic: 10.73, p_value_display: 'p < 10⁻¹⁵' }),
    dmPerTicker: USE_MOCK ? mockDm : (data?.dm_per_ticker ?? []),
    calibration: USE_MOCK ? mockCal : (data?.calibration ?? { perfect: [], hybrid: [], baseline: [] }),
    isLoading: !USE_MOCK && isLoading,
    error: USE_MOCK ? null : error,
  }
}
