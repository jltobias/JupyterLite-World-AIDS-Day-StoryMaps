"""Extract chart-ready UNAIDS estimates and World Bank map coordinates.

Usage: python scripts/build_statistics_data.py PATH_TO_UNAIDS_XLSX PATH_TO_WORLD_BANK_COUNTRY_JSON
The two inputs are public downloads documented in storymap/STATISTICS_SOURCES.md.
The regional percentages are transcribed from Figure 1.1 of the 2026 UNAIDS
Global AIDS Update, as documented there. Requires openpyxl. The generated JSON
is committed so the site has no data API dependency.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

from openpyxl import load_workbook


def estimate(value: object) -> int:
    """Convert UNAIDS rounded count strings such as '1.2 m' or '570 000'."""
    if isinstance(value, (int, float)):
        return round(value)
    if not isinstance(value, str):
        raise ValueError(f"Missing or invalid UNAIDS count: {value!r}")
    clean = value.strip().replace(" ", "").lower()
    if clean.endswith("m"):
        return round(float(clean[:-1]) * 1_000_000)
    return round(float(clean))


def prevalence(value: object) -> float | str | None:
    if isinstance(value, (int, float)):
        return float(value)
    if isinstance(value, str) and value.strip() == "<0.1":
        return "<0.1"
    return None


if len(sys.argv) != 3:
    raise SystemExit(__doc__)
workbook = load_workbook(sys.argv[1], read_only=True, data_only=True)
sheet = workbook["HIV2026Estimates_ByYear"]
metadata = json.loads(Path(sys.argv[2]).read_text(encoding="utf-8"))
country_meta = {
    record["id"]: record
    for record in metadata[1]
    if record.get("latitude") and record.get("longitude")
}

global_series = []
countries: dict[str, dict] = {}
map_years = (1990, 2000, 2010, 2025)
for row in list(sheet.values)[6:]:
    year, code, name = row[:3]
    if not isinstance(year, int) or not isinstance(code, str):
        continue
    if name == "Global":
        global_series.append({
            "year": year,
            "newInfections": [estimate(value) for value in row[48:51]],
            "aidsDeaths": [estimate(value) for value in row[12:15]],
            "livingWithHiv": [estimate(value) for value in row[30:33]],
        })
    elif year in map_years and code in country_meta:
        raw = prevalence(row[3])
        if raw is None:
            continue
        meta = country_meta[code]
        country = countries.setdefault(code, {
            "code": code,
            "name": name,
            "lat": float(meta["latitude"]),
            "lon": float(meta["longitude"]),
            "adultPrevalence": {},
        })
        country["adultPrevalence"][str(year)] = raw

global_series.sort(key=lambda row: row["year"])
if [row["year"] for row in global_series] != list(range(1990, 2026)):
    raise ValueError("Expected a complete global series from 1990 to 2025")
result = {
    "source": "UNAIDS 2026 HIV estimates with uncertainty bounds, 1990–2025",
    "sourceUrl": "https://www.unaids.org/en/resources/documents/2026/HIV_estimates_with_uncertainty_bounds_1990-present",
    "sourceFile": "https://www.unaids.org/sites/default/files/2026-07/HIV_estimates_from_1990-to-present_1.xlsx",
    "coordinatesSource": "https://api.worldbank.org/v2/country?format=json&per_page=400",
    "reportUrl": "https://www.unaids.org/en/resources/documents/2026/2026-WAD-report",
    "regionalNewInfectionChange": [
        {"region": "Asia and the Pacific", "percent": -21},
        {"region": "Caribbean", "percent": -30},
        {"region": "Eastern and southern Africa", "percent": -62},
        {"region": "Eastern Europe and central Asia", "percent": 17},
        {"region": "Latin America", "percent": 25},
        {"region": "Middle East and North Africa", "percent": 78},
        {"region": "Western and central Africa", "percent": -46},
        {"region": "Western and central Europe and North America", "percent": -10},
    ],
    "global": global_series,
    "mapYears": list(map_years),
    "countries": sorted(countries.values(), key=lambda row: row["name"]),
}
target = Path(__file__).resolve().parents[1] / "storymap/statistics-data.json"
target.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"Built {len(global_series)} global years and {len(countries)} countries")
