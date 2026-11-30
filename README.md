# World AIDS Day StoryMaps

![World AIDS Day StoryMaps splash screen: a red ribbon, illustrative world map, and the years 1988–2026](assets/world-aids-day-splash.svg)

**[Open the World AIDS Day StoryMap →](https://jltobias.github.io/JupyterLite-World-AIDS-Day-StoryMaps/storymap/)** · **[Start at 1988](https://jltobias.github.io/JupyterLite-World-AIDS-Day-StoryMaps/storymap/#1988)** · **[Explore the announced 2026 theme](https://jltobias.github.io/JupyterLite-World-AIDS-Day-StoryMaps/storymap/#2026)**

World AIDS Day has been observed every **December 1 since 1988**. This project traces the full sequence of **39 annual themes through 2026**, pairs documented milestones with places, and offers a Jupyter Book and an in-browser JupyterLite workspace. The [CDC overview](https://www.cdc.gov/world-aids-day/index.html) introduces the observance; the [UNAIDS theme archive](https://www.unaids.org/en/World_AIDS_Day) supplies the year-by-year wording. As of November 30, 2026, the 2026 theme had been announced, but that year's December 1 observance had not occurred.

The tour pairs the source-linked, place-based approach of [PEPFAR StoryMaps](https://github.com/jltobias/JupyterLite-PEPFAR-Storymaps) with a full-width timeline inspired by the [Ebola StoryMap](https://jltobias.github.io/JupyterLite-Ebola-1976-2026-StoryMaps/#nzara-1976). Its pins mark historical milestones in London, New York, and Geneva. A theme is a worldwide campaign message, not a claim about one city's epidemic.

## Explore

| Experience | Link | What opens |
| --- | --- | --- |
| **World AIDS Day StoryMap** | [Interactive map and 1988–2026 chronology](https://jltobias.github.io/JupyterLite-World-AIDS-Day-StoryMaps/storymap/) | This project's annual themes, contextual Creative Commons images, sources, and milestone map. |
| **Jupyter Book** | [Read the project book](https://jltobias.github.io/JupyterLite-World-AIDS-Day-StoryMaps/book/) | Narrative, complete theme table, and source method. |
| **JupyterLite Lab** | [Open the project Lab](https://jltobias.github.io/JupyterLite-World-AIDS-Day-StoryMaps/lite/lab/) | Browser Python notebook with the same theme data. |
| **2D maps** | [StoryMap map](https://jltobias.github.io/JupyterLite-World-AIDS-Day-StoryMaps/storymap/) · [UNAIDS AIDSinfo map](https://aidsinfo.unaids.org/?chp=false) | Project milestone map and publisher-hosted HIV indicators. |
| **3D maps and globe** | [Cesium Sandcastle](https://sandcastle.cesium.com/) · [JupyterGIS browser demo](https://jupytergis.readthedocs.io/en/latest/lite/lab/index.html) | Upstream geospatial demos, not World AIDS Day data or project scenes. |
| **Videos** | [UNAIDS video collection](https://www.unaids.org/en/resources/multimediacentre/videos) | Publisher-hosted HIV response videos. |
| **Audios** | [WHO/TDR: *Beyond the red ribbon* podcast](https://tdr.who.int/global-health-matters-podcast/beyond-the-red-ribbon-the-new-realities-of-aids) | Publisher-hosted audio and transcripts. |
| **Historical archive** | [WHO World AIDS Day campaigns](https://www.who.int/campaigns/world-aids-day/) · [HIV.gov timeline](https://www.hiv.gov/hiv-basics/overview/history/hiv-and-aids-timeline/) | Wider history and campaign context. |
| **Research references** | [REFERENCES.md](REFERENCES.md) · [StoryMap credits](storymap/SOURCES.md) | Key publications, data sources, photo licenses, and map method. |

The repository and [GitHub Pages site](https://jltobias.github.io/JupyterLite-World-AIDS-Day-StoryMaps/) are public. The [StoryMap source](storymap/index.html), [book source](book/index.md), and [Lab notebook](lite/files/World_AIDS_Day_Themes.ipynb) are available in the repo.

## What the story covers

The tour follows UNAIDS's complete annual theme list from **“A world united against AIDS” (1988)** to **“Ending AIDS starts with access” (2026)**. Three independently sourced stops add geographic context: the 1988 London health-ministers summit, the 1991 red ribbon project in New York, and the launch of UNAIDS in Geneva in 1996. The 1997 and 2005 stops trace the World AIDS Campaign's move toward year-round outreach and independent stewardship. The map shows **no patient locations, incidence, prevalence, or HIV transmission routes**. For quantitative mapping, use the [UNAIDS AIDSinfo portal](https://aidsinfo.unaids.org/) and cite the indicator, year, definitions, and uncertainty ranges.

## Sources, data, and attributions

1. **Observance and themes:** [CDC, *World AIDS Day*](https://www.cdc.gov/world-aids-day/index.html) explains the observance and origin. [UNAIDS, *World AIDS Day*](https://www.unaids.org/en/World_AIDS_Day) supplies every 1988–2026 theme in [`storymap/themes.json`](storymap/themes.json). The two organizations sometimes use different campaign wording; this project's annual list follows UNAIDS. [UNAIDS's 2026 campaign page](https://www.unaids.org/en/2026-world-aids-day) supports the latest entry. Accessed November 30, 2026.
2. **Milestones:** [WHO report EB85/20](https://iris.who.int/bitstream/handle/10665/163481/EB85_20_eng.pdf) and [WHO's HIV history](https://www.who.int/news-room/spotlight/why-the-hiv-epidemic-is-not-over) support the 1988 origin; [Visual AIDS, *The Red Ribbon Project*](https://visualaids.org/projects/the-red-ribbon-project) documents the artists' 1991 symbol; [UNAIDS, *The First 10 Years*](https://data.unaids.org/pub/report/2008/jc1579_first_10_years_en.pdf) documents UNAIDS and the 1997/2005 campaign milestones. [UNAIDS's 2004 Programme Coordinating Board update](https://files.unaids.org/en/media/unaids/contentassets/dataimport/governance/pcb03/pcb_16_04_05-3_en.pdf) records the planned handover. The [Wikipedia overview](https://en.wikipedia.org/wiki/World_AIDS_Day) was consulted for historical context; this tour follows WHO and UNAIDS for dates. Credit for the red ribbon concept belongs to the **Visual AIDS Artists' Caucus**.
3. **Map:** The tour uses [Leaflet](https://leafletjs.com/) and tiles © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Approximate city-center coordinates orient the reader; they are not event addresses or epidemiological data. [Methods](storymap/SOURCES.md) document each pin.
4. **Creative Commons images:** [*Tom Bradley.jpg*](https://commons.wikimedia.org/wiki/File:Tom_Bradley.jpg), 1988, by **Mr Flikker**, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/); [*Red Ribbon on the HUD headquarters.jpg*](https://commons.wikimedia.org/wiki/File:Red_Ribbon_on_the_HUD_headquarters.jpg), 2006, by **dbking**, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/); [*2018.11.30 World AIDS Day…08638*](https://commons.wikimedia.org/wiki/File:2018.11.30_World_AIDS_Day,_Washington,_DC_USA_08638_(32258183348).jpg), 2018, by **Ted Eytan**, [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/); [*Aids-day.jpg*](https://commons.wikimedia.org/wiki/File:Aids-day.jpg), 2019 artwork by **mohamed mohamed mahmoud hassan**, [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Images are served from Wikimedia Commons and displayed without file edits; CSS shows the entire image in its frame. Each caption states what the image actually depicts. [Full credits](storymap/SOURCES.md).
5. **External experiences:** [UNAIDS AIDSinfo](https://aidsinfo.unaids.org/) hosts the 2D data maps. [Cesium](https://sandcastle.cesium.com/) and [JupyterGIS](https://jupytergis.readthedocs.io/en/latest/lite/lab/index.html) host the 3D/globe demos. [UNAIDS](https://www.unaids.org/en/resources/multimediacentre/videos) hosts the videos, and [WHO/TDR](https://tdr.who.int/global-health-matters-podcast/beyond-the-red-ribbon-the-new-realities-of-aids) hosts the podcast. No third-party quantitative data, video, or audio is redistributed here.

The splash screen is original SVG artwork. Its map dots carry **no data**. The red ribbon acknowledges the Visual AIDS Artists' Caucus. This independent project is not affiliated with or endorsed by CDC, UNAIDS, WHO, Wikimedia Commons, or the linked institutions.

## Build and publish

The [GitHub Pages workflow](.github/workflows/deploy.yml) builds Jupyter Book 1, JupyterLite with a Pyodide Python kernel, and the static StoryMap, then publishes them as one site. In repository **Settings → Pages**, choose **GitHub Actions** as the build and deployment source. Push to `main` or run the workflow manually. The workflow checks key outputs before deployment.

For a local StoryMap preview, run `python -m http.server 8000` in the repository and open `http://localhost:8000/storymap/`. Building the book and Lab locally requires [`requirements-site.txt`](requirements-site.txt).
