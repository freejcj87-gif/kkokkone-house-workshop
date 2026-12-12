"""Play the real mobile web release, served locally under a project subpath or at --url."""
import argparse
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import quote, urlsplit

from playwright.sync_api import sync_playwright


class StaticFiles(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


class PreviewServer(ThreadingHTTPServer):
    # The catalog may request several dozen tiny thumbnails together on a cold cache.
    request_queue_size = 128


@contextmanager
def game_url(args):
    if args.url:
        if urlsplit(args.url).scheme not in ("http", "https"):
            raise ValueError("--url needs an HTTP or HTTPS address")
        yield args.url
        return
    site = args.directory.resolve()
    if not (site / "index.html").is_file():
        raise FileNotFoundError(site / "index.html")
    handler = partial(StaticFiles, directory=str(site.parent))
    with PreviewServer(("127.0.0.1", 0), handler) as server:
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            yield f"http://127.0.0.1:{server.server_port}/{quote(site.name)}/"
        finally:
            server.shutdown()
            thread.join()


def on_screen(page):
    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1"), "horizontal overflow"


def decode(locator):
    dimensions = locator.evaluate("async image=>{await image.decode();return [image.naturalWidth,image.naturalHeight]}")
    assert min(dimensions) > 0, "empty image"


def play(browser, url):
    context = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2,
                                  is_mobile=True, has_touch=True, locale="ko-KR", reduced_motion="reduce")
    page = context.new_page()
    page.set_default_timeout(25000)
    origin = urlsplit(url)[:2]
    errors, local_assets = [], set()

    def inspect_response(response):
        target = urlsplit(response.url)
        if target.scheme not in ("http", "https"):
            return
        if response.status >= 400 or target[:2] != origin:
            errors.append(f"HTTP {response.status} {response.url}")
        if target.path.endswith(".webp"):
            local_assets.add(target.path)

    def inspect_request(request):
        if request.url.startswith(("http://", "https://")) and urlsplit(request.url)[:2] != origin:
            errors.append("External request " + request.url)

    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("response", inspect_response)
    page.on("request", inspect_request)
    page.on("requestfailed", lambda r: errors.append(f"{r.failure} {r.url}") if r.failure != 'net::ERR_ABORTED' else None)
    try:
        response = page.goto(url, wait_until="networkidle")
        assert response and response.ok and page.title(), errors
        rendered = page.locator(".age-art .title-tall")
        assert rendered.is_visible()
        decode(rendered)
        page.wait_for_function("performance.getEntriesByName('first-contentful-paint').length>0")
        counts = page.evaluate("""()=>({
          art:performance.getEntriesByType('resource').filter(e=>new URL(e.name).pathname.endsWith('.webp')).map(e=>new URL(e.name).pathname),
          wide:new URL(ART['studio-dawn'],location.href).pathname,
          portrait:new URL(ART['studio-dawn-portrait'],location.href).pathname,
          html:performance.getEntriesByType('navigation')[0].decodedBodySize,
          paint:Math.round(performance.getEntriesByName('first-contentful-paint')[0].startTime)
        })""")
        assert counts["portrait"] in counts["art"] and counts["wide"] not in counts["art"], counts
        assert len(counts["art"]) < 30 and 0 < counts["html"] < 2_000_000, counts
        on_screen(page)
        page.locator('[data-age="7"]').tap()
        page.evaluate("()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))")
        point = page.evaluate("""()=>{
          const r=document.querySelector('#lot-canvas').getBoundingClientRect(),p=Studio.point(5,5);
          return [r.left+p.x,r.top+p.y];
        }""")
        page.touchscreen.tap(*point)
        page.locator("#touch-place").tap()
        floor = page.evaluate("s.studio.pieces.find(p=>p.kind==='floor-oak'&&p.x===5&&p.z===5)")
        assert floor and floor["uid"] > 0
        stock = page.evaluate("s.stock.wood")
        page.reload(wait_until="domcontentloaded")
        page.locator("#resume-game").tap()
        assert page.evaluate("id=>s.studio.pieces.some(p=>p.uid===id&&p.kind==='floor-oak')", floor["uid"])
        page.locator("#estate-catalog-open").tap()
        models = page.evaluate("""()=>Object.values(Studio.parts).filter(p=>!['hidden','legacy'].includes(p.section)).length""")
        assert models >= 1130 and str(models) in page.locator("#cab-count").inner_text().replace(",", ""), models
        assert page.evaluate("['manor-window','manor-door','manor-bakery','manor-glass','manor-clock','manor-gate','manor-pond','manor-blossom'].every(id=>Studio.parts[id]&&STUDIO_ART.items[id]?.views.length)")
        first = page.locator("[data-cab-item]").first
        decode(first.locator("img"))
        assert first.locator("img").get_attribute("src").startswith("data:image/svg+xml")
        on_screen(page)
        page.locator('[data-shelf="rooms"]').tap()
        page.locator('[data-cab-group="prints"]').tap()
        page.locator('[data-cab-item="print-starlight"]').tap()
        preview = page.locator(".cab-preview img")
        decode(preview)
        page.locator(".cab-art-zoom").tap()
        art = page.locator(".cab-full-art img")
        decode(art)
        assert art.evaluate("im=>im.naturalWidth") > 400 and art.get_attribute("src").startswith("img/")
        page.locator(".cab-full-art .paint-close").tap()
        page.locator(".cab-color").tap()
        page.locator('[data-color="#65BCA7"]').tap()
        page.locator("#paint-apply").tap()
        page.wait_for_function("document.querySelector('.cab-preview img')?.src.startsWith('data:image/png')")
        decode(page.locator(".cab-preview img"))
        page.locator(".cab-back").tap()
        page.locator("#cab-exhibit").tap()
        page.wait_for_url("**?house=show")
        page.wait_for_function("new Set(s.studio.pieces.map(p=>p.level)).size===10")
        page.locator("#sample-exit").tap()
        page.locator("#resume-game").tap()
        assert page.evaluate("s.studio.pieces.length") == 1
        page.locator("#to-gather").tap()
        page.locator('[data-subject="1"]').tap()
        answer = page.evaluate("LEARNING[s.shownBand[s.subject]][s.subject][s.next[s.subject]].answer")
        choices = page.locator("[data-choice]").all()
        next(choice for choice in choices if choice.get_attribute("data-choice") == answer).tap()
        page.locator('[data-reward="wood"]').tap()
        page.locator("#return-home").tap()
        assert page.evaluate("s.stock.wood") == stock + 2
        on_screen(page)
        assert not errors, errors
        print(f"PASS {url} | {models} parts | {counts['html']:,} HTML bytes; "
              f"{len(counts['art'])} initial image requests; first contentful paint {counts['paint']} ms | "
              f"{len(local_assets)} unique images in this play session | touch, save, painting, exhibit and study")
    finally:
        context.close()


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    source = cli.add_mutually_exclusive_group(required=True)
    source.add_argument("--url")
    source.add_argument("--directory", type=Path)
    args = cli.parse_args()
    with game_url(args) as url, sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome", headless=True)
        try:
            play(browser, url)
        finally:
            browser.close()
