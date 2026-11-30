"""Validate the canonical theme list and generate a readable book chapter."""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
THEMES = json.loads((ROOT / "storymap/themes.json").read_text(encoding="utf-8"))
years = [item["year"] for item in THEMES]
if years != list(range(1988, 2027)):
    raise SystemExit("Theme years must cover every year from 1988 through 2026, once each")
if any(not item["theme"].strip() for item in THEMES):
    raise SystemExit("Every year needs a theme")

lines = [
    "# Every World AIDS Day theme, 1988–2026",
    "",
    "Source: [UNAIDS World AIDS Day theme archive](https://www.unaids.org/en/World_AIDS_Day), checked November 30, 2026. The wording follows the UNAIDS English list; other agencies may use different campaign phrasing. The 2026 theme was announced before the December 1 observance.",
    "",
    "| Year | UNAIDS theme |",
    "| --- | --- |",
]
for item in THEMES:
    lines.append(f"| [{item['year']}](https://jltobias.github.io/JupyterLite-World-AIDS-Day-StoryMaps/storymap/#{item['year']}) | {item['theme'].replace('|', '&#124;')} |")
lines += ["", "Themes are campaign messages, not measures of epidemic burden or policy impact. Return to the [interactive StoryMap](https://jltobias.github.io/JupyterLite-World-AIDS-Day-StoryMaps/storymap/) or read [how the map was made](methods.md).", ""]
(ROOT / "book/themes.md").write_text("\n".join(lines), encoding="utf-8")
print(f"Generated book/themes.md with {len(THEMES)} years")
