"""Browser smoke check for the StoryMap tabs, charts, map, and deep links.

Start `python -m http.server 8765` in the repository, then run this script.
Requires Playwright and its Chromium browser. Pass a different base URL as argv[1].
"""
from __future__ import annotations

import sys

from playwright.sync_api import sync_playwright

base = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8765/storymap/"
errors: list[str] = []
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1440, "height": 900})
    page.on("pageerror", lambda error: errors.append(error.stack or str(error)) if len(errors) < 3 else None)

    page.goto(base + "#statistics", wait_until="domcontentloaded")
    page.locator("#trend-chart polyline").wait_for()
    assert page.locator("#tab-statistics").get_attribute("aria-selected") == "true"
    assert "2025" in page.locator("#trend-summary").inner_text()
    assert "138 countries" in page.locator("#map-count").inner_text()
    assert len(page.locator(".region-row").all()) == 8
    page.locator("#map-year").select_option("2010")
    assert "countries" in page.locator("#map-count").inner_text()
    page.locator("#map-country").select_option("ZAF")
    assert page.locator("#country-name").inner_text() == "South Africa"
    assert page.locator("#country-value").inner_text().endswith("%")
    page.locator('[data-metric="aidsDeaths"]').click()
    assert "AIDS-related deaths" in page.locator("#trend-chart").get_attribute("aria-label")

    page.locator("#tab-news").click()
    page.locator('#tab-news[aria-selected="true"]').wait_for()
    page.locator(".news-card").first.wait_for()
    assert len(page.locator(".news-card").all()) >= 15
    assert page.locator(".news-card a[href*='advocate.com']").count() == 1
    assert page.locator(".news-card a[href*='nytimes.com']").count() == 1
    assert page.locator(".news-card a[href*='theatlantic.com']").count() == 1
    assert page.locator(".news-card a[href*='thinkglobalhealth.org']").count() == 1
    assert page.locator("#tab-news").get_attribute("aria-selected") == "true"
    page.locator("#tab-story").click()
    page.locator('#tab-story[aria-selected="true"]').wait_for()
    assert page.locator("#tab-story").get_attribute("aria-selected") == "true"
    page.goto(base + "#1992", wait_until="domcontentloaded")
    page.locator("#photo-image[src]").wait_for()
    assert page.locator("#story-year").inner_text() == "1992"
    assert not page.locator("#story-photo").is_hidden()
    page.goto(base + "#1991", wait_until="domcontentloaded")
    page.locator("#photo-empty:not([hidden])").wait_for()
    assert page.locator("#photo-archive-links .archive-links a").count() == 10
    assert page.locator("#photo-archive-links a[href*='theatlantic.com']").count() == 1
    assert page.locator("#photo-archive-links a[href*='rochester.edu']").count() == 1
    assert page.locator("#photo-archive-links a[href*='nytimes.com']").count() == 1
    assert page.locator("#photo-archive-links a[href*='amfar.org']").count() == 1
    assert page.locator("#photo-archive-links a[href*='2014/dec/01/world-aids-day-in-pictures']").count() == 1
    assert page.locator("#photo-archive-links a[href*='advocate.com']").count() == 1
    page.goto(base + "#2026", wait_until="domcontentloaded")
    page.locator("#campaign-note:not([hidden])").wait_for()
    assert "PEPFAR" in page.locator("#campaign-note-text").inner_text()
    assert page.locator("#campaign-note-source").get_attribute("href") == "https://www.thinkglobalhealth.org/article/world-aids-day-wheres-the-data"

    mobile = browser.new_page(viewport={"width": 390, "height": 844})
    mobile.on("pageerror", lambda error: errors.append(error.stack or str(error)) if len(errors) < 3 else None)
    mobile.goto(base + "#statistics", wait_until="domcontentloaded")
    mobile.locator("#trend-chart polyline").wait_for()
    assert mobile.locator("#tab-statistics").is_visible()
    assert mobile.locator("#stats-map").is_visible()
    browser.close()

assert not errors, f"Browser JavaScript errors: {errors}"
print("StoryMap tabs, trend chart, country map, news links, year deep link, and mobile layout passed")
