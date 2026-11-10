# EXACT thresholds - these are the source of truth.
# Frontend must NOT re-implement this logic.
ZSCORE_ELEVATED = 1.5
ZSCORE_HIGH_VOL = 2.0


def compute_severity(garch_vol: float, q50: float, q90: float, volume_zscore: float) -> tuple[str, str]:
    """Returns (severity, reason). Evaluation order matters - first match wins.

    HIGH:     garch_vol >= q90
    MEDIUM:   garch_vol > q50 AND volume_zscore >= ZSCORE_HIGH_VOL
    ELEVATED: volume_zscore >= ZSCORE_ELEVATED (regardless of vol)
    NORMAL:   everything else
    """
    gv = round(garch_vol, 6)
    q9 = round(q90, 6)
    q5 = round(q50, 6)
    z = round(volume_zscore, 4)
    if gv >= q9:
        return 'HIGH', f'GARCH Vol ({gv:.4f}) at or above Q90 ceiling ({q9:.4f})'
    if gv > q5 and z >= ZSCORE_HIGH_VOL:
        return 'MEDIUM', f'Elevated vol + volume spike (Z={z:.2f}σ). GARCH Vol crossed Q50.'
    if z >= ZSCORE_ELEVATED:
        return 'ELEVATED', f'Unusual volume participation (Z={z:.2f}σ)'
    return 'NORMAL', 'All metrics within baseline'
