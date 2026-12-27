"""Notify IndexNow about changes to Nubo's verified canonical pages."""

import argparse
import json
import os
import re
import time
from pathlib import Path
from urllib.error import URLError
from urllib.request import HTTPRedirectHandler, Request, build_opener
from xml.etree import ElementTree

HOST = "www.nubotracker.com"
ORIGIN = f"https://{HOST}"
ENDPOINT = "https://api.indexnow.org/indexnow"
STATE = Path(".indexnow.json")


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


http = build_opener(NoRedirect)


def verification_key():
    key = os.environ.get("INDEXNOW_KEY", "")
    if not re.fullmatch(r"[a-zA-Z0-9-]{8,128}", key):
        raise ValueError("Missing or invalid INDEXNOW_KEY")
    return key


def live_baseline():
    # Only needed on first use or cache eviction. Capture BEFORE Pages deploys.
    def xml(url):
        with http.open(url, timeout=8) as response:
            return ElementTree.parse(response)

    pages = {}
    for loc in xml(ORIGIN + "/sitemap-index.xml").iterfind("{*}sitemap/{*}loc"):
        if not re.fullmatch(re.escape(ORIGIN) + r"/sitemap-[0-9]+\.xml", loc.text):
            raise ValueError("Unexpected sitemap location")
        for entry in xml(loc.text).iterfind("{*}url"):
            url = entry.findtext("{*}loc")
            if not url.startswith(ORIGIN + "/"):
                raise ValueError("Unexpected sitemap host")
            pages[url[len(ORIGIN):]] = [entry.findtext("{*}lastmod")[:10], None]
    if "/" not in pages:
        raise ValueError("Incomplete live sitemap")
    return pages


def changed_urls(previous, current):
    if "/" not in previous or "/" not in current:
        raise ValueError("Missing homepage in IndexNow manifest")
    changed = previous.keys() ^ current.keys()
    for path in previous.keys() & current.keys():
        date, digest = previous[path]
        # A sitemap-only baseline has dates but no content fingerprints.
        if date != current[path][0] or (digest is not None and digest != current[path][1]):
            changed.add(path)
    if len(changed) > 10000 or any(not re.fullmatch(r"/(?:[a-zA-Z0-9_-]+/)*", p) for p in changed):
        raise ValueError("Unexpected IndexNow batch size or page path")
    return [ORIGIN + path for path in sorted(changed)]


def verify_live_key(key):
    for attempt in range(4):
        try:
            with http.open(f"{ORIGIN}/{key}.txt", timeout=8) as response:
                if response.status == 200 and response.read(256).strip() == key.encode():
                    return
        except (URLError, TimeoutError):
            pass  # Pages may still be propagating the key file.
        if attempt < 3:
            time.sleep(5)
    raise RuntimeError("Live IndexNow key verification failed")


def notify(current, state=STATE):
    previous = json.loads(state.read_text())
    urls = changed_urls(previous, current)
    key = verification_key()
    verify_live_key(key)
    print(f"Verified the live IndexNow key file. Found {len(current)} canonical pages. {len(urls)} URLs changed.")
    if urls:
        payload = json.dumps({"host": HOST, "key": key, "urlList": urls}).encode()
        request = Request(ENDPOINT, data=payload, headers={"Content-Type": "application/json; charset=utf-8"})
        with http.open(request, timeout=15) as response:
            if response.status not in (200, 202):
                raise RuntimeError(f"Unexpected IndexNow status {response.status}")
            print(f"IndexNow received {len(urls)} URLs (HTTP {response.status}).", *urls, sep="\n")
    # A failed request leaves the previous baseline intact for the next deployment.
    state.write_text(json.dumps(current))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("command", choices=("key", "baseline", "submit"))
    args = parser.parse_args()
    if args.command == "key":
        key = verification_key()
        (Path("dist") / f"{key}.txt").write_text(key, encoding="utf-8")
    elif args.command == "baseline":
        if not STATE.exists():
            STATE.write_text(json.dumps(live_baseline()))
    else:
        notify(json.loads(os.environ["INDEXNOW_MANIFEST"]))
