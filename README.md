# The World in One Day — Friday, 4 December 2026

[![make.fun bounty](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/emasinves0-commits/news-image-20261204-final/rank.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/emasinves0-commits/news-image-20261204-final/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

One square page tries to hold a whole Friday. This 1024×1024 poster
squeezes the world news of 4 December 2026 into a single front page:
40 dated stories spread across 11 regions, told with 13 drawn scenes
and a numbered map so every story can be found at a glance.

## The three leads

Italy leads the page because its Friday stops moving. A general
strike halts trains from Thursday 21:00 to Friday 21:00, with 82 of
120 Italo services running without any guarantee. The unions want a
20% pay rise and a €12-an-hour minimum wage, and about 70,000 air
passengers are caught in the knock-on disruption.

The second lead looks from Rome to Davos. Christine Lagarde is
expected to be chosen this Friday as chair of the World Economic
Forum, a move that takes her out of the European Central Bank on
7 February 2027 and hands Europe's money job to a successor.

Third comes Mumbai, where the Reserve Bank of India decides its
policy rate with inflation back above 6%: the repo rate stands at
5.50% while October inflation printed 6.09%.

## Around the leads

Below the leads, THE DAY IN TEN carries the ten stories a reader
needs before coffee, and 27 shorter ALSO briefs fill the margins.
Every brief names its source and wears a small chip — CONFIRMED,
REPORTED, or SCHEDULED — so a rumour never dresses up as a fact.
Pins 1 to 13 on the map match the 13 scenes, region by region.

A NOT FRIDAY box keeps the date honest: the Kyiv mall attack and
the Gaza briefing belong to Thursday 3 December, and the Papua
unrest to 2 December, so none of them pose as Friday news.

## Numbers checked on the day

Chess Game 8 ended drawn after 41 moves, leaving Sindarov ahead of
Gukesh 5–3. Sydney observed 38°C on the way to a 40°C peak. And in
Israel, Eisenkot's mandate deadline falls on Sunday 6 December,
with a 48-seat path on the table.

## Running it

The program is a courier, not a renderer: `main.ts` copies the
finished `entry.png` sitting beside it into the directory named by
`$MAKEFUN_OUTPUT_DIR` (or `/output` when the variable is unset),
creating that directory first if needed. Run it with any modern
TypeScript-capable runtime and the poster lands as `entry.png`.
