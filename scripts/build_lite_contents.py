"""Stage the canonical theme data and a small Python notebook for JupyterLite."""
from __future__ import annotations

import json
from pathlib import Path
from shutil import copyfile

ROOT = Path(__file__).resolve().parents[1]
files = ROOT / "lite/files"
files.mkdir(parents=True, exist_ok=True)
copyfile(ROOT / "storymap/themes.json", files / "themes.json")

def markdown(source: str) -> dict:
    return {"cell_type": "markdown", "metadata": {}, "source": source.splitlines(keepends=True)}

def code(source: str) -> dict:
    return {"cell_type": "code", "execution_count": None, "metadata": {}, "outputs": [], "source": source.splitlines(keepends=True)}

notebook = {
    "cells": [
        markdown("# World AIDS Day themes, 1988–2026\n\nExplore the complete [UNAIDS theme list](https://www.unaids.org/en/World_AIDS_Day). The local `themes.json` is a transcription of campaign labels, not HIV case or mortality data. Source checked November 30, 2026. The 2026 observance was upcoming on that date.\n"),
        code("import json\nfrom pathlib import Path\n\nthemes = json.loads(Path('themes.json').read_text(encoding='utf-8'))\nprint(f\"{len(themes)} themes, {themes[0]['year']}–{themes[-1]['year']}\")\nassert [row['year'] for row in themes] == list(range(1988, 2027))\n"),
        markdown("## Browse a decade\n\nChange the two years below and rerun the cell.\n"),
        code("start, end = 1988, 1999\nfor row in themes:\n    if start <= row['year'] <= end:\n        print(f\"{row['year']}: {row['theme']}\")\n"),
        markdown("## Compare recurring words\n\nThis simple count illustrates changes in campaign language. It does not measure HIV trends or campaign impact.\n"),
        code("from collections import Counter\nimport re\n\nwords = Counter(word.lower() for row in themes for word in re.findall(r\"[A-Za-z]+\", row['theme']) if len(word) > 3)\nfor word, count in words.most_common(15):\n    print(f\"{word:16} {count}\")\n"),
        markdown("For epidemic statistics and maps, use [UNAIDS AIDSinfo](https://aidsinfo.unaids.org/) and cite the indicator, place, year, release, and uncertainty range. Return to the [StoryMap](https://jltobias.github.io/JupyterLite-World-AIDS-Day-StoryMaps/storymap/).\n"),
    ],
    "metadata": {"kernelspec": {"display_name": "Python (Pyodide)", "language": "python", "name": "python"}, "language_info": {"name": "python"}},
    "nbformat": 4,
    "nbformat_minor": 4,
}
(files / "World_AIDS_Day_Themes.ipynb").write_text(json.dumps(notebook, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("Staged lite/files/themes.json and World_AIDS_Day_Themes.ipynb")
