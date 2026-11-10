import time
import finnhub
from config import settings
from services.cache import cache

# Mock data matching the frontend's hardcoded snapshot (for initial fallback if API is unreachable)
MOCK_QUOTES = {
    "AAPL":  {"c":182.43,"dp":1.23,"h":183.20,"l":180.10,"pc":180.22,"v":58432100},
    "MSFT":  {"c":415.20,"dp":0.87,"h":417.50,"l":413.20,"pc":411.63,"v":22341000},
    "GOOGL": {"c":172.85,"dp":-0.34,"h":174.10,"l":171.90,"pc":173.44,"v":19872000},
    "NVDA":  {"c":875.30,"dp":2.91,"h":882.40,"l":864.10,"pc":850.50,"v":41253000},
    "AMZN":  {"c":196.50,"dp":1.45,"h":198.20,"l":194.80,"pc":193.69,"v":31245000},
    "TSLA":  {"c":248.70,"dp":3.82,"h":251.30,"l":241.20,"pc":239.57,"v":89234000},
    "AMD":   {"c":162.40,"dp":2.18,"h":164.80,"l":159.20,"pc":158.95,"v":52341000},
    "NFLX":  {"c":638.90,"dp":-1.12,"h":645.30,"l":635.40,"pc":646.11,"v":8923000},
    "META":  {"c":503.20,"dp":0.64,"h":506.10,"l":500.80,"pc":500.00,"v":18234000},
    "JPM":   {"c":198.40,"dp":0.32,"h":199.80,"l":197.10,"pc":197.77,"v":12341000},
    "XOM":   {"c":114.20,"dp":-0.78,"h":115.40,"l":113.60,"pc":115.10,"v":14532000},
    "PFE":   {"c":28.90,"dp":-1.34,"h":29.40,"l":28.60,"pc":29.29,"v":41234000},
    "KO":    {"c":63.40,"dp":0.19,"h":63.80,"l":63.10,"pc":63.28,"v":9823000},
    "WMT":   {"c":82.60,"dp":0.48,"h":83.10,"l":82.20,"pc":82.21,"v":7234000},
    "DIS":   {"c":112.80,"dp":-0.56,"h":113.90,"l":112.10,"pc":113.43,"v":11234000},
    "GME":   {"c":21.40,"dp":5.42,"h":22.10,"l":19.80,"pc":20.30,"v":73412000},
    "COIN":  {"c":238.10,"dp":4.21,"h":241.80,"l":229.40,"pc":228.48,"v":18923000},
    "PLTR":  {"c":42.30,"dp":3.14,"h":43.10,"l":40.80,"pc":41.01,"v":62341000},
    "SPY":   {"c":591.20,"dp":0.43,"h":592.80,"l":589.40,"pc":588.66,"v":71234000},
    "QQQ":   {"c":498.30,"dp":0.89,"h":500.10,"l":496.20,"pc":493.91,"v":43123000},
}

_client = (
    None
    if settings.use_mock_finnhub or not settings.finnhub_api_key
    else finnhub.Client(api_key=settings.finnhub_api_key)
)

# Persistent in-memory storage of the most recent real quotes received
_latest_real_quotes: dict[str, dict] = {}
_rate_limited_until: float = 0.0


def get_quote(ticker: str) -> dict:
    """Quote dict with Finnhub keys (c, dp, h, l, pc).
    Caches quotes for 180s to respect Finnhub's 60 req/min rate limit across all 20 tickers.
    Persists real quotes in memory so any transient rate limit keeps live data rather than resetting.
    """
    global _rate_limited_until
    t = ticker.upper()
    if _client is None:
        return MOCK_QUOTES.get(t, {})

    # Check 180s cache (leaves room under 60 req/min limit for 20 tickers)
    cached = cache.get(f"quote:{t}", ttl=180)
    if cached is not None:
        return cached

    now = time.monotonic()
    if now < _rate_limited_until:
        if t in _latest_real_quotes:
            return _latest_real_quotes[t]
        return MOCK_QUOTES.get(t, {})

    try:
        # Small delay to prevent bursting >30 req/sec
        time.sleep(0.06)
        q = _client.quote(t)
        if not q or not q.get("c"):
            raise ValueError("empty quote")

        # Save to persistent cache and TTL cache
        _latest_real_quotes[t] = q
        cache.set(f"quote:{t}", q)
        return q
    except Exception as e:
        err_msg = str(e)
        if "429" in err_msg or "Too many requests" in err_msg:
            _rate_limited_until = time.monotonic() + 30.0
            print(f"[WARN] Finnhub rate limit reached (429) on {t}. Backing off for 30s.")
        else:
            print(f"[WARN] Finnhub quote failed for {t}: {e}.")

        if t in _latest_real_quotes:
            return _latest_real_quotes[t]
        return MOCK_QUOTES.get(t, {})
