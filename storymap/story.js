/* Historical theme wording: UNAIDS World AIDS Day theme archive. */
/* One Commons file per documented year; no image is reused for another year. */
const milestones = {
  1988: {
    title: "The first World AIDS Day",
    text: "At a January 1988 summit in London, health ministers declared December 1 World AIDS Day. WHO communications officers James Bunn and Thomas Netter had proposed an annual global observance. The first observance took place on December 1, 1988.",
    place: "London, United Kingdom · city-center locator",
    coordinates: [51.5072, -0.1276], zoom: 7,
    source: "https://iris.who.int/bitstream/handle/10665/163481/EB85_20_eng.pdf"
  },
  1991: {
    title: "Artists create the red ribbon",
    text: "New York artists in the Visual AIDS Artists' Caucus created the Red Ribbon Project as a sign of compassion and solidarity. The red ribbon became an enduring symbol associated with World AIDS Day, though it was not part of the first 1988 observance.",
    place: "New York City, United States · city-center locator",
    coordinates: [40.7128, -74.0060], zoom: 8,
    source: "https://visualaids.org/projects/the-red-ribbon-project"
  },
  1996: {
    title: "UNAIDS begins its work",
    text: "The Joint United Nations Programme on HIV/AIDS became operational on January 1, 1996, with its secretariat in Geneva. Its later World AIDS Day archive is the source for the annual themes in this tour.",
    place: "Geneva, Switzerland · city-center locator",
    coordinates: [46.2044, 6.1432], zoom: 8,
    source: "https://data.unaids.org/pub/report/2008/jc1579_first_10_years_en.pdf"
  }
};
const campaignNotes = {
  1997: {
    title: "A year-round World AIDS Campaign",
    text: "UNAIDS and its cosponsors launched the World AIDS Campaign to sustain communication and advocacy beyond the annual December 1 observance.",
    source: "https://data.unaids.org/pub/report/2008/jc1579_first_10_years_en.pdf"
  },
  2005: {
    title: "Campaign responsibility transfers",
    text: "UNAIDS records that responsibility for running the World AIDS Campaign passed to an independent Amsterdam-based organization in 2005, following a decision documented in 2004.",
    source: "https://data.unaids.org/pub/report/2008/jc1579_first_10_years_en.pdf"
  },
  2026: {
    title: "Access and the need for public data",
    text: "In a December 1 analysis, Emily Bass argues that gaps in public PEPFAR program reporting make it harder to assess the effects of recent U.S.-funded HIV services. Her article concerns program-data transparency; the global epidemic estimates in this project come from UNAIDS.",
    source: "https://www.thinkglobalhealth.org/article/world-aids-day-wheres-the-data",
    label: "2026 REPORTING",
    sourceLabel: "Read Think Global Health analysis ↗"
  }
};
const eras = [
  {through: 1999, label: "The first decade · 1988–1999", summary: "The early themes call for a united response, shared responsibility, and attention to women, families, children, and young people. Read each slogan as a record of the campaign's public priorities in its own year."},
  {through: 2010, label: "Promises and access · 2000–2010", summary: "Themes shift toward stigma, women and girls, accountability, leadership, universal access, and human rights. Their wording charts a changing public agenda, while experiences differed across communities and countries."},
  {through: 2019, label: "Targets and communities · 2011–2019", summary: "The decade's themes emphasize ending AIDS, prevention, status awareness, discrimination, rights, and the work of communities. They are campaign messages, not measurements of progress."},
  {through: 2026, label: "Solidarity and equity · 2020–2026", summary: "Recent campaigns address pandemic-era solidarity, inequalities, community leadership, rights, disruption, and access. The 2026 theme emphasizes access."}
];
const $ = id => document.getElementById(id);
let themes = [], photos = [], current = 0, map = null;
const mapMarkers = [];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function safeText(id, value) { $(id).textContent = value; }
function select(index, moveFocus = false) {
  if (index < 0 || index >= themes.length) return;
  current = index;
  const item = themes[index], event = milestones[item.year], campaignNote = campaignNotes[item.year];
  const era = eras.find(group => item.year <= group.through);
  safeText("era", era.label);
  safeText("story-year", item.year);
  safeText("counter", `${index + 1} of ${themes.length}`);
  safeText("story-title", item.theme);
  safeText("timeline-current", item.year);
  safeText("timeline-theme", item.theme);
  $("year-slider").value = item.year;
  safeText("story-summary", era.summary);
  const photo = photos.find(p => item.year === p.year);
  $("story-photo").hidden = !photo;
  $("photo-empty").hidden = !!photo;
  if (photo) {
    $("photo-image").src = photo.url;
    $("photo-image").alt = photo.alt;
    safeText("photo-context", `${photo.place || "Historical campaign artifact"} · ${photo.date}`);
    safeText("photo-caption", photo.caption);
    safeText("photo-creator", photo.creator);
    $("photo-source").href = photo.source;
    $("photo-license").href = photo.licenseUrl;
    safeText("photo-license", photo.license);
  } else $("photo-image").removeAttribute("src");
  safeText("progress", `${item.year} of ${themes.at(-1).year}`);
  $("milestone").hidden = !event;
  if (event) {
    safeText("milestone-title", event.title);
    safeText("milestone-text", event.text);
    safeText("milestone-place", event.place);
    $("milestone-source").href = event.source;
  }
  $("campaign-note").hidden = !campaignNote;
  if (campaignNote) {
    safeText("campaign-note-label", campaignNote.label || "CAMPAIGN HISTORY");
    safeText("campaign-note-title", campaignNote.title);
    safeText("campaign-note-text", campaignNote.text);
    $("campaign-note-source").href = campaignNote.source;
    safeText("campaign-note-source", campaignNote.sourceLabel || "Read UNAIDS source ↗");
  }
  safeText("map-title", event ? event.place.split(" · ")[0] : photo?.place || "World view");
  safeText("map-detail", event ? "Documented historical milestone. The photo may depict a different place." : photo?.coordinates ? "Photographed local example; the annual theme is global." : photo ? "The file does not document a precise site, so no photo pin is shown." : "This year’s theme is global; no country is implied.");
  $("prev").disabled = index === 0;
  $("next").disabled = index === themes.length - 1;
  document.querySelectorAll(".year-button").forEach((button, i) => {
    button.classList.toggle("active", i === index);
    if (i === index) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
  });
  const button = document.querySelectorAll(".year-button")[index];
  button.scrollIntoView({block: "nearest", inline: "center", behavior: reducedMotion ? "instant" : "smooth"});
  $("story-scroll").scrollTop = 0;
  if (moveFocus) $("story-title").focus();
  if (map && !$("story-panel").hidden) {
    map.invalidateSize();
    mapMarkers.forEach(({pin, year, kind}) => pin.setStyle({
      radius: year === item.year ? 11 : 7,
      color: "#fff",
      weight: year === item.year ? 3 : 2,
      fillColor: year === item.year ? "#c34b60" : kind === "milestone" ? "#9d2949" : "#0a6875",
      fillOpacity: 1
    }));
    if (event) {
      if (reducedMotion) map.setView(event.coordinates, event.zoom);
      else map.flyTo(event.coordinates, event.zoom, {duration: .6});
    } else if (photo?.coordinates) {
      if (reducedMotion) map.setView(photo.coordinates, 5);
      else map.flyTo(photo.coordinates, 5, {duration: .6});
    } else if (reducedMotion) map.setView([18, 10], 2);
    else map.flyTo([18, 10], 2, {duration: .6});
  }
  if (!["#news", "#statistics"].includes(location.hash) && location.hash !== `#${item.year}`) history.replaceState(null, "", `#${item.year}`);
}
window.refreshStoryMap = () => {
  if (map && !$("story-panel").hidden && themes.length) {
    map.invalidateSize();
    select(current);
  }
};
async function start() {
  try {
    const [response, photoResponse] = await Promise.all([fetch("themes.json"), fetch("photos.json")]);
    if (!response.ok || !photoResponse.ok) throw new Error(`Theme HTTP ${response.status}; photo HTTP ${photoResponse.status}`);
    themes = await response.json();
    photos = await photoResponse.json();
    const list = $("year-list");
    for (const [index, item] of themes.entries()) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "year-button";
      button.setAttribute("aria-label", `${item.year}: ${item.theme}`);
      const year = document.createElement("strong"); year.textContent = item.year;
      const theme = document.createElement("span"); theme.textContent = item.theme;
      button.append(year, theme);
      button.addEventListener("click", () => select(index));
      list.append(button);
    }
    $("prev").addEventListener("click", () => select(current - 1));
    $("next").addEventListener("click", () => select(current + 1));
    $("year-slider").addEventListener("input", event => select(Number(event.target.value) - themes[0].year));
    window.addEventListener("hashchange", () => { const i = themes.findIndex(t => `#${t.year}` === location.hash); if (i >= 0) select(i); });
    if (typeof L !== "undefined") {
      map = L.map("map", {scrollWheelZoom: false}).setView([18, 10], 2);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {maxZoom: 12, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'}).addTo(map);
      map.on("tileerror", () => { $("map-fallback").hidden = false; });
      for (const [year, event] of Object.entries(milestones)) {
        const pin = L.circleMarker(event.coordinates, {radius: 7, color: "#fff", weight: 2, fillColor: "#0a6875", fillOpacity: 1}).addTo(map);
        pin.bindTooltip(`${year}: ${event.title}`);
        pin.on("click", () => select(themes.findIndex(item => item.year === Number(year))));
        mapMarkers.push({pin, year: Number(year), kind: "milestone"});
      }
      for (const photo of photos) {
        if (!photo.coordinates) continue;
        const pin = L.circleMarker(photo.coordinates, {radius: 7, color: "#fff", weight: 2, fillColor: "#0a6875", fillOpacity: 1}).addTo(map);
        pin.bindTooltip(`${photo.year}: ${photo.place} · photographed example`);
        pin.on("click", () => select(themes.findIndex(item => item.year === photo.year)));
        mapMarkers.push({pin, year: photo.year, kind: "photo"});
      }
    } else $("map-fallback").hidden = false;
    const requested = themes.findIndex(t => `#${t.year}` === location.hash);
    select(requested < 0 ? 0 : requested);
  } catch (error) {
    $("year-list").textContent = "The timeline could not load. Read the UNAIDS theme archive linked below.";
    safeText("story-title", "World AIDS Day themes");
    safeText("story-summary", "The source-linked chronology is available from UNAIDS.");
    $("map-fallback").hidden = false;
    console.error("StoryMap data error:", error);
  }
}
start();
