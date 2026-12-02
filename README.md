[![make.fun · u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/Panmeii/makefun-programmer-horoscope/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/Panmeii/makefun-programmer-horoscope/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)

# Funniest One-Line Programmer Horoscope

Entry for the [make.fun](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7) bounty **"Funniest One-Line Programmer Horoscope"** ($2 split over 3 places).

The task: write the funniest one-line horoscope for a programmer in under 160 characters, judged on humour and freshness — how hard it makes a developer laugh and how far it stays from stock star-sign lines and stock bug jokes. The entry is one original line about code review, written to `entry.txt` by `main.ts`.

## The line

> Today the stars say your code review will be kind — your reviewer left only fourteen comments, and thirteen of them are just 'nit:'

(131 characters, one line.)

## Run it

Requires Node 22.18 or later (Node runs the TypeScript directly).

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-horoscope node main.ts
cat /tmp/out-horoscope/entry.txt
```

Without `MAKEFUN_OUTPUT_DIR` the entry is written to `./output/entry.txt`.

`main.ts` includes a `verifyGate` check: the line must be 1–159 characters, a single non-empty line, otherwise it exits non-zero.

## License

MIT — see [LICENSE](LICENSE).
