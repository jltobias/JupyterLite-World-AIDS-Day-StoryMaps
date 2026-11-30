/* Source-linked NEWS and STATISTICS tabs. All chart values are local, versioned extracts. */
(() => {
  const $ = id => document.getElementById(id);
  const svgNS = "http://www.w3.org/2000/svg";
  const metrics = {
    newInfections: {label: "New HIV infections", color: "#a22845"},
    aidsDeaths: {label: "AIDS-related deaths", color: "#aa5634"},
    livingWithHiv: {label: "People living with HIV", color: "#0a6875"}
  };
  let activeTab = "story", newsLoaded = false, statsData = null, statsMap = null;
  let mapLayer = null, countryMarkers = new Map(), selectedCountry = "";
  let metric = "newInfections";

  function externalLink(url, label) {
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = label;
    return link;
  }

  function showTab(name) {
    if (!["story", "news", "statistics"].includes(name)) name = "story";
    activeTab = name;
    for (const tab of ["story", "news", "statistics"]) {
      const selected = tab === name;
      $("tab-" + tab).setAttribute("aria-selected", String(selected));
      $("tab-" + tab).tabIndex = selected ? 0 : -1;
      $(tab + "-panel").hidden = !selected;
    }
    if (name === "news") loadNews();
    if (name === "statistics") loadStatistics();
    if (name === "statistics" && statsMap) setTimeout(() => statsMap.invalidateSize(), 0);
    if (name === "story") setTimeout(() => window.refreshStoryMap?.(), 0);
    window.scrollTo({top: 0, behavior: "auto"});
  }

  function followHash() {
    const key = location.hash.slice(1);
    showTab(key === "news" || key === "statistics" ? key : "story");
  }

  for (const tab of ["story", "news", "statistics"]) {
    $("tab-" + tab).addEventListener("click", () => {
      const target = tab === "story" ? "#" + $("year-slider").value : "#" + tab;
      if (location.hash === target) showTab(tab);
      else location.hash = target;
    });
  }
  $("view-tabs").addEventListener("keydown", event => {
    const order = ["story", "news", "statistics"];
    const index = order.indexOf(activeTab);
    const next = event.key === "ArrowRight" ? (index + 1) % 3 : event.key === "ArrowLeft" ? (index + 2) % 3 : event.key === "Home" ? 0 : event.key === "End" ? 2 : -1;
    if (next < 0) return;
    event.preventDefault();
    $("tab-" + order[next]).focus();
    $("tab-" + order[next]).click();
  });
  window.addEventListener("hashchange", followHash);
  followHash();

  async function loadNews() {
    if (newsLoaded) return;
    try {
      const response = await fetch("news.json");
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const items = await response.json();
      const container = $("news-list");
      container.replaceChildren();
      let group = null, cards = null, lastYear = null;
      for (const item of items) {
        if (item.year !== lastYear) {
          group = document.createElement("section");
          group.className = "news-year";
          const heading = document.createElement("h2");
          heading.textContent = item.year;
          group.append(heading);
          cards = document.createElement("div");
          cards.className = "news-cards";
          group.append(cards);
          container.append(group);
          lastYear = item.year;
        }
        const card = document.createElement("article");
        card.className = "news-card";
        const byline = document.createElement("span");
        byline.className = "eyebrow";
        byline.textContent = `${item.date} · ${item.publisher}`;
        const title = document.createElement("h3");
        title.append(externalLink(item.url, item.title + " ↗"));
        const note = document.createElement("p");
        note.textContent = item.note;
        card.append(byline, title, note);
        cards.append(card);
      }
      newsLoaded = true;
    } catch (error) {
      $("news-list").textContent = "The article list could not load. Open NEWS.md from the link above.";
      console.error("News data error:", error);
    }
  }

  async function loadStatistics() {
    if (statsData) return;
    try {
      const response = await fetch("statistics-data.json");
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      statsData = await response.json();
      makeGlobalTable();
      drawTrend();
      drawRegions();
      initStatsMap();
    } catch (error) {
      $("trend-summary").textContent = "The statistics extract could not load. Use the source portals below.";
      console.error("Statistics data error:", error);
    }
  }

  const number = value => new Intl.NumberFormat("en-US").format(value);
  const short = value => value === 0 ? "0" : value >= 1_000_000 ? `${+(value / 1_000_000).toFixed(1)}m` : `${Math.round(value / 1_000)}k`;
  const svg = (tag, attrs = {}) => {
    const node = document.createElementNS(svgNS, tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
    return node;
  };

  function makeGlobalTable() {
    const body = $("global-data-table").querySelector("tbody");
    for (const row of statsData.global) {
      const tr = document.createElement("tr");
      const values = [row.year, ...["newInfections", "aidsDeaths", "livingWithHiv"].map(key => `${number(row[key][0])} (${number(row[key][1])}–${number(row[key][2])})`)];
      for (const value of values) {
        const cell = document.createElement("td");
        cell.textContent = value;
        tr.append(cell);
      }
      body.append(tr);
    }
  }

  function drawTrend() {
    const chart = $("trend-chart");
    chart.replaceChildren();
    const rows = statsData.global;
    const width = 820, height = 330, left = 72, right = 23, top = 20, bottom = 45;
    const plotWidth = width - left - right, plotHeight = height - top - bottom;
    const maxValue = Math.max(...rows.map(row => row[metric][2]));
    const unit = 10 ** Math.ceil(Math.log10(maxValue / 5));
    const yMax = Math.ceil(maxValue * 1.05 / unit) * unit;
    const x = year => left + (year - 1990) / 35 * plotWidth;
    const y = value => top + plotHeight - value / yMax * plotHeight;
    const title = svg("title");
    title.textContent = `${metrics[metric].label}, 1990–2025. Shaded band shows UNAIDS lower and upper estimates.`;
    chart.append(title);
    for (let i = 0; i <= yMax / unit; i++) {
      const value = unit * i;
      chart.append(svg("line", {x1: left, x2: width - right, y1: y(value), y2: y(value), stroke: "#dce5e2", "stroke-width": 1}));
      const label = svg("text", {x: left - 10, y: y(value) + 4, "text-anchor": "end", fill: "#5d7276", "font-size": 11});
      label.textContent = short(value);
      chart.append(label);
    }
    for (const year of [1990, 1995, 2000, 2005, 2010, 2015, 2020, 2025]) {
      const tick = svg("text", {x: x(year), y: height - 17, "text-anchor": "middle", fill: "#5d7276", "font-size": 11});
      tick.textContent = year;
      chart.append(tick);
    }
    const upper = rows.map(row => `${x(row.year)},${y(row[metric][2])}`);
    const lower = [...rows].reverse().map(row => `${x(row.year)},${y(row[metric][1])}`);
    chart.append(svg("polygon", {points: [...upper, ...lower].join(" "), fill: metrics[metric].color, "fill-opacity": 0.15}));
    chart.append(svg("polyline", {points: rows.map(row => `${x(row.year)},${y(row[metric][0])}`).join(" "), fill: "none", stroke: metrics[metric].color, "stroke-width": 3, "stroke-linecap": "round", "stroke-linejoin": "round"}));
    for (const row of rows) {
      const circle = svg("circle", {cx: x(row.year), cy: y(row[metric][0]), r: 8, fill: "transparent", tabindex: 0, "aria-label": `${row.year}: ${number(row[metric][0])} ${metrics[metric].label.toLowerCase()}`});
      const pointTitle = svg("title");
      pointTitle.textContent = `${row.year}: ${number(row[metric][0])} (${number(row[metric][1])}–${number(row[metric][2])})`;
      circle.append(pointTitle);
      const describe = () => $("trend-summary").textContent = `${row.year}: ${number(row[metric][0])} ${metrics[metric].label.toLowerCase()} (UNAIDS range ${number(row[metric][1])}–${number(row[metric][2])}).`;
      circle.addEventListener("focus", describe);
      circle.addEventListener("mouseenter", describe);
      chart.append(circle);
    }
    const latest = rows.at(-1);
    $("trend-summary").textContent = `${latest.year}: ${number(latest[metric][0])} ${metrics[metric].label.toLowerCase()} (UNAIDS range ${number(latest[metric][1])}–${number(latest[metric][2])}).`;
    chart.setAttribute("aria-label", `${metrics[metric].label} from 1990 to 2025 with UNAIDS uncertainty range`);
  }

  document.querySelectorAll(".metric-button").forEach(button => button.addEventListener("click", () => {
    metric = button.dataset.metric;
    document.querySelectorAll(".metric-button").forEach(peer => {
      const selected = peer === button;
      peer.classList.toggle("active", selected);
      peer.setAttribute("aria-pressed", String(selected));
    });
    if (statsData) drawTrend();
  }));

  function drawRegions() {
    const container = $("region-chart");
    container.replaceChildren();
    for (const item of statsData.regionalNewInfectionChange) {
      const row = document.createElement("div");
      row.className = "region-row";
      const label = document.createElement("span");
      label.className = "region-label";
      label.textContent = item.region;
      const track = document.createElement("span");
      track.className = "region-track";
      const bar = document.createElement("span");
      bar.className = "region-bar " + (item.percent < 0 ? "decline" : "increase");
      bar.style.width = Math.abs(item.percent) / 80 * 50 + "%";
      track.append(bar);
      const value = document.createElement("span");
      value.className = "region-value";
      value.textContent = `${item.percent > 0 ? "+" : ""}${item.percent}%`;
      row.append(label, track, value);
      container.append(row);
    }
  }

  const prevalenceColor = value => value === "<0.1" ? "#a8c9c3" : value < 1 ? "#5da59b" : value < 5 ? "#efb56d" : value < 10 ? "#df785e" : "#a22845";
  const prevalenceRadius = value => value === "<0.1" ? 4 : value < 1 ? 5 : value < 5 ? 7 : value < 10 ? 9 : 11;
  const prevalenceLabel = value => value === "<0.1" ? "<0.1%" : `${value}%`;

  function selectCountry(code, pan = false) {
    const country = statsData.countries.find(item => item.code === code);
    const year = $("map-year").value;
    if (!country || !(year in country.adultPrevalence)) return;
    if (selectedCountry && countryMarkers.has(selectedCountry)) countryMarkers.get(selectedCountry).setStyle({weight: 1, color: "#fff"});
    selectedCountry = code;
    const marker = countryMarkers.get(code);
    if (marker) marker.setStyle({weight: 3, color: "#132f39"}).bringToFront();
    $("map-country").value = code;
    $("country-name").textContent = country.name;
    $("country-value").textContent = prevalenceLabel(country.adultPrevalence[year]);
    $("country-year-note").textContent = `${year} UNAIDS estimate for adults ages 15–49. This is a prevalence percentage, not a count of people or new infections.`;
    if (pan && statsMap) statsMap.panTo([country.lat, country.lon]);
  }

  function drawCountryMap() {
    if (!statsData || !statsMap) return;
    const year = $("map-year").value;
    mapLayer.clearLayers();
    countryMarkers = new Map();
    const selector = $("map-country");
    selector.replaceChildren(new Option("Choose a country", ""));
    const available = statsData.countries.filter(country => year in country.adultPrevalence);
    for (const country of available) {
      selector.add(new Option(country.name, country.code));
      const value = country.adultPrevalence[year];
      const marker = L.circleMarker([country.lat, country.lon], {radius: prevalenceRadius(value), color: "#fff", weight: 1, fillColor: prevalenceColor(value), fillOpacity: 0.88}).addTo(mapLayer);
      const tooltip = document.createElement("span");
      tooltip.textContent = `${country.name}: ${prevalenceLabel(value)}`;
      marker.bindTooltip(tooltip);
      marker.on("click", () => selectCountry(country.code));
      countryMarkers.set(country.code, marker);
    }
    $("map-count").textContent = `${available.length} countries with a published value`;
    if (selectedCountry && countryMarkers.has(selectedCountry)) selectCountry(selectedCountry);
    else {
      selectedCountry = "";
      $("country-name").textContent = "Choose a country";
      $("country-value").textContent = "—";
      $("country-year-note").textContent = "Select a marker or country name to see the published value.";
    }
  }

  function initStatsMap() {
    if (typeof L === "undefined") {
      $("stats-map").textContent = "The map library is unavailable. Use the UNAIDS data portal linked above.";
      return;
    }
    statsMap = L.map("stats-map", {scrollWheelZoom: false}).setView([12, 15], 2);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {maxZoom: 8, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'}).addTo(statsMap);
    mapLayer = L.layerGroup().addTo(statsMap);
    drawCountryMap();
    setTimeout(() => statsMap.invalidateSize(), 0);
  }

  $("map-year").addEventListener("change", drawCountryMap);
  $("map-country").addEventListener("change", event => {
    if (event.target.value) selectCountry(event.target.value, true);
  });
})();
