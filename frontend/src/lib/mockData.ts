// Mock data - fallback for local dev (NEXT_PUBLIC_USE_MOCK=true). Severity/reason values here were
// generated with the backend's severity engine, so mock mode and API mode agree.
import type {
  TickerData, AlertItem, FanPoint, PricePoint, ZScorePoint, DMTestResult, ModelMetric, CalibrationPoint,
} from './types'

export const tickers: TickerData[] = [
  {
    "ticker": "AAPL",
    "price": 182.43,
    "change_pct": 1.23,
    "high": 183.2,
    "low": 180.1,
    "volume": 58432100,
    "rolling_vol": 0.0112,
    "garch_vol": 0.0118,
    "q10": 0.0089,
    "q50": 0.0121,
    "q90": 0.0198,
    "volume_zscore": 0.42,
    "severity": "NORMAL",
    "reason": "All metrics within baseline"
  },
  {
    "ticker": "MSFT",
    "price": 415.2,
    "change_pct": 0.87,
    "high": 417.5,
    "low": 413.2,
    "volume": 22341000,
    "rolling_vol": 0.0098,
    "garch_vol": 0.0103,
    "q10": 0.0081,
    "q50": 0.0107,
    "q90": 0.0179,
    "volume_zscore": 0.18,
    "severity": "NORMAL",
    "reason": "All metrics within baseline"
  },
  {
    "ticker": "GOOGL",
    "price": 172.85,
    "change_pct": -0.34,
    "high": 174.1,
    "low": 171.9,
    "volume": 19872000,
    "rolling_vol": 0.0134,
    "garch_vol": 0.0141,
    "q10": 0.0098,
    "q50": 0.0139,
    "q90": 0.0221,
    "volume_zscore": 0.61,
    "severity": "NORMAL",
    "reason": "All metrics within baseline"
  },
  {
    "ticker": "NVDA",
    "price": 875.3,
    "change_pct": 2.91,
    "high": 882.4,
    "low": 864.1,
    "volume": 41253000,
    "rolling_vol": 0.0289,
    "garch_vol": 0.0312,
    "q10": 0.0201,
    "q50": 0.0298,
    "q90": 0.0441,
    "volume_zscore": 1.82,
    "severity": "ELEVATED",
    "reason": "Unusual volume participation (Z=1.82σ)"
  },
  {
    "ticker": "AMZN",
    "price": 196.5,
    "change_pct": 1.45,
    "high": 198.2,
    "low": 194.8,
    "volume": 31245000,
    "rolling_vol": 0.0156,
    "garch_vol": 0.0162,
    "q10": 0.0109,
    "q50": 0.0158,
    "q90": 0.0247,
    "volume_zscore": 0.73,
    "severity": "NORMAL",
    "reason": "All metrics within baseline"
  },
  {
    "ticker": "TSLA",
    "price": 248.7,
    "change_pct": 3.82,
    "high": 251.3,
    "low": 241.2,
    "volume": 89234000,
    "rolling_vol": 0.0398,
    "garch_vol": 0.0423,
    "q10": 0.0274,
    "q50": 0.0389,
    "q90": 0.0521,
    "volume_zscore": 2.34,
    "severity": "MEDIUM",
    "reason": "Elevated vol + volume spike (Z=2.34σ). GARCH Vol crossed Q50."
  },
  {
    "ticker": "AMD",
    "price": 162.4,
    "change_pct": 2.18,
    "high": 164.8,
    "low": 159.2,
    "volume": 52341000,
    "rolling_vol": 0.0278,
    "garch_vol": 0.0291,
    "q10": 0.0187,
    "q50": 0.0279,
    "q90": 0.0418,
    "volume_zscore": 1.67,
    "severity": "ELEVATED",
    "reason": "Unusual volume participation (Z=1.67σ)"
  },
  {
    "ticker": "NFLX",
    "price": 638.9,
    "change_pct": -1.12,
    "high": 645.3,
    "low": 635.4,
    "volume": 8923000,
    "rolling_vol": 0.0201,
    "garch_vol": 0.0214,
    "q10": 0.0143,
    "q50": 0.0209,
    "q90": 0.0312,
    "volume_zscore": 0.29,
    "severity": "NORMAL",
    "reason": "All metrics within baseline"
  },
  {
    "ticker": "META",
    "price": 503.2,
    "change_pct": 0.64,
    "high": 506.1,
    "low": 500.8,
    "volume": 18234000,
    "rolling_vol": 0.0178,
    "garch_vol": 0.0185,
    "q10": 0.0122,
    "q50": 0.0181,
    "q90": 0.0273,
    "volume_zscore": 0.54,
    "severity": "NORMAL",
    "reason": "All metrics within baseline"
  },
  {
    "ticker": "JPM",
    "price": 198.4,
    "change_pct": 0.32,
    "high": 199.8,
    "low": 197.1,
    "volume": 12341000,
    "rolling_vol": 0.0089,
    "garch_vol": 0.0094,
    "q10": 0.0071,
    "q50": 0.0092,
    "q90": 0.0148,
    "volume_zscore": 0.11,
    "severity": "NORMAL",
    "reason": "All metrics within baseline"
  },
  {
    "ticker": "XOM",
    "price": 114.2,
    "change_pct": -0.78,
    "high": 115.4,
    "low": 113.6,
    "volume": 14532000,
    "rolling_vol": 0.0134,
    "garch_vol": 0.0141,
    "q10": 0.0097,
    "q50": 0.0138,
    "q90": 0.0219,
    "volume_zscore": 0.44,
    "severity": "NORMAL",
    "reason": "All metrics within baseline"
  },
  {
    "ticker": "PFE",
    "price": 28.9,
    "change_pct": -1.34,
    "high": 29.4,
    "low": 28.6,
    "volume": 41234000,
    "rolling_vol": 0.0112,
    "garch_vol": 0.0118,
    "q10": 0.0081,
    "q50": 0.0115,
    "q90": 0.0183,
    "volume_zscore": 0.87,
    "severity": "NORMAL",
    "reason": "All metrics within baseline"
  },
  {
    "ticker": "KO",
    "price": 63.4,
    "change_pct": 0.19,
    "high": 63.8,
    "low": 63.1,
    "volume": 9823000,
    "rolling_vol": 0.0061,
    "garch_vol": 0.0064,
    "q10": 0.0047,
    "q50": 0.0063,
    "q90": 0.0098,
    "volume_zscore": -0.23,
    "severity": "NORMAL",
    "reason": "All metrics within baseline"
  },
  {
    "ticker": "WMT",
    "price": 82.6,
    "change_pct": 0.48,
    "high": 83.1,
    "low": 82.2,
    "volume": 7234000,
    "rolling_vol": 0.0073,
    "garch_vol": 0.0078,
    "q10": 0.0055,
    "q50": 0.0076,
    "q90": 0.0121,
    "volume_zscore": 0.12,
    "severity": "NORMAL",
    "reason": "All metrics within baseline"
  },
  {
    "ticker": "DIS",
    "price": 112.8,
    "change_pct": -0.56,
    "high": 113.9,
    "low": 112.1,
    "volume": 11234000,
    "rolling_vol": 0.0145,
    "garch_vol": 0.0152,
    "q10": 0.0103,
    "q50": 0.0149,
    "q90": 0.0234,
    "volume_zscore": 0.38,
    "severity": "NORMAL",
    "reason": "All metrics within baseline"
  },
  {
    "ticker": "GME",
    "price": 21.4,
    "change_pct": 5.42,
    "high": 22.1,
    "low": 19.8,
    "volume": 73412000,
    "rolling_vol": 0.0612,
    "garch_vol": 0.0589,
    "q10": 0.0381,
    "q50": 0.0542,
    "q90": 0.0712,
    "volume_zscore": 2.18,
    "severity": "MEDIUM",
    "reason": "Elevated vol + volume spike (Z=2.18σ). GARCH Vol crossed Q50."
  },
  {
    "ticker": "COIN",
    "price": 238.1,
    "change_pct": 4.21,
    "high": 241.8,
    "low": 229.4,
    "volume": 18923000,
    "rolling_vol": 0.0712,
    "garch_vol": 0.0798,
    "q10": 0.0498,
    "q50": 0.0701,
    "q90": 0.0812,
    "volume_zscore": 3.84,
    "severity": "MEDIUM",
    "reason": "Elevated vol + volume spike (Z=3.84σ). GARCH Vol crossed Q50."
  },
  {
    "ticker": "PLTR",
    "price": 42.3,
    "change_pct": 3.14,
    "high": 43.1,
    "low": 40.8,
    "volume": 62341000,
    "rolling_vol": 0.0389,
    "garch_vol": 0.0412,
    "q10": 0.0267,
    "q50": 0.0384,
    "q90": 0.0498,
    "volume_zscore": 2.71,
    "severity": "MEDIUM",
    "reason": "Elevated vol + volume spike (Z=2.71σ). GARCH Vol crossed Q50."
  },
  {
    "ticker": "SPY",
    "price": 591.2,
    "change_pct": 0.43,
    "high": 592.8,
    "low": 589.4,
    "volume": 71234000,
    "rolling_vol": 0.0071,
    "garch_vol": 0.0075,
    "q10": 0.0053,
    "q50": 0.0074,
    "q90": 0.0118,
    "volume_zscore": 0.31,
    "severity": "NORMAL",
    "reason": "All metrics within baseline"
  },
  {
    "ticker": "QQQ",
    "price": 498.3,
    "change_pct": 0.89,
    "high": 500.1,
    "low": 496.2,
    "volume": 43123000,
    "rolling_vol": 0.0098,
    "garch_vol": 0.0102,
    "q10": 0.0071,
    "q50": 0.0099,
    "q90": 0.0158,
    "volume_zscore": 0.47,
    "severity": "NORMAL",
    "reason": "All metrics within baseline"
  }
]

export const alerts: AlertItem[] = [
  {
    "id": "COIN-MEDIUM",
    "ticker": "COIN",
    "severity": "MEDIUM",
    "reason": "Elevated vol + volume spike (Z=3.84σ). GARCH Vol crossed Q50.",
    "created_at": "2026-11-01T11:45:00Z"
  },
  {
    "id": "GME-MEDIUM",
    "ticker": "GME",
    "severity": "MEDIUM",
    "reason": "Elevated vol + volume spike (Z=2.18σ). GARCH Vol crossed Q50.",
    "created_at": "2026-11-01T11:38:00Z"
  },
  {
    "id": "PLTR-MEDIUM",
    "ticker": "PLTR",
    "severity": "MEDIUM",
    "reason": "Elevated vol + volume spike (Z=2.71σ). GARCH Vol crossed Q50.",
    "created_at": "2026-11-01T10:31:00Z"
  },
  {
    "id": "TSLA-MEDIUM",
    "ticker": "TSLA",
    "severity": "MEDIUM",
    "reason": "Elevated vol + volume spike (Z=2.34σ). GARCH Vol crossed Q50.",
    "created_at": "2026-11-01T10:24:00Z"
  },
  {
    "id": "AMD-ELEVATED",
    "ticker": "AMD",
    "severity": "ELEVATED",
    "reason": "Unusual volume participation (Z=1.67σ)",
    "created_at": "2026-11-01T09:17:00Z"
  },
  {
    "id": "NVDA-ELEVATED",
    "ticker": "NVDA",
    "severity": "ELEVATED",
    "reason": "Unusual volume participation (Z=1.82σ)",
    "created_at": "2026-11-01T09:10:00Z"
  }
]

export const modelMetrics: ModelMetric[] = [
  {
    "metric": "Pinball Loss",
    "baseline": 0.009799,
    "hybrid": 0.007498
  },
  {
    "metric": "MAE",
    "baseline": 0.009868,
    "hybrid": 0.007429
  },
  {
    "metric": "RMSE",
    "baseline": 0.01491,
    "hybrid": 0.011459
  }
]

export const coverageStats = {
  "hybrid": 82.87,
  "baseline": 75.09,
  "target": 80.0
}

export const dmSummary = {
  "statistic": 10.73,
  "p_value_display": "p < 10⁻¹⁵"
}

export const dmTestResults: DMTestResult[] = [
  {
    "ticker": "AAPL",
    "dm_stat": 0.625,
    "p_value": 0.5317,
    "significant": false,
    "winner": "No significant difference"
  },
  {
    "ticker": "AMD",
    "dm_stat": 4.097,
    "p_value": 4.2e-05,
    "significant": true,
    "winner": "GARCH Hybrid"
  },
  {
    "ticker": "AMZN",
    "dm_stat": -1.082,
    "p_value": 0.2792,
    "significant": false,
    "winner": "No significant difference"
  },
  {
    "ticker": "COIN",
    "dm_stat": 6.708,
    "p_value": 1.97e-11,
    "significant": true,
    "winner": "GARCH Hybrid"
  },
  {
    "ticker": "DIS",
    "dm_stat": 0.617,
    "p_value": 0.5369,
    "significant": false,
    "winner": "No significant difference"
  },
  {
    "ticker": "GME",
    "dm_stat": -0.942,
    "p_value": 0.346,
    "significant": false,
    "winner": "No significant difference"
  },
  {
    "ticker": "GOOGL",
    "dm_stat": 1.579,
    "p_value": 0.1144,
    "significant": false,
    "winner": "No significant difference"
  },
  {
    "ticker": "JPM",
    "dm_stat": 3.874,
    "p_value": 0.000107,
    "significant": true,
    "winner": "GARCH Hybrid"
  },
  {
    "ticker": "KO",
    "dm_stat": 8.803,
    "p_value": 0.0,
    "significant": true,
    "winner": "GARCH Hybrid"
  },
  {
    "ticker": "META",
    "dm_stat": -1.23,
    "p_value": 0.2188,
    "significant": false,
    "winner": "No significant difference"
  },
  {
    "ticker": "MSFT",
    "dm_stat": 0.962,
    "p_value": 0.3359,
    "significant": false,
    "winner": "No significant difference"
  },
  {
    "ticker": "NFLX",
    "dm_stat": -0.743,
    "p_value": 0.4573,
    "significant": false,
    "winner": "No significant difference"
  },
  {
    "ticker": "NVDA",
    "dm_stat": 1.759,
    "p_value": 0.0786,
    "significant": false,
    "winner": "No significant difference"
  },
  {
    "ticker": "PFE",
    "dm_stat": 3.62,
    "p_value": 0.000294,
    "significant": true,
    "winner": "GARCH Hybrid"
  },
  {
    "ticker": "PLTR",
    "dm_stat": 4.666,
    "p_value": 3.1e-06,
    "significant": true,
    "winner": "GARCH Hybrid"
  },
  {
    "ticker": "QQQ",
    "dm_stat": 4.024,
    "p_value": 5.73e-05,
    "significant": true,
    "winner": "GARCH Hybrid"
  },
  {
    "ticker": "SPY",
    "dm_stat": 7.674,
    "p_value": 0.0,
    "significant": true,
    "winner": "GARCH Hybrid"
  },
  {
    "ticker": "TSLA",
    "dm_stat": 3.751,
    "p_value": 0.000176,
    "significant": true,
    "winner": "GARCH Hybrid"
  },
  {
    "ticker": "WMT",
    "dm_stat": 3.024,
    "p_value": 0.002499,
    "significant": true,
    "winner": "GARCH Hybrid"
  },
  {
    "ticker": "XOM",
    "dm_stat": 2.53,
    "p_value": 0.011421,
    "significant": true,
    "winner": "GARCH Hybrid"
  }
] as DMTestResult[]

export const calibration: { perfect: CalibrationPoint[]; hybrid: CalibrationPoint[]; baseline: CalibrationPoint[] } = {
  "perfect": [
    {
      "x": 0.0,
      "y": 0.0
    },
    {
      "x": 1.0,
      "y": 1.0
    }
  ],
  "hybrid": [
    {
      "x": 0.1,
      "y": 0.092
    },
    {
      "x": 0.5,
      "y": 0.513
    },
    {
      "x": 0.9,
      "y": 0.897
    }
  ],
  "baseline": [
    {
      "x": 0.1,
      "y": 0.083
    },
    {
      "x": 0.5,
      "y": 0.498
    },
    {
      "x": 0.9,
      "y": 0.862
    }
  ]
}

// ---- deterministic synthetic history ----
function seedFrom(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) }
  return h >>> 0
}
function mulberry32(a: number) {
  return () => {
    let t = (a += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
function gauss(r: () => number) {
  return Math.sqrt(-2 * Math.log(r() || 1e-9)) * Math.cos(2 * Math.PI * r())
}
function tradingDays(n: number): string[] {
  const days: string[] = []
  const d = new Date()
  d.setUTCHours(12, 0, 0, 0)
  while (days.length < n) {
    if (d.getUTCDay() !== 0 && d.getUTCDay() !== 6) days.push(d.toISOString().slice(0, 10))
    d.setUTCDate(d.getUTCDate() - 1)
  }
  return days.reverse()
}
const find = (symbol: string) => tickers.find((t) => t.ticker === symbol.toUpperCase())

export function getFanChart(symbol: string, days = 60): FanPoint[] {
  const t = find(symbol)
  if (!t) return []
  const r = mulberry32(seedFrom(symbol))
  const scale = t.q50 / 0.0121
  const jit = () => 1 + (r() - 0.5) * 0.06
  return tradingDays(days).map((date, i) => ({
    date,
    actual_vol: +((0.0125 + 0.0035 * Math.sin(i / 6) + (r() - 0.5) * 0.001) * scale).toFixed(6),
    q10: +(t.q10 * jit()).toFixed(6),
    q50: +(t.q50 * jit()).toFixed(6),
    q90: +(t.q90 * jit()).toFixed(6),
    garch_vol: +(t.q50 * (1 + (r() - 0.5) * 0.04)).toFixed(6),
  }))
}

export function getPriceHistory(symbol: string, days = 252): PricePoint[] {
  const t = find(symbol)
  if (!t) return []
  const r = mulberry32(seedFrom(symbol))
  const walk: number[] = []
  let acc = 0
  for (let i = 0; i < days; i++) { acc += 0.0002 + 0.012 * gauss(r); walk.push(acc) }
  const last = walk[walk.length - 1]
  return tradingDays(days).map((date, i) => ({ date, price: +(t.price * Math.exp(walk[i] - last)).toFixed(2) }))
}

export function getZscoreHistory(symbol: string, days = 20): ZScorePoint[] {
  const t = find(symbol)
  if (!t) return []
  const r = mulberry32(seedFrom(symbol) + 7)
  const dates = tradingDays(days)
  return dates.map((date, i) => ({
    date,
    z: i === dates.length - 1 ? +t.volume_zscore.toFixed(2) : +(-0.4 + r() * 2.2 + t.volume_zscore * 0.25).toFixed(2),
  }))
}
