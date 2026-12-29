# Kova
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
| Deposit, one customer request | Transaction ID, wallet, requested amount, currency, status. Provider references belong to attempts |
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

## Phase 4.2 | Employee access and financial authority

PesaFlow allows employees to sign in outside scheduled hours. For each financial action, Kova checks who acted, what their role allowed at that time, and whether the action fell within an authorised work period. A successful login alone does not answer those questions.

### Who can act?

| Role | Business authority |
|---|---|
| Customer Support | Record complaints and request investigation. No financial adjustments. |
| Deposits | Push existing deposits and create standalone deposit adjustments within assigned limits. Record the evidence for each action. |
| Payouts | Process withdrawals within assigned limits. |
| Fraud and Risk | Investigate and request a restriction from Deposits or Payouts. Analysts cannot move funds or apply restrictions themselves. |
| Payments teams | Apply the requested restriction within their scope. Link the request and the action to the same case. |
| Team leaders | Perform their team's financial actions. Existing approval limits and independent approval requirements still apply. |

When an employee transfers, end the old assignment and activate the new permissions at the effective time. Preserve earlier assignments for historical reviews. Flag any old system privileges that remain active separately from actions taken using them.

### Time, approvals and corrections

* Check the action time against the scheduled shift or an overtime window approved before the extra work began. Require explicit rest day approval on a scheduled day off. Approved leave blocks financial actions.
* Store start and end timestamps for overnight shifts. Include the start and exclude the end. For example, a shift from Monday 21:00 to Tuesday 05:00 covers Tuesday 04:59. Work at 05:00 requires another valid window. Examples use Nairobi time.
* The original processor may reverse a transaction with prior management approval for that transaction. Record the approver and decision time. Model the reversal as a separate linked posting so the original remains visible.
* Employees may correct their adjustment reasons. Keep the original and append each revision with the editor, time, new text and explanation. Evaluate the original decision using evidence available then. A later correction can resolve a case without erasing the initial finding.

### Proposed records

| Record | One row represents | Essential fields |
|---|---|---|
| employees | One employee | employee_id, employment_status |
| employee_assignments | One role and department period | assignment_id, employee_id, role_id, department, valid_from, valid_to |
| role_permissions | One business entitlement period | role_id, action, scope, approval_limit, valid_from, valid_to |
| access_grants | One actual system privilege period | employee_id, action, scope, granted_at, revoked_at |
| employee_shifts | One shift, rest period or leave period | employee_id, period_type, starts_at, ends_at |
| approval_records | One approval decision | approval_id, subject_type, subject_id, approver_id, decision, decided_at |
| overtime_requests | One requested work interval | request_id, employee_id, starts_at, ends_at, overtime_type |
| employee_activity_logs | One attempted action | event_id, employee_id, action, object_id, occurred_at, outcome, case_id |
| adjustment_reason_history | One version including the original | adjustment_id, version, editor_id, recorded_at, reason, change_note |

Match approvals to the exact request or transaction. Keep denied attempts separate from completed postings. Missing schedule data requires verification before concluding that an action was unauthorised.

### Acceptance examples

| Scenario | Expected review |
|---|---|
| Associate signs in after work and makes no financial changes | No financial exception |
| Associate posts at 05:15 with an extension approved at 04:45 covering 05:00 to 06:00 | Time check passes |
| Same posting with approval recorded at 05:20 | Flag missing prior approval |
| Approved rest day overtime during the authorised window | Time check passes |
| Employee posts while on approved leave | Flag the posting |
| Analyst requests a withdrawal restriction and Payouts applies it | Verify both events share the case |
| Original processor reverses with prior approval for a different transaction | Flag the reversal |
| Employee adds a reason after an initially blank submission | Keep the initial finding and show the correction |
| Employee moves to Payouts at noon and pushes deposits at 11:55 and 12:05 | Only the second action fails the department check |

### Additional candidate checks

FR023 to FR027 cover preverification activity, combined tier limits, bonus conversion, negative balances and ledger discrepancies. FR028 checks working time, FR029 checks approval for reversals by the original processor, FR030 checks reason history integrity, FR031 checks obsolete privileges and FR032 checks who applied a restriction. Reuse FR001 for actions outside department scope. These are design tests for future implementation.

## Phase 4.3 | Payment routing, retries and reconciliation

These are design decisions for the fictional PesaFlow simulation. The v0.1 notebook still demonstrates a single provider.

### Following one payment

A customer requests KES 5,000. PesaFlow creates transaction T100 and automatically chooses a provider that supports the requested channel, direction, currency and amount. Among available providers, the proposed ranking favours recent processing reliability for comparable payments. Exclude customer declines from technical failures. Use latency to break ties and a configured priority when there is too little history. Record the decision using only information available at routing time.

| Event | Transaction | Attempt | Provider reference | Result |
|---|---|---|---|---|
| First submission | T100 | A1 | PesaLinka R81 | Confirmed failure |
| Customer retries the same request | T100 | A2 | SwiftPesa R22 | Successful |
| Customer starts a separate KES 5,000 deposit | T101 | A3 | SwiftPesa R23 | Successful |

The two receipts can support two credits. A repeated notification for R22 supports no additional credit. A retransmission of the same submission reuses its attempt key. A new attempt follows a confirmed failure. If the outcome is uncertain, check the provider before resubmitting, especially for payouts. If two attempts both succeed, reconcile both receipts and open an exception for the extra receipt. Never discard it or automatically fulfil the same request twice.

### Records and keys

| Table | One row represents | Key details |
|---|---|---|
| payment_providers | One provider | provider_id, name, availability |
| provider_routes | One effective routing policy | route_id, provider_id, channel, direction, currency, amount range, priority, delay threshold, effective dates |
| transactions | One customer instruction | transaction_id, account_id, wallet_id, direction, requested_amount, currency, requested_at |
| payment_attempts | One submission attempt | attempt_id, transaction_id, route_id, submission_key, sent_at, routing_reason, internal_status |
| psp_transactions | One external payment | psp_payment_id, provider_id, provider_reference, amount_received_or_paid, currency, payer_or_payee_token |
| payment_events | One internal or external status observation | event_id, source, attempt_id or psp_payment_id, status, occurred_at, observed_at |
| payment_matches | One proposed or reviewed link | match_id, attempt_id, psp_payment_id, evidence_reference, decision, reviewer_id, decided_at |
| provider_claims | One disputed reversal | claim_id, reversal_event_id, provider_id, disputed_amount, claim_status, recovered_amount, decision_reference |

Keep provider and reference together as the external key. Allow receipts without a known attempt. Preserve original observations when a later event changes the outcome. Measure elapsed time from submission to confirmed outcome or review cutoff. Configure separate deposit and payout thresholds per route. A delayed payment can still succeed. Exact thresholds remain open.

### Exception decisions and acceptance tests

| Scenario | Expected behaviour |
|---|---|
| Internal failure, provider success | Preserve both statuses. Verify destination and prior postings before a manual push. |
| Missing internal reference | Search by provider, currency, amount and time window. Confirm ownership using independent evidence such as a verified payer token and account mapping. Keep unresolved receipts in the review queue. |
| Two identical amounts in the same minute | Retain both candidates until evidence distinguishes them. Timing alone cannot determine which customer paid. |
| KES 5,000 requested and KES 7,000 confirmed on a variable amount route | Preserve both amounts. Verify ownership, eligibility, limits and prior postings. Record the reason and any required approval against KES 7,000. Manually credit KES 7,000 once if all checks pass. Otherwise hold for review. |
| Callback after that manual push | Link it to the existing posting. No second credit. |
| Provider reverses after the customer has withdrawn | Assign the dispute to the provider under the simulation's responsibility policy. Record the outstanding exposure until recovery or a documented resolution. Keep the original postings and avoid a negative wallet. |
| Claim for KES 7,000 with KES 2,000 recovered | Show KES 5,000 outstanding while the claim remains open. Never count the claim itself as recovered funds. |

Provider responsibility is a scenario assumption. A real dispute would require the applicable agreement and evidence. Route outages, ambiguous matches and reversals are operational exceptions. Escalate suspicious employee actions separately.

### Checks for the next simulation

Test delayed outcomes, unmatched receipts, amount overrides, multiple successful attempts and unresolved reversals. Reuse FR005 for duplicate postings. For FR011 compare the credit with the independently confirmed amount. Preserve the difference from the original request as a separate review field.

## Phase 4.4 | Wallet ledger and manual adjustments

The [wallet control matrix](wallet_controls.md) maps 14 reason codes to evidence, proposed GL offsets and approval levels. It includes daily settlement reconciliation, continuous balance checks, hold and release rules, and seven synthetic acceptance cases. These controls are design specifications for a later notebook.

### Associate approval policy

An authorised associate may process verified manual deposit pushes and eligible standalone cash credits up to KES 100,000 per transaction. Higher amounts require prior independent team leader approval. Monitor cumulative activity without a fixed daily associate cap. Review standalone adjustments separately from pushes. See the [wallet controls](wallet_controls.md) for exceptions and boundary tests.

## Database setup | Phases 4.5 to 4.7

[The original database example](https://github.com/mutumaian29/Kova/blob/fb32526c74c711fc5d0ad3542023897169d0b471/notebooks/02_database_setup.ipynb) creates 25 operational tables, four monitoring tables and a separate answer key. The small example follows one payment. The earlier sections describe the wider design. The notebook implements only the parts needed to start testing.

### 4.5 | Evidence and activity

Follow T1 from wallet W1 to attempt AT1. The verified match connects AT1 to payment PAY1. The provider confirmed KES 7,000 against a KES 5,000 request. Ticket TK1 and evidence V1 explain why associate E1 completed the deposit. AMOUNT_MISMATCH describes a manual push of an existing request. It adds no new standalone adjustment category.

The ledger records one KES 7,000 credit. Compare the provider amount to the posted total. Keep event time and observation time separate so a late notification can be recognised. The example assumes one verified receipt and one complete payment. It does not enforce all approval, evidence or timing policies.

### 4.6 | Expected outcomes

The two synthetic scenarios have expected excess amounts of zero and KES 7,000. The notebook computes results without consulting the answer key. It then opens answer_key.duckdb to compare them. These two checks demonstrate the logic. Measuring missed cases and unnecessary alerts requires more varied data.

### 4.7 | Investigation records

Each reconciliation result describes one comparison. Each alert describes a rule finding. An investigation case groups related alerts and a case outcome records the reviewer's decision. These four tables start empty. The current notebook prints its example results and rolls back the temporary duplicate. The next milestone is to generate a broader synthetic dataset.

### Controls awaiting implementation

FR033 checks balanced journals. FR034 checks the offset account. FR035 checks supporting evidence. FR036 checks dual debit approval. FR037 checks historical ledger edits. FR038 checks consecutive balances. FR039 checks double recovery. FR040 checks restricted funds. FR041 checks award caps. FR042 checks debit notices and authorised exceptions.
