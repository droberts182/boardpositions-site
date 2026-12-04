#!/usr/bin/env python3
"""Builds the BoardPositions.com static site from src/*.html.

Each source file begins with a JSON metadata comment:
    <!--{"title": "...", "description": "...", "nav": "businesses", "scripts": ["builder.js"]}-->
followed by the page's <main> body content.

Run: python3 build.py
"""
import datetime
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).parent
SRC = ROOT / "src"
ASSET_VERSION = "1"
SITE_URL = "https://boardpositions.com"

NAV = [
    ("features", "features.html", "Features"),
    ("businesses", "businesses.html", "Small businesses"),
    ("startups", "startups.html", "Startups"),
    ("advisors", "advisors.html", "Advisors"),
    ("seats", "seats.html", "Open seats"),
    ("pricing", "pricing.html", "Pricing"),
    ("resources", "resources.html", "Resources"),
]

LOGO = (
    '<svg class="bp-mark" width="30" height="36" viewBox="0 0 104 124" aria-hidden="true">'
    '<defs><radialGradient id="bp-silver" cx="35%" cy="30%" r="75%">'
    '<stop offset="0" stop-color="#F7F8FA"/><stop offset=".55" stop-color="#C9CED4"/>'
    '<stop offset="1" stop-color="#959CA4"/></radialGradient>'
    '<mask id="bp-cut" maskUnits="userSpaceOnUse" x="0" y="0" width="104" height="124">'
    '<rect width="104" height="124" fill="#fff"/>'
    '<rect x="18" y="24" width="56" height="74" rx="9" fill="#000"/></mask></defs>'
    '<g mask="url(#bp-cut)">'
    '<path class="bp-top" fill="#0F2A5C" d="M12 8H66A30 25 0 0 1 66 58H0V20A12 12 0 0 1 12 8Z"/>'
    '<path class="bp-bot" fill="#13808F" d="M0 64H70A30 25 0 0 1 70 114H12A12 12 0 0 1 0 102Z"/>'
    '</g>'
    '<rect class="bp-stem" x="43.5" y="12" width="5" height="16" rx="2.5" fill="#0F2A5C"/>'
    '<rect class="bp-stem" x="44" y="94" width="4" height="18" rx="2" fill="#A3A9B0"/>'
    '<g class="bp-nodes" stroke="#fff" stroke-width="3">'
    '<circle class="bp-node" style="--i:0" cx="46" cy="9" r="7" fill="#0F2A5C"/>'
    '<circle class="bp-node" style="--i:1" cx="68" cy="31" r="7.5" fill="url(#bp-silver)"/>'
    '<circle class="bp-node" style="--i:2" cx="68" cy="91" r="7.5" fill="url(#bp-silver)"/>'
    '<circle class="bp-node" style="--i:3" cx="46" cy="115" r="7" fill="url(#bp-silver)"/>'
    '<circle class="bp-node" style="--i:4" cx="24" cy="91" r="7.5" fill="url(#bp-silver)"/>'
    '<circle class="bp-node" style="--i:5" cx="24" cy="31" r="7.5" fill="url(#bp-silver)"/>'
    '</g></svg>'
)

WORDMARK = (
    '<span class="wm"><span class="wm-a">Board</span>'
    '<span class="wm-b">Positions</span><span class="dom">.com</span></span>'
)

HEAD = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{description}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{description}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#0F2A5C">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600&family=Public+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="assets/site.css?v={v}">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
"""

HEADER = """<header class="site">
  <div class="wrap nav">
    <a class="brand" href="index.html" aria-label="BoardPositions.com home">{logo}{wordmark}</a>
    <ul class="nav-links" id="nav-links">{links}<li class="nav-menu-cta"><a class="btn" href="businesses.html#build">Build my board</a><a class="btn ghost" href="startups.html#post">Post a startup seat</a><a class="btn ghost" href="advisors.html#apply">Apply to advise</a></li></ul>
    <div class="nav-cta">
      <a class="btn small" href="businesses.html#build">Build your board</a>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav-links" aria-label="Open menu"><span class="mb-lines" aria-hidden="true"><i></i><i></i><i></i></span><span class="mb-text">Menu</span></button>
    </div>
  </div>
</header>
"""

FOOTER = """<footer class="site">
  <div class="wrap">
    <div class="foot">
      <div>
        <a class="brand" href="index.html">{logo}{wordmark}</a>
        <p class="foot-tag">Advisory boards for growing small businesses and startups. Starting in Atlanta.</p>
      </div>
      <div><h4>For companies</h4><ul>
        <li><a href="businesses.html">Small businesses</a></li>
        <li><a href="startups.html">Startups</a></li>
        <li><a href="businesses.html#decision-room">Decision room</a></li>
        <li><a href="pricing.html">Pricing</a></li>
      </ul></div>
      <div><h4>For advisors</h4><ul>
        <li><a href="advisors.html">Become an advisor</a></li>
        <li><a href="seats.html">Open seats</a></li>
        <li><a href="advisors.html#course">First-time advisor guide</a></li>
      </ul></div>
      <div><h4>Company</h4><ul>
        <li><a href="features.html">All features</a></li>
        <li><a href="partners.html">Partners</a></li>
        <li><a href="resources.html">Resources</a></li>
        <li><a href="index.html#trust">Our promises</a></li>
      </ul></div>
    </div>
    <div class="foot-bottom">
      <span>&copy; <span id="year">2026</span> BoardPositions.com</span>
      <span>Advisory boards give advice. They are not boards of directors and carry no fiduciary duty.</span>
    </div>
  </div>
</footer>
"""

TAIL = """<div class="m-cta" aria-hidden="true"><a class="btn" href="businesses.html#build" tabindex="-1">Build my board</a><a class="btn ghost" href="advisors.html#apply" tabindex="-1">Advise</a></div>
<script src="assets/site.js?v={v}" defer></script>
{scripts}</body>
</html>
"""


def build_page(src: pathlib.Path) -> str:
    text = src.read_text(encoding="utf-8")
    m = re.match(r"\s*<!--(\{.*?\})-->\s*", text, re.S)
    if not m:
        raise SystemExit(f"{src.name}: missing JSON metadata comment")
    meta = json.loads(m.group(1))
    body = text[m.end():]
    nav = meta.get("nav")
    current = ' aria-current="page"'
    links = "".join(
        f'<li><a href="{href}"{current if key == nav else ""}>{label}</a></li>'
        for key, href, label in NAV
    )
    scripts = "".join(
        f'<script src="assets/{s}?v={ASSET_VERSION}" defer></script>\n'
        for s in meta.get("scripts", [])
    )
    return (
        HEAD.format(title=meta["title"], description=meta["description"], v=ASSET_VERSION)
        + HEADER.format(logo=LOGO, wordmark=WORDMARK, links=links)
        + f'<main id="main">\n{body.strip()}\n</main>\n'
        + FOOTER.format(logo=LOGO, wordmark=WORDMARK)
        + TAIL.format(v=ASSET_VERSION, scripts=scripts)
    )


def build_sitemap(pages: list[str]) -> str:
    today = datetime.date.today().isoformat()
    urls = []
    for name in sorted(pages):
        if name == "404.html":
            continue
        loc = f"{SITE_URL}/" if name == "index.html" else f"{SITE_URL}/{name}"
        prio = "1.0" if name == "index.html" else "0.8"
        urls.append(
            f"  <url>\n    <loc>{loc}</loc>\n    <lastmod>{today}</lastmod>\n    <priority>{prio}</priority>\n  </url>"
        )
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(urls)
        + "\n</urlset>\n"
    )


def main() -> None:
    built = []
    for src in sorted(SRC.glob("*.html")):
        out = ROOT / src.name
        out.write_text(build_page(src), encoding="utf-8")
        built.append(src.name)
    (ROOT / "sitemap.xml").write_text(build_sitemap(built), encoding="utf-8")
    print(f"Built {len(built)} pages + sitemap.xml")


if __name__ == "__main__":
    main()
