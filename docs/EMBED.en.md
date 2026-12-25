---
title: "keifu-balloon embed — the embed player"
lang: en
---

# keifu-balloon embed — the embed player

The embed-only version of the player that replays meeting transcripts as speech balloons.
It carries no page decoration (no header and the like) — only the stage and the minimal controls.
It works in a 640px-wide embed and in a narrow 360px frame alike. Light and dark follow the device setting (prefers-color-scheme).
All data is fictional sample data. Real meeting data should stay at home (on your own machine) — use the player on that premise.

## Embed in Notion

1. The public URL is https://taisukey.github.io/keifu-balloon/embed.html
2. On a Notion page, make an `/embed` block and paste that URL
3. Give it enough height for the stage to show (about 500–600px)

## Embed in Obsidian

Write this one line in a note and it plays in place (Obsidian renders iframes as they are).

```html
<iframe src="https://taisukey.github.io/keifu-balloon/embed.html" width="100%" height="560" style="border:0"></iframe>
```

Pointing at a local file with a full `file://` path also works, but if the vault is synced with other devices the paths will not match, so this is for use among your own machines.

## Building the URL (the share-URL builder)

You do not have to build the base64url for `#data=` by hand. Open `share.html` (the URL builder: <https://taisukey.github.io/keifu-balloon/share.html>) in a browser and everything for building is there.

- Paste a VTT/SRT transcript or keifu JSON (dropping a file also works). The reading rules are the same as keifu-mcp's `from_transcript`; utterances without a speaker are kept as [unknown]
- Choose a style, a skin and the frame language, and a share URL pointing at the published embed player, plus a preview in your local embed player, appear on the spot
- Three copies: the URL itself, one for Notion (just the URL, to paste into an `/embed` block), one for Obsidian (the single iframe line)
- When the URL passes about 8,000 characters, the builder warns that it suits short excerpts. A long meeting's URL may be cut off at the destination
- Nothing after `#` is sent to a server, but anyone who receives the link can see everything in it. Sharing is the same as handing it over

## URL parameters

- `?data=short|long|whisper` — choose the sample data (short meeting / long meeting / from audio)
- `?lang=ja|en` — switch the frame language to Japanese / English (the default is Japanese; the on-screen language button also switches. The utterance text itself is data and is not translated)
- `?style=speech|thought|shout|whisper|narration|electronic` — the first balloon style
- `?skin=paper|night|manuscript` — choose a built-in skin (paper & ink / night ledger / manuscript paper). The on-screen skin button also switches
- `#skin=<base64url JSON>` — pass your own skin (the format is the skin specification, SKIN.en.md). Meaning-bearing marks (the gap tag, the [unknown] dashes) cannot be changed by a skin
- `#data=<base64url JSON>` — pass your own converted data (below). When it cannot be read, the player falls back to the sample data and notes that in small print

## The #data= format (5 lines)

1. The keifu JSON that keifu-mcp's `from_transcript` returns (the whole answer, or the contents of `data`) can be used as it is
2. Utterances are nodes of `kind:"utterance"`; the speaker is `group`, the times are `meta.start` / `meta.end` (in "00:00:01.000" form), the text is `meta.quote`
3. A simple form also works: an array of utterances `[{"start":1,"end":5,"speaker":"A","text":"..."}]` (in seconds)
4. Utterances without a speaker are not thrown away; they remain as `[unknown]`. Long gaps are not skipped over; they are shown as marks
5. Convert the JSON from UTF-8 to base64url and put it after `#data=` (the data lives only inside the URL and is sent nowhere)
