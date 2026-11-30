"""Check source-to-output links and the complete yearly theme data."""
from __future__ import annotations

import json
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
themes = json.loads((root / "storymap/themes.json").read_text(encoding="utf-8"))
photos = json.loads((root / "storymap/photos.json").read_text(encoding="utf-8"))
news = (root / "NEWS.md").read_text(encoding="utf-8")
book = (root / "book/themes.md").read_text(encoding="utf-8")
notebook = json.loads((root / "lite/files/World_AIDS_Day_Themes.ipynb").read_text(encoding="utf-8"))
html = (root / "storymap/index.html").read_text(encoding="utf-8")
js = (root / "storymap/story.js").read_text(encoding="utf-8")

assert [row["year"] for row in themes] == list(range(1988, 2027))
assert all(f"| [{row['year']}]" in book for row in themes)
assert notebook["nbformat"] == 4
assert json.loads((root / "lite/files/themes.json").read_text(encoding="utf-8")) == themes
assert len(photos) == len({photo["year"] for photo in photos}), "A year has multiple catalog images"
assert len(photos) >= 20, "The dated image catalog lost its cross-year coverage"
assert len(photos) == len({photo["url"] for photo in photos}), "An image is reused across years"
assert all(photo["year"] in {theme["year"] for theme in themes} for photo in photos)
assert all(str(photo["year"]) in photo["date"] for photo in photos)
assert all(photo["source"].startswith("https://commons.wikimedia.org/wiki/File:") for photo in photos)
assert all(photo["url"].startswith(("https://thumb.wikimedia.org/", "https://upload.wikimedia.org/")) for photo in photos)
assert all(photo["creator"] and photo["license"] and photo["licenseUrl"] and photo["caption"] for photo in photos)
assert all(photo.get("coordinates") is None or (len(photo["coordinates"]) == 2 and -90 <= photo["coordinates"][0] <= 90 and -180 <= photo["coordinates"][1] <= 180) for photo in photos)
assert (root / "book/news.md").read_text(encoding="utf-8").startswith("# World AIDS Day in the news")
news_years = [int(year) for year in re.findall(r"^## (\d{4})$", news, flags=re.MULTILINE)]
assert news_years and news_years == sorted(news_years, reverse=True), "NEWS.md years must descend"
assert news.count("](https://") >= 10, "NEWS.md needs a substantive set of publisher links"
missing_ids = sorted(set(re.findall(r'\$\("([^"]+)"\)', js)) - set(re.findall(r'id="([^"]+)"', html)))
assert not missing_ids, f"StoryMap JavaScript references missing HTML IDs: {missing_ids}"
for path in ("index.html", "storymap/index.html", "book/_config.yml", "book/_toc.yml", "README.md", "REFERENCES.md", "NEWS.md"):
    assert (root / path).is_file(), path
print(f"Validated 39 themes, {len(photos)} distinct dated images, news page, and StoryMap element links")
