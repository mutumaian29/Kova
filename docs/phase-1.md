# Kova · Phase 1

The private development build adds authenticated workspaces to the synthetic investigation trial. The [public practice desk](../practice/) remains separate. Its local log does not sync with the private site.

React and TypeScript power the workspace. A Cloudflare Worker runs checks against normalised payment data. Cloudflare D1 retains workspace membership, decision summaries, analyst findings and the review history. Original files are not archived. The server checks workspace membership and roles. No real payments or employee records should be used.

## Acceptance checks

1. Create a workspace and load a synthetic batch. Review an assigned case and save a finding.
2. Refresh and sign in again. Check that the same assignment and finding appear.
3. Reimport the same postings. Verify no duplicate cases are created.
4. Review an unrelated workspace and verify that prior records remain isolated.
5. Use two separately authorised accounts to confirm that an analyst cannot grant access and a proposer cannot approve their own decision.
6. Reopen an eligible case with a reason. Confirm the earlier decision is still visible.

The public repository excludes the operational rules. Multi-user acceptance testing requires site access as well as workspace membership. The trial does not establish production security, compliance or field accuracy.
