"""Record a real walk to the piano in the furnished fourth floor of the game."""
import argparse
from io import BytesIO
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
from resident_qa import open_life, walk_to, observe_world


def record(game, output):
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome")
        page = browser.new_page(viewport={"width": 1120, "height": 750},
                                reduced_motion="reduce", has_touch=True)
        page.goto(game.resolve().as_uri())
        page.locator('[data-age="8"]').click()
        page.goto(game.resolve().as_uri() + "?house=show")
        page.locator("#floor-select").select_option("4")
        open_life(page)
        observe_world(page)
        follow = page.locator("#resident-follow")
        follow.click()
        page.wait_for_timeout(400)
        walk_to(page, 9, 4)
        page.wait_for_function("s.studio.resident.positions[4]?.x===9")
        page.emulate_media(reduced_motion="no-preference")
        page.clock.install()
        walk_to(page, 11, 4)
        follow.click()
        page.clock.run_for(300)
        canvas = page.locator("#lot-canvas").bounding_box()
        width, height = 640, min(400, int(canvas["height"])-4)
        clip = {"x": round(canvas["x"] + (canvas["width"]-width)/2),
                "y": round(canvas["y"] + (canvas["height"]-height)/2),
                "width": width, "height": height}
        frames, poses = [], set()
        played = False
        for _ in range(44):
            page.clock.run_for(100)
            pose = page.evaluate("window.__residentCanvasProbe.last?.pose")
            if pose == "idle" and not played:
                page.locator("#resident-do-music").click()
                played = True
            poses.add(pose)
            frame = page.screenshot(clip=clip)
            frames.append(Image.open(BytesIO(frame)).convert("RGB"))
        assert {"walk", "music"}.issubset(poses), poses
        frames[0].save(output, format="WEBP", save_all=True, append_images=frames[1:],
                       duration=100, loop=0, quality=84, method=4)
        print(f"Captured {len(frames)} frames in {output.name}")
        browser.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("game", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    record(args.game, args.output)
