# Kova 2.10 synthetic trial

[Public demo](https://kova-trial.artfulcup32768.chatgpt.site/) · [Review snapshot](https://kova-trial.artfulcup32768.chatgpt.site/review)

## Kova 2.10 control test record

Synthetic data only. These are developer checks. No independent analyst measurements or production assurance are implied.

### Public demo in Chrome
- A105. Assigned to the simulated analyst, saved one finding and refreshed. Revision 4 persisted with the owner and finding. The view returned to the queue. Unsaved drafts were not tested.
- A105 and A102. Submitted “No issue” as a deliberate negative test after completing checks. Both went to Awaiting review. Neither offered the analyst an Approve button. Switching to the simulated team lead exposed the decision in the approval queue. One person can perform both roles in this demo.
- Double-clicking Approve produced one Approved event per case. A105 advanced from revision 8 to 9, A102 from 6 to 7 in the second tab.
- Closed A105 had no evidence editing controls. Reopening with a changed limit-log reference returned it to In review at revision 10. Verification went from 3/3 to 0/3 resolved. The earlier approval remained in history.
- The second tab showed A105 as Open and Unassigned while the first showed Awaiting review. The two tabs operated independently. A shared-record concurrency test remains outstanding.
- RETRY-60 appeared ahead of X2 among High cases.

### Automated tests against both builds
- A 101-row synthetic import via the service interface grouped 100 funded adjustments with blank limits into one approval exception. One denied credit stayed separate and Severe. The browser file picker was not tested. Grouping applies per import and currency to otherwise clean standalone adjustment limit gaps only.
- Two credits each worth KES 25,000 at 15 minutes triggered. Below threshold or 16 minutes apart did not trigger the pair rule. Three at minutes 0, 16 and 32 triggered the longer window.
- Shared R100 excess appears on both accounts without adding to the total. The snapshot still reports KES 102,400 known exposure and KES 54,500 credit value with unknown exposure.
- Programmatic self-approval was rejected. Two approval requests using one revision gave one success. Direct findings on closed records failed. Reopening cleared the outcome and checks. A new note could be recorded but immediate reapproval failed.
- Private service tests used a local SQLite test database. Hosted multi-user permissions, simultaneous network writes and separate authenticated reviewers remain unverified.

### Next acceptance test
Use two separately authenticated test accounts in one shared synthetic workspace. Race two review submissions, refresh both clients and reconcile the server audit history. Confirm that stale approvals fail after changes and that only authorised identities can decide.
