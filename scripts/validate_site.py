"""Check source-to-output links and the complete yearly theme data."""
from __future__ import annotations

import json
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
themes = json.loads((root / "storymap/themes.json").read_text(encoding="utf-8"))
book = (root / "book/themes.md").read_text(encoding="utf-8")
notebook = json.loads((root / "lite/files/World_AIDS_Day_Themes.ipynb").read_text(encoding="utf-8"))
html = (root / "storymap/index.html").read_text(encoding="utf-8")
js = (root / "storymap/story.js").read_text(encoding="utf-8")

assert [row["year"] for row in themes] == list(range(1988, 2027))
assert all(f"| [{row['year']}]" in book for row in themes)
assert notebook["nbformat"] == 4
assert json.loads((root / "lite/files/themes.json").read_text(encoding="utf-8")) == themes
missing_ids = sorted(set(re.findall(r'\$\("([^"]+)"\)', js)) - set(re.findall(r'id="([^"]+)"', html)))
assert not missing_ids, f"StoryMap JavaScript references missing HTML IDs: {missing_ids}"
for path in ("index.html", "storymap/index.html", "book/_config.yml", "book/_toc.yml", "README.md", "REFERENCES.md"):
    assert (root / path).is_file(), path
print("Validated 39 themes, generated book and notebook, and StoryMap element links")
