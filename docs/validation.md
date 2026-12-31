# Kova 2.21 | Synthetic validation

[Project overview](../README.md) · [Public evaluation](https://kova-trial.pages.dev/)

## Reproduce the public trial

The Cloudflare trial runs Kova 2.21. The [independent review guide](https://kova-trial.pages.dev/evaluate) uses 62 fictional postings from dataset 2.17. Record your decisions from the [case data](https://kova-trial.pages.dev/cases.json) before opening [Kova’s results](https://kova-trial.pages.dev/results.json). The results show what the engine decided. An independent reviewer still needs to assess whether those decisions were justified.

For a separate import test, open **My imports** in a fresh tab and load the [retail sample](https://kova-trial.pages.dev/retail.zip). The deployed app produced the following results on 31 December 2026.

| Check | Observed result |
| --- | --- |
| Preview and saved Overview | 120 credits, 9 investigations |
| Flagged credits | 10, including two grouped into one investigation |
| Estimated amount at risk | KES 12,500.25 |
| Credits awaiting funding verification | KES 86,682.11 across 2 cases |
| Full audit | 119 case records, including 9 flagged |
| Browser downloads | PDF, Excel and CSV completed |

Amounts awaiting verification represent the full value of credits with unknown exposure. Keep them separate from estimated risk and confirmed loss.

## What changes when the workspace has history?

I tested the same 1,000 synthetic credits in two settings. A fresh workspace produced no alerts. Importing Batch 05 after Batches 03 and 04 produced 40 staff-history alerts on the new credits. All 40 had zero estimated funding exposure. The rule compares a posting with at least five comparable earlier postings and flags values at least three times the median. Prior samples and staff duties need review before drawing conclusions.

| Replay | Result |
| --- | --- |
| Batch 03, Excel copy of Batch 02 | 164 credits, 163 case records, 12 open, KES 11,845.25 estimated exposure and KES 6,750.00 awaiting verification |
| Batch 04, added after 03 | 90 funded credits, five approval exceptions, KES 0 funding variance |
| Batch 05, fresh and after 03–04 | 728 automatic and 272 manual credits. KES 5,812,381.90 gross less KES 19,556.67 in fees reconciled to KES 5,792,825.23 net |

Batch 03 checks file compatibility. It repeats the same transactions as Batch 02. Batch 05 has a uniform two-minute decision-to-posting interval across all manual credits. These fixtures cannot establish real-world detection accuracy or typical processing times.

## Reading the reports

Open **Reports** and select Fraud & Risk, Finance & Reconciliation or Payments Operations. The views share evidence and are available to every trial reviewer. Select a metric to inspect the underlying cases. Date filters use the earliest posting in each case. Prior history remains available for investigation.

- **Fraud & Risk** separates funding exposure from controls. For Q40053, Lead2 rejected the credit two minutes before OP1 posted it. The funds matched. The approval still requires escalation.
- **Finance & Reconciliation** reports available amounts and coverage. An unknown loss stays unverified. A partial fee total cannot certify a full settlement.
- **Payments Operations** shows manual processing, approval coverage, pending deadlines and observed response times. The trial clock starts at import.

### Reporting downloads in 2.21

I added three formats for different review tasks. In **Reports**, select a team view, import, date range and export mode. The PDF and workbook charts reflect the exported selection. Select one currency for PDF, Excel or CSV when the workspace has more than one. The metric drill-down only changes the on-screen list.

| Format | What to check |
| --- | --- |
| PDF | A one-page A4 summary includes status counts, a chart for the selected team, metrics and coverage. |
| Excel | Summary includes two native charts. Cases and Postings have separate filters. For Batch 03 expect 163 cases and 164 postings. |
| CSV | One row per case, with amounts in major currency units. A blank amount means unknown. Use Excel or JSON for individual postings. |

Automated checks generated 12 sets of PDF, Excel and CSV files across three views and four replay conditions. I compared the CSV and workbook credit totals, parsed the PDFs and checked both workbook charts. Batch 05 totalled KES 5,812,381.90 in both import sequences. The report files are created locally in the browser.

### Export checks

Version 2 JSON contains `meta` and `cases`. Compare `meta.exportedCount` with the length of `cases`. The SHA-256 checksum covers the UTF-8 bytes of JavaScript `JSON.stringify(cases)` in exported order. It detects accidental changes and provides no proof of authorship. Amounts are in minor units by currency. A positive `approvalLagSeconds` means the decision preceded the posting. A zero interval cannot resolve order within the recorded precision. Reports also offers the legacy array format.

## Earlier testing in 2.19

I reviewed the baseline and two individual cases in the second batch on 29 December 2026. An automated replay then checked the updated engine with the same files, in order. The second column of results includes the first import.

| Measure | Batch 01 alone | Batches 01 and 02 together |
| --- | ---: | ---: |
| Wallet credits | 48 | 212 |
| Review decisions | 48 | 211 |
| Supported credits | 48 | 199 |
| Open investigations | 0 | 12 |
| Credit volume | KES 268,847.75 | KES 1,350,192.07 |
| Estimated exposure | KES 0.00 | KES 11,845.25 |
| Credit value awaiting funding verification | KES 0.00 | KES 6,750.00 |

Two credits shared one receipt and one decision. This explains why 212 postings produced 211 decisions. The KES 6,750 is the value of credits whose exposure remains unknown. Adding it to the estimate would assume the full amounts are unsupported.

## What the walkthrough changed

- **Clean baseline.** All 48 credits matched, yet Overview showed zero supported credits. The importer had classified every unflagged result as context. The revised check requires funding evidence and qualifying approval for manual credits. The replay also reconciled KES 935.19 in provider fees against KES 267,912.56 net settlement.
- **Q20025.** OP3 posted and approved the credit. The approval existed in the source but was absent from the timeline. The revised view includes the reviewer, decision time and source row so an investigator can see the conflict.
- **Q20046.** A failed provider record triggered a severe case. The investigator can now compare expected settlement with the recorded failure. Confirming loss requires further evidence.

## Limits

The replay checked the counts and amounts above and preserved the prior batch’s decisions. Only two cases received a detailed manual walkthrough in Batch 02. These tests do not establish recall, production readiness or time saved. No live customer records were used.
