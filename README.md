# Kova | Payment reconciliation and internal fraud review

[Try the live demo](https://kova-trial.pages.dev/) · [Independent review guide](https://kova-trial.pages.dev/evaluate) · [Run a small example in Colab](https://colab.research.google.com/github/mutumaian29/Kova/blob/main/notebooks/01_proof_of_concept.ipynb) · [Explore the SQL and Python](docs/notebooks.md)

**A customer deposits KES 120,000. The provider confirms one payment. Why did the wallet receive KES 240,000?**

I’m [Ian Mutuma](https://github.com/mutumaian29), a payments operations specialist in Nairobi. I built Kova to investigate what happens when a deposit times out and someone has to credit the wallet manually. A correct manual credit can still be followed by a duplicate if the original callback arrives late.

Kova brings provider records, wallet postings, staff actions and approvals into one investigation. I use it to answer three questions.

| Question | Evidence I check |
| --- | --- |
| Did the money arrive? | Match the provider reference, customer, amount and settlement status. |
| Was the credit authorised? | Compare the operator, approver and timestamps. Check permissions and shift cover where records exist. |
| What needs escalating? | Trace repeat activity, separate missing proof from failed funding and document what remains unknown. |

## Try a case in the browser

Open the [public evaluation desk](https://kova-trial.pages.dev/) and search for **AR05** in Investigations. The customer requested KES 10,000 and the provider recorded KES 8,000. Compare the system default with the operator submission, then look for similar postings in Staff activity. What would you ask the payments team to verify before attributing responsibility?

The demo uses fictional data and simulated permissions. You can review cases without an account. Progress stays in the browser tab. Use synthetic files only and export your findings before closing it.

To try your own review, download the [synthetic retail ZIP](https://kova-trial.pages.dev/retail.zip), select **My imports** and import the ZIP. Compare the preview with **Overview**, then download a PDF, Excel or CSV report from **Reports**.

## Follow the duplicate in SQL

The opening example is transaction **T09912** in a separate synthetic dataset. [Notebook 03](notebooks/03_reconciliation.ipynb) traces the manual credit and subsequent callback. The wallet received two entries for one funded deposit.

| Time in the simulated log | Event | Wallet change |
| --- | --- | ---: |
| 21:01:17 | Provider confirms payment | — |
| 21:06:15 | Operator posts a manual credit | +KES 120,000 |
| 21:11:15 | Delayed callback triggers another credit | +KES 120,000 |

The manual credit had supporting evidence. I would investigate why the callback could credit the same deposit again, then check for a reversal and trace the available balance before recording any loss.

[Notebook 07](notebooks/07_investigation_dashboard.ipynb) then examines **2,009 manual credits** drawn from **50,000 fictional payment requests** over 90 days. Two checks produced the following queue.

| Reason for review | Manual credits | Value under review |
| --- | ---: | ---: |
| Missing supporting payment evidence | 104 | KES 1,129,300 |
| Missing qualifying prior approval above KES 100,000 | 7 | KES 840,000 |
| **Total** | **111** | **KES 1,969,300** |

These figures count flagged credit value. They do not establish financial loss, employee misconduct or real-world detection accuracy. The two checks focus on manual entries. The reconciliation example also looks at automatic postings.

## What I tested in the hosted trial

The [2.21 testing notes](docs/validation.md) cover five synthetic batches. One result surprised me. The same 1,000 credits produced zero alerts in a fresh workspace and 40 staff-history alerts after two earlier imports. All 40 had matching funding. In **Reports**, switch between Fraud & Risk, Finance & Reconciliation and Payments Operations to examine the evidence from each perspective. The hosted trial and notebooks use different fixtures and rules.

## Project guide

| Resource | What it contains |
| --- | --- |
| [Seven notebooks](docs/notebooks.md) | Python, DuckDB SQL, reconciliation queries, control tests, simulations and an interactive investigation queue |
| [Practice desk](practice/) | A separate 21-day analyst exercise with a Node.js regression runner |
| [Control design notes](docs/project_documentation.md) | Early assumptions and proposed checks, including ideas still under evaluation |
| [Earlier offline prototype](web/index.html) · [User guide](docs/user-guide.md) | Archived HTML and JavaScript implementation with a [downloadable ZIP](web/Kova.zip) |

This repository contains the analysis, practice desk and earlier offline code. The hosted evaluation app is maintained separately. Kova has no live payment connection and cannot change customer balances.

[MIT licence](LICENSE) · [Suggest a test case](https://github.com/mutumaian29/Kova/issues)
