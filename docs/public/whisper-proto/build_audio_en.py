#!/usr/bin/env python3
"""Concatenate work/turn_en_*.wav into audio/meeting.en.wav, inserting the
script's gaps (gap_between_turns_sec between turns, pause_before_sec where
the script asks for one), and write the ground-truth timeline to
work/timeline.en.json — the English mirror of how audio/meeting.wav and
work/timeline.json were built for the Japanese edition."""
import json, wave

script = json.load(open("script.en.json"))
gap = script["gap_between_turns_sec"]
SR = 16000

frames, timeline, t = [], [], 0.0
for i, turn in enumerate(script["turns"], 1):
    if i > 1:
        g = turn.get("pause_before_sec", gap)
        timeline.append({"type": "silence", "start": round(t, 3),
                         "end": round(t + g, 3), "gap_sec": g})
        frames.append(b"\x00\x00" * int(g * SR))
        t += g
    path = f"work/turn_en_{i:02d}.wav"
    with wave.open(path, "rb") as w:
        assert (w.getframerate(), w.getnchannels(), w.getsampwidth()) == (SR, 1, 2), path
        data = w.readframes(w.getnframes())
    dur = len(data) / 2 / SR
    timeline.append({"type": "turn", "index": i, "speaker": turn["speaker"],
                     "text": turn["text"], "start": round(t, 3),
                     "end": round(t + dur, 3), "dur": round(dur, 3)})
    frames.append(data)
    t += dur

with wave.open("audio/meeting.en.wav", "wb") as out:
    out.setnchannels(1)
    out.setsampwidth(2)
    out.setframerate(SR)
    out.writeframes(b"".join(frames))
json.dump(timeline, open("work/timeline.en.json", "w"), ensure_ascii=False, indent=2)
print(f"total={t:.2f}s turns={len(script['turns'])}")
