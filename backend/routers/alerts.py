from fastapi import APIRouter, Depends, HTTPException

from models.schemas import AlertItem
from routers.auth import verify_token
from routers.universe import build_universe

router = APIRouter(prefix="/api/v1/alerts", tags=["alerts"])

# In-memory stores - replace with a DB in production.
_known: dict[str, AlertItem] = {}   # every alert raised this process, keyed by id
_dismissed: set[str] = set()
_SEV_RANK = {"HIGH": 0, "MEDIUM": 1, "ELEVATED": 2, "NORMAL": 3}


def _current_alerts() -> list[AlertItem]:
    """Alerts are derived from the live severity engine, so they can never disagree with /tickers.

    id = '<TICKER>-<SEVERITY>': a ticker escalating to a new severity raises a fresh alert,
    and dismissing one does not suppress the other.
    """
    snap = build_universe()
    active: list[AlertItem] = []
    for t in snap.tickers:
        if t.severity == "NORMAL":
            continue
        aid = f"{t.ticker}-{t.severity}"
        existing = _known.get(aid)
        alert = AlertItem(
            id=aid,
            ticker=t.ticker,
            severity=t.severity,
            reason=t.reason,
            created_at=existing.created_at if existing else snap.as_of,
        )
        _known[aid] = alert
        active.append(alert)
    active.sort(key=lambda a: (_SEV_RANK[a.severity], a.ticker))
    return active


@router.get("", response_model=list[AlertItem])
def list_alerts(_: str = Depends(verify_token)):
    return [a for a in _current_alerts() if a.id not in _dismissed]


@router.get("/history", response_model=list[dict])
def alert_history(_: str = Depends(verify_token)):
    current_ids = {a.id for a in _current_alerts()}
    rows = []
    for a in sorted(_known.values(), key=lambda a: a.created_at, reverse=True):
        resolved = a.id in _dismissed or a.id not in current_ids
        rows.append({
            "id": a.id,
            "ticker": a.ticker,
            "severity": a.severity,
            "reason": a.reason if len(a.reason) <= 60 else a.reason[:60] + "...",
            "created_at": a.created_at,
            "status": "Resolved" if resolved else "Active",
        })
    return rows


@router.post("/{alert_id}/dismiss")
def dismiss_alert(alert_id: str, _: str = Depends(verify_token)):
    _current_alerts()
    if alert_id not in _known:
        raise HTTPException(status_code=404, detail="Alert not found")
    _dismissed.add(alert_id)
    return {"success": True}
