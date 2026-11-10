from fastapi import APIRouter, Depends

from data.static import CALIBRATION, COVERAGE, DM_PER_TICKER, DM_SUMMARY, MODEL_METRICS
from models.schemas import AnalyticsResponse
from routers.auth import verify_token

router = APIRouter(prefix="/api/v1/analytics", tags=["analytics"])


@router.get("/all", response_model=AnalyticsResponse)
def get_all_analytics(_: str = Depends(verify_token)):
    """Single endpoint for all static analytics - the trends page fetches this once."""
    return {
        "model_metrics": MODEL_METRICS,
        "coverage": COVERAGE,
        "dm_summary": DM_SUMMARY,
        "dm_per_ticker": DM_PER_TICKER,
        "calibration": CALIBRATION,
    }
