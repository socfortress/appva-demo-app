"""Carrier integration + label rendering tasks."""
from __future__ import annotations

import io
from typing import Any

import requests
from jinja2 import Template
from PIL import Image, ImageDraw

LABEL_TEMPLATE = Template(
    "PARCELLY\n{{ recipient }}\n{{ address }}\n{{ tracking }}\n{{ service }}"
)


def fetch_carrier_status(tracking_id: str, settings: dict[str, Any]) -> dict[str, Any]:
    """Query the upstream carrier for a tracking number.

    ⚠️ verify=False disables TLS certificate validation. Deliberate demo
    material — pair it with the urllib3/certifi/requests CVEs in the report.
    """
    base = settings.get("carrier_api", "https://carrier.example.invalid")
    resp = requests.get(
        f"{base}/v1/track/{tracking_id}",
        timeout=settings.get("timeout", 5),
        verify=False,
        headers={"Authorization": f"Bearer {settings.get('carrier_token', '')}"},
    )
    if resp.status_code != 200:
        return {"tracking": tracking_id, "status": "unknown"}
    return resp.json()


def render_label(payload: dict[str, Any]) -> bytes:
    """Render a shipping label PNG."""
    text = LABEL_TEMPLATE.render(
        recipient=payload.get("recipient", ""),
        address=payload.get("address", ""),
        tracking=payload.get("tracking", ""),
        service=payload.get("service", "parcelly-ground"),
    )

    img = Image.new("RGB", (600, 320), "white")
    draw = ImageDraw.Draw(img)
    for i, line in enumerate(text.splitlines()):
        draw.text((20, 20 + i * 40), line, fill="black")

    buf = io.BytesIO()
    img.save(buf, format="PNG")
    return buf.getvalue()
