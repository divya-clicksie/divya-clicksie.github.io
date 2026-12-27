"""Offline tests for deployment notifications. Run with python3 -B scripts/test_indexnow.py."""

import json
import os
import runpy
import tempfile
import unittest
from pathlib import Path
from unittest.mock import MagicMock, patch
from urllib.error import HTTPError

import indexnow

Page = runpy.run_path(str(Path(__file__).with_name("check-site.py")))["Page"]
KEY = "0123456789abcdef"
HOME = {"/": ["2026-12-24", "home"]}


def response(status, data=b""):
    result = MagicMock(status=status)
    result.__enter__.return_value = result
    result.read.return_value = data
    return result


@patch("builtins.print", lambda *args, **kwargs: None)
class IndexNowTests(unittest.TestCase):
    def test_fingerprint(self):
        html = ('<head><title>Page</title><meta name="description" content="Description">'
                '<meta property="og:image" content="/social.jpg"></head>'
                '<header>Navigation</header><main>Log a feed <a href="/app/">Quick Log</a>'
                '<img src="/image.jpg" alt="Bottle"><script>code</script><style>css</style></main>')
        original = Page(html).fingerprint()
        for value in ["Page", "Description", "social.jpg", "feed", "/app/", "Bottle", "image.jpg"]:
            self.assertNotEqual(original, Page(html.replace(value, "change")).fingerprint())
        for value in ["Navigation", "code", "css"]:
            self.assertEqual(original, Page(html.replace(value, "change")).fingerprint())

    def test_sitemap_baseline(self):
        before = {"/": ["2026-12-24", None], "/app/": ["2026-12-23", None]}
        after = {**HOME, "/app/": ["2026-12-24", "new"]}
        self.assertEqual(indexnow.changed_urls(before, after), [indexnow.ORIGIN + "/app/"])

    def test_invalid_input(self):
        for previous in [{}, {**HOME, "//example.com/": ["2026-12-01", "bad"]}]:
            with self.assertRaises(ValueError):
                indexnow.changed_urls(previous, HOME)
        with patch.dict(os.environ, INDEXNOW_KEY="../unsafe"), self.assertRaises(ValueError):
            indexnow.verification_key()

    @patch.dict(os.environ, INDEXNOW_KEY=KEY)
    @patch.object(indexnow.http, "open")
    def test_batch_and_repeat_deployment(self, request):
        for status in (200, 202):
            with self.subTest(status=status), tempfile.TemporaryDirectory() as directory:
                state = Path(directory) / "state.json"
                state.write_text(json.dumps({**HOME, "/old/": ["2026-12-21", "removed"]}))
                current = {"/": ["2026-12-24", "edited"], "/new/": ["2026-12-24", "added"]}
                request.reset_mock()
                request.side_effect = [response(200, KEY.encode()), response(status), response(200, KEY.encode())]
                indexnow.notify(current, state)
                indexnow.notify(current, state)
                self.assertEqual(request.call_count, 3)
                self.assertEqual(request.call_args_list[0].args[0], f"{indexnow.ORIGIN}/{KEY}.txt")
                post = request.call_args_list[1].args[0]
                self.assertEqual(post.full_url, "https://api.indexnow.org/indexnow")
                self.assertEqual(post.get_method(), "POST")
                self.assertEqual(json.loads(post.data), {
                    "host": "www.nubotracker.com", "key": KEY,
                    "urlList": [indexnow.ORIGIN + p for p in ["/", "/new/", "/old/"]],
                })

    @patch.dict(os.environ, INDEXNOW_KEY=KEY)
    @patch.object(indexnow.http, "open")
    def test_preserve_state_on_failure(self, request):
        with tempfile.TemporaryDirectory() as directory, patch.object(indexnow.time, "sleep"):
            state = Path(directory) / "state.json"
            state.write_text(json.dumps(HOME))
            current = {**HOME, "/added/": ["2026-12-26", "added"]}
            request.side_effect = [response(200, b"wrong")] * 4
            with self.assertRaises(RuntimeError):
                indexnow.notify(current, state)
            self.assertEqual(json.loads(state.read_text()), HOME)
            request.side_effect = [response(200, KEY.encode()), HTTPError(indexnow.ENDPOINT, 429, "Busy", {}, None)]
            with self.assertRaises(HTTPError):
                indexnow.notify(current, state)
            self.assertEqual(json.loads(state.read_text()), HOME)


if __name__ == "__main__":
    unittest.main()
