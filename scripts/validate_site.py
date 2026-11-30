"""Check source-to-output links and the complete yearly theme data."""
from __future__ import annotations

import json
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
themes = json.loads((root / "storymap/themes.json").read_text(encoding="utf-8"))
photos = json.loads((root / "storymap/photos.json").read_text(encoding="utf-8"))
news = (root / "NEWS.md").read_text(encoding="utf-8")
news_items = json.loads((root / "storymap/news.json").read_text(encoding="utf-8"))
statistics = json.loads((root / "storymap/statistics-data.json").read_text(encoding="utf-8"))
book = (root / "book/themes.md").read_text(encoding="utf-8")
notebook = json.loads((root / "lite/files/World_AIDS_Day_Themes.ipynb").read_text(encoding="utf-8"))
html = (root / "storymap/index.html").read_text(encoding="utf-8")
js = (root / "storymap/story.js").read_text(encoding="utf-8")
explore_js = (root / "storymap/explore.js").read_text(encoding="utf-8")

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
assert len(news_items) >= 15 and len(news_items) == sum(line.startswith("- **") for line in news.splitlines())
assert [item["year"] for item in news_items] == sorted((item["year"] for item in news_items), reverse=True)
assert all(item["url"] in news for item in news_items)
assert [row["year"] for row in statistics["global"]] == list(range(1990, 2026))
assert len(statistics["countries"]) >= 140
assert statistics["mapYears"] == [1990, 2000, 2010, 2025]
assert all(len(row[key]) == 3 and row[key][1] <= row[key][0] <= row[key][2] for row in statistics["global"] for key in ("newInfections", "aidsDeaths", "livingWithHiv"))
assert statistics["global"][-1]["newInfections"][0] == 1_200_000
assert statistics["global"][-1]["aidsDeaths"][0] == 570_000
assert statistics["global"][-1]["livingWithHiv"][0] == 41_000_000
assert len(statistics["regionalNewInfectionChange"]) == 8
assert {row["region"]: row["percent"] for row in statistics["regionalNewInfectionChange"]}["Middle East and North Africa"] == 78
assert all(-90 <= row["lat"] <= 90 and -180 <= row["lon"] <= 180 for row in statistics["countries"])
assert all(str(year) in {str(y) for y in statistics["mapYears"]} for row in statistics["countries"] for year in row["adultPrevalence"])
assert all(value == "<0.1" or isinstance(value, (int, float)) and value >= 0 for row in statistics["countries"] for value in row["adultPrevalence"].values())
assert all(f'id="tab-{tab}"' in html and f'id="{tab}-panel"' in html for tab in ("story", "news", "statistics"))
assert all(url in html for url in (
    "https://www.theguardian.com/global-development/gallery/2013/nov/29/world-aids-day-25-years-campaigning-in-pictures",
    "https://www.theguardian.com/society/gallery/2014/dec/01/world-aids-day-in-pictures",
    "https://www.advocate.com/hiv/2015/12/01/photos-long-history-world-aids-day",
    "https://www.nytimes.com/2018/12/01/health/aids-day-photography-1980s.html",
    "https://www.theatlantic.com/health/archive/2011/11/30-years-of-aids-6-200-iconic-posters-100-countries-1-collector/248737/",
    "https://libguides.lib.rochester.edu/hiv-aids/archival",
    "https://www.amfar.org/snapshots-of-an-epidemic-an-hiv-aids-timeline/",
    "https://circulatingnow.nlm.nih.gov/2019/11/29/visualizing-world-aids-day/",
    "https://commons.wikimedia.org/wiki/Category:World_AIDS_Day",
    "https://www.facebook.com/100063494411701/albums/470283618431448/",
))
missing_ids = sorted(set(re.findall(r'\$\("([^"]+)"\)', js + explore_js)) - set(re.findall(r'id="([^"]+)"', html)))
assert not missing_ids, f"StoryMap JavaScript references missing HTML IDs: {missing_ids}"
for path in ("index.html", "storymap/index.html", "storymap/STATISTICS_SOURCES.md", "book/_config.yml", "book/_toc.yml", "README.md", "REFERENCES.md", "NEWS.md", "PHOTO_ARCHIVES.md"):
    assert (root / path).is_file(), path
print(f"Validated 39 themes, {len(photos)} images, {len(news_items)} news links, 36 global years, {len(statistics['countries'])} mapped countries, and StoryMap tabs")
