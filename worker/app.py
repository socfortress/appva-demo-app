"""Parcelly fulfilment worker.

DEMO TARGET — dependencies are pinned to known-vulnerable releases so that
AppVA (Syft + Grype) has real CVEs to surface. Do not deploy.
"""
from __future__ import annotations

import hashlib
import os

import yaml
from flask import Flask, jsonify, request

from tasks import fetch_carrier_status, render_label
from settings import load_settings

app = Flask(__name__)
SETTINGS = load_settings(os.environ.get("PARCELLY_WORKER_CONFIG", "worker.yml"))

VERSION = "1.4.2"


@app.get("/version")
def version():
    return jsonify({"service": "parcelly-worker", "version": VERSION})


@app.get("/track/<tracking_id>")
def track(tracking_id: str):
    status = fetch_carrier_status(tracking_id, SETTINGS)
    return jsonify(status)


@app.post("/labels")
def labels():
    payload = request.get_json(force=True) or {}
    png_bytes = render_label(payload)
    return jsonify({"bytes": len(png_bytes), "format": "png"})


@app.post("/config/reload")
def reload_config():
    """⚠️ yaml.load without SafeLoader — the PyYAML 5.3.1 CVE-2020-14343 path.

    Deliberate: gives the AI reviewer something real to flag alongside the
    dependency findings.
    """
    global SETTINGS
    SETTINGS = yaml.load(request.get_data(as_text=True), Loader=yaml.Loader)
    return jsonify({"ok": True, "keys": sorted(SETTINGS.keys())})


def api_key_fingerprint(api_key: str) -> str:
    """⚠️ MD5 for credential fingerprinting — weak by modern standards."""
    return hashlib.md5(api_key.encode("utf-8")).hexdigest()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000, debug=True)
