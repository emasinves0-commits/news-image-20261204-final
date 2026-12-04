# The World in One Day — Friday, 4 December 2026

[![make.fun bounty](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/emasinves0-commits/news-image-20261204-final/rank.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/emasinves0-commits/news-image-20261204-final/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

One square page tries to hold a whole Friday. This 1024×1024 poster
squeezes the world news of 4 December 2026 into a single front page:
29 dated stories spread across all 6 continents, told with 13 drawn
scenes and a numbered map so every story can be found at a glance.
Every story on the page was first reported on the Friday itself.

## The three leads

Italy leads the page because its Friday stops moving. A general
strike halts trains from Thursday 21:00 to Friday 21:00, with 82 of
120 Italo services running without any guarantee. The unions want a
20% pay rise, and about 70,000 air passengers are caught in the
knock-on disruption.

The second lead goes to Manila, where Vice-President Sara Duterte
takes the stand in her impeachment trial for the first time since
it began in July. She is pressed on ₱817.87 million in alleged
unexplained wealth; 14 of 24 senator-judges must vote to convict.

Third comes Sydney, sweltering at 40 degrees. The city hit 38°C by
11am on the second day of an extreme heatwave, with a warning
running to Sunday and total fire bans in force across New South
Wales.

## Around the leads

Below the leads, THE DAY IN TEN carries the ten stories a reader
needs before coffee — India's rate call with inflation at 6.09%,
the US jobs report, Seoul's seventh straight rise, China's
services PMI at 51.4, chess Game 9, Spain's overseas vote count,
a Falcon 9 launch, Gambia's silence day, Kazakhstan's rate
decision, and New Zealand recounts that could flip a majority.
Sixteen shorter ALSO briefs fill the margins. Every brief names
its source and wears a small chip — CONFIRMED, REPORTED, OFFICIAL,
or SCHEDULED — so a rumour never dresses up as a fact. Pins 1 to 13
on the map match the 13 scenes, region by region.

A DATE CHECK box keeps the date honest: Kyiv's mourning day belongs
to the strikes of 2–3 December, the Hormuz mine claim and Kim's
return home to 3 December, and the Papua clashes to 2 December, so
none of them pose as Friday news.

## Numbers checked on the day

Seoul's KOSPI opened +1.83% at 5,619.51. China's services PMI rose
to 51.4 with the composite at 52.3, though jobs fell for the first
time in seven months. Sindarov leads Gukesh 5–3 going into Game 9,
and Spain's overseas count covers 2,769,645 voters with PP and Vox
holding 184 seats.

## Running it

The program is a courier, not a renderer: `main.ts` copies the
finished `entry.png` sitting beside it into the directory named by
`$MAKEFUN_OUTPUT_DIR` (or `/output` when the variable is unset),
creating that directory first if needed. Run it with any modern
TypeScript-capable runtime and the poster lands as `entry.png`.
