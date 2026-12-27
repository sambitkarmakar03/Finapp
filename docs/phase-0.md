# Phase 0 — Foundation for the Volatility-Aware Trading System

Do ONLY this phase. Do not start Phase 1. Stop at the Gate and wait for my approval.

---

## 1. Context (why we are building this)

I have a working volatility forecaster (Hybrid LSTM + GARCH) for 20 tickers. It predicts how big price moves will be (10-day-ahead Q10/Q50/Q90 volatility), not their direction. I now want a system that uses those forecasts as the risk parameter in an automated **paper-trading** pipeline:

- Volatility decides how much to trade, when to stay out, and where to place stops.
- Simple, well-known strategies (momentum, mean reversion, breakout) decide direction.
- Later, a strategy selector (supervised meta-model and/or RL) will learn which strategies to trust under current conditions.
- Later, an LLM news agent may veto or shrink trades. LLMs never place orders.

This phase builds ONLY the shared skeleton that all later phases plug into. Everything else is a stub.

Reference the existing model and dataset by their local paths in the trading configuration. Keep both files outside this repository.

- Model: `~/Desktop/Finance/quantile_lstm_model.keras`
- Dataset cache: `~/Desktop/Finance/master_df_cache.parquet`
- Tickers (20): AAPL, MSFT, GOOGL, NVDA, AMZN, TSLA, AMD, NFLX, META, JPM, XOM, PFE, KO, WMT, DIS, GME, COIN, PLTR, SPY, QQQ
- Existing severity rule (reuse these exact thresholds in a helper): HIGH if garch_vol >= q90; MEDIUM if garch_vol > q50 and volume_zscore >= 2.0; ELEVATED if volume_zscore >= 1.5; else NORMAL.

---

## 2. Design principles (non-negotiable)

1. **Daily batch pipeline**, not streaming. Models are daily with a 10-day horizon.
2. **Components communicate only through typed contracts stored in the database**, so each can be built, tested and swapped independently.
3. **Deterministic code** for data, risk and execution.
4. **Idempotent:** re-running the pipeline for the same date must not duplicate rows or orders.
5. **Every decision is logged with a reason.**
6. **Never trade on bad data:** missing or stale data, or a mock forecast (`is_mock=True`), stops downstream stages.
7. **Paper trading only.** A global kill switch exists from day one and is checked before any order.
8. **Broker is pluggable** behind an interface (Alpaca paper for US, or an Indian broker later). Do not hard-code one.
9. **No lookahead:** a decision on date D may only use data available at the close of D.
10. **No secrets in code.** Use `.env` and provide `.env.example`.

---

## 3. Deliverables

### 3.1 Finapp repository layout

Add the Python package under `trading/` at the Finapp repository root. The existing app directories and this specification are shown for orientation. Run the Python setup and CLI commands from `trading/`.

```text
Finapp/
  backend/
  frontend/
  docs/
    phase-0.md
  trading/
    README.md
    pyproject.toml
    .env.example
    config/settings.yaml
    src/trading/
      __init__.py
      config.py            # loads settings.yaml + env, validated with pydantic
      contracts.py         # all Pydantic models (3.2)
      db.py                # SQLAlchemy models + session helpers (3.3)
      interfaces.py        # abstract base classes (3.4)
      pipeline.py          # run_daily orchestrator (3.5)
      logging_setup.py     # structured JSON logging
      severity.py          # severity helper using the thresholds above
      data/                # stub: MarketDataProvider placeholder
      forecast/            # stub: VolForecaster placeholder
      strategies/          # stub
      regime/              # stub
      selector/            # stub: StrategySelector placeholder (equal weight)
      risk/                # stub
      execution/           # PaperBroker in-memory fake + stub for real brokers
      news/                # stub
      backtest/            # stub
      alerts/              # stub
    scripts/
      init_db.py
      run_daily.py         # python scripts/run_daily.py --date YYYY-MM-DD [--dry-run]
    tests/
```

### 3.2 Typed contracts (`contracts.py`, Pydantic v2)

- `Bar`: ticker, date, open, high, low, close, volume
- `VolForecast`: ticker, asof, horizon_days (default 10), q10, q50, q90, garch_vol, volume_zscore, severity (NORMAL|ELEVATED|MEDIUM|HIGH), model_version, **is_mock** (bool), **oos** (bool; True only if the forecast was produced out-of-sample). Validate q10 <= q50 <= q90.
- `StrategyReturn`: strategy_name, ticker, date, daily_return (net of costs, at unit risk), traded (bool). Used later to train the strategy selector.
- `Signal`: id, ticker, asof, side (LONG|SHORT|FLAT), strength (0..1), strategy_name, rationale
- `RegimeState`: asof, scope (market or ticker), regime (TREND|MEAN_REVERT|HIGH_VOL|BEAR|UNKNOWN), confidence
- `StrategyWeights`: asof, weights (dict strategy_name -> weight, sum to 1, each >= 0), method (equal|rule_router|supervised|rl), confidence
- `NewsEvent`: ticker, asof, event_type, sentiment, severity, confidence, **source_url (required, non-empty)**
- `RiskDecision`: signal_id, approved (bool), target_shares, target_notional, stop_price, take_profit_price, reason, rule_triggered
- `OrderIntent`: client_order_id (deterministic from asof + ticker + side + strategy so retries are idempotent), ticker, side, qty (> 0), order_type, limit_price, stop_price, time_in_force
- `Fill`, `Position`, `EquitySnapshot`

### 3.3 Database (`db.py`, SQLAlchemy, SQLite, Postgres-ready)

Store the generated SQLite database at `trading/data/trading.db`, relative to the Finapp root, and keep it out of Git.

Tables: `bars`, `vol_forecasts`, `strategy_returns`, `signals`, `regimes`, `strategy_weights`, `news_events`, `risk_decisions`, `orders`, `fills`, `positions`, `equity_curve`, `pipeline_runs`.

Unique constraints so reruns upsert rather than duplicate, for example:
- `bars` on (ticker, date)
- `vol_forecasts` on (ticker, asof, model_version)
- `strategy_returns` on (strategy_name, ticker, date)
- `orders` on client_order_id

`pipeline_runs` records asof date, start and end time, per-stage status (SUCCESS|FAILED|SKIPPED), and error text.

### 3.4 Interfaces (`interfaces.py`, abstract base classes)

- `MarketDataProvider.fetch_daily_bars(tickers, start, end) -> list[Bar]`
- `VolForecaster.forecast(tickers, asof) -> list[VolForecast]`
- `RegimeDetector.detect(asof, bars, forecasts) -> list[RegimeState]`
- `NewsAnalyzer.analyze(tickers, asof) -> list[NewsEvent]` (may only veto or shrink trades, never create them)
- `Strategy.generate_signals(asof, bars, forecasts, regimes) -> list[Signal]`
- `StrategySelector.select(asof, forecasts, regimes, recent_strategy_returns) -> StrategyWeights`
- `RiskManager.evaluate(signals, weights, forecasts, portfolio_state, news_events) -> list[RiskDecision]`
- `Broker.get_account()`, `get_positions()`, `submit_order(OrderIntent)`, `get_fills(since)`

Also provide:
- `PaperBroker`: an in-memory fake implementing `Broker`, used for tests.
- Placeholder implementations that return empty lists (or equal weights for the selector) so the pipeline runs end to end.

### 3.5 Orchestrator (`pipeline.py`)

`run_daily(asof_date, dry_run=False)` runs these stages in order:

1. market data
2. vol forecast
3. regime
4. news
5. strategy selector, then strategies (signals)
6. risk
7. execution
8. reconcile and equity snapshot

Requirements:
- Each stage's status and errors are written to `pipeline_runs`.
- If a stage fails, downstream stages that depend on it do not run (never trade on missing or stale data).
- If any forecast has `is_mock=True`, stop before the risk stage.
- Skip non-trading days (US market calendar, configurable).
- `dry_run` computes and writes decisions but submits no orders.
- The kill switch (config flag plus a runtime flag in the database or a file) is checked before the execution stage.
- Plain Python only. Do NOT add LangGraph, Prefect or Airflow yet.

### 3.6 Config (`config/settings.yaml`)

Configure the tickers, local model and parquet paths, market calendar and timezone, schedule, and database path. Expand `~` in local asset paths and resolve the default SQLite path relative to the project directory containing `pyproject.toml`.

Document each of these conservative risk settings with a comment.

- `max_position_pct`
- `max_gross_exposure_pct`
- `max_daily_loss_pct`
- `max_open_positions`
- `risk_per_trade_pct`
- `kill_switch`

### 3.7 Logging

Structured JSON logs including `asof`, `stage` and `ticker` where relevant. Every risk decision logs its reason.

### 3.8 Tests (pytest)

- Contract validation: bad quantile order, missing `source_url`, negative qty and weights not summing to 1 must all fail.
- Severity helper: matches the four rules above on edge cases (equality at q90, z exactly 1.5 and 2.0).
- Database idempotency: inserting the same bar, forecast, strategy return or order twice does not duplicate.
- Deterministic `client_order_id`: the same inputs give the same ID.
- End-to-end run with placeholders and `PaperBroker`: completes, writes a `pipeline_runs` row, and a rerun for the same date creates no duplicate rows.
- Kill switch on: no orders are submitted.
- Stage failure: if the market-data stage raises, downstream stages do not run.
- Mock forecast: the pipeline stops before risk and no orders are placed.

---

## 4. Out of scope (leave clearly marked TODO stubs that reference the interface to implement)

Real market-data fetching, loading the Keras model, any strategy logic, backtesting, regime models, the selector's learning logic, LLM or news analysis, live broker connections, any UI, LangGraph, Prefect or Airflow.

---

## 5. Gate 0 (acceptance criteria)

- From a fresh Finapp clone, run the commands below. Set `TRADING_DATE` to a recent trading date in `YYYY-MM-DD` format for the configured market. The dry run must complete and print a stage-by-stage summary.

  ```sh
  cd trading
  pip install -e .
  pytest
  python scripts/init_db.py
  python scripts/run_daily.py --date "$TRADING_DATE" --dry-run
  ```

- Re-running the same command creates no duplicate rows.
- No secrets in the repo; `.env.example` documents every variable.
- README explains the architecture, the data flow between components, and how to add a new Strategy or Broker.

---

## 6. Working style

1. **Plan first:** show the file tree, the list of contracts and the list of tables. Wait for no approval; then implement.
2. Keep modules small and typed (type hints, docstrings on public functions).
3. Commit in logical steps: skeleton, contracts, db, interfaces, pipeline, tests.
4. When done, summarize: what was built, how to run it, test results, known limitations, and what Phase 1 (real market data plus loading the existing model, including walk-forward out-of-sample forecasts) will need.

This is a learning and portfolio project, not financial advice.
