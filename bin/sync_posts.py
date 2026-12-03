#!/usr/bin/env python3
"""Pull posts from the feeds in _data/blog_feeds.yml into _posts/ as link-out entries.

Each new post becomes a small markdown file with `redirect:` pointing at the
original, so it shows up in the blog list next to posts written on this site.
Posts that are already there (same URL or same title) are skipped, so it is
safe to run as often as you like. Review the new files, then commit them.

    python3 bin/sync_posts.py
"""

import html
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
POSTS = ROOT / "_posts"
FEEDS = ROOT / "_data" / "blog_feeds.yml"


def read_feeds():
    """Tiny reader for the list in blog_feeds.yml (name + rss per entry)."""
    feeds, cur = [], None
    for line in FEEDS.read_text().splitlines():
        line = line.split("#", 1)[0].rstrip()
        m = re.match(r"\s*-?\s*(name|rss):\s*(.+)", line)
        if not m:
            continue
        key, val = m.group(1), m.group(2).strip().strip("\"'")
        if line.lstrip().startswith("-"):
            cur = {}
            feeds.append(cur)
        if cur is not None:
            cur[key] = val
    return [f for f in feeds if "name" in f and "rss" in f]


def existing():
    urls, titles = set(), set()
    for p in POSTS.glob("*.md"):
        text = p.read_text()
        for m in re.finditer(r"^redirect:\s*(\S+)", text, re.M):
            urls.add(m.group(1).split("?")[0].rstrip("/"))
        for m in re.finditer(r'^title:\s*"?(.*?)"?\s*$', text, re.M):
            titles.add(m.group(1).strip().lower())
    return urls, titles


def slugify(s):
    s = re.sub(r"[^\w\s-]", "", s.lower())
    return re.sub(r"[\s_]+", "-", s).strip("-")[:60]


def summary(raw, limit=180):
    text = html.unescape(re.sub(r"<[^>]+>", " ", raw or ""))
    text = re.sub(r"\s+", " ", text).strip()
    if len(text) <= limit:
        return text
    cut = text[:limit].rsplit(" ", 1)[0]
    return cut.rstrip(",.;:") + "…"


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (site feed sync)"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


def main():
    urls, titles = existing()
    added = 0
    ns = {"content": "http://purl.org/rss/1.0/modules/content/"}
    for feed in read_feeds():
        try:
            root = ET.fromstring(fetch(feed["rss"]))
        except Exception as e:  # noqa: BLE001
            print(f"! could not read {feed['name']} feed: {e}", file=sys.stderr)
            continue
        for item in root.iter("item"):
            title = (item.findtext("title") or "").strip()
            link = (item.findtext("link") or "").split("?")[0].rstrip("/")
            if not title or not link or link in urls or title.lower() in titles:
                continue
            date = parsedate_to_datetime(item.findtext("pubDate")).date()
            body = item.findtext("content:encoded", namespaces=ns) or item.findtext("description")
            desc = summary(body).replace('"', "'")
            path = POSTS / f"{date}-{slugify(title)}.md"
            path.write_text(
                "---\n"
                "layout: post\n"
                f'title: "{title.replace(chr(34), chr(39))}"\n'
                f"date: {date}\n"
                f'description: "{desc}"\n'
                f"redirect: {link}\n"
                f"external_source: {feed['name']}\n"
                "---\n"
            )
            urls.add(link)
            titles.add(title.lower())
            added += 1
            print(f"+ {path.relative_to(ROOT)}")
    print(f"{added} new post(s). Edit the descriptions if you like, then commit.")


if __name__ == "__main__":
    main()
