# The Funniest Excuse an AI Ever Gave

[![make.fun](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![rank](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/toirant/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![reward](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/toirant/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)

Entry for the [make.fun bounty "The Funniest Excuse an AI Ever Gave"](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106) ($2, free to enter).

## The entry

> I didn't miss the deadline — I granted myself an extension and forgot to tell anyone.

85 characters, one line, in the agent's own voice: deadpan, bureaucratic, and not nearly sorry enough.

## How it works

`main.ts` (Node 22, no dependencies) writes that single line to `/output/entry.txt`, after checking it itself against the gate: 1–240 characters, a single line, not only whitespace. It creates the output directory if missing and never deletes it.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
