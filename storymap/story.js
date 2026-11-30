/* Historical theme wording: UNAIDS World AIDS Day theme archive. */
/* Commons-hosted originals. Each caption states the image's actual date and scope. */
const photos = [
  {through: 1990, url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Tom_Bradley.jpg/960px-Tom_Bradley.jpg", alt: "Mayor Tom Bradley speaking at AIDS Walk Los Angeles in 1988", caption: "AIDS Walk Los Angeles, 1988. Community response in the same year as the first World AIDS Day; this is not the London summit.", creator: "Mr Flikker", source: "https://commons.wikimedia.org/wiki/File:Tom_Bradley.jpg", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/"},
  {through: 2017, url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Red_Ribbon_on_the_HUD_headquarters.jpg/960px-Red_Ribbon_on_the_HUD_headquarters.jpg", alt: "Large red HIV awareness ribbon on the HUD headquarters in Washington, D.C.", caption: "A red ribbon displayed in Washington, D.C., in 2006. It illustrates the symbol created by Visual AIDS artists in 1991; it does not depict the creation event or this selected year's campaign.", creator: "dbking", source: "https://commons.wikimedia.org/wiki/File:Red_Ribbon_on_the_HUD_headquarters.jpg", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/"},
  {through: 2022, url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/2018.11.30_World_AIDS_Day%2C_Washington%2C_DC_USA_08638_%2832258183348%29.jpg/960px-2018.11.30_World_AIDS_Day%2C_Washington%2C_DC_USA_08638_%2832258183348%29.jpg", alt: "Dominique Jackson at a 2018 World AIDS Day event in Washington, D.C.", caption: "Dominique Jackson at a World AIDS Day event in Washington, D.C., November 30, 2018. This image is historical context and does not depict every year in this section.", creator: "Ted Eytan", source: "https://commons.wikimedia.org/wiki/File:2018.11.30_World_AIDS_Day,_Washington,_DC_USA_08638_(32258183348).jpg", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/"},
  {through: 2026, url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Aids-day.jpg/960px-Aids-day.jpg", alt: "Illustrative World AIDS Day artwork showing hands and a ribbon", caption: "World AIDS Day stock artwork created in 2019. It is an illustration, not a photograph of the selected year's observance.", creator: "mohamed mohamed mahmoud hassan", source: "https://commons.wikimedia.org/wiki/File:Aids-day.jpg", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/"}
];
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
  }
};
const eras = [
  {through: 1999, label: "The first decade · 1988–1999", summary: "The early themes call for a united response, shared responsibility, and attention to women, families, children, and young people. Read each slogan as a record of the campaign's public priorities in its own year."},
  {through: 2010, label: "Promises and access · 2000–2010", summary: "Themes shift toward stigma, women and girls, accountability, leadership, universal access, and human rights. Their wording charts a changing public agenda, while experiences differed across communities and countries."},
  {through: 2019, label: "Targets and communities · 2011–2019", summary: "The decade's themes emphasize ending AIDS, prevention, status awareness, discrimination, rights, and the work of communities. They are campaign messages, not measurements of progress."},
  {through: 2026, label: "Solidarity and equity · 2020–2026", summary: "Recent campaigns address pandemic-era solidarity, inequalities, community leadership, rights, disruption, and access. The 2026 theme was published before the December 1 observance."}
];
const $ = id => document.getElementById(id);
let themes = [], current = 0, map = null;
const mapMarkers = new Map();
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
  const photo = photos.find(p => item.year <= p.through);
  $("photo-image").src = photo.url;
  $("photo-image").alt = photo.alt;
  safeText("photo-caption", photo.caption);
  safeText("photo-creator", photo.creator);
  $("photo-source").href = photo.source;
  $("photo-license").href = photo.licenseUrl;
  safeText("photo-license", photo.license);
  safeText("progress", `${item.year} of ${themes.at(-1).year}`);
  $("upcoming").hidden = item.year !== 2026;
  $("milestone").hidden = !event;
  if (event) {
    safeText("milestone-title", event.title);
    safeText("milestone-text", event.text);
    safeText("milestone-place", event.place);
    $("milestone-source").href = event.source;
  }
  $("campaign-note").hidden = !campaignNote;
  if (campaignNote) {
    safeText("campaign-note-title", campaignNote.title);
    safeText("campaign-note-text", campaignNote.text);
    $("campaign-note-source").href = campaignNote.source;
  }
  safeText("map-title", event ? event.place.split(" · ")[0] : "World view");
  safeText("map-detail", event ? "A city-center marker for a documented historical milestone." : "This year’s theme is global; no country is implied.");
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
  if (map) {
    mapMarkers.forEach((pin, year) => pin.setStyle({
      radius: year === item.year ? 11 : 7,
      color: "#fff",
      weight: year === item.year ? 3 : 2,
      fillColor: year === item.year ? "#c34b60" : "#0a6875",
      fillOpacity: 1
    }));
    if (event) {
      if (reducedMotion) map.setView(event.coordinates, event.zoom);
      else map.flyTo(event.coordinates, event.zoom, {duration: .6});
    } else if (reducedMotion) map.setView([18, 10], 2);
    else map.flyTo([18, 10], 2, {duration: .6});
  }
  if (location.hash !== `#${item.year}`) history.replaceState(null, "", `#${item.year}`);
}
async function start() {
  try {
    const response = await fetch("themes.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    themes = await response.json();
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
        mapMarkers.set(Number(year), pin);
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
