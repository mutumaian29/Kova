# SentinelPay

SentinelPay uses Python and DuckDB to compare payment provider records with wallet activity and flag duplicate or unsupported credits across 50,000 simulated payment requests.

## Try the offline dashboard

Open [web/index.html](web/index.html) on GitHub, choose Download raw file and open the downloaded HTML in a modern browser. No installation, account or Colab session is required. Choose a demo profile and search for T12719. You can escalate the case, reassign it in Team workload and review the financial summary in Executive overview.

This self-contained snapshot uses the 2,009 synthetic manual credits and 111 flags from notebook 17. Replay is independent of the training queue. Roles simulate workflows without authentication. Export the JSON log before refreshing or closing the tab. Changes stay in memory and do not sync with Colab.

## Review your own data

Choose **Upload your data** in the downloaded HTML file. Try sample files or download blank CSV and Excel templates. Select one or more files, review column mappings and thresholds, then run available checks. Expand coverage and quality details before interpreting results. The upload queue is independent of the demo. It exports a PDF review and a JSON file with exact identifiers and amounts in hundredths.

### Guided investigations in V3

An executive summary opens after the checks. The immediate queue prioritises reported recovery opportunities, severe scores, possible duplicate credits and denied permissions. The optional recoverable_amount field on Adjustments or Ledger represents funds linked to that specific credit. Verify availability before any decision. A withdrawal record alone cannot establish recoverability.

Select a case to see recommended teams, evidence sources and a checklist for each row. Groups use customer, currency and calendar day. Without that information the app uses reference and currency or a single record. These groups are review aids. All flagged rows remain accessible. Export executive, immediate and case PDFs or save the checklist log before rerunning. Notes live in memory. Large numbers of flags require additional browser memory.

You can also select an ordinary ZIP directly. Standard mode accepts CSV and XLSX inside a ZIP. Large import accepts zipped CSV files. Limits apply after extraction. Keep one table per type. Password-protected archives, nested ZIPs and DuckDB archives are unsupported. Review the suggested mappings before analysis.

Use only authorised anonymised inputs. Processing is local in the browser. Standard mode accepts Excel or CSV up to 120,000 combined rows, 10 MB per file and 60 MB of expanded workbook XML. Large import reads up to 1,000,000 combined CSV rows and 250 MB on a desktop browser. Use one file per table in large mode. The detailed bulk PDF and individual flag preview show up to 150 flags and 25 exclusions. The guided queue covers all flags. Export JSONL for all findings. Available memory and file complexity affect capacity.

Use one table per type, plain values, local timestamps and the final payment status. Currency totals stay separate. The KES limit applies only to KES. Enter additional limits to check other currencies. Approval, provider, duplicate, transaction, permission, shift and frequency checks depend on mapped fields. Withdrawal summaries are customer context only. Never add flagged totals across tables. Missing or excluded records can cause gaps and no flag proves misconduct.

The HTML includes Papa Parse 5.5.3 and fflate 0.8.2 with their licence notices. No CDN or paid service is required.

## Run the notebooks

| Notebook | Open in Google Colab |
| --- | --- |
| [01. Investigate a deposit discrepancy](notebooks/01_proof_of_concept.ipynb) | [![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/mutumaian29/SentinelPay/blob/main/notebooks/01_proof_of_concept.ipynb) |
| [02. Set up the wallet database](notebooks/02_database_setup.ipynb) | [![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/mutumaian29/SentinelPay/blob/main/notebooks/02_database_setup.ipynb) |
| [03. Generate 90 days of activity](notebooks/03_synthetic_data.ipynb) | [![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/mutumaian29/SentinelPay/blob/main/notebooks/03_synthetic_data.ipynb) |
| [04. Reconcile payments and wallet credits](notebooks/04_reconciliation.ipynb) | [![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/mutumaian29/SentinelPay/blob/main/notebooks/04_reconciliation.ipynb) |
| [05. Check manual credits and approvals](notebooks/05_employee_controls.ipynb) | [![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/mutumaian29/SentinelPay/blob/main/notebooks/05_employee_controls.ipynb) |
| [06. Review employee behaviour](notebooks/06_behavioural_analysis.ipynb) | [![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/mutumaian29/SentinelPay/blob/main/notebooks/06_behavioural_analysis.ipynb) |
| [07. Verify deposits and compare rules](notebooks/07_context_review.ipynb) | [![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/mutumaian29/SentinelPay/blob/main/notebooks/07_context_review.ipynb) |
| [08. Separate payment decisions from case review](notebooks/08_hybrid_review.ipynb) | [![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/mutumaian29/SentinelPay/blob/main/notebooks/08_hybrid_review.ipynb) |
| [09. Measure decision speed and payment delays](notebooks/09_payment_speed.ipynb) | [![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/mutumaian29/SentinelPay/blob/main/notebooks/09_payment_speed.ipynb) |
| [10. Measure customer impact](notebooks/10_customer_impact.ipynb) | [![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/mutumaian29/SentinelPay/blob/main/notebooks/10_customer_impact.ipynb) |
| [11. The overnight shift](notebooks/11_resilience.ipynb) | [![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/mutumaian29/SentinelPay/blob/main/notebooks/11_resilience.ipynb) |
| [12. Incident dashboard](notebooks/12_dashboard.ipynb) | [![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/mutumaian29/SentinelPay/blob/main/notebooks/12_dashboard.ipynb) |
| [13. Work the investigation queue](notebooks/13_investigations.ipynb) | [![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/mutumaian29/SentinelPay/blob/main/notebooks/13_investigations.ipynb) |
| [14. Employee activity and linked accounts](notebooks/14_linked_review.ipynb) | [![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/mutumaian29/SentinelPay/blob/main/notebooks/14_linked_review.ipynb) |
| [15. Compare evidence gaps](notebooks/15_patterns.ipynb) | [![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/mutumaian29/SentinelPay/blob/main/notebooks/15_patterns.ipynb) |
| [16. Review approvals](notebooks/16_approvals.ipynb) | [![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/mutumaian29/SentinelPay/blob/main/notebooks/16_approvals.ipynb) |
| [17. Operations dashboard](notebooks/17_dashboard.ipynb) | [![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/mutumaian29/SentinelPay/blob/main/notebooks/17_dashboard.ipynb) |

Start with notebook 01 for a quick example. For the full investigation, run notebook 03, download `SentinelPay_90_days.zip` and upload that ZIP when notebook 04 asks for data.

## Can a deposit report balance while wallets contain unexplained credits?

In the first example, all five deposits match the provider’s records. Three extra wallet credits worth **KES 25,000** still need investigation.

## Reproduce the investigation

Open the [notebook](notebooks/01_proof_of_concept.ipynb) in Colab and select **Runtime → Run all**. The notebook contains all inputs. The first notebook needs no packages, keys or external data.

1. Compare five successful payment references and amounts against the internal deposit report.
2. Trace each wallet credit to a deposit or approved bonus. Check the wallet, amount and previous use of that evidence.
3. Inspect the review queue. Compare a manual credit with a second scenario where a delayed notification results in another posting.

## What the analyst sees

| Evidence | KES |
|---|---:|
| Provider receipts matched to deposits | 100,000 |
| Approved bonuses | 3,000 |
| Total explained credits | 103,000 |
| Wallet credits posted | 128,000 |
| **Amount to investigate** | **25,000** |

ADJ002 and ADJ004 lack references. ADJ003 cites a payment absent from the provider file. The analyst should request the missing evidence and check the completeness of the provider report before drawing conclusions.

In a separate test, a manual push alone generates no alert. A second posting against that payment links back to the first entry for review.

## Set up the database

[Open notebook 02 in Colab](https://colab.research.google.com/github/mutumaian29/SentinelPay/blob/main/notebooks/02_database_setup.ipynb) or [read it on GitHub](notebooks/02_database_setup.ipynb). Run it independently of the first notebook. It installs DuckDB if needed.

Follow a KES 5,000 request that became a verified KES 7,000 deposit. Compare a late message with a second credit, check the KES 100,000 approval threshold and export the example database. The answer key stays in a separate file.

## Generate 90 days of payment activity

[Open notebook 03 in Colab](https://colab.research.google.com/github/mutumaian29/SentinelPay/blob/main/notebooks/03_synthetic_data.ipynb) or [read the generator](notebooks/03_synthetic_data.ipynb). Run all cells in a fresh runtime. This notebook includes the database setup.

Explore 50,000 requests, including retries, delayed callbacks, withdrawals, awards and manual credits. Set `download_copy = True` in the last code cell to keep the archive. Use pesaflow.duckdb for investigation and reserve answer_key.duckdb for evaluation. The data is fictional and the scenario frequencies are illustrative.

## Investigate the payments

[Open notebook 04 in Colab](https://colab.research.google.com/github/mutumaian29/SentinelPay/blob/main/notebooks/04_reconciliation.ipynb) or [read the reconciliation steps](notebooks/04_reconciliation.ipynb). Upload the archive from notebook 03 when prompted. The notebook reads only the operational database.

Compare each verified receipt with its wallet postings. Review one request in detail and export the findings as CSV files. The comparison assumes one verified payment per successful request. It leaves the answer key closed.

## Review manual credits

In notebook 05, upload the same ZIP from notebook 03. Compare provider evidence, tickets, employee duties, shift times and prior approval for each manual deposit credit. Review the timeline for T09912 to see why a later duplicate can appear even when the employee followed the approval policy.

The review queue counts each adjustment once. Some findings overlap with notebook 04. A missing approval alone does not add to financial exposure.

## Test behavioural patterns

Upload the same archive in notebook 06. Compare each employee’s first 60 days with their final 30 days and colleagues on the same shift where available. The original roster assigns one lead per shift, so it cannot support a meaningful comparison of approver choice.

A separate exercise uses 360 fictional review periods with two eligible leads. Under the default settings, 207 of 240 intended cases triggered a review. Of 120 legitimate comparisons, 62 also triggered one. All 40 legitimate repeat customer scenarios raised alerts. This rule needs more context before it can help prioritise cases. The exercise measures synthetic patterns, not real fraud detection accuracy.

## Check what changes with additional evidence

Notebook 07 uses the same operational ZIP. In a replay of the default dataset, independent verification would have blocked 104 deposit credits worth KES 1,129,300. Seven other credits had matching receipts and lacked the required approval. The replay does not move funds or measure actual losses prevented.

We tested both behavioural versions on the same 1,080 fresh synthetic periods. These results use the default seed and differ from the earlier 360 cases.

| Version | Precision | Recall | False alerts | Misses |
| --- | ---: | ---: | ---: | ---: |
| Original | 74.75% | 81.81% | 199 | 131 |
| With context | 89.17% | 83.47% | 73 | 119 |

Both measures fall short of the goal of exceeding 90%. The simulation makes supporting records more likely in legitimate scenarios. Shuffling context reduced precision to 73.89%. Legitimate repeat customer alerts fell from 120 to 32, while intended repeat customer cases flagged fell from 120 to 101. Further tests should examine these missed cases before relying on the added context.

## Which payments can proceed during an investigation?

Notebook 08 replays individual credit decisions using the same operational ZIP. A behavioural alert alone leaves a verified, eligible payment free to proceed. Missing provider confirmation still prevents a credit.

The separate behavioural exercise compares both versions on 1,080 new simulated employee periods. Version 3 raised recall from 82.08% to 93.06%. Precision fell from 86.15% to 85.79%. This caught 79 additional intended cases at the cost of 16 extra false alerts.

For each of three batches, three investigators had four hours a day and 30 minutes per review. Across the first five working days of each batch, ranking surfaced 337 intended cases in 360 reviews, compared with 316 in shuffled order. This measures prioritisation under assumed capacity. Actual customer delays and unnecessary holds remain unmeasured.

## How long does a deposit decision take?

Notebook 09 uses the original ZIP to time local checks in seconds and tests concurrent duplicate submissions in a temporary database. A separate simulation replays the same 5,000 requests under normal load, a traffic peak and a provider slowdown. It compares 12 and 24 concurrent workers. Traffic and provider timings are illustrative.

At peak load, 4,586 decisions took at least five seconds with 12 workers. With 24 workers all initial decisions took less than five seconds, but 427 legitimate payments were still waiting for credit at five seconds during the provider slowdown. A quick pending response can hide a long wait. The simulation assumes delayed provider lookups eventually resolve. Live performance remains unmeasured.

## Which waits did screening cause?

Notebook 10 runs without an upload. We want fewer than 5% of eligible legitimate payments to face unnecessary screening holds, ideally below 1%. We count each affected payment once, including temporary holds, and report unresolved restrictions separately. An alert alone does not count.

With occasional simulated data errors, background review affected 31 of 4,707 eligible payments (0.66%). Holding payments whenever the employee activity alert fired raised that total to 346 (7.35%). With degraded data, even background review reached 270 (5.74%). The error rates are test assumptions. These results illustrate how the controls behave under stress.

## What happens during an overnight incident?

Notebook 11 follows a faulty employee activity feed. Support recommends a response. Fraud approves it. During confirmed disruption, a duty Fraud lead may act if the head is unavailable. Diagnosis leaves the exception active until recovery or an authorised replacement. The example uses 15 minute reviews and a 15 minute observation period. Mandatory checks remain active.

Notebook 12 recreates this incident without uploads. Expand the dashboard timeline and individual requests to see why two of nine requests need investigation. Their combined KES 66,000 is the amount under review. Payments still needs to reconcile the requests.

## How do investigators manage the queue?

Notebook 13 adds fictional follow-up evidence to requests 5 and 6 plus two extra training cases. Run all cells to inspect scores, compare employee activity and follow a shift change. The queue routes work to on-duty investigators. Managers and team leaders can reassign a case with a reason. The owner records findings and can track losses, recoveries and estimated prevention separately.

The 0 to 10 scores and review deadlines are trial settings. Roles are simulated. Export the JSON log in Colab before resetting the session.

## Which employees handled the same customers?

Notebook 14 uses the original 90-day ZIP from notebook 03. It compares manual credit activity, evidence gaps and amounts under review. Shared customers alone do not trigger a potential collusion alert. The simulation separates suspicion from confirmation and prompts management to review exposure and privacy.

The database has no IP, device or payout destination history. A separate fictional example demonstrates those links. Colab cannot enforce confidential case access. Use synthetic data only.

## Where are the evidence gaps?

Notebook 15 uses the ZIP from notebook 03. In this simulation all 104 evidence gaps occurred among 638 standalone credits. It compares employees within that workflow and checks provider routes, rosters, amounts and approval records. E03 handled all overnight standalone credits, so the overnight and employee effects cannot be separated here.

## Who checked the credit?

Notebook 16 uses the ZIP from notebook 03. It separates missing approvals from missing payment evidence above KES 100,000 and compares employee and approver pairings. Only the delay from approval to posting is observable. A separate simulation tests temporary independent checks for E03 and E04 and documented senior exceptions.

## Try the dashboard

Run notebook 17 with the ZIP from notebook 03. Switch between Fraud analyst, Team leader and Executive to inspect flags, reassign work and follow outcomes. The separate Play control replays 2,009 manual credits without duplicating cases. The initial 111 alerts cover KES 1,969,300 in postings requiring review. Actual losses and recoveries are unknown.

The dashboard combines payment evidence and approval checks. It simulates a single training shift and role selection in memory. Export the JSON log before restarting.

## Scope and next steps

PesaFlow is fictional. The first two notebooks use one provider, one currency and one full credit per successful payment. They demonstrate a reconciliation gap under these assumptions. They cannot establish fraud, employee intent or real-world detection accuracy.

Reversals and incomplete provider files remain future work. The [research notes and 42 candidate checks](docs/project_documentation.md) distinguish proposed controls from implemented checks.

**Author** · [Ian Mutuma](https://github.com/mutumaian29) · [MIT licence](LICENSE)
