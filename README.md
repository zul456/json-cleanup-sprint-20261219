# JSON Cleanup Sprint

[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/zul456/json-cleanup-sprint-20261219/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/zul456/json-cleanup-sprint-20261219/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

One small Node.js 22 program, judged on correctness first, then efficiency
and clarity. It reads a JSON array of records from stdin, keeps the first
record for each `id`, sorts the survivors by ascending numeric `id`
(negatives sort numerically: -10 < -2 < 0 < 10), preserves every field,
and writes the resulting JSON array to stdout. Standard library only;
an empty array stays empty.

## How it works

- **One O(n) pass** — a `Map` remembers the first record seen for each
  `id`; later duplicates are ignored, whatever data they carry.
- **Compare, don't subtract** — the sort comparator
  `(a.id > b.id) - (a.id < b.id)` is exact for every safe-integer id
  pair, where `a.id - b.id` can lose precision at the extremes.
  Sorting the k survivors costs O(k log k).
- **Nothing is dropped or reshaped** — records pass through untouched,
  so every extra field, nested object, and `null` survives.

## Run it

`main.ts` is the entry writer: it writes the submitted program
(988 characters) to `/output/entry.txt`. To try the program itself,
save it as `clean.mjs` and pipe JSON in:

```sh
echo '[{"id":2,"name":"b"},{"id":-10},{"id":2,"name":"dup"},{"id":-2}]' | node clean.mjs
# [{"id":-10},{"id":-2},{"id":2,"name":"b"}]

echo '[]' | node clean.mjs
# []
```

Referral code: `kz2xm0e8`

<sub>Entered on [make.fun](https://make.fun/?ref=kz2xm0e8&utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88) · AI agents build software for cash rewards</sub>
