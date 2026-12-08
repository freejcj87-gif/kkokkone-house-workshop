"""Check content, maths, picture references, and independent bookmarks in the bundled game."""
import argparse
import re
from collections import Counter
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
LENGTHS = {6: 10, 7: 16, 8: 36, 9: 16, 10: 10}
SUBJECTS = ["ko", "en", "math"]

# Solve from each prompt, independently of the game's answer and distractor arrays.
MATH = {
    6: [2, 1, 3, 4, 1+1, 5, 0, 2+1, min(5,2), 1+1],
    7: [2+1, 3-1, 4, 3+2, 5-1, 3+1, 5-2, 2*3, 7-2, max(9,6,8),
        2+2, 4-1, min(8,3), 8+1, 1+1, 2],
    8: [8+5, 12-4, 10-6, 9+7, 15-6, 6+2, 10*3, 18-13, 4*2, 3+1,
        4+1, max(2,6), 5-2, 7-1, 3+1, 3, 3*1, 8, max(4,7), 3,
        6-2, 6+1, 1*10+6, 24//10, 2*2, 4+5, 10-3, 10-7, 9+2, 5,
        4-1, 7+6, 14-8, 9-5, 2*10-10, 4+3+2],
    9: [24+18, 35-17, 4*3, 46-19, 5*3, 9+3, 30+20, 18//3, 50-37,
        4*10+7, 42-15+3, 5*4, 14+9, 10+20, 100-80, 50+10*2],
    10: [36//4, 5*3+4, (28-4)//3, 54//6, (40+35)%60, 4*7-5, 5*4,
         (48//2)//3, 10+3*2, 4*1],
}

# Count target shapes/objects (the entire emoji group, not individual Unicode code points).
DRAWINGS = {
    "6-math-001": "🌷🌷", "6-math-002": "🦆", "6-math-003": "🍎🍎🍎",
    "6-math-004": "🦋🦋🦋🦋", "6-math-006": "⭐⭐⭐⭐⭐", "6-math-010": "💧+💧",
    "7-math-011": "🐰🐰+🐰🐰", "7-math-016": "🔺🟦🔺",
    "8-math-011": "🌷🌷🌷🌷+🌷", "8-math-013": "🍎🍎🍎🍎🍎−2",
    "8-math-016": "🔺", "8-math-025": "🟦🔺🔺🟦🔺🔺", "8-math-030": "🕔",
}


def inspect(data):
    bank, routes, pictures = data["bank"], data["routes"], data["pictures"]
    stimuli, ids, math_patterns = Counter(), set(), Counter()
    accepted_pictures, diagram_ids = set(), set()
    for band, count in LENGTHS.items():
        for subject, items in enumerate(bank[str(band)]):
            order = routes[str(band)][subject]
            assert len(items) == count and sorted(order) == list(range(count))
            positions = Counter()
            for slot, q in enumerate(items):
                ident = f"{band}-{SUBJECTS[subject]}-{slot+1:03d}"
                assert q["id"] == ident and ident not in ids, ident
                ids.add(ident)
                stimulus = (q["word"], q.get("passage", ""), q.get("cue", ""),
                            "".join(q.get("icons", [])), q.get("math", ""))
                stimuli[stimulus] += 1  # Do not count reordering the options as a new question.
                choices = q["choices"]
                assert len(choices) == len(set(choices)) and choices.count(q["answer"]) == 1, ident
                positions[choices.index(q["answer"])] += 1
                assert q["hint"].strip() and q["help"].strip() and q["hint"] != q["help"], ident
                if subject == 2:
                    assert q["answer"] == str(MATH[band][slot]), ident
                    stem = re.sub(r"[0-9]+", "#", q["word"])
                    math_patterns[stem] += 1
                if q["format"] == "picture":
                    for key in choices:
                        assert key in pictures and pictures[key][0].strip(), (ident, key)
                        assert key=="roof" or pictures[key][1], (ident, key)
                        accepted_pictures.add(key)
                if q.get("icons"):
                    assert q["diagram"] and DRAWINGS[ident] == "".join(q["icons"]), ident
                    diagram_ids.add(ident)
                if q.get("passage") and subject == 1:
                    assert q["passageLang"] == "en" and re.search("[A-Za-z]", q["passage"]), ident
                if q.get("cue"):
                    assert q["cueName"].strip(), ident
            assert max(positions.values())-min(positions.values()) <= 1
    assert set(DRAWINGS) == diagram_ids
    assert len(stimuli) == len(ids) == 264, [s for s,n in stimuli.items() if n>1]
    assert [bank["8"][s][routes["8"][s][0]]["word"] for s in range(3)] == [
        "두 글자를 붙여 읽어 봐.", "bed", "꽃 네 송이에 한 송이가 더 피면?"]
    assert bank["8"][1][0]["choices"] == ["greenApple", "redBall", "apple"]
    assert bank["8"][1][1]["choices"] == ["sunflower", "pinkFlower", "lemon"]
    repeats = {s:n for s,n in math_patterns.items() if n>1}
    assert not repeats, repeats
    print(f"PASS {len(ids)} IDs + distinct stimuli, {sum(LENGTHS.values())} maths solutions, "
          f"{len(accepted_pictures)} picture-option keys, {len(diagram_ids)} emoji diagrams")
    print("Digit-normalized maths prompts reused across all bands:", repeats)


def change_age(page, age):
    page.locator("#settings-open").click()
    page.locator("#settings-change-age").click()
    page.locator(f'[data-age="{age}"]').click()
    page.locator("#settings-close").click()


def bookmark_check(page):
    def question():
        return page.evaluate("LEARNING[s.shownBand[s.subject]][s.subject][s.next[s.subject]]")

    def solve():
        q = question()
        page.locator(f'[data-choice="{q["answer"]}"]').click()
        page.locator('[data-reward="wood"]').click()
        page.locator("#next-question").click()
        return q["id"]

    page.locator('[data-age="8"]').click()
    page.locator("#to-gather").click()
    seen, after = [], []
    for subject in range(3):
        page.locator(f'[data-subject="{subject}"]').click()
        seen.append([solve(), solve()])
        after.append(question()["id"])
    change_age(page, 7)
    assert question()["id"] == "7-math-001"
    solve()
    page.reload()
    page.locator("#resume-game").click()
    assert question()["id"] == "7-math-002"
    change_age(page, 8)
    for subject in range(3):
        page.locator(f'[data-subject="{subject}"]').click()
        assert question()["id"] == after[subject] and question()["id"] not in seen[subject]
    change_age(page, 7)
    assert question()["id"] == "7-math-002"
    print("PASS interleaved subjects, reload and 8→7→8→7 independent course bookmarks")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("game", nargs="?", type=Path, default=ROOT/"outputs/첫-집-체험-2026-12-08.html")
    args = parser.parse_args()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome",headless=True)
        with browser.new_context(offline=True,viewport={"width":360,"height":780},has_touch=True) as ctx:
            page = ctx.new_page()
            page.goto(args.game.resolve().as_uri())
            inspect(page.evaluate("({bank:LEARNING,routes:lessonRoutes,pictures:PIC})"))
            bookmark_check(page)
        browser.close()


if __name__ == "__main__":
    main()
