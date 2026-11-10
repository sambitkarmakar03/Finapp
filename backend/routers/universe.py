from datetime import datetime, time, timezone
from zoneinfo import ZoneInfo

from fastapi import APIRouter, Depends, HTTPException

from data.static import TICKERS
from models.schemas import TickerData, UniverseSnapshot
from routers.auth import verify_token
from services.cache import cache
from services.finnhub_client import MOCK_QUOTES, get_quote
from services.ml_inference import get_vol_features, predict_ticker
from services.severity import compute_severity

router = APIRouter(prefix="/api/v1", tags=["universe"])


def is_market_open() -> bool:
    """US regular session, Mon-Fri 09:30-16:00 ET (exchange holidays not modelled)."""
    now = datetime.now(ZoneInfo("America/New_York"))
    return now.weekday() < 5 and time(9, 30) <= now.time() < time(16, 0)


def build_ticker_row(ticker: str, as_of: str) -> TickerData:
    q = get_quote(ticker)
    volume = q.get("v") or MOCK_QUOTES.get(ticker, {}).get("v", 0)  # Finnhub /quote has no volume
    pred = predict_ticker(ticker)
    vol = get_vol_features(ticker)
    severity, reason = compute_severity(vol["gv"], pred["q50"], pred["q90"], vol["z"])
    return TickerData(
        ticker=ticker,
        price=round(q.get("c", 0), 2),
        change_pct=round(q.get("dp", 0), 2),
        high=round(q.get("h", 0), 2),
        low=round(q.get("l", 0), 2),
        volume=int(volume),
        rolling_vol=vol["rv"],
        garch_vol=vol["gv"],
        q10=pred["q10"],
        q50=pred["q50"],
        q90=pred["q90"],
        volume_zscore=round(vol["z"], 4),
        severity=severity,
        reason=reason,
        as_of=as_of,
    )


def build_universe() -> UniverseSnapshot:
    """Shared by /tickers and /alerts so both see the same snapshot (60s cache)."""
    cached = cache.get("universe", ttl=60)
    if cached is not None:
        return cached
    as_of = datetime.now(timezone.utc).isoformat()
    snap = UniverseSnapshot(
        tickers=[build_ticker_row(t, as_of) for t in TICKERS],
        as_of=as_of,
        market_open=is_market_open(),
    )
    cache.set("universe", snap)
    return snap


@router.get("/tickers", response_model=UniverseSnapshot)
def get_universe(_: str = Depends(verify_token)):
    return build_universe()


@router.get("/tickers/{symbol}", response_model=TickerData)
def get_ticker(symbol: str, _: str = Depends(verify_token)):
    sym = symbol.upper()
    if sym not in TICKERS:
        raise HTTPException(status_code=404, detail=f"Ticker {sym} not in universe")
    return next(t for t in build_universe().tickers if t.ticker == sym)
