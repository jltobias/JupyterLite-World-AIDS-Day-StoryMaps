"""Mirror the repository news index into the Jupyter Book."""
from pathlib import Path

root = Path(__file__).resolve().parents[1]
text = (root / "NEWS.md").read_text(encoding="utf-8")
repo = "https://github.com/jltobias/JupyterLite-World-AIDS-Day-StoryMaps/blob/main/"
text = text.replace("(REFERENCES.md)", f"({repo}REFERENCES.md)")
text = text.replace("(storymap/SOURCES.md)", f"({repo}storymap/SOURCES.md)")
(root / "book/news.md").write_text(text, encoding="utf-8")
print("Built book/news.md from NEWS.md")
