"""Regenerate the no-network JS data file from the authoritative snapshot."""
from pathlib import Path
import json
root = Path(__file__).resolve().parents[1]
data = json.loads((root / "jobs.json").read_text())
(root / "jobs.js").write_text("/* Generated from jobs.json. Official listings checked " + data["checkedAt"] + ". */\nwindow.EPLANE = " + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n")
