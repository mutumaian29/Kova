# Kova 2.13 · Phase 1 private trial

## Transaction reconstruction for manual pushes

Use a fresh synthetic workspace. Under **Import records → Reconstruct manual pushes**, download the three-case ZIP and import it once. Each case shows KES 10,000 posted against KES 8,000 of independent funding. Identify the first discrepancy, cite a log reference and record any remaining uncertainty. Check that revising a cause keeps the original finding in case history. The cases are independent examples, each with KES 2,000 potential exposure.

| Case | What the action log shows |
| --- | --- |
| P04 | Submission matches the system default. The log explicitly records no warning. |
| P04-B | The final edit matches the submitted amount. Check the reason and authority. |
| P04-C | Submission matches funding. The wallet posts a higher amount. Check retries and the posting service. |

These are constructed scenarios. The earlier night-shift P04 has no such action history. The original provider timestamp alone cannot establish what the operator saw.

## Optional Actions.csv

Include the table alongside Credits and Evidence in one import. The columns are posting_id, customer_id, reference, currency, action_id, action_type, action_at, action_by and amount. Supply an exact posting, customer, reference and currency match and a unique action ID within the file. Use an ISO timestamp with offset at or before posting. Supply a positive amount in major units with up to two decimal places for requested, populated, edited, approved and submitted. Leave it blank for viewed, warned and no_warning. Only use no_warning with explicit source evidence. An approval log entry alone cannot satisfy approval controls.

Missing stages remain unknown. Repeated attempts and conflicting records require review. The import does not backfill existing cases or automatically assign blame. Case owners and leads can record multiple contributing factors or Undetermined alone with an explanation and evidence reference. Revisions are recorded as findings. Financial decisions remain separate.

## Verification

Private source revision 2b44fb11010339aead9396b20f72aa25ad3e5d56. All 14 automated suites, TypeScript and production build passed. Tests included ZIP parsing, rejection of invalid action records, SQLite persistence, audited revisions and rendered case markup. Signed-in browser interaction and human investigation outcomes remain unverified. The public demo is separate.
