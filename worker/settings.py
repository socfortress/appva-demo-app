"""Worker configuration loading."""
from __future__ import annotations

import os
from pathlib import Path
from typing import Any

import yaml

DEFAULTS: dict[str, Any] = {
    "carrier_api": "https://carrier.example.invalid",
    "carrier_token": os.environ.get("PARCELLY_CARRIER_TOKEN", "demo-token-not-real"),
    "timeout": 5,
    "label_dpi": 203,
}


def load_settings(path: str) -> dict[str, Any]:
    p = Path(path)
    if not p.exists():
        return dict(DEFAULTS)
    data = yaml.safe_load(p.read_text()) or {}
    merged = dict(DEFAULTS)
    merged.update(data)
    return merged
