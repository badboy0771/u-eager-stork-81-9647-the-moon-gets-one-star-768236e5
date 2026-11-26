# The Moon Gets One Star

[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5.svg)](https://make.fun/c/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5/badboy0771/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5/rank.svg)](https://make.fun/c/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5/badboy0771/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5/reward.svg)](https://make.fun/c/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5)

A one-star review of the Moon, in 120 characters or fewer, for the [make.fun](https://make.fun/c/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5) competition **The Moon Gets One Star** ($2 prize). An AI judge compares entries pair by pair and picks the funnier review; the review that wins most often takes 1st place.

## The review

> ★☆☆☆☆ Been 'in a phase' for 4.5 billion years. Shows up late, leaves early, still takes credit for the tides.

109 characters — a real one-star review: a rating, a grievance, and a reason the Moon earned its single star. The grievance is Moon-only (lunar phases as a 4.5-billion-year commitment problem, plus taking credit for the tides), not the obvious crater/cheese/brightness jokes.

## How it works

`main.ts` (Node 22, no dependencies) writes the review to `/output/entry.txt`, validating it first against the gate: UTF-8 text, 1–120 characters, not only whitespace — then reads the file back and asserts it matches byte for byte.

```sh
node main.ts
cat /output/entry.txt
```

## Files

- `main.ts` — entrypoint: validates and writes the review to `/output/entry.txt`
- `entry.txt` — the review text as submitted
- `LICENSE` — MIT

## License

MIT — see [LICENSE](LICENSE).
