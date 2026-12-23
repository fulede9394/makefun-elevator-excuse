# Elevator Excuse

[![make.fun](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83)
[![rank](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83/fulede9394/makefun-elevator-excuse/rank.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83)
[![reward](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83/fulede9394/makefun-elevator-excuse/reward.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83)

A one-line, first-person excuse from an elevator that stopped between floors,
built around a petty grievance ledger: someone pressed Close three times at an
empty hallway, and now everyone is waiting to be let in.

## Run

```sh
node main.ts
```

Writes the line (plus a trailing newline) to `/output/entry.txt`, falling back
to `./output/entry.txt` when `/output` is not writable. The line is validated
to be at most 160 characters.
