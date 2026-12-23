// Run audio/meeting.en.vtt through keifu-mcp's from_transcript converter
// (~/workspace/keifu-mcp-build/keifu-transcript.mjs, reused read-only)
// and write work/meeting.en.keifu.json. Mirror of convert.mjs.
import { readFileSync, writeFileSync } from "node:fs";
import { convertTranscript } from "../../../keifu-mcp-build/keifu-transcript.mjs";

const vtt = readFileSync(new URL("../audio/meeting.en.vtt", import.meta.url), "utf8");
const r = convertTranscript(vtt, { title: "Sample meeting from audio" });
writeFileSync(new URL("../work/meeting.en.keifu.json", import.meta.url),
              JSON.stringify(r, null, 2));
console.log("format:", r.format, "| speakers:", r.speakers.join(", "));
console.log("warnings:", r.warnings.length ? r.warnings : "(none)");
const utt = r.data.nodes.filter((n) => n.kind === "utterance");
console.log("utterances:", utt.length);
for (const e of r.data.edges) if (e.label) console.log("gap edge:", e.from, "->", e.to, e.label);
const u8 = utt[7];
console.log("u8 gap_before:", u8.meta.gap_before, "| start:", u8.meta.start);
