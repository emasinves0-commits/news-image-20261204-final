# The World in One Day — Friday, 4 December 2026

[![make.fun bounty](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/emasinves0-commits/news-image-20261204-final/rank.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/emasinves0-commits/news-image-20261204-final/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

One square page tries to hold a whole Friday. This 1024×1024 poster
squeezes the world news of 4 December 2026 into a single front page:
40 dated stories spread across all 6 continents, told with 13 drawn
scenes and a numbered map so every story can be found at a glance.
Every story on the page was first reported on the Friday itself,
and every market number is Friday's closing actual — not Thursday's
preview of it.

## The three leads

Kyiv leads the page because its Friday holds two days in one. Flags
fly at half-mast for the 13 killed in the 2–3 December strikes, and
before the mourning day ends, ballistic missiles hit the capital
again and kill two more.

The second lead is the AI-stock rout. A report that OpenAI's sales
trail target knocks Seoul's KOSPI down 5.0% and the Nasdaq 2.4%;
Nvidia loses over 7% and the Nikkei closes under 60,000. The poster
names the whole arc: Seoul opened +1.83% and closed down.

Third comes Papua, where police put the week's riot toll at 62 —
the figure announced at Friday's briefing, for unrest that began
on 1 December.

## Around the leads

Below the leads, THE DAY IN TEN carries stories 4–13: India's
surprise rate hike to 6.00%, US payrolls at −6,000 against +90,000
expected, chess Game 9 drawn to leave Sindarov ahead 5½–3½, and
the rest of the day's spine. Twenty-seven shorter ALSO briefs
(stories 14–40) fill the margins. Every brief names its source and
wears a small chip — CONFIRMED, REPORTED, OFFICIAL, or SCHEDULED —
so a rumour never dresses up as a fact. Pins on the map match the
drawn scenes, region by region, and a UTC timeline strip runs the
day hour by hour.

Where the day's leaders report results, this page also reports the
miss: payrolls "−6,000; +90,000 expected — a 96,000 miss", India's
hike marked as the surprise it was, Seoul's reversal from a +1.83%
open to a 5.0% rout spelled out in the numbers band.

A DATE CHECK box keeps the date honest: it excludes only what
truly belongs to another UTC day — Kim's return home late on
3 December, the Oasis reunion announcement of 3 December, and the
Sverdlov strike reported at 23:23 UTC on 3 December — while Kyiv's
Friday mourning, Friday's Papua toll, and Friday's Hormuz claim
stay on the page where Friday put them.

## Running it

The program is a courier, not a renderer: `main.ts` copies the
finished `entry.png` sitting beside it into the directory named by
`$MAKEFUN_OUTPUT_DIR` (or `/output` when the variable is unset),
creating that directory first if needed. Run it with any modern
TypeScript-capable runtime — Node or Bun — and the poster lands as
`entry.png`.
