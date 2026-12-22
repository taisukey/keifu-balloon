# keifu-balloon

Speech-bubble expression layer for conversation transcripts, part of the keifu family.

## Prototype

`index.html` is a private, single-file prototype (zero dependencies): it reads a meeting
transcript in the same shape as keifu-mcp's `from_transcript` output and plays the
utterances back as animated speech bubbles. Long silences are shown as gap markers
instead of being skipped, and unattributed utterances stay visible as unknown.

Bubble styles can be switched live during playback. The styles are built only from
generic balloon parts (speech, thought, shout, whisper, narration, electronic) and do
not imitate any specific work.

Open `index.html` in a browser to try it. The sample meeting in the file is fictional.

## Audio pipe prototype

`whisper-proto/` is an end-to-end prototype of the audio path: a short synthesized
meeting recording is transcribed locally, converted into the transcript shape above,
and played back in a copy of the bubble page. Speaker attribution in the sample is a
stand-in for a diarization step.
