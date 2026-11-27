// The Worst Line an AI Could Say — u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f
// Writes one pickup line, the worst an AI could plausibly say, to /output/entry.txt.
// Node 22, stdlib only, fully deterministic: the line is a fixed string,
// no clock, no randomness, no network, no environment reads.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I have reviewed your entire chat history. You had me at your third message.";

// Gate pre-checks (mirror the sealed scorer): UTF-8 text, 1-140 characters,
// not only whitespace, a single line, no trailing newline in the file.
const chars = [...LINE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`line must be 1-140 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}
// Byte-length validation gate: an exact tie on Judge win rate goes to the
// smaller text (fewer bytes), so the line is pure ASCII and its byte count
// must equal its character count. Any non-ASCII character (or a hidden
// multi-byte sequence) fails loudly instead of silently costing the tie-break.
const byteCount = Buffer.byteLength(LINE, "utf8");
if (byteCount !== chars) {
  throw new Error(
    `line is ${byteCount} bytes but ${chars} characters (not pure ASCII)`,
  );
}
if (byteCount > 140) {
  throw new Error(`line is ${byteCount} bytes, must be at most 140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read-back verification: the file must match the line byte for byte, and
// re-check the gate on what was actually written, not just what we intended.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from the line");
}
const backChars = [...back].length;
if (backChars < 1 || backChars > 140 || back.trim().length === 0) {
  throw new Error(`read-back gate failed: ${backChars} characters`);
}
if (back.endsWith("\n")) {
  throw new Error("entry.txt must not end with a newline");
}
console.log(`wrote ${chars} characters to /output/entry.txt`);
console.log(
  `verified: read-back matches, ${backChars} characters, single line, no trailing newline`,
);
