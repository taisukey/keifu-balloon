# keifu-balloon

<p align="center"><img src="assets/icon.png" alt="keifu-balloon icon" width="88"></p>

<p align="center">
  <a href="https://github.com/taisukey/keifu-balloon/blob/main/LICENSE"><img src="https://img.shields.io/github/license/taisukey/keifu-balloon" alt="License: MIT" style="display:inline-block;height:20px;width:auto;vertical-align:middle"></a>
  <a href="https://github.com/taisukey/keifu-balloon/actions/workflows/codeql.yml"><img src="https://github.com/taisukey/keifu-balloon/actions/workflows/codeql.yml/badge.svg" alt="CodeQL" style="display:inline-block;height:20px;width:auto;vertical-align:middle"></a>
  <a href="https://deepwiki.com/taisukey/keifu-balloon"><img src="https://devin.ai/assets/askdeepwiki.png" alt="Ask DeepWiki" height="20" style="display:inline-block;height:20px;width:auto;vertical-align:middle"></a>
</p>

<p align="center">
  <b>English</b> · <a href="README.ja.md">日本語</a>
</p>

A prototype expression layer that plays a meeting transcript back as speech
bubbles — the keifu family's playback seat.

It takes the shape that [keifu-mcp](https://github.com/taisukey/keifu-mcp)'s
`from_transcript` produces — a meeting as the root, utterances as nodes,
speakers as groups, and the gaps kept as data — and shows the utterances
one by one as balloons. Long silences are not skipped: they stand on stage
as gap markers. Utterances without a speaker stay visible, marked as
unknown.

<p align="center"><img src="assets/balloon-playback.en.gif" alt="A meeting transcript playing back as speech balloons, one utterance at a time, with a five-minute silence standing as a gap marker" width="800"></p>

<p align="center"><i>The short sample meeting, playing back. Try it live: <a href="https://taisukey.github.io/keifu-balloon/">taisukey.github.io/keifu-balloon</a></i></p>

## Status

- Prototype (experimental); the shape may change
- Every sample in this repository is a fictional meeting
- One file, `index.html`, zero dependencies — live demo on GitHub Pages (below), or open the file in a browser

## Try it

**Live demo: https://taisukey.github.io/keifu-balloon/** — open the page and press play. (To run it locally, open `index.html` in a browser instead.)

More pages on the same player:

- Samples: [the morning standup](https://taisukey.github.io/keifu-balloon/sample-standup.en.html) ·
  [a family video call](https://taisukey.github.io/keifu-balloon/sample-family.en.html) —
  small fictional transcripts (a daily meeting; a weekend visit settled by video call),
  each in English and Japanese
- [Playground](https://taisukey.github.io/keifu-balloon/playground.en.html) —
  pick a bundled transcript, or paste your own WebVTT and watch it play back.
  Pasted text is read inside your browser only; nothing is uploaded
- [Embed edition](https://taisukey.github.io/keifu-balloon/embed.html) —
  a chrome-free player for embedding in Notion / Obsidian; your own converted
  transcript can ride in the URL hash (see `EMBED.md`)
- [URL builder](https://taisukey.github.io/keifu-balloon/share.html) —
  make a share URL from your own transcript (VTT / SRT / keifu JSON),
  with style, skin and language choices

- The samples form a small library of ten genres — work, everyday life and stories — picked from one dropdown; every conversation keeps its silences
- Six balloon styles, switchable during playback: speech, thought, shout,
  whisper, narration, electronic
- The styles are assembled only from generic balloon parts (a rounded body
  with a tail, a cloud with dots, a burst, a dashed outline, a small square
  box, a clipped-corner polygon). They do not imitate any specific work.
- Display time follows character count (0.4s + 0.018s per character, floor
  0.5s, ceiling 3.0s) — not real-time proportion
- The stage keeps the latest 8 utterances at full strength; older ones
  fade but stay
- Under `prefers-reduced-motion`, nothing auto-plays

The long meeting is a fictional project meeting: 40 utterances, 4 speakers,
20 minutes 54 seconds of recorded time, with silences of 40 seconds,
3 minutes and 12 minutes, and a rapid exchange at one-second intervals.
Playback takes about 49 seconds.

## From audio (whisper-proto/)

`whisper-proto/` runs the whole pipe once: a short fictional meeting is
synthesized as speech, transcribed locally with faster-whisper (small),
converted with `from_transcript`, and played back as balloons.
The playback page from that run is also live: https://taisukey.github.io/keifu-balloon/whisper-proto/balloon.html

- Character agreement with the script: 0.932. The script's 6-second silence
  survived conversion as a 6.01-second gap.
- An honest limit: Whisper does not diarize. The speaker names in the
  sample are stand-ins, attached by matching word-level timestamps against
  the generation script. Real meetings need a separate diarization step.
- The detailed record (in Japanese) is in `whisper-proto/README.md`.

## The family

- [keifu](https://github.com/taisukey/keifu) — the grammar and the 2D renderer (reading)
- [keifu-3d](https://github.com/taisukey/keifu-3d) — the 3D renderer (viewing)
- [keifu-tui](https://github.com/taisukey/keifu-tui) — the terminal renderer (checking)
- [keifu-mcp](https://github.com/taisukey/keifu-mcp) — the agent surface (asking)
- keifu-balloon — the expression layer (playing back) *(this repo)*
- [keifu-quicklook](https://github.com/taisukey/keifu-quicklook) — the Quick Look surface in Finder (glancing)
- [ohgi](https://github.com/taisukey/ohgi) — fan-shaped hierarchy diagrams
- [holon](https://github.com/taisukey/holon) — nested zoom for hierarchies
- [chatmap](https://github.com/taisukey/chatmap) — a skill that maps chat threads
- The grammar itself: [keifu grammar 1](https://taisukey.github.io/keifu/grammar.html) — the spec in words, with the JSON Schema and the conformance guide.

One grammar, several readers. This one plays the meeting back.

## License

MIT

Maintained by [Studio Tico](https://studiotico.com/).
