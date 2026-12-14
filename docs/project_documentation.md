# SentinelPay
## Can a balanced deposit report hide an unsupported wallet credit?

Ian Mutuma · 14 December 2026 · Working document v0.1

### Decision

Build a small reconciliation experiment for a payments analyst at PesaFlow, a fictional wallet provider. Start with one day's posted credits in KES. For each exception, show the amount, the evidence checked and what the analyst should verify next.

### Evidence and limits

| Source | What it contributes | Design decision |
|---|---|---|
| [Kenya Employment and Labour Relations Court, 2023, paragraphs 22 to 23 and respondent evidence](https://new.kenyalaw.org/akn/ke/judgment/keelrc/2023/2537/eng%402023-10-19/source#page=4) | A bank described entries showing cash deposits without corresponding cash. The claimant disputed involvement. This employment dispute is no basis for attributing criminal liability. | Verify the underlying event separately from the system entry. |
| [Mahinda, University of Nairobi](https://erepository.uonbi.ac.ke/handle/11295/12977) | A Kenyan research project examines occupational fraud in commercial banks, including opportunity. Its scope differs from mobile wallets. | Test permissions and approval records separately from payment evidence. |
| [US Department of Justice, Omaha refund case](https://www.justice.gov/usao-ne/pr/former-omaha-restaurant-manager-sentenced-wire-fraud) | A sentenced manager issued refunds without qualifying purchases. Refunds are an analogous process. | Require an eligible original event for a correction. |
| [Nasdaq Verafin feature sheet](https://verafin.com/wp-content/uploads/2019/11/account-fraud-fs-verafin-20201121.pdf) | Commercial monitoring includes unusual credits to employee accounts. Vendor claims do not measure effectiveness. | Examine credits to customer wallets and who initiated them. |
| [Blnk matching rules](https://docs.blnkfinance.com/reconciliations/matching-rules) | Configurable matching criteria already exist. | Use ordinary matching as a baseline. Test what changes when the wallet ledger is included. |
| [Jube on GitHub](https://github.com/jube-home/aml-fraud-transaction-monitoring) | AGPL-3.0 transaction monitoring software already exists. Hosting and integration costs depend on deployment. | Build a standalone teaching example that runs without a server. |
| [Paystack webhooks](https://paystack.com/docs/payments/webhooks/) | Notifications may be retried. | Count posted credits, keeping callback attempts separate. |

### Market assessment

These sources support a plausible control failure. They do not establish prevalence, buyer demand, a pricing advantage or missing features in existing products. No comparable vendor quotes were verified. The contribution is a reproducible demonstration with known outcomes. Free [Colab](https://research.google.com/colaboratory/faq.html) has variable limits. Use a CPU session on demand, synthetic inputs and standard Python. No live connections, paid APIs or continuous monitoring.

### Process and data contracts

A customer initiates a deposit. The payment service provider (PSP) requests authorisation and reports the outcome. A successful payment normally produces one wallet credit. A delayed callback may require a manual push against the original deposit. A standalone adjustment creates a separate entry. A bonus requires campaign entitlement. A payout belongs to a separate workflow.

| Record and grain | Fields needed in the expanded model |
|---|---|
| PSP event, one status update | Provider, reference, event time, observed time, amount, currency, status |
| Deposit, one customer request | Deposit ID, provider, reference, wallet, expected amount, status |
| Wallet entry, one posting | Entry ID, wallet, signed amount, currency, posting time, source type, source ID, reversal link |
| Adjustment, one intervention | Adjustment ID, employee, original deposit or entitlement, reason, evidence, ticket, approval, time |
| Permission, one effective period | Employee, role, allowed action, limit, start and end |
| Entitlement, one approved award | Campaign, wallet, amount, validity and redemption |
| Review, one decision | Case ID, evidence reviewed, reviewer, outcome, timestamp |

Use provider plus reference to locate the payment. Link the customer through the internal request. Amount and time alone cannot uniquely identify a payment. Compare only evidence available at the review cutoff. Keep pending items open until refreshed. Check prior credits across days. Separate reversals and partial payments before extending beyond one full credit per deposit.

### Candidate rule register

Only the opening financial checks are demonstrated in the notebook. The remaining ideas require additional data and validation.

| IDs | Checks |
|---|---|
| FR001 to FR005 | 001 wrong department, 002 over limit without approval, 003 missing reason, 004 unverified payment, 005 duplicate posting |
| FR006 to FR010 | 006 cumulative value, 007 clustering near limits, 008 missing required reference, 009 invalid bonus entitlement, 010 restricted self-approval |
| FR011 to FR015 | 011 excessive credit, 012 unusual frequency, 013 manual funding share, 014 repeated credits to new accounts, 015 concentration by employee and customer |
| FR016 to FR020 | 016 shared devices, 017 rapid withdrawals, 018 connected beneficiaries, 019 conflicting evidence, 020 reused payment evidence |
| FR021 to FR022 | 021 missing required ticket, 022 repeated discrepancies by employee |

Group overlapping flags by wallet entry and count its value once. Compare staff with similar duties and workload. A shared device or frequent errors alone cannot establish intent. Exclude residential data, actual receipts, employer records and real identifiers. Analysts should check source completeness, confirm evidence with the PSP and escalate material ongoing concerns for human review. No automated employee sanctions.

### Experiment log

### v0.1

Five deposits totalling KES 100,000 match one to one. Two approved bonuses add KES 3,000. Three extra credits add KES 25,000. The example uses invented reasons for those three entries to exercise different checks. Run [the notebook](../notebooks/01_proof_of_concept.ipynb) to reproduce the comparison. The fixture assumes complete successful payment records, unique IDs, a single currency and chronological postings. The first eligible posting consumes the payment in this demonstration. A duplicate requires review of both entries.

### Next experiment

Compare two days with identical deposit reports. On one day a manual push is the only posting. On the other a delayed callback posts again. Include a harmless retry with no posting, an expired bonus and a pending PSP confirmation. Freeze expected decisions before running the rules. Report missed cases, unnecessary reviews, unresolved items and unique amounts flagged. Keep policy breaches separate from unsupported value. Do not estimate real fraud rates from constructed examples.

### Market validation

Ask payments analysts which report captures standalone adjustments, how they prove a payment was used once and how long exceptions take to resolve. Request no production records. If their existing controls already cover all three checks, focus the project on testing those controls and explaining discrepancies.

## Phase 4.1 | Customer accounts and wallets

Design agreed on 14 December 2026. The following rules describe the next simulation. The v0.1 notebook still uses the original small example.

### Who owns the funds?

One customer can hold several accounts. Each account has one cash wallet and one restricted bonus wallet in KES. A customer ID represents one synthetic person across accounts. Distinct account IDs alone do not establish distinct beneficiaries.

| Table | One row represents | Keys and attributes |
|---|---|---|
| customers | One person | customer_id (primary), registered_at, kyc_status, verified_at, tier_id |
| accounts | One registered account | account_id (primary), customer_id, opened_at, status, activated_at |
| wallets | One balance type within an account | wallet_id (primary), account_id, wallet_type, currency, opening_balance, recorded_balance, snapshot_at |
| tier_limits | One policy for a tier and action during a time period | policy_id (primary), tier_id, action, per_transaction_limit, daily_limit, valid_from, valid_to |

Each account references a customer. Each wallet references an account. Enforce uniqueness on (account_id, wallet_type, currency). Each wallet posting references wallet_id. Use DECIMAL(18,2) for KES amounts. Retain status and tier changes with effective timestamps for historical reviews.

### Operating rules

1. Allow registration while identity checks are pending. Require verified identity and an active account before deposits or withdrawals. Flag unexpected receipts for reconciliation. Do not make them spendable automatically.
2. Apply tier limits across all accounts of a customer for each action. Use Nairobi calendar days. The tier names and amounts remain open. An account does not inherit spending access to a sibling account.
3. Withdraw only available cash in the selected account. Exclude active holds. Reject the full request if cash is insufficient. Bonuses can only fund eligible promotional use.
4. Prevent negative balances in ordinary processing. Preserve any anomalous imported entry for investigation. Compare each recorded balance with opening balance plus signed postings through the same cutoff.
5. Treat a credit to the wrong account as an exception even when both accounts belong to the same customer.

### Acceptance examples

Each withdrawal starts with KES 10,000 cash and KES 2,000 bonus. Assume no fees, holds or other limit violations unless stated.

| Scenario | Expected result |
|---|---|
| Withdraw KES 5,000 | KES 5,000 cash and KES 2,000 bonus remain |
| Withdraw KES 10,000 | Zero cash and KES 2,000 bonus remain |
| Withdraw KES 11,000 | Decline and preserve both balances |
| Attempt a deposit or withdrawal before verification | Decline initiation |
| Prior withdrawals on account A plus a request on B exceed the customer daily limit | Decline the new request |
| A payment intended for A appears in B | Review the destination mismatch |

### Kenyan context

The [National Payment System Regulations, 2014](https://www.centralbank.go.ke/wp-content/uploads/2018/12/NPSRegulationsNew2014-1.pdf#page=12) cover customer identification and independent verification. [Safaricom training material](https://mpesatraining.safaricom.co.ke/mod/resource/view.php?id=8#page=6) describes identity documents at registration and multiple accounts under one document. The timing of the deposit gate and the combined limits above are PesaFlow design choices. These sources do not establish comparative market prevalence.
