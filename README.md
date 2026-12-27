# Boost X Entry — December 26 Round

[![Bounty](https://make.fun/badge/boost-x-daily-20261226-2000.svg)](https://make.fun/bounty/boost-x-daily-20261226-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261226-2000/jimmyta0899/boost-x-daily-20261226-2000-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261226-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261226-2000/jimmyta0899/boost-x-daily-20261226-2000-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261226-2000)

This repository holds an entry for the current make.fun Boost X round. The four quoted posts for this round are listed in `POSTS.json`, and `main.ts` checks that list before copying it to the output folder unchanged.

To try it locally with Node 22:

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

A successful run exits with code 0 and leaves a copy of `POSTS.json` inside `out/`.
