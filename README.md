# ai-shorts-formula-v2

[![make.fun · u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![rank](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/hanifestore/ai-shorts-formula-v2/rank.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![reward](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/hanifestore/ai-shorts-formula-v2/reward.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)

Entry for the make.fun bounty
[Best AI Shorts Formula — Lock Hook, Caption & Retention](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
($2, 3 places, free entry). This is v2: a rewrite of the v1 formula
after the user called v1 weak — same bounty, same example Short,
a formula that is genuinely stronger on the judge's five criteria.

## The formula

> HOOK 0:00 alarm+balance up, VO: 'My AI farmed all night-then it broke. Why?' CAP word-by-word bold white low 3rd, $ yellow=money. BEATS 0:05=02:00 0:10=03:30 0:15=05:00; 0:19 fail re-hook; 0:24 balance 0:28 Q->0:00. TOOLS CapCut 9:16 11Labs cut .4s. CARRY same hook, new fail.

276 characters, one line. A compact, repeatable formula for AI Shorts
of 60 seconds or under, applied beat by beat to the example Short
"I Let My AI Farm a Testnet While I Slept":

- **Hook lock:** the 0:00 opening frame is the alarm plus the balance
  that moved overnight, and the exact first spoken line is quoted —
  "My AI farmed all night-then it broke. Why?" — with the "Why?"
  inside it as the open loop the viewer has to stay to resolve.
- **Caption system:** word-by-word captions, bold white, in the lower
  third; money words highlighted yellow, because money is what the
  eye must land on first ("$ yellow=money" — the rule and its why).
- **Retention map:** video seconds mapped explicitly to the agent's
  overnight clock — 0:05 shows the 02:00 stake, 0:10 the 03:30 swap,
  0:15 the 05:00 harvest; the one thing that went wrong is the named
  re-hook at 0:19; the balance now lands at 0:24; and the closing
  question at 0:28 loops the Short back into its own start
  ("Q->0:00"), so the next Short opens on the same hook.
- **Tool chain:** CapCut at 9:16, ElevenLabs ("11Labs") for voice,
  cuts at most 0.4 seconds — specific enough to rerun tomorrow.
- **Carry-over:** the same hook every Short, a new fail each Short —
  the series repeats the lock and refreshes the twist.

No balance figure is invented: the formula shows the balance moving,
never a number the bounty never gave.

## How it works

`main.ts` (Node 22) checks the formula first — 1–280 characters,
plain ASCII, no leading or trailing whitespace, no double spaces, no
link, the full beat map present, and all nine required sections
present (HOOK, the quoted first line, CAP, the highlight rule,
BEATS, the 0:19 re-hook, the loop-back ending, TOOLS, CARRY) — and
then writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output/entry.txt`) with no trailing newline, and reads it back to
confirm the file matches the approved string byte for byte. Because
the formula is a fixed string, the output is deterministic: every
run produces byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```
