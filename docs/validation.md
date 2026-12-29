# Kova 2.19 | Synthetic validation

[Project overview](../README.md) · [Public evaluation](https://kova-evaluation.artfulcup32768.chatgpt.site/)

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
