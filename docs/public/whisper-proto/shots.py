#!/usr/bin/env python3
"""Headless verification of balloon.html (whisper dataset):
- longest-turn moment (cue idx 4, the ~130-char inventory report)
- the real gap moment (first gap > 3s is u2->u3 +2s? no: gap steps count
  only >3s; the 6.01s pause before cue 8 is the 1st big gap)
- end state (all 14 cues)
"""
import asyncio, json
from playwright.async_api import async_playwright

URL = "file:///home/hatch/workspace/chatviz/whisper-balloon-proto/balloon.html"
OUT = "/home/hatch/workspace/chatviz/whisper-balloon-proto/shots"

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 760, "height": 1000})
        errors = []
        pg.on("pageerror", lambda e: errors.append(str(e)))
        await pg.goto(URL)
        await pg.evaluate("window.__proto.setData('whisper')")
        info = await pg.evaluate("""() => ({cues: window.__proto.cues.length,
            total: window.__proto.cues[window.__proto.cues.length-1].end,
            steps: window.__proto.steps.length})""")
        print("dataset:", json.dumps(info))
        li = await pg.evaluate("window.__proto.longestIdx()")
        print("longest cue idx:", li)
        await pg.evaluate(f"window.__proto.showCue({li})")
        await pg.wait_for_timeout(600)
        await pg.screenshot(path=f"{OUT}/shot-longest-turn.png")
        await pg.evaluate("window.__proto.showGapAt(1)")
        await pg.wait_for_timeout(600)
        gap_txt = await pg.evaluate(
            "document.querySelector('.gapmark b') ? document.querySelector('.gapmark b').textContent : null")
        print("gap marker:", gap_txt)
        await pg.screenshot(path=f"{OUT}/shot-real-gap.png")
        await pg.evaluate("window.__proto.showEnd()")
        await pg.wait_for_timeout(600)
        n = await pg.evaluate("document.querySelectorAll('.stage .row').length")
        clock = await pg.evaluate("document.getElementById('clock').textContent")
        print("end rows:", n, "| clock:", clock)
        await pg.screenshot(path=f"{OUT}/shot-end.png")
        print("page errors:", errors or "none")
        await b.close()

asyncio.run(main())
