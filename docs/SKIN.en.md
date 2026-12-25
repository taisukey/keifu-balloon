---
title: "keifu-balloon skin specification (draft v0.1)"
lang: en
---

# keifu-balloon skin specification (draft v0.1)

A skin is a small set of parameters that decides the "face" of the balloon playback.
It is not an image, and not a tracing of anyone's artwork. It is a single piece of data holding only numbers for colour and shape.
That is why it can be handed over as one file, ride on a URL, and be edited again by whoever receives it.
The grammar (beats, gaps, branches, quantities) is not a skin's business. A skin touches only the presentation layer.

## Slots (up to 12)

| Key | Meaning | Values | Default |
|---|---|---|---|
| `name` | The skin's name (for display) | a string (up to 40 characters) | none |
| `paper` | The stage's ground colour | `#rgb` / `#rrggbb` | `#f7f7f8` |
| `ink` | The colour of text and outlines | as above | `#151516` |
| `accent` | The accent colour (the [unknown] dashes and the like) | as above | `#e8a100` |
| `fillA` | The ground of left-side balloons | as above | `#ffffff` |
| `fillB` | The ground of right-side balloons | as above | `#151516` |
| `radius` | Corner roundness (px) | 0–30 | 14 |
| `border` | The outline kind | `solid` / `dashed` / `double` | `solid` |
| `tail` | The tail shape (utterance style) | `triangle` / `dots` / `none` | `triangle` |
| `font` | The typeface family | `sans` / `serif` / `mono` | `sans` |
| `gapInk` | The colour of gap marks | `#rgb` / `#rrggbb` | `#e8a100` |
| `chipInk` | The colour of small text such as speaker names | as above | `#6b6b70` |

Unknown keys are ignored. A slot that cannot be read goes back to its default, and a small on-screen note says so (nothing is quietly fixed).

## The grammar fence (conformance)

Meaning-bearing marks cannot be changed by a skin. The receiving side guards them at load time, and reports any correction it makes.

- **Gap marks always appear together with their length tag.** A `gapInk` that matches the ground (`paper`) and would blend into it is put back to the ink (`ink`) colour, with a note
- **[unknown] balloons are always dashed.** Whatever `border` says, the dashes on an utterance whose speaker is unknown never come off
- **Narration always keeps its "box" shape.** `radius` and `tail` do not apply to it

## The JSON shape (10 lines)

```json
{
  "name": "Paper & Ink",
  "paper": "#f7f7f8", "ink": "#151516", "accent": "#e8a100",
  "fillA": "#ffffff", "fillB": "#151516",
  "radius": 14, "border": "solid", "tail": "triangle",
  "font": "sans", "gapInk": "#e8a100", "chipInk": "#6b6b70"
}
```

## How to pass a skin

- **Built-in skins**: `?skin=paper|night|manuscript` (paper & ink / night ledger / manuscript paper). The on-screen skin button also switches
- **Your own skin**: convert the JSON from UTF-8 to base64url and put it after `#skin=`. It can be combined with `#data=` (the utterance data). The data lives only inside the URL and is sent nowhere
- **As a file**: it can be handed over as a `.json` file as it is (its contents are only the shape above)

## A note on rights

Only parameters (colours, dimensions, enumerated values) go into a skin. No artwork itself, no images, no font files.
Within the range of parameters, tracing the face of a specific work is impossible in principle. That is where this format draws its line.

## Not there yet

- There is no skin gallery and no posting or sharing mechanism. Sharing by file and link is enough — that is the current judgement
- The embed player is published at https://taisukey.github.io/keifu-balloon/embed.html (skin support landed on 2026-12-24)
