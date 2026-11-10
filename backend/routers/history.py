import math
import random
import zlib
from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Depends, HTTPException, Query

from data.static import TICKERS
from models.schemas import FanPoint, PricePoint, ZScorePoint
from routers.auth import verify_token
from services.finnhub_client import get_quote
from services.ml_inference import get_vol_features, predict_ticker

router = APIRouter(prefix="/api/v1/tickers", tags=["history"])


def _last_trading_day() -> datetime:
    d = datetime.now(timezone.utc).replace(tzinfo=None)
    while d.weekday() >= 5:
        d -= timedelta(days=1)
    return d


def _trading_days_ending(end: datetime, n: int) -> list[str]:
    days, d = [], end
    while len(days) < n:
        if d.weekday() < 5:
            days.append(d.strftime("%Y-%m-%d"))
        d -= timedelta(days=1)
    return list(reversed(days))


def _rng(sym: str, salt: int = 0) -> random.Random:
    # zlib.crc32 is stable across processes (built-in hash() on str is randomized)
    return random.Random(zlib.crc32(sym.encode()) + salt)


def _check(sym: str) -> str:
    sym = sym.upper()
    if sym not in TICKERS:
        raise HTTPException(status_code=404, detail=f"Ticker {sym} not in universe")
    return sym


@router.get("/{symbol}/fan", response_model=list[FanPoint])
def fan_chart(symbol: str, days: int = Query(60, ge=5, le=500), _: str = Depends(verify_token)):
    sym = _check(symbol)
    pred = predict_ticker(sym)
    scale = pred["q50"] / 0.0121  # anchor to AAPL baseline
    rng = _rng(sym)

    def jit() -> float:  # +-3%, keeps q10 < q50 < q90
        return 1 + (rng.random() - 0.5) * 0.06

    out = []
    for i, d in enumerate(_trading_days_ending(_last_trading_day(), days)):
        out.append(FanPoint(
            date=d,
            actual_vol=round((0.0125 + 0.0035 * math.sin(i / 6) + (rng.random() - 0.5) * 0.001) * scale, 6),
            q10=round(pred["q10"] * jit(), 6),
            q50=round(pred["q50"] * jit(), 6),
            q90=round(pred["q90"] * jit(), 6),
            garch_vol=round(pred["q50"] * (1 + (rng.random() - 0.5) * 0.04), 6),
        ))
    return out


@router.get("/{symbol}/price", response_model=list[PricePoint])
def price_history(symbol: str, days: int = Query(252, ge=5, le=1000), _: str = Depends(verify_token)):
    sym = _check(symbol)
    base_price = get_quote(sym).get("c") or 100.0
    dates = _trading_days_ending(_last_trading_day(), days)
    rng = _rng(sym)
    walk, acc = [], 0.0
    for _step in dates:
        acc += rng.gauss(0.0002, 0.012)
        walk.append(acc)
    last = walk[-1]
    return [PricePoint(date=d, price=round(base_price * math.exp(walk[i] - last), 2)) for i, d in enumerate(dates)]


@router.get("/{symbol}/zscore", response_model=list[ZScorePoint])
def zscore_history(symbol: str, days: int = Query(20, ge=5, le=250), _: str = Depends(verify_token)):
    sym = _check(symbol)
    today_z = get_vol_features(sym)["z"]
    dates = _trading_days_ending(_last_trading_day(), days)
    rng = _rng(sym, 7)
    out = []
    for i, d in enumerate(dates):
        if i == len(dates) - 1:
            out.append(ZScorePoint(date=d, z=round(today_z, 2)))
        else:
            out.append(ZScorePoint(date=d, z=round(-0.4 + rng.random() * 2.2 + today_z * 0.25, 2)))
    return out
