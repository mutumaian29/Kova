# Kova simulation desk

Download [index.html](https://github.com/mutumaian29/Kova/raw/refs/heads/main/practice/index.html) and open it locally in a current browser. Everything runs offline. Use synthetic information only.

Each day has eight records. Inspect the evidence, select a response, record the reason and reference, and log any handoffs. After submission compare your answer with the practice key. Export your log before leaving. Local storage is unencrypted and browser dependent.

| Days | Goal |
|---|---|
| 1–7 | Review independently. Establish the baseline for errors and handoffs. |
| 8–14 | Compare the suggested response with your own assessment. Note misleading suggestions. |
| 15–21 | Review without hints again. Review disagreements and repeat any failed software checks. |

The five simulated issues cover missing origin, related profiles, altered or replayed callbacks, retry duplicates and temporary limit changes. Three ordinary controls test unnecessary referrals. The simplified evaluator runs only on the generated examples. It reads simulated status fields and does not authenticate messages or identities. It cannot move funds. The full investigation rules and operational thresholds are excluded from this public exercise.

Run `node practice/run.cjs 1` from the repository root for one day, or omit the number for the 21-day regression suite. Requires Node 20+ and no packages. Each test checks both routing and potential excess. Null means unknown. Results are in whole synthetic KES. Day 1 is 25 December 2026 in Nairobi, day 21 is 14 January 2027. Select any day manually.

Amounts and order vary. Repeated patterns and visible answer keys mean this exercise cannot measure field accuracy. Review time starts on the latest visit to a record and includes idle time. To measure improvement, use separate unseen cases with independent adjudication and randomised spreadsheet versus Kova assignments.
