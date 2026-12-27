# Kova 2.13 assisted review

Use the private synthetic trial. Create a new workspace, open Import records and download the assisted review exercise ZIP. Upload the ZIP intact. The expected preview is one automatically cleared push and five investigations, including one recurring alert. Inspect the Auto-cleared pushes and Recurring alerts filters in the queue.

## Case walkthrough

Overview shows deadlines, evidence checks and funds. Investigation shows the transaction path, editable suggestions and event timeline. Intelligence shows imported relationships. Actions holds the verification checklist, containment simulation and financial review. Evidence & audit preserves sources and changes.

Use the original reconstruction ZIP in a separate workspace to compare three possible causes for the same amount discrepancy. In Investigation, choose Use suggestions in draft, check the cited logs and explain remaining uncertainties. Saving creates an attributed finding. It does not approve a decision or move funds. Actions also allows copying check results into empty amount verification fields. Review them before recording completion.

## Trial rules and limits

- New single-posting manual pushes that the existing engine accepts can be marked auto-cleared. The trial requires KES below 50,000, callback timeout, automatic confirmation, an independent matched receipt, timing within policy and zero estimated exposure. Supplied conflicts, amount edits, approvals, mismatch warnings, linked movements and explicit operator control exceptions prevent automatic clearance. Missing optional action logs and absent permission exports do not prove controls were effective. Check source completeness separately before any operational use.
- The decision stays in Supported with the import trace. Existing records retain their original decisions. Missing evidence creates internal review tasks. Suggestions are provisional and editable. No external escalation, sanctions or debits occur.
- A new overcredit with at least three distinct provider, merchant and receipt combinations for the same staff account and currency within the preceding seven days including itself adds a mandatory Fraud task. This is a provisional exercise threshold. Earlier imports contribute where available. Late arrivals do not rewrite previously imported decisions. Review each shared identifier and rule out provider or system issues. Repeated alerts are not yet consolidated into a parent incident.
- Case edits, independent review and simulated restrictions retain their existing human authorisation requirements.

Private source revision e15ec77b1236384538e5832ad37a062efa55fbd9. All 15 automated suites, TypeScript and the production build passed. Checks included the synthetic import, historical window boundary, permission and action conflicts, draft recommendations, saved decisions and panel rendering. Signed-in browser interaction and human accuracy or time savings remain unverified.
