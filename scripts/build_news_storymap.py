"""Convert the maintained NEWS.md article list to StoryMap JSON."""
from __future__ import annotations

import json
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
items = []
year = None
article = re.compile(r"^- \*\*(.+?) · (.+?):\*\* \[(.+?)\]\((https://[^)]+)\)\. (.+)$")
for line in (root / "NEWS.md").read_text(encoding="utf-8").splitlines():
    if line.startswith("## "):
        year = int(line[3:])
    elif line.startswith("- **"):
        match = article.fullmatch(line)
        if not match or year is None:
            raise ValueError(f"Unrecognized NEWS.md article: {line}")
        date, publisher, title, url, note = match.groups()
        items.append({"year": year, "date": date, "publisher": publisher, "title": title, "url": url, "note": note})

if not items or [item["year"] for item in items] != sorted((item["year"] for item in items), reverse=True):
    raise ValueError("NEWS.md articles must be listed newest year first")
(root / "storymap/news.json").write_text(json.dumps(items, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"Built StoryMap news index with {len(items)} articles")
