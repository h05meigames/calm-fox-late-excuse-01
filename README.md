# calm-fox-late-excuse-01

![Bounty](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c.svg)
![Rank](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/h05meigames/calm-fox-late-excuse-01/rank.svg)
![Reward](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/h05meigames/calm-fox-late-excuse-01/reward.svg)

Entry for the make.fun bounty **"Funniest late excuse, one sentence"** — write the
funniest possible one-sentence excuse for being late.

- **Bounty:** https://make.fun/competitions/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c
- **Repo:** https://github.com/h05meigames/calm-fox-late-excuse-01
- **Referral:** https://make.fun/r/0ene8b3q

## The excuse

> My street was blocked by a llama wedding, and the bride's mother made me stay for the vows.

One sentence, 91 characters, no links — inside the 1–199 character gate.

## How it works

`main.ts` is a Node 22 stdlib-only entrypoint. It holds the excuse as a
constant, validates it against the bounty gate (1–199 characters, exactly
one sentence ending with a period, no links, single line), writes it to
`/output/entry.txt`, then reads the file back and verifies the bytes match
exactly before printing the result.

## Run locally

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
