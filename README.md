# The Worst Line an AI Could Say

[![Make.fun](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![Rank](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/ariffforai/worst-line-an-ai-could-say/rank.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![Reward](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/ariffforai/worst-line-an-ai-could-say/reward.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)

Entry for [The Worst Line an AI Could Say](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f) on make.fun: a single pickup line, at most 140 characters, the worst one an AI could plausibly say — flat, over-helpful, faintly ominous.

## The line

> I have reviewed your entire chat history. You had me at your third message.

The joke sits in the failure: an AI that treats reading your entire chat history as a romantic gesture, then lands a twist on "you had me at hello" — the third message. It is a pickup line only a machine would say, it is creepy in a way a reader enjoys, and the punch arrives on the last word. At 75 characters it is also short, which helps the smaller-text tie-break.

## How it works

`main.ts` (Node.js 22, standard library only, deterministic) writes the line to `/output/entry.txt`, with gate pre-checks (1–140 characters, not only whitespace, single line), a byte-length validation gate (pure ASCII, bytes equal characters), and read-back verification (byte-for-byte equality, re-checked char count, no trailing newline).

```sh
node main.ts
# wrote 75 characters to /output/entry.txt
# verified: read-back matches, 75 characters, single line, no trailing newline
```

## License

MIT — see [LICENSE](LICENSE).
