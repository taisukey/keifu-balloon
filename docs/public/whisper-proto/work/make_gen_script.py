#!/usr/bin/env python3
"""Generate work/gen_en_on_m1.sh from script.en.json (mirror of the JA flow:
gen_on_m1.sh was the M1-side say/afconvert script for script.json)."""
import json

script = json.load(open("script.en.json"))
lines = ["set -e", "cd ~/whisper-balloon-work", "rm -f turn_en_*.aiff turn_en_*.wav"]
for i, t in enumerate(script["turns"], 1):
    sp = script["speakers"][t["speaker"]]
    assert "'" not in t["text"], f"apostrophe in turn {i} breaks shell quoting"
    lines.append(f"say -v '{sp['voice']}' -r {sp['rate']} -o turn_en_{i:02d}.aiff '{t['text']}'")
    lines.append(f"afconvert -f WAVE -d LEI16@16000 -c 1 turn_en_{i:02d}.aiff turn_en_{i:02d}.wav")
lines.append('for f in turn_en_*.wav; do echo -n "$f "; afinfo "$f" | grep "estimated duration"; done')
open("work/gen_en_on_m1.sh", "w").write("\n".join(lines) + "\n")
print(f"turns={len(script['turns'])}")
