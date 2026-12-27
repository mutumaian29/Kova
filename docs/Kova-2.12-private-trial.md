# Kova 2.12 private simulation

The private desk uses synthetic records. No funds move, employee permissions stay unchanged, and the product sends no notifications. The public demonstration remains separate.

## First run

Open a fresh trial workspace and import the night-shift ZIP under Payment and wallet controls. Review P04 and P06. Saved 2.11 records retain prior evidence and decisions. A fresh import in a different workspace captures provider currency, customer, independence and value for richer explanations.

Review customer history, payment evidence, employee history and the employee–customer relationship in that order. Choose 7, 30 or 90 days. Counts cover imported credits of the same currency through the selected posting. They cannot establish account age, beneficiary ownership or full funding behaviour. For a grouped case select the relevant posting before requesting action.

## Containment exercise

1. Claim the case. Check the source records and preserve evidence in a simulated archive. Kova records a reference and attestation only.
2. Choose outgoing wallet activity or employee manual pushes and adjustments. Provide a reason and interval.
3. Use Team to assign separate joined test users to Payments Manager and Fraud Manager, with accurate, distinct synthetic staff IDs. Site access and workspace membership are separate. Configure access before beginning. Changes invalidate pending approvals.
4. A customer request needs Payments approval. An employee request needs both management roles on the same version. The initiator and identified subject cannot vote. Each manager must provide a reason. Rejection ends that request.
5. After authorisation, an administrator must explicitly simulate the action. The originating request can be opened from the containment desk. Use the same approval path to release early or extend. The previous interval remains effective until a new decision takes effect or it expires.
6. Check the original evidence, decisions and revision history. New imports, access changes and relevant evidence edits cancel pending approvals. Refresh before acting on a stale session.

## Trial assumptions

- Recommendations use observed evidence only. A denial and payout within 30 minutes require KES 20,000 or more in credit value, or at least three denied references for the customer in the 30-day history. The staff rule requires three denied manual references and concentration or repeated rapid activity. A recommendation never starts a restriction.
- One pending request or active simulation per subject and scope. Decisions must be applied within 30 minutes of requesting. Simulated intervals are 15, 30 or 60 minutes. Balance assessments age after five minutes and become stale at fifteen minutes.
- Containment records are restricted to management, administrators and the requester, excluding matched subjects. Ordinary case records remain shared in the workspace. Staff matching relies on assigned IDs. Keep confidential personnel information out of this trial.

## Test boundary

Local service tests use synthetic identities and an in-memory SQLite database. The night-shift regression recreates the 14 posting inputs. Live multi-user review, real identity matching, evidence custody and production enforcement require separate validation. Later reversal imports that repeat existing posting IDs and repeated receipt scopes in manual push files remain outstanding.
