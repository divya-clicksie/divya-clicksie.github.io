"""Check a local Astro build, without network requests or extra Python packages."""

import argparse
import hashlib
import json
import re
import sys
from collections import Counter
from datetime import date, datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import parse_qs, unquote, urljoin, urlsplit
from xml.etree import ElementTree

ORIGIN = "https://www.nubotracker.com"
TEMPORARY_CHAT_URL = "https://chatgpt.com/?temporary-chat=true"
REDIRECTS = {
    "/blog/tracking/free-baby-tracker-no-paywalls/": "/free-baby-tracker/",
    "/support/": "/contact/",
    "/how-it-works/": "/",
    "/feed/": "/feed.xml",
    "/blog/product/iphone-home-screen-widgets/": "/blog/product/home-screen-widgets/",
}
COMPARISON_ARTICLES = {
    "/blog/tracking/free-huckleberry-alternative/": "huckleberry",
    "/blog/tracking/free-nara-baby-alternative/": "nara",
    "/blog/tracking/free-nighp-baby-tracker-alternative/": "nighp",
}
# Focused guides have their own shortlists. Only pair pages get the comparison bar.
FOCUSED_GUIDES = {
    "/blog/privacy/best-private-baby-tracker-apps/": ["/blog/privacy/nubo-privacy-architecture/"],
    "/blog/tracking/best-free-baby-tracker-apps/": [
        "/", "/app/", "/pricing/", "/resources/", "/free-baby-tracker/",
    ],
    "/blog/caregiver/best-shared-baby-tracker-apps/": ["/blog/caregiver/best-baby-tracker-for-nanny-grandparents/"],
    "/blog/sleep/best-free-baby-sleep-tracker-apps/": ["/blog/product/why-nubo-does-not-predict-your-baby/"],
    "/blog/tracking/baby-tracker-apps-with-voice-logging/": ["/blog/tracking/catch-up-baby-logging-after-the-fact/"],
}
COMPARISON_BAR_PAGES = {"/", "/app/", *COMPARISON_ARTICLES}
COMPARISON_APPS = {
    "huckleberry": "1169136078", "nara": "1444639029", "nighp": "779656557",
    "baby-connect": "326574411", "glow": "1077177456", "baby-plus": "1093774002",
    "my-baby": "1439575933",
}
STORES = {
    "ios": ("apps.apple.com", "id1667461158"),
    "android": ("play.google.com", "com.clicksie.nuboapp"),
}


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.ids = Counter()
        self.targets = set()
        self.main_links = set()
        self.citation_links = set()
        self.main_images = []
        self.main_text = []
        self.in_main = False
        self.ignore_text = False
        self.meta = {}
        self.badges = []
        self.placements = set()
        self.feature_phones = {}
        self.feature_entries = {}
        self.unprotected = []
        self.headings = 0
        self.comparisons = 0
        self.drafts = []
        self.title = ""
        self.schemas = []
        self.graph = []
        self.capture = None
        self.in_head = False
        self.mentions_imprints = False
        self.feed(html)
        self.close()

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if attrs.get("id"):
            self.ids[attrs["id"]] += 1
        if "data-placement" in attrs:
            self.placements.add(attrs["data-placement"])
        if "data-feature" in attrs and "data-phones" in attrs:
            self.feature_phones[attrs["data-feature"]] = set(attrs["data-phones"].split())
            self.feature_entries[attrs["id"]] = (attrs.get("data-plans", "").split(), attrs["data-phones"].split())
        if "data-compare-bar" in attrs:
            self.comparisons += 1
        if tag == "h1":
            self.headings += 1
        if tag == "head":
            self.in_head = True
        if tag == "main":
            self.in_main = True
        if tag in ("script", "style"):
            self.ignore_text = True
        if tag == "img" and self.in_main:
            self.main_images.append((attrs.get("src"), attrs.get("alt")))
        if tag == "title" and self.in_head:
            self.capture = tag
        if tag == "script" and attrs.get("type") == "application/ld+json":
            self.capture = tag
            self.schemas.append("")
        for key in ("href", "src", "poster"):
            if attrs.get(key):
                self.targets.add(attrs[key])
        srcset = attrs.get("srcset", "")
        if srcset and "data:" not in srcset:
            for source in srcset.split(","):
                if source.strip():
                    self.targets.add(source.split()[0])
        if tag == "meta":
            name = attrs.get("property") or attrs.get("name") or attrs.get("http-equiv")
            self.meta[name] = attrs.get("content") or ""
        if tag == "link" and attrs.get("rel") == "canonical":
            self.meta["canonical"] = attrs.get("href")
        if tag == "link" and attrs.get("rel") == "describedby":
            self.meta["describedby"] = attrs.get("href")
        if tag == "a" and attrs.get("target") == "_blank":
            if not {"noopener", "noreferrer"} <= set(attrs.get("rel", "").split()):
                self.unprotected.append(attrs.get("href"))
        if self.in_main and tag == "a" and attrs.get("href"):
            self.main_links.add(attrs["href"])
            if "citation" in attrs.get("class", "").split() and attrs["href"].startswith("https://"):
                self.citation_links.add(attrs["href"])
        if tag == "a" and attrs.get("data-store"):
            self.badges.append(attrs)
        if tag == "a" and attrs.get("data-chatgpt") and attrs.get("href"):
            self.drafts.append(attrs)

    def handle_data(self, data):
        if "Nubo Imprints" in data:
            self.mentions_imprints = True
        if self.capture == "title":
            self.title += data
        elif self.capture == "script":
            self.schemas[-1] += data
        elif self.in_main and not self.ignore_text:
            self.main_text.append(data)

    def handle_endtag(self, tag):
        if tag == "head":
            self.in_head = False
        if tag == "main":
            self.in_main = False
        if tag in ("script", "style"):
            self.ignore_text = False
        if tag == self.capture:
            self.capture = None

    def fingerprint(self):
        # Ignore build hashes, styles, analytics, and shared navigation.
        content = [self.title, self.meta["description"], self.meta["og:image"],
                   " ".join(" ".join(self.main_text).split()), sorted(self.main_links), self.main_images]
        return hashlib.sha256(json.dumps(content).encode()).hexdigest()


def check(root, imprints, indexnow_manifest=None):
    errors = []
    visibility = Path(__file__).resolve().parents[1] / "src/data/visibility.json"
    show_compare_bar = json.loads(visibility.read_text(encoding="utf-8"))["showCompareBar"]
    files = {f.relative_to(root).as_posix(): f for f in root.rglob("*") if f.is_file()}
    pages = {"/" + name.removesuffix("index.html"): Page(f.read_text(encoding="utf-8"))
             for name, f in files.items() if name.endswith(".html")}
    if not pages:
        sys.exit(f"No built HTML in {root}. Run npm run build first.")

    def expect(condition, route, message):
        if not condition:
            errors.append(f"{route}  {message}")

    for path in ["/contact/", "/faq/", "/pricing/", "/privacy-policy/", "/device/", "/compare/", "/compare/talli/",
                 "/404.html", *COMPARISON_BAR_PAGES, *REDIRECTS]:
        expect(path in pages, path, "missing page")
    seen = {}
    for page_path, page in pages.items():
        canonical = ORIGIN + REDIRECTS.get(page_path, page_path)
        expect(page.meta.get("canonical") == canonical, page_path, "incorrect canonical")
        if page_path in REDIRECTS:
            expected = "0; url=" + REDIRECTS[page_path]
            expect(page.meta.get("refresh") == expected, page_path, "incorrect redirect")
        else:
            expect(page.headings == 1, page_path, "expected one h1")
            noindex = "noindex" in page.meta.get("robots", "").lower()
            expect(noindex == (page_path == "/404.html"), page_path, "incorrect noindex setting")
            expect(page.comparisons == int(show_compare_bar and page_path in COMPARISON_BAR_PAGES), page_path,
                   "incorrect comparison bar placement")
            if page.comparisons:
                expect("static-prompt" in page.ids and TEMPORARY_CHAT_URL in page.targets,
                       page_path, "missing manual comparison")
                choices = list(COMPARISON_APPS)
                if page_path in COMPARISON_ARTICLES:
                    choices.append(COMPARISON_ARTICLES[page_path])
                expect(Counter(a["data-chatgpt"] for a in page.drafts) == Counter(choices),
                       page_path, "incorrect app choices or article comparison link")
                expect(len({a["href"] for a in page.drafts}) == len(COMPARISON_APPS),
                       page_path, "article and picker prompts differ")
            else:
                expect("compare-dialog" not in page.ids and "static-prompt" not in page.ids,
                       page_path, "unexpected comparison dialog or prompt")
                expected = [COMPARISON_ARTICLES[page_path]] if page_path in COMPARISON_ARTICLES else []
                expect([a["data-chatgpt"] for a in page.drafts] == expected,
                       page_path, "incorrect article comparison link")
            for key, value in (("title", page.title), ("description", page.meta.get("description"))):
                previous = seen.setdefault((key, value), page_path)
                expect(previous == page_path, page_path, f"same {key} as {previous}")
                expect(value and page.meta.get(f"og:{key}") == page.meta.get(f"twitter:{key}") == value,
                       page_path, f"missing or inconsistent {key}")
            expect(page.schemas, page_path, "missing JSON-LD")
            for schema in page.schemas:
                try:
                    page.graph.extend(json.loads(schema).get("@graph", []))
                except ValueError as exc:
                    errors.append(f"{page_path}  invalid JSON-LD: {exc}")
            expect(page.meta.get("og:url") == canonical, page_path, "incorrect Open Graph URL")
            expect(page.meta.get("twitter:card"), page_path, "missing twitter:card")
            for key in ("image", "image:alt"):
                value = page.meta.get(f"og:{key}")
                expect(value and page.meta.get(f"twitter:{key}") == value,
                       page_path, f"missing or inconsistent social {key}")
            page.targets.update(page.meta.get(key, "") for key in ("og:image", "twitter:image"))
        for element, count in page.ids.items():
            expect(count == 1, page_path, f"duplicate #{element}")
        for href in page.unprotected:
            errors.append(f"{page_path}  unprotected new tab {href}")
        for badge in page.badges:
            url = urlsplit(badge.get("href", ""))
            store = badge["data-store"]
            host, app_id = STORES.get(store, ("", ""))
            key = url.path.split("/")[-1] if store == "ios" else parse_qs(url.query).get("id", [""])[0]
            expect(url.scheme == "https" and url.hostname == host and key == app_id
                   and badge.get("target") == "_blank", page_path, f"incorrect {store} badge")
        allowed_chats = {TEMPORARY_CHAT_URL}
        for link in page.drafts:
            code, href = link["data-chatgpt"], link["href"]
            url = urlsplit(href)
            query = parse_qs(url.query, keep_blank_values=True)
            prompt = query.get("prompt", [""])[0]
            expect(page_path in COMPARISON_BAR_PAGES and link.get("target") == "_blank"
                   and href.startswith("https://chatgpt.com/?") and not url.fragment
                   and len(href) < 2000 and query == {"temporary-chat": ["true"], "prompt": [prompt]}
                   and "Apple ID 1667461158" in prompt
                   and f"Apple ID {COMPARISON_APPS.get(code)}" in prompt,
                   page_path, f"invalid ChatGPT draft for {code}")
            allowed_chats.add(href)
        for href in page.targets:
            url = urlsplit(urljoin(ORIGIN + page_path, href))
            if url.hostname == "chatgpt.com":
                expect(href in allowed_chats, page_path, "unexpected ChatGPT URL")
            if url.hostname != "www.nubotracker.com":
                continue
            dest = unquote(url.path)
            expect(dest in pages or dest.lstrip("/") in files, page_path, f"missing {href}")
            if url.fragment and dest in pages:
                expect(unquote(url.fragment) in pages[dest].ids, page_path, f"missing {href}")

    for source in ("/", "/pricing/", "/faq/"):
        expect(source in pages and "/free-baby-tracker/" in pages[source].main_links,
               source, "missing free app link in main content")

    # Confirm that the public pages lead to usable tools and precise switching steps.
    tools = {
        "/tools/due-date-calculator/": "/blog/gifts/best-baby-shower-gifts-for-new-parents/",
        "/tools/corrected-age-calculator/": "/blog/product/fenton-preemie-growth-charts/",
        "/tools/allergen-introduction-record/": "/blog/feeding/baby-allergen-introduction-tracker/",
        "/tools/baby-age-calculator/": "/blog/product/what-to-expect-age-specific-guidance/",
        "/tools/baby-log-totalizer/": "/guides/track-feeding-sleep-diapers-first-12-weeks/",
        "/tools/caregiver-handoff-builder/": "/blog/caregiver/grandma-baby-handoff-checklist/",
    }
    for route in [*tools, "/caregivers/", "/blog/caregiver/returning-to-work-baby-caregiver-handoff/"]:
        if route in pages:
            expect(("/images/nubo-horizontal.svg", "Nubo") in pages[route].main_images,
                   route, "missing print logo and wordmark")
    # The mandala is a downloadable image, with its signature drawn on canvas.
    mandala = "/tools/sleep-mandala/"
    if "/imprints/" in pages:
        tools[mandala] = "/imprints/"
        sleep_guide = "/blog/product/why-nubo-does-not-predict-your-baby/"
        expect(sleep_guide in pages and mandala in pages[sleep_guide].main_links, sleep_guide,
               "missing link to the sleep chart")
        for article, source in COMPARISON_ARTICLES.items():
            if source in ("huckleberry", "nara"):
                expect(article in pages and mandala in pages[article].main_links, article,
                       "missing link to Sleep Mandala maker")
                expect(mandala in pages and article in pages[mandala].main_links, mandala,
                       f"missing {source} comparison")
    else:
        expect(mandala not in pages, mandala, "unexpected Imprints tool")
    tool_apps = {}
    tool_answers = {}
    for route, article in tools.items():
        for source in ("/tools/", "/resources/", "/tools/methodology/", article):
            expect(source in pages and route in pages[source].main_links, source, f"missing link to {route}")
        if route not in pages:
            errors.append(f"{route}  missing tool")
            continue
        page = pages[route]
        expect(article in page.main_links, route, "missing link back to the related guide")
        expect("tool" in page.placements and {"ios", "android"} <= {b["data-store"] for b in page.badges},
               route, "missing tool placement or store destination")
        url = ORIGIN + route
        app = next((item for item in page.graph if item.get("@type") == "WebApplication"), {})
        web = next((item for item in page.graph if item.get("@type") == "WebPage"), {})
        visible = " ".join(" ".join(page.main_text).split())
        if route == mandala:
            image = web.get("primaryImageOfPage", {})
            expect(any(ORIGIN + src == image.get("url") and alt == image.get("caption")
                       for src, alt in page.main_images if src and alt), route,
                   "primary image must match a visible sample and its description")
            expect(page.meta.get("og:image") != pages[article].meta.get("og:image"), route,
                   "use the sleep chart preview instead of the general Imprints card")
        expect(app.get("url") == url and app.get("isAccessibleForFree") is True and
               app.get("offers", {}).get("price") == 0 and app.get("image") == page.meta.get("og:image"),
               route, "incorrect free tool schema")
        expect(web.get("mainEntity", {}).get("@id") == app.get("@id") == url + "#tool",
               route, "page must identify the canonical tool")
        citation = web.get("citation", "")
        expect(citation.startswith(ORIGIN + "/tools/methodology/#") and
               citation.removeprefix(ORIGIN) in page.main_links, route, "missing visible method link")
        tool_apps[route] = f"[{app.get('name')}]({url}) {app.get('description')}"
        expect(app.get("name", "") in visible and app.get("description", "") in visible,
               route, "tool description differs from static HTML")
        questions = web.get("hasPart", [])
        expect(questions, route, "missing tool questions")
        for question in questions:
            anchor = question.get("@id", "")
            prompt = question.get("name", "")
            answer = question.get("acceptedAnswer", {}).get("text", "")
            expect(anchor.startswith(url + "#") and urlsplit(anchor).fragment in page.ids and
                   prompt and prompt in visible and answer and answer in visible,
                   route, f"question or answer missing from static HTML for {anchor}")
            tool_answers[anchor] = f"[{prompt}]({anchor}) {answer}"
    for path, name in COMPARISON_ARTICLES.items():
        expect(path in pages and "migration" in pages[path].placements, path, "missing switching action")
        if name in ("nara", "huckleberry"):
            heading = "import-from-nara-baby" if name == "nara" else "import-from-huckleberry"
            expect("/app/" in pages and f"{path}#{heading}" in pages["/app/"].targets,
                   "/app/", f"missing direct {name} instructions")

    # The published app includes these features on both phones without preview flags.
    if "/app/" in pages:
        for feature in ("temporaryCaregiverAccess", "pumping", "nursing", "plusSharing",
                        "forecasts", "huckleberryImport", "widgets"):
            expect(pages["/app/"].feature_phones.get(feature) == set(STORES),
                   "/app/", f"expected {feature} on iPhone and Android")

    # Protect shared article URLs, including retired headings with no internal links.
    data = Path(__file__).resolve().parents[1] / "src/data/articleBookmarks.json"
    for slug, mapping in json.loads(data.read_text(encoding="utf-8")).items():
        matches = [p for p in pages if p.endswith(f"/{slug}/")]
        expect(len(matches) == 1, slug, "expected one article")
        for route in matches:
            for heading, ids in mapping.items():
                for anchor in [heading, *ids]:
                    if anchor:
                        expect(anchor in pages[route].ids, route, f"missing bookmark #{anchor}")

    canonical_pages = set(pages) - set(REDIRECTS) - {"/404.html"}
    for route in canonical_pages:
        expect(pages[route].meta.get("describedby") == "/llms.txt", route, "missing llms.txt link")
    robots = (root / "robots.txt").read_text(encoding="utf-8")
    rules = [line.split("#", 1)[0].strip() for line in robots.splitlines()]
    expect("User-agent: *" in rules and "Allow: /" in rules, "robots.txt", "missing wildcard access")
    expect(not any(re.match(r"disallow:\s*\S", rule, re.I) for rule in rules),
           "robots.txt", "unexpected crawler restriction")
    expect(f"Sitemap: {ORIGIN}/sitemap-index.xml" in rules, "robots.txt", "missing sitemap index")
    index = ElementTree.parse(root / "sitemap-index.xml")
    urls = []
    revisions = {}
    for loc in index.iterfind(".//{*}loc"):
        sitemap = ElementTree.parse(root / urlsplit(loc.text).path.lstrip("/"))
        for item in sitemap.iterfind("{*}url"):
            url = item.findtext("{*}loc")
            urls.append(url)
            try:
                modified = datetime.fromisoformat(item.findtext("{*}lastmod", "").replace("Z", "+00:00")).date()
            except ValueError:
                errors.append(f"{url}  missing or invalid lastmod")
                continue
            expect(modified <= datetime.now(timezone.utc).date(), url, "future lastmod")
            revisions[urlsplit(url).path] = modified.isoformat()
    expect(Counter(urls) == Counter(ORIGIN + p for p in canonical_pages),
           "sitemap", "expected one URL per canonical page")

    posts = {p for p in canonical_pages if p.startswith("/blog/") and p.count("/") == 4}
    linked = set()
    for route in canonical_pages:
        if route.startswith("/blog/") and route not in posts:
            continue
        for href in pages[route].main_links:
            target = urlsplit(urljoin(ORIGIN + route, href))
            if target.hostname == "www.nubotracker.com" and target.path != route:
                linked.add(target.path)
        for item in pages[route].graph:
            if item.get("dateModified") and item.get("url") == ORIGIN + route:
                expect(item["dateModified"] == revisions.get(route), route, "lastmod differs from JSON-LD")
            if item.get("@type") == "Article":
                expect(date.fromisoformat(item["datePublished"]) <= date.fromisoformat(item["dateModified"]),
                       route, "article revised before publication")
    for path in sorted(posts - linked):
        errors.append(f"{path}  no internal link outside blog listings")
    for post in posts:
        category = post.rsplit("/", 2)[0] + "/"
        expect(revisions.get("/blog/", "") >= revisions.get(category, "") >= revisions.get(post, ""),
               post, "blog or category lastmod older than article")
    feed = ElementTree.parse(root / "feed.xml")
    expect(Counter(item.text for item in feed.iterfind("channel/item/link")) == Counter(ORIGIN + p for p in posts),
           "/feed.xml", "expected one canonical link per article")
    expect((root / "favicon.ico").read_bytes().startswith(b"\x00\x00\x01\x00"), "/favicon.ico", "invalid icon")
    sellers = [line.strip() for line in (root / "app-ads.txt").read_text().splitlines()
               if line.strip() and not line.startswith("#")]
    expect(sellers == ["placeholder.example.com, placeholder, DIRECT, placeholder"],
           "/app-ads.txt", "expected no authorized sellers")

    for route in [*FOCUSED_GUIDES, "/free-baby-tracker/"]:
        if route in pages:
            page = pages[route]
            copy = " ".join(page.main_text + [page.title, page.meta["description"], json.dumps(page.graph)])
            expect("$" not in copy, route, "use plan names instead of dollar values or symbols")

    guide_summaries = {}
    for route, related in FOCUSED_GUIDES.items():
        for parent in ["/compare/", *related]:
            expect(parent in pages and route in pages[parent].main_links, parent, f"missing guide link to {route}")
    for route in [*FOCUSED_GUIDES, *COMPARISON_ARTICLES]:
        if route not in pages:
            errors.append(f"{route}  missing comparison guide")
            continue
        article = next((item for item in pages[route].graph if item.get("@type") == "Article"), {})
        visible = " ".join(" ".join(pages[route].main_text).split())
        expect(article.get("abstract") and article["abstract"] in visible, route, "guide summary differs from article")
        guide_summaries[route] = article.get("abstract", "")
        if route in COMPARISON_ARTICLES:
            continue
        if route == "/blog/tracking/best-free-baby-tracker-apps/":
            apps = article.get("mentions", [])
            names = {app.get("alternateName", app.get("name")) for app in apps if isinstance(app, dict)}
            expect(names == {"Nubo", "Huckleberry", "Miara", "Robin Baby", "Baby Tracker by NIGHP", "Pebbi"}
                   and len(apps) == len(names) and all(name in visible for name in names),
                   route, "free guide must identify each compared app once in Article mentions")
            expect(article.get("image") == pages[route].meta.get("og:image") == pages[route].meta.get("twitter:image")
                   == ORIGIN + "/images/article-social/best-free-baby-tracker-apps.jpg",
                   route, "free guide preview differs across Article and social cards")
        citations = article.get("citation", [])
        page_links = {urljoin(ORIGIN + route, href) for href in pages[route].main_links}
        expect(citations and set(citations) <= page_links, route, "guide sources must appear in the article")
        missing = pages[route].citation_links - set(citations)
        expect(not missing, route, f"missing Article citations: {sorted(missing)}")

    art = "/imprints/" in pages
    summary_features = {}
    feature_entries = pages["/app/"].feature_entries
    for name in ("llms.txt", "llms-full.txt"):
        text = (root / name).read_text(encoding="utf-8")
        expect(("Nubo Imprints" in text) == art, name, "availability differs from the site")
        directory = text.partition("\n## Nubo feature directory\n")[2].split("\n## ", 1)[0]
        rows = re.findall(rf"^- \[(.+?)\]\({re.escape(ORIGIN)}/app/#([^\s)]+)\) (.+)$", directory, re.M)
        expect(Counter(anchor for _, anchor, _ in rows) == Counter(feature_entries.keys()),
               name, "feature entries differ from the app directory")
        descriptions = {}
        for title, anchor, detail in rows:
            # Full entries can end with multiple related guide links.
            detail = re.sub(r"(?: \[[^\]]+\]\(https://[^)]+\))+$", "", detail)
            descriptions[anchor] = f"{title} {detail}"
            plans, phones = feature_entries.get(anchor, ([], []))
            phone_names = " and ".join({"ios": "iPhone", "android": "Android"}[phone] for phone in phones)
            if plans:
                availability = phone_names + (" only" if len(phones) == 1 else "")
                expect(detail.startswith(f"({availability}). "), name, f"incorrect phones for #{anchor}")
                for plan in plans:
                    label = "Sold separately" if plan == "Remote" else plan
                    expect(f"{label}. " in detail, name, f"missing {label} for #{anchor}")
            else:
                expect(detail.startswith(f"(Planned for {phone_names}). "), name, f"incorrect planned status for #{anchor}")
        if name == "llms.txt":
            summary_features = descriptions
        else:
            expect(descriptions == summary_features, name, "feature details differ from llms.txt")
        for route, entry in tool_apps.items():
            expect(entry in text, name, f"missing canonical tool description for {route}")
        if name == "llms-full.txt":
            for anchor, entry in tool_answers.items():
                expect(entry in text, name, f"missing matching answer for {anchor}")
        links = set(re.findall(r"\]\(([^)]+)\)", text))
        comparison_section = text.partition("\n## Comparing and switching baby tracker apps\n")[2].split("\n## ", 1)[0]
        for route, summary in guide_summaries.items():
            target = f"]({ORIGIN}{route})"
            expect(target + " " + summary in comparison_section and text.count(target) == 1,
                   name, f"check comparison link and summary for {route}")
        other = "llms-full.txt" if name == "llms.txt" else "llms.txt"
        for target in (other, "sitemap-index.xml"):
            expect(f"{ORIGIN}/{target}" in links, name, f"missing {target}")
        for href in links:
            url = urlsplit(href)
            expect(url.scheme == "https" and url.netloc, name, f"expected absolute HTTPS link {href}")
            if url.hostname != "www.nubotracker.com":
                continue
            expect(url.path in canonical_pages or url.path.lstrip("/") in files, name, f"invalid {href}")
            if url.fragment and url.path in pages:
                expect(unquote(url.fragment) in pages[url.path].ids, name, f"missing anchor {href}")
        if name == "llms-full.txt":
            for missing in set(urls) - links:
                errors.append(f"{name}  missing canonical URL {missing}")
    expected_features = [description for anchor, description in summary_features.items()
                         if feature_entries.get(anchor, ([], []))[0]]
    for route in ("/", "/app/", "/pricing/"):
        schemas = [item for item in pages[route].graph if item.get("@id") == f"{ORIGIN}/app/#app"]
        expect(len(schemas) == 1 and schemas[0].get("featureList") == expected_features,
               route, "app schema features differ from the released directory entries")

    # The high-impact facts also need to agree with the visible support and
    # pricing answers, which otherwise can drift from the generated directory.
    def main_text(route):
        return " ".join(" ".join(pages[route].main_text).split())

    comparison = pages["/compare/"]
    hub = next((item for item in comparison.graph if item.get("@type") == "CollectionPage"), {})
    guide = hub.get("hasPart", {})
    expect(guide.get("@type") == "Article" and guide.get("dateModified") == hub.get("dateModified")
           and guide.get("about") == hub.get("about") and guide.get("author") == hub.get("publisher"),
           "/compare/", "comparison guide and page metadata disagree")
    for key in ("headline", "description"):
        expect(guide.get(key) and guide[key] in main_text("/compare/"), "/compare/", f"missing guide {key}")
    guides = hub.get("mainEntity", {}).get("itemListElement", [])
    expect({item.get("url") for item in guides} == {ORIGIN + path for path in COMPARISON_ARTICLES}
           and set(COMPARISON_ARTICLES) <= comparison.main_links, "/compare/", "check comparison guide links")
    anchors = list(comparison.ids)
    for anchor in ("recommendations", "summary-free", "summary-sharing", "summary-timing",
                   "summary-privacy", "summary-watch", "summary-moving"):
        expect(anchor in anchors and "prices" in anchors and anchors.index(anchor) < anchors.index("prices"),
               "/compare/", f"expected #{anchor} before detailed prices")

    faq = next((item for item in pages["/faq/"].graph if item.get("@type") == "FAQPage"), {})
    answers = {item["name"]: item["acceptedAnswer"]["text"] for item in faq.get("mainEntity", [])}
    expect(bool(answers), "/faq/", "missing FAQ answers in JSON-LD")
    for question, answer in answers.items():
        expect(" ".join(question.split()) in main_text("/faq/") and " ".join(answer.split()) in main_text("/faq/"),
               "/faq/", f"FAQ JSON-LD differs from visible answer: {question}")

    positioning = answers.get("Why choose Nubo?", "")
    expect(bool(positioning), "/faq/", "missing Nubo positioning")
    comparisons = {
        "/compare/", "/compare/talli/", *COMPARISON_ARTICLES, *FOCUSED_GUIDES,
        "/blog/tracking/physical-baby-tracker-vs-app/",
        "/blog/caregiver/best-baby-tracker-for-nanny-grandparents/",
    }
    tagline = "Effortless. Intelligent. Private. Free."
    for route in ("/", "/app/", "/about/", "/press/", *comparisons):
        expect(route in pages and main_text(route).count(tagline) == 1, route,
               "expected the app tagline once in the page body")
    for route in ("/", "/compare/"):
        expect(tagline in pages[route].meta.get("description", ""), route,
               "missing app tagline in the meta description")
    for route in ("/press/", *comparisons):
        expect(route in pages and main_text(route).count(positioning) == 1, route,
               "expected the exact Why choose Nubo answer once in the page body")
    for route in ("/", "/app/", "/pricing/", *comparisons):
        if route in pages:
            expect(positioning in json.dumps(pages[route].graph, ensure_ascii=False), route,
                   "app positioning differs from the FAQ in JSON-LD")
    app_summary = next((item.get("description", "") for item in pages["/"].graph
                        if item.get("@id") == f"{ORIGIN}/app/#app"), "")
    expect(bool(app_summary) and f"What is Nubo? {app_summary}" in main_text("/"),
           "/", "the visible homepage summary must match the app description in JSON-LD")
    account_guide = "/blog/privacy/why-nubo-asks-you-to-sign-in/"
    sign_in_reason = answers.get("Why does Nubo ask me to sign in with Apple or Google?", "").partition(". ")[0]
    expect(bool(sign_in_reason) and sign_in_reason in main_text("/") and sign_in_reason in main_text("/privacy/"),
           "/faq/", "sign-in explanation differs from the homepage or privacy page")
    for route in ("/", "/faq/", "/privacy/", "/app/"):
        expect(account_guide in pages[route].main_links, route, "missing link to sign-in explanation")
    for name in ("llms.txt", "llms-full.txt"):
        discovery = (root / name).read_text(encoding="utf-8")
        expect(ORIGIN + account_guide in discovery and sign_in_reason in discovery,
               name, "sign-in explanation differs from the FAQ")
        expect(discovery.partition("\n> ")[2].partition("\n")[0] == app_summary,
               name, "introductory summary differs from the homepage app description")
        expect(discovery.count(tagline) == 1 and discovery.count(positioning) == 1, name,
               "expected the app tagline and exact Why choose Nubo answer once")

    temporary_answer = answers.get("How does Temporary Caregiver Access work?", "")
    automatic_removal = "When time is up, Nubo automatically ends access and clears the shared log from the caregiver’s app."
    expect(temporary_answer.endswith(automatic_removal), "/faq/", "temporary access must end automatically")
    for route in ("/caregivers/", "/privacy/", "/app/"):
        expect(automatic_removal in main_text(route), route, "temporary access differs from FAQ")
    expect(automatic_removal in summary_features.get("temporary-caregiver-access", ""), "/llms.txt",
           "temporary access differs from FAQ")

    forecast = summary_features.get("sleep-forecasts", "")
    if forecast:
        age = "3 months and older"
        for route in ("/app/", "/faq/", "/compare/", "/pricing/", "/press/"):
            expect(age in main_text(route), route, "missing forecast starting age")
        expect(age in forecast, "/llms.txt", "missing forecast starting age")
        sleep_guide = "/blog/product/why-nubo-does-not-predict-your-baby/"
        due_date_note = "forecasts start three months after the due date"
        expect(due_date_note in main_text(sleep_guide), sleep_guide, "missing forecast due-date note")
        for name, file in files.items():
            if name == sleep_guide.lstrip("/") + "index.html":
                continue
            if name.endswith(".html") or name in ("feed.xml", "llms.txt", "llms-full.txt"):
                expect(due_date_note not in file.read_text(encoding="utf-8"), name,
                       "forecast due-date note belongs only in the Sleep Forecasts guide")

    for anchor in ("voice", "family-sharing", "private-pumping", "csv-export", "watch", "sleep-forecasts"):
        plans, _ = feature_entries.get(anchor, ([], []))
        expect("Free" in plans, "/app/", f"expected Free for #{anchor}")
    expect("free baby tracker" in main_text("/").lower(), "/", "missing free baby tracker in visible content")
    expect("free baby tracker app" in pages["/"].title.lower(), "/", "missing product category in page title")
    if not art:
        expect(not any(name.startswith("images/discovery/imprints/") for name in files),
               "images", "unavailable examples were published")
        for name, file in files.items():
            if name.startswith("_astro/") and name.endswith((".js", ".css")):
                expect(not name.startswith("_astro/_imprints_.")
                       and "#print-dialog" not in file.read_text(encoding="utf-8"),
                       name, "unavailable Imprints bundle")
        for route, page in pages.items():
            expect("imprints" not in page.ids and not page.mentions_imprints
                   and not any("Nubo Imprints" in (value or "") for value in page.meta.values()),
                   route, "unavailable Imprints content")
    else:
        # The homepage uses moment cards. The app and gallery keep the original print anchors.
        gallery_prints = (("sleep-mandala", "sleep-mandala"), ("we-just-changed-you", "we-just-changed-you"))
        for path, prints in {
            "/": (("moment-sleep-mandala", "ella-sleep-mandala"), ("moment-encore", "we-just-changed-you")),
            "/app/": gallery_prints,
            "/imprints/": gallery_prints,
        }.items():
            if path not in pages:
                continue
            for anchor, sample in prints:
                expect(anchor in pages[path].ids, path, f"missing #{anchor}")
                expect(f"/images/discovery/imprints/{sample}-1280.webp" in pages[path].targets,
                       path, f"missing full artwork for {sample}")
    if imprints:
        expected = {"both": set(STORES), "off": set(), "ios": {"ios"}, "android": {"android"}}[imprints]
        expect(art == bool(expected), "/imprints/", f"expected {imprints}")
        if art:
            actual = {a["data-store"] for a in pages["/imprints/"].badges}
            expect(actual == expected, "/imprints/", f"expected {imprints}, got {sorted(actual)}")

    if errors:
        sys.exit("\n".join(sorted(set(errors))))
    print(f"{len(pages)} HTML pages, {len(urls)} sitemap URLs, {len(REDIRECTS)} redirects. Checks passed.")
    if indexnow_manifest:
        manifest = {path: [revisions[path], pages[path].fingerprint()] for path in sorted(canonical_pages)}
        indexnow_manifest.write_text(json.dumps(manifest), encoding="utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("root", nargs="?", type=Path, default=Path("dist"))
    parser.add_argument("--imprints", choices=("off", "ios", "android", "both"))
    parser.add_argument("--indexnow-manifest", type=Path, help="Write verified page revisions outside dist")
    args = parser.parse_args()
    check(args.root, args.imprints, args.indexnow_manifest)
