# Phase 4.4 | Wallet postings and manual adjustments

PesaFlow is a fictional KES wallet. This is a design specification for synthetic tests. The general ledger (GL) account names, approval bands and senior roles below are proposed simulation settings. No code here establishes a right to recover customer funds or determines a legal or tax obligation.

## From an instruction to a posting

1. Keep failed and pending attempts in payment history. A pending payout can reserve funds through a hold. Only completed movements enter the posted ledger. A successful transfer has a debit and a credit.
2. For each wallet, assign a posting sequence. Record entry ID, journal ID, wallet ID, source event, signed amount, currency, balance before, balance after, timestamp and optional reversal link. Store amounts as exact decimals. Apply the change and its balancing journal lines together or reject the entire posting.
3. Require the previous closing balance to equal the next opening balance. The new balance equals the opening balance plus the signed movement. Both posted and available balances must remain nonnegative. Available cash equals posted cash less active cash holds. Bonus funds stay separate.
4. Never edit or delete posted entries. Correct an error with a linked compensating entry. Keep revision history for explanatory text. A changed amount, destination or reason code requires fresh approval.
5. Prevent a second fulfilment of the same business event across automatic and manual paths. Match by event and entitlement, since two legitimate deposits can share an amount. Keep invalid source records visible to the monitoring layer even if the simulated posting service would reject them.

## Evidence and roles

A manual deposit push completes an existing instruction. A standalone adjustment creates a separate instruction. Both require a verified ticket, independent evidence and a check for prior fulfilment. An internally generated reconciliation ticket is acceptable. A customer with no previous successful deposits can qualify when identity, account ownership, payment and eligibility are verified.

Support may open tickets. Ordinary fraud analysts investigate and recommend action. Neither can post funds. Deposits handles verified deposit credits. Promotions handles restricted awards. Senior Finance Operations prepares other corrections and all debits. A senior Risk or Compliance lead may approve without executing. Legal or Compliance validates directives. The posting service executes approved instructions once.

### Proposed approval bands

| Band | Approval before posting |
|---|---|
| C | An authorised associate can complete a verified manual deposit push or eligible standalone cash credit up to and including KES 100,000 without separate amount approval. Above that, obtain prior independent team leader approval. |
| P | Keep the separate promotional policy. An independent team leader checks up to KES 10,000 and a Finance Manager checks higher awards. Block any amount over the campaign or goodwill cap. |
| S | Finance Manager and a separate Risk or Compliance lead at every amount. Required for every manual debit and any directive. |

For C, compare the full amount being credited with the threshold. KES 100,000 passes the amount check. KES 100,000.01 requires approval. Existing role, ticket, evidence, duplicate, shift and customer limits still apply. S takes precedence.

Verified pushes have no daily associate cap. Monitor cumulative value (FR006), clustering near the limit (FR007) and frequency (FR012). Review standalone credits separately and more closely because they create new entries. Flag unusual totals for investigation without automatically blocking on a daily aggregate. No numeric daily threshold has been agreed.

When approval is required, the maker cannot approve. Approvers must be distinct, authorised and on duty. A reversal initiated by the original processor always requires management approval, regardless of amount. Reject missing approval policies. Store the policy version with each decision.

## Control matrix

Credit and debit describe the wallet holder's perspective. For a cash credit, credit the wallet liability and debit the named offset. For a cash debit, debit the wallet liability and credit the offset. Keep bonus obligations separate. Resolve the actual account from the original journal and scenario. Never book an already recognised settlement or recovery twice.

| Reason code | Wallet movement | Proposed GL offset | Minimum evidence beyond ticket | Maker and band |
|---|---|---|---|---|
| UNMATCHED_DEPOSIT_CREDIT | Cash credit | Unallocated receipts | Verified receipt, payer link and unused payment reference | Deposits C |
| RECONCILIATION_VARIANCE_ADJ | Cash credit or debit | Identified settlement clearing item | Reconciliation break, underlying entry and approved calculation | Finance C for credit, S for debit |
| SYSTEM_BUG_COMPENSATION | Cash credit | Incident compensation expense or existing payable | Incident ID, measured shortfall and failed replay check | Finance C |
| DUPLICATE_CHARGE_CORRECTION | Cash credit | Duplicate debit clearing | Both debit IDs, one instruction and failed standard reversal | Finance C |
| DISPUTE_RESOLUTION_CREDIT | Cash credit | Dispute payable | Final decision, beneficiary and award | Finance C |
| CHARGEBACK_RECOVERY_DEBIT | Cash debit | Approved customer recovery receivable | Final provider decision, original credit, liability decision and outstanding claim | Finance S |
| FEE_WAIVER_REFUND | Cash credit | Fee income reversal | Original fee and authorised recalculation | Finance C |
| STATUTORY_TAX_ADJUSTMENT | Cash credit or debit | Relevant levy payable | Original assessment, revised calculation and compliance signoff | Finance C for credit, S for debit |
| GOODWILL_SLA_CREDIT | Restricted bonus credit | Service compensation expense | Service incident, policy and unused allowance | Promotions P |
| MANUAL_PROMO_FULFILLMENT | Restricted bonus credit | Promotion expense or accrued award | Campaign ID, customer eligibility and unused award | Promotions P |
| FRAUD_CLAWBACK_DEBIT | Debit from affected balance | Approved recovery receivable or original bonus offset | Confirmed case outcome, funds trace and recovery authority | Finance S |
| LEGAL_REGULATORY_DIRECTIVE | Credit or debit as specified | Directive clearing or remittance payable | Validated order, scope, beneficiary and amount | Finance S |
| ERRONEOUS_CREDIT_REVERSAL | Debit from affected balance | Original credit offset | Erroneous entry, correct entitlement and failed standard reversal | Finance S |
| FEE_OR_TAX_RECOVERY | Cash debit | Fee receivable or levy payable | Original instruction, omitted charge and recovery authority | Finance S |

Use STATUTORY_TAX_ADJUSTMENT to revise an existing assessment and FEE_OR_TAX_RECOVERY for a previously omitted charge. Enforce one recovery per obligation across reason codes. A variance alone cannot justify a balancing adjustment. A freeze instruction creates a hold only.

## Holds, recovery and notification

For KES 50,000 unexplained in a wallet, open a case immediately. The authorised payments team reserves the disputed amount up to available funds, links the hold to the case and records any uncovered exposure. Escalate broader account restrictions for separate authorisation. Record owner, scope, reason, review deadline, release authority and release time. Do not change the posted balance. Release or convert the hold atomically so funds cannot be counted twice.

Block any debit exceeding available funds. Do not automatically collect a partial amount. Keep unresolved exposure in the case register. A separately authorised receivable can be tracked outside the wallet. Provider responsibility remains the default in the earlier post-withdrawal reversal scenario. Changing liability requires a documented decision. Track provider, customer and other recoveries against one loss ID. Combined recovery cannot exceed the confirmed loss.

For completed manual debits, generate a simulated itemised notice with amount, reference, reason, time and dispute channel. Log any authorised suppression and its review date. Send no real messages.

## Reconciliation and acceptance tests

After each posting or batch, check balance continuity, unique fulfilment, hold coverage and equal journal debits and credits by currency. Daily, reconcile wallet totals to GL control accounts. Separately reconcile external movements to provider and bank statements by currency, provider and cutoff. Explain timing differences, fees, reversals and unsettled items. Internal transfers and bonuses need internal evidence. A daily settlement statement cannot explain every wallet movement on its own.

| Synthetic test | Expected result |
|---|---|
| KES 65,000 cash, no prior holds, KES 50,000 unexplained | Posted 65,000, held 50,000, available 15,000. No journal movement. |
| KES 4,000 available against KES 7,000 recovery | Reject full debit. No negative wallet or automatic partial collection. |
| KES 10,000 loss, KES 4,000 recovered from provider | At most KES 6,000 remains unresolved. Customer debit still requires independent authority. |
| First deposit verified, ticket missing | Block manual posting until ticket is verified. |
| One person submits and approves a KES 1 debit | Reject despite the low value. |
| Pending payment becomes successful and callback repeats | One fulfilment. No pending or duplicate wallet entry. |
| Original charge corrected by a refund | Preserve original and linked correction. Verify both journals balance. |

## Records for the next design stage

Use wallet_ledger for posted movements, journal_lines for balanced accounting, wallet_holds for reservations, manual_adjustments for instructions and approval_records for decisions. Link tickets, evidence, edits, notifications and recoveries through the case and source event. SentinelPay reads these records and raises exceptions. It cannot freeze or debit a wallet.

## Independent confirmation for deposit credits

Before a manual deposit push or standalone deposit credit, PesaFlow must independently confirm receipt, amount, intended wallet and unused payment reference. A customer slip or management approval cannot substitute for provider confirmation at any amount. A failed, missing, pending or conflicting response blocks posting until independently resolved. Preserve the original response and record any new evidence. Apply the existing approval bands only after verification. Bonuses and other separate entitlements retain their own evidence requirements.

[Notebook 07](../notebooks/07_context_review.ipynb) replays this policy against synthetic records. It simulates receipt discrepancies using structured fields and does not authenticate images or enforce controls in a live payment system.
