# Kova 2.11 private trial

The private workspace now links an approval to a specific submission. The public 2.10 demo continues to simulate roles within a single tab.

## How to use it

1. Open Team and workspaces to see independent review coverage. A pending invitation cannot approve. No invitations are sent automatically.
2. Submit an investigation requiring independent review. Look for the submission number, submitter, review reasons and eligible reviewers. Only a different active lead or administrator can approve. Anyone who recorded findings, checks, funds assessments or financial reviews on this case is excluded, including earlier rounds.
3. Use Withdraw for corrections to revise your own pending submission. A different lead can return it. Both actions require a reason. Review the existing checks before resubmitting. Each submission gets a new number. Earlier pending submissions without a recorded account ID must be withdrawn or returned and submitted again.
4. Use the audit log to match the approval, withdrawal or return to the submission number. Reopening a closed case resets checks and retains the previous history.

## Test record

Local automated service tests used synthetic identities and a SQLite database. They checked duplicate membership, changed email under the same account, promotion of the submitter, demotion of a reviewer, evidence contributors, stale submission numbers, withdrawal and two competing reviewer requests. One decision was accepted for the contested revision.

## Remaining hosted test

Use a synthetic workspace shared by authorised participants. Test independent accounts and real network concurrency. Have two eligible reviewers open the same submission and attempt competing decisions. Confirm one saved decision and one conflict, then refresh both browsers and compare the audit history. Also test a withdrawn proposal from a stale browser. This needs three distinct participants to exercise two independent reviewers and one submitter. No live customer records or money movements are required.
