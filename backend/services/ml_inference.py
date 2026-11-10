import numpy as np
import pandas as pd
from config import settings
from services.cache import cache

FEATURE_COLS = ["log_return", "rolling_vol", "volume_zscore", "garch_vol"]
LOOKBACK = 30

_model = None
_model_tried = False
_master_df = None
_df_tried = False

# Fallback quantile forecasts when the model / parquet cache is unavailable
MOCK_PRED = {"AAPL":(0.0089,0.0121,0.0198),"MSFT":(0.0081,0.0107,0.0179),"GOOGL":(0.0098,0.0139,0.0221),"NVDA":(0.0201,0.0298,0.0441),"AMZN":(0.0109,0.0158,0.0247),"TSLA":(0.0274,0.0389,0.0521),"AMD":(0.0187,0.0279,0.0418),"NFLX":(0.0143,0.0209,0.0312),"META":(0.0122,0.0181,0.0273),"JPM":(0.0071,0.0092,0.0148),"XOM":(0.0097,0.0138,0.0219),"PFE":(0.0081,0.0115,0.0183),"KO":(0.0047,0.0063,0.0098),"WMT":(0.0055,0.0076,0.0121),"DIS":(0.0103,0.0149,0.0234),"GME":(0.0381,0.0542,0.0712),"COIN":(0.0498,0.0701,0.0812),"PLTR":(0.0267,0.0384,0.0498),"SPY":(0.0053,0.0074,0.0118),"QQQ":(0.0071,0.0099,0.0158)}

# Fallback realized vol / GARCH vol / volume z-score when master_df is unavailable
MOCK_VOL = {
    "AAPL":{"rv":0.0112,"gv":0.0118,"z":0.42},"MSFT":{"rv":0.0098,"gv":0.0103,"z":0.18},
    "GOOGL":{"rv":0.0134,"gv":0.0141,"z":0.61},"NVDA":{"rv":0.0289,"gv":0.0312,"z":1.82},
    "AMZN":{"rv":0.0156,"gv":0.0162,"z":0.73},"TSLA":{"rv":0.0398,"gv":0.0423,"z":2.34},
    "AMD":{"rv":0.0278,"gv":0.0291,"z":1.67},"NFLX":{"rv":0.0201,"gv":0.0214,"z":0.29},
    "META":{"rv":0.0178,"gv":0.0185,"z":0.54},"JPM":{"rv":0.0089,"gv":0.0094,"z":0.11},
    "XOM":{"rv":0.0134,"gv":0.0141,"z":0.44},"PFE":{"rv":0.0112,"gv":0.0118,"z":0.87},
    "KO":{"rv":0.0061,"gv":0.0064,"z":-0.23},"WMT":{"rv":0.0073,"gv":0.0078,"z":0.12},
    "DIS":{"rv":0.0145,"gv":0.0152,"z":0.38},"GME":{"rv":0.0612,"gv":0.0589,"z":2.18},
    "COIN":{"rv":0.0712,"gv":0.0798,"z":3.84},"PLTR":{"rv":0.0389,"gv":0.0412,"z":2.71},
    "SPY":{"rv":0.0071,"gv":0.0075,"z":0.31},"QQQ":{"rv":0.0098,"gv":0.0102,"z":0.47},
}


def _load_model():
    global _model, _model_tried
    if _model_tried:
        return _model
    _model_tried = True
    path = settings.ml_model_file
    if not path.exists():
        print(f"[WARN] ML model not found at {path}. Using mock predictions.")
        return None
    try:
        import tensorflow as tf
        # compile=False: inference only, so the custom PinballLoss is not needed
        _model = tf.keras.models.load_model(str(path), compile=False)
    except Exception as e:
        print(f"[WARN] Could not load ML model: {e}. Using mock predictions.")
        _model = None
    return _model


def _load_df():
    global _master_df, _df_tried
    if _df_tried:
        return _master_df
    _df_tried = True
    path = settings.cache_file
    if path.exists():
        try:
            _master_df = pd.read_parquet(str(path))
        except Exception as e:
            print(f"[WARN] Could not read {path}: {e}")
    else:
        print(f"[WARN] Feature cache not found at {path}. Using mock features.")
    return _master_df


def _ticker_frame(ticker: str):
    df = _load_df()
    if df is None or "ticker" not in df.columns:
        return None
    t = df[df["ticker"] == ticker.upper()].sort_index()
    return t if len(t) else None


def get_vol_features(ticker: str) -> dict:
    """Latest {rv, gv, z} for a ticker - from master_df if present, else mock values."""
    t = ticker.upper()
    tdf = _ticker_frame(t)
    if tdf is not None and all(c in tdf.columns for c in ("rolling_vol", "garch_vol", "volume_zscore")):
        last = tdf.iloc[-1]
        return {"rv": float(last["rolling_vol"]), "gv": float(last["garch_vol"]), "z": float(last["volume_zscore"])}
    return MOCK_VOL.get(t, {"rv": 0.015, "gv": 0.016, "z": 0.5})


def predict_ticker(ticker: str) -> dict:
    """Returns {q10, q50, q90}. Falls back to mock if the model or data is unavailable."""
    t = ticker.upper()
    cached = cache.get(f"pred:{t}", ttl=300)
    if cached is not None:
        return cached

    model = _load_model()
    tdf = _ticker_frame(t)
    if model is None or tdf is None or len(tdf) < LOOKBACK:
        q10, q50, q90 = MOCK_PRED.get(t, (0.01, 0.015, 0.025))
        result = {"q10": q10, "q50": q50, "q90": q90}
        cache.set(f"pred:{t}", result)
        return result

    X = tdf[FEATURE_COLS].tail(LOOKBACK).values.astype(np.float32).reshape(1, LOOKBACK, len(FEATURE_COLS))
    pred = np.sort(model.predict(X, verbose=0)[0][:3])  # sort guards against quantile crossing
    result = {"q10": round(float(pred[0]), 6), "q50": round(float(pred[1]), 6), "q90": round(float(pred[2]), 6)}
    cache.set(f"pred:{t}", result)
    return result
