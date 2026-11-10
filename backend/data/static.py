# Final evaluated results from the research. Static between model releases.
TICKERS = ["AAPL","MSFT","GOOGL","NVDA","AMZN","TSLA","AMD","NFLX","META","JPM",
           "XOM","PFE","KO","WMT","DIS","GME","COIN","PLTR","SPY","QQQ"]

MODEL_METRICS = [
    {"metric": "Pinball Loss", "baseline": 0.009799, "hybrid": 0.007498},
    {"metric": "MAE",          "baseline": 0.009868, "hybrid": 0.007429},
    {"metric": "RMSE",         "baseline": 0.014910, "hybrid": 0.011459},
]
COVERAGE = {"hybrid": 82.87, "baseline": 75.09, "target": 80.0}
DM_SUMMARY = {"statistic": 10.73, "p_value_display": "p < 10⁻¹⁵"}
DM_PER_TICKER = [
    {"ticker":"AAPL",  "dm_stat":0.625, "p_value":0.5317, "significant":False, "winner":"No significant difference"},
    {"ticker":"AMD",   "dm_stat":4.097, "p_value":0.000042,"significant":True,  "winner":"GARCH Hybrid"},
    {"ticker":"AMZN",  "dm_stat":-1.082,"p_value":0.2792, "significant":False, "winner":"No significant difference"},
    {"ticker":"COIN",  "dm_stat":6.708, "p_value":0.0000000000197,"significant":True,"winner":"GARCH Hybrid"},
    {"ticker":"DIS",   "dm_stat":0.617, "p_value":0.5369, "significant":False, "winner":"No significant difference"},
    {"ticker":"GME",   "dm_stat":-0.942,"p_value":0.3460, "significant":False, "winner":"No significant difference"},
    {"ticker":"GOOGL", "dm_stat":1.579, "p_value":0.1144, "significant":False, "winner":"No significant difference"},
    {"ticker":"JPM",   "dm_stat":3.874, "p_value":0.000107,"significant":True, "winner":"GARCH Hybrid"},
    {"ticker":"KO",    "dm_stat":8.803, "p_value":0.0,    "significant":True,  "winner":"GARCH Hybrid"},
    {"ticker":"META",  "dm_stat":-1.230,"p_value":0.2188, "significant":False, "winner":"No significant difference"},
    {"ticker":"MSFT",  "dm_stat":0.962, "p_value":0.3359, "significant":False, "winner":"No significant difference"},
    {"ticker":"NFLX",  "dm_stat":-0.743,"p_value":0.4573, "significant":False, "winner":"No significant difference"},
    {"ticker":"NVDA",  "dm_stat":1.759, "p_value":0.0786, "significant":False, "winner":"No significant difference"},
    {"ticker":"PFE",   "dm_stat":3.620, "p_value":0.000294,"significant":True, "winner":"GARCH Hybrid"},
    {"ticker":"PLTR",  "dm_stat":4.666, "p_value":0.0000031,"significant":True,"winner":"GARCH Hybrid"},
    {"ticker":"QQQ",   "dm_stat":4.024, "p_value":0.0000573,"significant":True,"winner":"GARCH Hybrid"},
    {"ticker":"SPY",   "dm_stat":7.674, "p_value":0.0,    "significant":True,  "winner":"GARCH Hybrid"},
    {"ticker":"TSLA",  "dm_stat":3.751, "p_value":0.000176,"significant":True, "winner":"GARCH Hybrid"},
    {"ticker":"WMT",   "dm_stat":3.024, "p_value":0.002499,"significant":True, "winner":"GARCH Hybrid"},
    {"ticker":"XOM",   "dm_stat":2.530, "p_value":0.011421,"significant":True, "winner":"GARCH Hybrid"},
]
CALIBRATION = {
    "perfect":  [{"x":0.0,"y":0.0},{"x":1.0,"y":1.0}],
    "hybrid":   [{"x":0.10,"y":0.092},{"x":0.50,"y":0.513},{"x":0.90,"y":0.897}],
    "baseline": [{"x":0.10,"y":0.083},{"x":0.50,"y":0.498},{"x":0.90,"y":0.862}],
}
