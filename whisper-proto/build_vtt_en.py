#!/usr/bin/env python3
"""Build the final English VTT for from_transcript — mirror of build_vtt.py.

Whisper gives text + timestamps but NO speaker names (no diarization).
Prototype stand-in for the diarization step: Whisper's WORD-level
timestamps are assigned to ground-truth turns (from the TTS generation
timeline) by temporal overlap, and each turn inherits its speaker.
Words overlapping no turn stay unattributed -> [unknown] cues.
Ground-truth turns that end up with no words are reported, not invented.
(English word tokens carry their leading spaces, so joining with ""
reproduces the sentence text, exactly as in the Japanese edition.)"""
import json

segs = json.load(open("work/whisper_segments.en.json"))["segments"]
timeline = json.load(open("work/timeline.en.json"))
turns = [e for e in timeline if e["type"] == "turn"]

words = []
for s in segs:
    if s["words"]:
        words.extend(s["words"])
    else:  # segment without word timings: keep as one block word
        words.append({"start": s["start"], "end": s["end"], "word": s["text"]})
words.sort(key=lambda w: w["start"])

def overlap(a0, a1, b0, b1):
    return max(0.0, min(a1, b1) - max(a0, b0))

per_turn = {t["index"]: [] for t in turns}
orphan_words = []
for w in words:
    best, best_ov = None, 0.0
    for t in turns:
        ov = overlap(w["start"], w["end"], t["start"], t["end"])
        if ov > best_ov:
            best, best_ov = t, ov
    if best is not None:
        per_turn[best["index"]].append(w)
    else:
        orphan_words.append(w)

cues, report = [], {"turns": [], "orphans": []}
for t in turns:
    ws = per_turn[t["index"]]
    if not ws:
        report["turns"].append({"index": t["index"], "speaker": t["speaker"],
                                "status": "missed-by-whisper"})
        continue
    cues.append({"start": ws[0]["start"], "end": ws[-1]["end"],
                 "speaker": t["speaker"],
                 "text": "".join(w["word"] for w in ws).strip(),
                 "turn_index": t["index"]})
    report["turns"].append({"index": t["index"], "speaker": t["speaker"],
                            "status": "ok", "words": len(ws)})
# orphan words (outside every turn) become one [unknown] cue
for w in orphan_words:
    report["orphans"].append(w)
if orphan_words:
    cues.append({"start": orphan_words[0]["start"], "end": orphan_words[-1]["end"],
                 "speaker": None,
                 "text": "".join(w["word"] for w in orphan_words).strip(),
                 "turn_index": None})
cues.sort(key=lambda c: c["start"])

def ts(sec):
    h = int(sec // 3600); m = int((sec % 3600) // 60); s = sec % 60
    return f"{h:02d}:{m:02d}:{s:06.3f}"

with open("audio/meeting.en.vtt", "w") as fh:
    fh.write("WEBVTT\n\n")
    for i, c in enumerate(cues, 1):
        body = f"<v {c['speaker']}>{c['text']}</v>" if c["speaker"] else c["text"]
        fh.write(f"{i}\n{ts(c['start'])} --> {ts(c['end'])}\n{body}\n\n")
json.dump({"cues": cues, "report": report},
          open("work/attribution.en.json", "w"), ensure_ascii=False, indent=2)
print(f"cues={len(cues)} orphan_words={len(orphan_words)} "
      f"missed={sum(1 for r in report['turns'] if r['status'] != 'ok')}")
