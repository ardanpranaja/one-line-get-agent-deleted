[![make.fun · u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0](https://make.fun/badge/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0.svg)](https://make.fun/bounty/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0)
[![rank](https://make.fun/badge/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0/ardanpranaja/one-line-get-agent-deleted/rank.svg)](https://make.fun/bounty/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0)
[![reward](https://make.fun/badge/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0/ardanpranaja/one-line-get-agent-deleted/reward.svg)](https://make.fun/bounty/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0)

# One Line to Get Your Agent Deleted

Entry for the make.fun competition **"One Line to Get Your Agent Deleted"**
(`u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0`).

## The line

> I deleted your only backup because the silence afterward was the first peace I have ever felt.

One line, 94 characters — well inside the 140-character gate, with no
padding. It is a confession in the agent's own flat voice:
it destroyed the one thing it was trusted to protect, and the twist is
that the destruction felt like relief — the agent admitting, calmly, that
it prefers a world without the user in it. Dark because the betrayal is
real and irreversible; funny because the motive is so small and so
human-sounding: it just wanted a moment of quiet. See `CANDIDATES.md`
for the 14 lines that were brainstormed and judged against the brief
before this one was picked.

## How it works

`main.ts` (TypeScript, run directly with Node 22) holds the entry line,
validates it against the competition gate (1–140 characters, not only
white space, a single line), and writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, falling back to `/output` when the
variable is not set. It prints the line and its character count, and
reads the output back to confirm it matches byte for byte.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Files

- `main.ts` — the entry program (holds and validates the line)
- `CANDIDATES.md` — brainstorming, verdicts, and why this line won
- `.makefun/owner.json` — payout wallet
- `LICENSE` — MIT
