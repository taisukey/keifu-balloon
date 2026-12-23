#!/usr/bin/env python3
"""Transcribe audio/meeting.en.wav with faster-whisper (local, CPU).
English mirror of transcribe.py: outputs work/whisper_segments.en.json and
work/whisper_raw.en.vtt (no speaker labels — Whisper does not diarize;
attribution happens in build_vtt_en.py)."""
import json, subprocess, sys, time
import numpy as np
from faster_whisper import WhisperModel

MODEL = sys.argv[1] if len(sys.argv) > 1 else "small"
t0 = time.time()
model = WhisperModel(MODEL, device="cpu", compute_type="int8")
t_load = time.time() - t0

# Decode via ffmpeg ourselves: the installed PyAV build rejects the
# metadata_errors kwarg faster-whisper passes to av.open.
raw = subprocess.run(
    ["ffmpeg", "-v", "error", "-i", "audio/meeting.en.wav",
     "-f", "f32le", "-ac", "1", "-ar", "16000", "-"],
    capture_output=True, check=True).stdout
audio = np.frombuffer(raw, dtype=np.float32)

t1 = time.time()
segments, info = model.transcribe(
    audio, language="en", beam_size=5, word_timestamps=True,
    vad_filter=True, vad_parameters={"min_silence_duration_ms": 500},
)
segs = [{"start": round(s.start, 3), "end": round(s.end, 3), "text": s.text.strip(),
         "words": [{"start": round(w.start, 3), "end": round(w.end, 3),
                    "word": w.word} for w in (s.words or [])]}
        for s in segments]
t_asr = time.time() - t1

json.dump({"model": MODEL, "language": info.language,
           "load_sec": round(t_load, 1), "transcribe_sec": round(t_asr, 1),
           "segments": segs},
          open("work/whisper_segments.en.json", "w"), ensure_ascii=False, indent=2)

def ts(sec):
    h = int(sec // 3600); m = int((sec % 3600) // 60); s = sec % 60
    return f"{h:02d}:{m:02d}:{s:06.3f}"
with open("work/whisper_raw.en.vtt", "w") as fh:
    fh.write("WEBVTT\n\n")
    for i, s in enumerate(segs, 1):
        fh.write(f"{i}\n{ts(s['start'])} --> {ts(s['end'])}\n{s['text']}\n\n")
print(f"model={MODEL} load={t_load:.1f}s transcribe={t_asr:.1f}s segments={len(segs)}")
