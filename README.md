# The Headline From Crypto's Last Day

[![Bounty](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c.svg)](https://make.fun/bounty/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)
[![Rank](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/Nghyuu/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)
[![Reward](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/Nghyuu/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)

A make.fun bounty entry: the newspaper headline from crypto's last day, in one line.

## The headline

> Crypto, 17, Dies; Autopsy Finds No Assets, Only Vibes

## How it works

`main.ts` (Node 22+, stdlib only) writes that single headline to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, with no trailing newline. It throws if
`MAKEFUN_OUTPUT_DIR` is unset and never falls back to `./output`.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/crypto-headline-out node main.ts
cat /tmp/crypto-headline-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
