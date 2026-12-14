"""Render the public GitHub repository skyline using only the standard library."""
import json
import math
import os
from datetime import datetime, timezone
from html import escape
from pathlib import Path
from textwrap import wrap
from urllib.request import Request, urlopen

OWNER = "deepgotnochill-cmd"
OUTPUT = Path(__file__).resolve().parents[1] / "campus.svg"
QUERY = """
query Campus($login:String!, $after:String) {
  user(login:$login) {
    repositories(first:100, after:$after, privacy:PUBLIC, ownerAffiliations:[OWNER],
                 orderBy:{field:NAME,direction:ASC}) {
      pageInfo { hasNextPage endCursor }
      nodes {
        name diskUsage
        defaultBranchRef { target { ... on Commit { history(first:1) { totalCount } } } }
      }
    }
  }
}
"""


def repositories():
    token = os.environ.get("GITHUB_TOKEN")
    if not token:
        raise RuntimeError("Set GITHUB_TOKEN with public repository read access.")
    cursor = None
    rows = []
    while True:
        body = {"query": QUERY, "variables": {"login": OWNER, "after": cursor}}
        request = Request("https://api.github.com/graphql", json.dumps(body).encode(),
                          {"Authorization": "Bearer " + token, "Content-Type": "application/json",
                           "User-Agent": "Deep-Engineering-Campus"})
        with urlopen(request, timeout=45) as response:
            data = json.load(response)
        if data.get("errors"):
            raise RuntimeError(str(data["errors"]))
        page = data["data"]["user"]["repositories"]
        for repo in page["nodes"]:
            ref = repo["defaultBranchRef"]
            depth = ref["target"]["history"]["totalCount"] if ref else 0
            rows.append((repo["name"], repo["diskUsage"] or 0, depth))
        info = page["pageInfo"]
        if not info["hasNextPage"]:
            return rows
        cursor = info["endCursor"]


def render(rows, timestamp, source="PUBLIC REPOSITORIES"):
    if not rows:
        raise ValueError("No repositories returned. Keeping the previous campus.")
    rows = sorted(rows, key=lambda row: row[0].casefold())
    cols = min(4, max(2, math.ceil(math.sqrt(len(rows)))))
    width = cols * 308 + 110
    height = 152 + 308 * math.ceil(len(rows) / cols)
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" width="{width}" height="{height}" role="img" aria-labelledby="title desc">',
        '<title id="title">Deep Datta Chaudhury · Engineering campus</title>',
        '<desc id="desc">Tower area follows repository size. Floors follow default branch commit history. Both scales are logarithmic.</desc>',
        '<defs><linearGradient id="glass" x2="0" y2="1"><stop stop-color="#116772"/><stop offset="1" stop-color="#003135"/></linearGradient>',
        '<pattern id="roads" width="308" height="154" patternUnits="userSpaceOnUse"><path d="M0 0L308 154M0 154L308 0" stroke="#172930" stroke-width="14"/><path d="M0 0L308 154M0 154L308 0" stroke="#345058" stroke-dasharray="7 10"/></pattern>',
        '<g id="tree"><ellipse rx="12" ry="5" fill="#081115"/><path d="M0 0V-23" stroke="#964734" stroke-width="4"/><path d="M0-40L-13-9 0-4 13-9Z" fill="#0fa4af"/><path d="M0-40V-4L13-9Z" fill="#024950"/></g></defs>',
        '<rect width="100%" height="100%" rx="18" fill="#0d1117"/>',
        f'<rect y="92" width="100%" height="{height-144}" fill="url(#roads)"/>',
        '<g font-family="monospace" fill="#AFDDE5">',
        '<text x="32" y="41" font-size="23" font-weight="bold">DEEP / ENGINEERING CAMPUS</text>',
        f'<text x="32" y="69" font-size="14">{len(rows):02} · {escape(source)}</text>',
        f'<text x="{width-32}" y="43" text-anchor="end" font-size="14">{escape(timestamp)}</text>'
    ]
    add = parts.append
    for i, (name, kb, commits) in enumerate(rows):
        line, column = divmod(i, cols)
        x = 180 + column * 308 + (line % 2) * 58
        y = 285 + line * 308
        radius = round(math.sqrt(630 + 250 * math.log2(1 + kb)), 1)
        floors = 1 + int(14 * (1 - math.exp(-math.log2(1 + commits) / 9)))
        h = floors * 10
        label = escape(name)
        add(f'<g transform="translate({x} {y})"><title>{label} · {kb:,} KB · {commits:,} commits</title>')
        add('<path d="M-135 0L0-67 135 0 0 67Z" fill="#142e33" stroke="#386069" stroke-width="2"/>')
        add('<path d="M-135 0L0 67 135 0V7L0 74-135 7Z" fill="#091d22"/>')
        add('<use href="#tree" x="-100" y="0"/><use href="#tree" x="91" y="8"/>')
        for side, fill in [(-1, "url(#glass)"), (1, "#003135")]:
            add(f'<g transform="matrix({side} -.5 0 1 0 {radius/2})">')
            add(f'<rect y="{-h}" width="{radius}" height="{h}" fill="{fill}" stroke="#42838a"/>')
            for floor in range(floors):
                for bay in range(4):
                    light = ["#024950", "#14818a", "#AFDDE5", "#0d5057"][(i + floor*7 + bay*3 + side) % 4]
                    add(f'<rect x="{bay*radius/4+2:.1f}" y="{-floor*10-8}" width="{radius/4-4:.1f}" height="5" fill="{light}"/>')
            add('</g>')
        add(f'<path transform="translate(0 {-h})" d="M{-radius} 0L0 {-radius/2} {radius} 0 0 {radius/2}Z" fill="#438c94" stroke="#AFDDE5"/>')
        add(f'<path d="M0 {-h}v-15" stroke="#AFDDE5" stroke-width="2"/>')
        add(f'<circle cy="{-h-15}" r="9" fill="#964734"/><circle cy="{-h-15}" r="4" fill="#ffb897"/>')
        lines = wrap(name, 31, break_on_hyphens=False)
        add(f'<rect x="-143" y="46" width="286" height="{33+16*len(lines)}" rx="6" fill="#0d191f" stroke="#24545b"/>')
        for j, text in enumerate(lines):
            add(f'<text text-anchor="middle" y="{64+j*16}" font-size="14" fill="#F4FBFC">{escape(text)}</text>')
        add(f'<text text-anchor="middle" y="{66+len(lines)*16}" font-size="12">{kb:,} KB · {commits:,} COMMITS</text></g>')
    add(f'<text x="30" y="{height-20}" font-size="13">FOOTPRINT / KB    ·    FLOORS / COMMITS    ·    @{OWNER}</text></g></svg>')
    return "\n".join(parts) + "\n"


if __name__ == "__main__":
    data = repositories()
    stamp = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
    OUTPUT.write_text(render(data, stamp), encoding="utf-8")
