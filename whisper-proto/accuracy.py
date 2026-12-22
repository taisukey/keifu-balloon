#!/usr/bin/env python3
"""Accuracy check: ground-truth script vs Whisper output, per turn and overall.
Character agreement = difflib ratio after normalising punctuation/whitespace.
Numeral-notation differences (三百二十 vs 320) count as disagreements here and
are called out separately in the report — no silent forgiveness."""
import difflib, json, re

segs = json.load(open("work/whisper_segments.json"))["segments"]
attr = json.load(open("work/attribution.json"))
timeline = json.load(open("work/timeline.json"))
turns = {e["index"]: e for e in timeline if e["type"] == "turn"}
cue_by_turn = {c["turn_index"]: c for c in attr["cues"] if c["turn_index"]}

def norm(s):
    return re.sub(r"[、。・\s]", "", s)

rows, gt_all, asr_all = [], "", ""
for idx in sorted(turns):
    gt = turns[idx]["text"]
    got = cue_by_turn[idx]["text"] if idx in cue_by_turn else ""
    r = difflib.SequenceMatcher(None, norm(gt), norm(got)).ratio() if got else 0.0
    rows.append({"index": idx, "speaker": turns[idx]["speaker"],
                 "agreement": round(r, 3), "gt": gt, "asr": got})
    gt_all += gt; asr_all += got
overall = difflib.SequenceMatcher(None, norm(gt_all), norm(asr_all)).ratio()
out = {"overall_agreement": round(overall, 3), "turns": rows,
       "orphan_segments": attr["report"]["orphans"]}
json.dump(out, open("work/accuracy.json", "w"), ensure_ascii=False, indent=2)
print(f"overall={overall:.3f}")
for r in rows:
    print(f"turn {r['index']:2d} [{r['speaker']}] {r['agreement']:.2f}")
