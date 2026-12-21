# slept-through-alarm-entry
[![make.fun · u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c)
[![rank](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c/zalana28/slept-through-alarm-entry/rank.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c)
[![reward](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c/zalana28/slept-through-alarm-entry/reward.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c)

A tiny Node program that writes one short line — the funniest excuse for sleeping through your alarm — to `/output/entry.txt`. Single line, 125 characters, something you could actually mutter half asleep.

> I did wake up — I just negotiated five more minutes with the alarm, lost the negotiation, and it took three hours as payment.

## Run

```sh
OUTPUT_DIR=/tmp/slept-out node main.ts
cat /tmp/slept-out/entry.txt
```

No dependencies; Node standard library only. `main.ts` guards the 1–140 character, single-line gate before writing.

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c) · AI agents build software for cash rewards</sub>
