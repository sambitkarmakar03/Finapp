import axios from 'axios'
import type {
  TickerData, AlertItem, FanPoint, PricePoint, ZScorePoint,
  DMTestResult, ModelMetric, CalibrationPoint,
} from './types'
import { clearAuthCookie } from './auth-cookie'

const BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000'

export const apiClient = axios.create({ baseURL: BASE })

// Inject auth token from the persisted Zustand store on every request
apiClient.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const raw = localStorage.getItem('volatility-analyzer-auth')
    if (raw) {
      try {
        const token = JSON.parse(raw)?.state?.token
        if (token) config.headers.Authorization = `Bearer ${token}`
      } catch {}
    }
  }
  return config
})

apiClient.interceptors.response.use(
  (res) => res,
  (err) => Promise.reject(err),
)

export interface UniverseResponse { tickers: TickerData[]; as_of: string; market_open: boolean }
export interface AnalyticsResponse {
  model_metrics: ModelMetric[]
  coverage: { hybrid: number; baseline: number; target: number }
  dm_summary: { statistic: number; p_value_display: string }
  dm_per_ticker: DMTestResult[]
  calibration: { perfect: CalibrationPoint[]; hybrid: CalibrationPoint[]; baseline: CalibrationPoint[] }
}
export interface AlertHistoryRow {
  id: string; ticker: string; severity: TickerData['severity']
  reason: string; created_at: string; status: string
}

export const api = {
  login: (email: string, password: string) =>
    apiClient.post<{ access_token: string; user: { email: string; name: string } }>(
      '/api/v1/auth/login', { email, password }),
  getUniverse: () => apiClient.get<UniverseResponse>('/api/v1/tickers'),
  getTicker: (symbol: string) => apiClient.get<TickerData>(`/api/v1/tickers/${symbol}`),
  getFanChart: (symbol: string) => apiClient.get<FanPoint[]>(`/api/v1/tickers/${symbol}/fan`),
  getPriceHistory: (symbol: string) => apiClient.get<PricePoint[]>(`/api/v1/tickers/${symbol}/price`),
  getZscoreHistory: (symbol: string) => apiClient.get<ZScorePoint[]>(`/api/v1/tickers/${symbol}/zscore`),
  getAlerts: () => apiClient.get<AlertItem[]>('/api/v1/alerts'),
  getAlertHistory: () => apiClient.get<AlertHistoryRow[]>('/api/v1/alerts/history'),
  dismissAlert: (id: string) => apiClient.post(`/api/v1/alerts/${id}/dismiss`),
  getAnalytics: () => apiClient.get<AnalyticsResponse>('/api/v1/analytics/all'),
}
