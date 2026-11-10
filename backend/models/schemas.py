from pydantic import BaseModel
from typing import Literal

Severity = Literal['HIGH', 'MEDIUM', 'ELEVATED', 'NORMAL']


class TickerData(BaseModel):
    ticker: str
    price: float
    change_pct: float
    high: float
    low: float
    volume: int
    rolling_vol: float     # daily realized vol, decimal (e.g. 0.0112)
    garch_vol: float       # GARCH conditional vol, same units
    q10: float             # LSTM Q10 forecast, same units
    q50: float
    q90: float
    volume_zscore: float   # sigma units, can be negative
    severity: Severity
    reason: str
    as_of: str             # ISO-8601 UTC - when this snapshot was computed


class AlertItem(BaseModel):
    id: str
    ticker: str
    severity: Severity
    reason: str
    created_at: str        # ISO-8601 UTC


class FanPoint(BaseModel):
    date: str              # YYYY-MM-DD
    actual_vol: float
    q10: float
    q50: float
    q90: float
    garch_vol: float


class PricePoint(BaseModel):
    date: str
    price: float


class ZScorePoint(BaseModel):
    date: str
    z: float


class DMTestResult(BaseModel):
    ticker: str
    dm_stat: float
    p_value: float
    significant: bool
    winner: Literal['GARCH Hybrid', 'No significant difference']


class ModelMetric(BaseModel):
    metric: str
    baseline: float
    hybrid: float


class CalibrationPoint(BaseModel):
    x: float
    y: float


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: dict


class LoginRequest(BaseModel):
    email: str
    password: str


class UniverseSnapshot(BaseModel):
    tickers: list[TickerData]
    as_of: str
    market_open: bool


class AnalyticsResponse(BaseModel):
    model_metrics: list[ModelMetric]
    coverage: dict
    dm_summary: dict
    dm_per_ticker: list[DMTestResult]
    calibration: dict
