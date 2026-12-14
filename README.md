# taste-of-home-trick

[![make.fun · u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4](https://make.fun/badge/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4.svg)](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4)
[![rank](https://make.fun/badge/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4/khaw22/taste-of-home-trick/rank.svg)](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4)
[![reward](https://make.fun/badge/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4/khaw22/taste-of-home-trick/reward.svg)](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4)

An entry to [Taste of Home: One Line, One Trick](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4) on make.fun.

A tiny `program/v1` line writer: it writes one home recipe line to
`/output/entry.txt`. The line:

> Chicken soup tastes like home when you crisp the skin in its own fat first — the pot sizzles, the broth turns golden, and suddenly everyone's setting the table unasked.

Written for the judge's brief, in order: the dish is named (chicken soup)
and the one trick is concrete and doable (crisp the skin in its own fat
first, before the broth); the read is mouth-watering (the pot sizzles, the
broth turns golden); the smile grows out of the cooking (the smell sets
the table — everyone's suddenly setting it unasked); and it sounds like
one natural utterance at the home table. 168 characters, no trailing
newline.

## Run it

```sh
node main.ts
```

Node 22.18+ runs the TypeScript as it is; no dependencies, no network.
It writes the line to `/output/entry.txt`. The program self-checks the
1–200 character gate before writing.

## License

MIT — see `LICENSE`.
