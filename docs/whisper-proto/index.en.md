---
title: "whisper-balloon-proto — audio → transcript → balloons (a small prototype)"
lang: en
---

# whisper-balloon-proto — audio → transcript → balloons (a small prototype)

A small prototype that runs the whole pipe locally: make one short meeting in synthesized speech, transcribe it with a local Whisper, convert it to keifu JSON with keifu-mcp's from_transcript, and play it as speech balloons on keifu-balloon's playback page.
No real recordings and no real voices are used (both the script and the speech are synthesized).

## The pipe (who sits where)

```
script (script.json)
  → [the transcribing tool · synthesis] each utterance voiced with M1's `say` (three Japanese voices),
    joined into one file with 0.8-second gaps and one 6-second silence (audio/meeting.wav, 80.6s)
  → [the transcribing tool · recognition] transcription with faster-whisper (small, on the VM's CPU)
    (work/whisper_raw.vtt — no speaker names)
  → speaker assignment (the substitute procedure below) → audio/meeting.vtt (with <v Speaker> tags)
  → [the reading layer] keifu-mcp's from_transcript (reusing keifu-transcript.mjs)
    → work/meeting.keifu.json
  → [the drawing layer] balloon.html (a copy of the phase5 prototype, plus a third data set, "From audio")
```

- The transcribing tool: speech recognition itself. The heavy work stays inside this seat.
- The reading layer (keifu-mcp / from_transcript): only reads text that has taken shape. Read-only.
- The drawing layer (keifu-balloon): the presentation layer that turns keifu JSON into balloon playback.

## An honest note on speaker separation (important)

**Whisper does not do speaker separation (diarization).** It produces no names.
In this prototype the speaker names are attached as a "substitute for speaker separation": the script timeline from speech generation (work/timeline.json) is matched against Whisper's **word-level timestamps**. To do the same with a real meeting you need a separate diarization seat (pyannote and the like), or a speaker-labelled transcript from Zoom / Meet / Teams.

Trial and error: matching at segment level first, Whisper's segments ignored the 0.8-second gaps and swallowed the neighbouring short utterance — 4 of 14 utterances were "absorbed into the next cue". Matching at word level made all 14 into independent cues. The text itself was almost the same either way (overall agreement 0.93).

Words that belong to no turn are kept as an [unknown] cue by design (this run had 0 orphan words).

## Measurements (2026-12-22)

- Audio: 80.6 seconds (65.8s of speech + gaps). 3 speakers, 14 utterances, one of them long (about 25s)
- Speech synthesis: the M1 Mac mini's `say`
  (Tanaka = Kyoko / Suzuki = Reed (Japanese (Japan)) / Sato = Flo (Japanese (Japan)))
- Transcription: faster-whisper 1.2.1, model **small**, on the VM's CPU (int8)
  - Model load 6.4s, recognition 23.6s (about 0.29× real time)
  - Setup note: the bundled venv's PyAV did not match faster-whisper's av.open arguments, so audio decoding is done with ffmpeg directly (see transcribe.py)
- Accuracy: character agreement with the script **0.932** (compared without punctuation and spaces). Per utterance, 0.85–1.00
  - Real misreadings: 在庫 (stock) → 財庫, ピストン (piston) → ビストン, 先方 (the other party) → 先鋒 (vanguard), 書類 (documents) → 処理 (processing), 一日 (one day) → ついたち (the first of the month)
  - Chinese-style numerals come out as Arabic numerals (三百二十個 → 320個, 午前十時 → 午前10時). The content is right but the notation changes, and the agreement score counts it as a difference
- Gaps: the script's 6 seconds of silence survived conversion as a gap_before of **6.01s**; the keifu edge carries a "+6s" tag, and the balloon side shows a "6 seconds of silence" mark at its real length — verified
  - Note: word-boundary wobble measured one planned 0.8s gap as 2.04s (the u2→u3 edge carries a "+2s" tag). Real-time gaps are pulled by the recognition side's boundary accuracy

## How to run

```sh
python3 -m venv venv && ./venv/bin/pip install faster-whisper
# Speech generation runs on the M1 side: run work/gen_on_m1.sh and bring turn_*.wav back into work/
./venv/bin/python transcribe.py small   # → work/whisper_segments.json, whisper_raw.vtt
python3 build_vtt.py                    # → audio/meeting.vtt (with speakers)
node work/convert.mjs                   # → work/meeting.keifu.json
python3 shots.py                        # verification screenshots of balloon.html
```

Open balloon.html in a browser and choose "From audio" in the data switch, and the real data that came through this pipe plays back.

## Still needed for real recordings

- Speaker separation (this prototype's substitute procedure is for synthesized data only)
- Splitting and resuming long audio (this prototype is about 81 seconds only)
- A checking routine for recognition errors (this time, eyeballed against the script; real work has no answer key)

## The English round (added 2026-12-23)

The same pipe run once more in English. The files sit side by side with the `.en` language suffix.

- Script: script.en.json (a fictional sample meeting: 3 speakers, 14 utterances, one long turn, one 6-second silence. The same shape as the Japanese round)
- Speech synthesis: the M1's `say` (Harper = Samantha (English (US)) / Novak = Reed (English (US)) / Reyes = Flo (English (US)); rates 190 / 180 / 200, the same as the Japanese round). Joining is build_audio_en.py (audio/meeting.en.wav, 66.2s)
- Transcription: faster-whisper 1.2.1 (small, VM CPU, int8). Model load 9.0s, recognition 22.8s (transcribe_en.py, language="en")
- Speaker assignment: build_vtt_en.py (word-level time matching, the same substitute procedure as the Japanese round) → audio/meeting.en.vtt. Orphan words 0, dropped words 0
- Conversion: work/convert_en.mjs → work/meeting.en.keifu.json (speakers Harper / Novak / Reyes, 14 utterances, no warnings)
- Gaps: the script's 6 seconds of silence survived as a gap_before of 6.36s, and the converted edge carries a "+6.4s" tag
- Accuracy: character agreement with the script 0.779 (accuracy_en.py, compared without punctuation, spaces and letter case). The main reason the long turn (turn 5) is low at 0.59 is number notation (three hundred and twenty → 320 and the like) — the same phenomenon as Chinese-style numerals becoming Arabic numerals in the Japanese round. Almost no content is actually mistaken
- Playback page: balloon.en.html (English UI, initial data "From audio"). The "From audio" links on the English pages (index.en.html and the like) point here. The Italian pages' links still point at the Japanese version (out of scope this time)
