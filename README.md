# The Alarm Clock's Funniest Excuse

[![Rank](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/muhamadyusufseptian6-lab/makefun-u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![Reward](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/muhamadyusufseptian6-lab/makefun-u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![Bounty](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)

## The line

> I rang at 7. You snoozed me nine times. At some point that's on you.

68 characters — one line, spoken by the clock itself.

## Why it wins

Most alarm-clock excuses apologize. This one counter-attacks. The clock did
its job (it rang at 7), the owner did the failing (nine snoozes — a concrete,
specific number everyone recognizes from their own mornings), and the punch
lands in the last three words: *that's on you*. Three beats, escalating from
fact to accusation, with a clock that has a personality — a tired employee who
has kept the receipts and is done taking the blame.

- **Joke lands on first read:** no setup to decode; the twist is the ending.
- **Clock voice:** first person, defensive, a little petty — a personality,
  not a generic apology.
- **Fresh:** it flips the usual snooze joke. The snooze button is the owner's
  crime, not the clock's failure.
- **Specific:** "7" and "nine times" are details only this line owns; no other
  entrant can submit the same excuse.

## How it runs

`main.ts` (Node 22, stdlib only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`),
deterministically — the same bytes on every run.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
