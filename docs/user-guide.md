# Kova offline prototype | V4.16

[Back to the project](../README.md) · [Download the offline app](https://github.com/mutumaian29/Kova/raw/refs/heads/main/web/Kova.zip) · [Notebook guide](notebooks.md)

## Open the app

Extract the ZIP and open **Kova.html** in a desktop browser. If the download link is unavailable, open [web/index.html](../web/index.html) on GitHub, choose **Download raw file** and open the saved file. Both routes give you the same app.

Choose **Take a quick tour** for a five-step introduction. **About Kova** explains why the project exists. Database monitoring is coming soon.

For a quick test, download **Sample data · ZIP**. Choose **Choose files**, select the ZIP on the upload screen, review the mappings and select **Validate data**, review and accept any changes, then choose **Run fraud analysis**. With default settings, expect six source rows, three flagged adjustments and one grouped case. The CSV and Excel templates have headers only.

### Check your column matches

Open each table and compare **Your column** with **Kova field** and **Original**. For example, if the first value in Agent is E01, check that E01 identifies the employee who made the adjustment. An approver ID could look similar.

![Kova comparing the Adjustments file with its expected fields](images/column-mapping.png)

Select ⓘ for an explanation of each field. Compare **Original** with **Kova preview** for the first record. Expand **Preview original records** for up to ten rows. Opening another table closes the previous one. Saved layouts are under **Save or reuse a mapping**.

If a date could be read two ways, choose the order used throughout that table. For 04/12/2026, day first gives 4 December and month first gives 12 April. If unsure, choose **Decide at review**. Validation checks the remaining rows. Correct any mixed formats in the source before relying on the results.

Select **See requirements** to learn which checks the current columns support. For example, removing the adjustment employee ID affects approval, permission, working hours and frequency checks. Validation confirms actual coverage after checking the records and rules.

A full match count means every source column has a place. You still need to check the values and confirm the mapping makes sense.

* **Confirm** means two headings look alike. Open **Preview original records**, compare the numbered columns, select the correct one and confirm your choice.
* **Missing ID** or **Used twice** means you need to correct the selection before continuing.
* **Optional** means you can leave the field blank. For other unmapped fields, check which tests Kova skips during validation.

### Save and resume a review

**Save review** on a file dashboard creates a separate copy in browser storage. The copy includes imported records, mappings, settings, checklist notes and filters. There is no automatic saving. Use only a private browser profile. Anyone with access to that profile may be able to read saved material. Use synthetic or authorised anonymised data.

Open **Recent sessions** on Home in the same browser profile and original app location. **Resume** reruns the checks and restores your saved notes. **Delete** removes that saved copy. Clearing the current review does not delete saved copies. Storage limits, private browsing, clearing site data or moving the app can prevent recovery. Export important findings separately. Demo changes last only in the current tab.

The demo uses synthetic records. **Upload data** opens a separate workspace. Once you select Upload data, the sidebar uses your file review until you select **Demo** or **Open demo**. Run the checks to populate the screens. Choose your files once and select **Validate data**, review and accept any changes, then choose **Run fraud analysis**. Investigations opens automatically. Every review screen uses the same results in this tab. Use **Manage files** to change inputs or rules. From Home, choose **Resume review** to return after exploring the demo. Refreshing or closing the tab clears unsaved changes.

Investigations, notifications and reports use grouped cases from the current review. Team workload counts open Fraud cases and supporting tasks. Employee activity counts flagged rows with staff IDs. **Payment monitoring** opens at the end of the historical review. Choose Adjustments, Ledger or Transactions to view one source at a time. The same payment can appear in several tables. Processed and flagged counts follow the selected source and replay position. The daily summary covers all flagged rows in the full review.

Choose **Restart** and **Play feed**, or drag the slider. Rows without timestamps appear first in file order. Findings use the complete extract, including later evidence. Replay cannot establish what was known at the time of a payment. **Open investigation** selects the corresponding flagged record in its case. Select **Coverage and downloads** for the full review summary. Employee adjustment rates use usable adjustment rows for that employee. The activity table lists employees with flags.

For testing, begin with synthetic records or authorised, anonymised extracts. Compare a known case against the source records. Check excluded rows and skipped rules before interpreting a low flag count. Export notes before changing files or refreshing.

## Filter a review

Choose **Fraud Analytics** or open **Filters** on a review screen. Select one or more priorities, choose a date range or shift and press **Apply filters**. The count shows matching flagged rows. **Reset all** restores the original review. Demo and file selections stay separate. **Save combination** stores the form settings in this tab. Loading a different dataset clears saved file filters.

A filter narrows existing findings. It never reruns checks. Monitoring shows matching flagged rows while a filter is active. Reset to replay all usable rows. Use **Export selection** for JSON, or choose **Reports** with filters active for a PDF summary. These exports follow the dashboard filters. Searches within a case queue narrow only that list.

Dates use recorded time. Quick dates use today on your device. For older extracts choose custom dates. A 21:00 to 05:00 shift includes 21:00 and excludes 05:00. The date range applies to each record's calendar date. Include the following day to capture the hours after midnight.

## Read the charts

Choose Hour, Day, Week or Month. The bars show severity and the line shows total flagged rows for the same periods. Only periods with flags appear. Missing periods can mean missing data. Select a bar, point or weekday and hour cell, then select a record ID to open its evidence. Reset to see all linked rows again.

A daily spike requires five or more flags and at least twice the average count from the previous seven calendar days. Each prior day must have at least one matching flag. This provisional rule can miss spikes when activity is sparse. It measures volume and does not establish fraud or change risk scores.

## Section by section testing

Use the demo first and repeat each check with the 100,000-row synthetic workbook using default rules. Reset between checks. Record the expected result, actual result, any confusing wording and the change to retest.

| Section | Check | Expected result |
| --- | --- | --- |
| Start and upload | Open the demo, then load the workbook once | 111 demo flags. The workbook has 2,659 flagged rows in 2,645 cases. |
| Monitoring | Select Severe and replay a source | 9 demo flags or 100 workbook flags across sources. Replay counts follow the selected source and position. |
| Fraud Analytics | Change intervals and choose a day or heatmap cell | Matching rows fall within the chosen time. The selection stays active across sections. |
| Investigations | Open a matching record and compare its ID and evidence | The selected row opens even in a grouped case. |
| Team workload | Compare team totals with the queue | Count supporting tasks separately from Fraud cases. |
| Employee activity | Filter one employee and check individual rows | Every matching row belongs to the selected employee. |
| Executive overview | Check amounts by currency and source | Overlapping amounts stay separate. Flagged value does not establish loss. |
| Reports | Compare the JSON record count with the selection | Counts agree. Reset restores the full review. |

A small repeatable spike test uses 13 adjustments for one customer and employee at 02:00, each for KES 77,000. Use one per day on July 1 through 7, 2026, and six on July 8. Give each a unique ID. With the default working hours, July 8 should show six flags against an average of one. Those six rows should open as one case.

## Follow a case through the demo

| Profile | Try this |
| --- | --- |
| Fraud analyst | Choose **Explore demo** and open `T12719`. Enter a reason under **Case notes**, then select **Request evidence**. |
| Team leader | Open **Team workload**, find the case and tick its box. Choose a new owner, enter the reason and select **Reassign selected**. |
| Executive | Use the period filter and export a PDF. Open **Employee activity** to compare monthly flag rates. |

![Case T12719 showing the missing payment evidence and the approval within the associate limit](images/first-case.png)

**Live monitoring** opens at a sample alert. Choose **Restart** then **Play feed** to replay from the beginning. It leaves the queue unchanged. **+15 min** advances the simulated review clock. The role selector is for practice and provides no access protection.

Open the sidebar menu for navigation labels. Switch between dark and light using the sun or moon in the header. Choose **Settings** to change the practice name for the current session. **Reports** follows the selected workspace.


## Upload in four steps

1. **Upload.** Drop the files in the upload area or browse. Kova streams CSV records and reads Excel workbooks automatically. You can combine them within the overall million-row limit. Browser memory can restrict large reviews.
2. **Map columns.** Confirm IDs and preview up to ten records per table. Save mapping stores table types and headers in this browser. Applying it matches column names even if their order changes. Use Delete mapping to remove a preset.
3. **Set rules.** Nairobi is the initial timezone. Timestamps with Z or an explicit UTC offset are converted into the selected zone. Timestamps without offsets keep their recorded local time. Default checks and thresholds are locked in the interface. Testing mode allows experiments. It does not enforce staff permissions. Additional rules add points without removing default findings. They support amount comparisons in a named currency or exact employee and customer IDs on mapped fields.
4. **Review.** Choose Validate data. Review validity, completeness and detection coverage separately. Missing tables can still leave checks unavailable. Download excluded rows for the source, record number, reason, headers and original values. Correct the source files and repeat or run analysis on valid rows. Structural errors such as unreadable archives stop the import. The progress indicator and Cancel analysis control cover validation and detection.

## Compare review rules

![Kova showing enabled checks and missing data](images/rules.png)

**Fraud detection rules** shows what your mapped columns support. Red text explains missing inputs. Select ⓘ to see how points are assigned. Validation confirms which checks can run on usable records. Zero flags does not establish that a payment is legitimate.

Enter your reviewer name or staff ID before editing. Use **Testing mode** for a proposal. Expand **Operational controls** to adjust limits, fallback hours and time windows. The repeat window starts at 24 hours and accepts 1 to 168 whole hours. The rapid withdrawal window starts at 30 minutes and accepts 1 to 1,440 whole minutes. **Risk classification** controls the High and Severe thresholds. Custom checks need a name, description and reason. They can add points only.

**Save as** stores a configuration in this browser. **Load** brings it into a later review. **Restore defaults** resets the working settings, including timezone, additional rules and role overrides. Saved profiles remain available. **Local change history** retains up to 100 events and can be exported as JSON. These settings can contain identifiers, so use anonymised values on a private device. Browser storage can be modified or cleared. Reviewer names are self-reported. This is a training record, not a verified audit trail.

Choose **Validate data**, resolve any date or currency questions and review the final summary. Select **Simulate rules** to compare the proposed rules with the original thresholds, all eight checks enabled where possible, no custom checks and no role overrides. Both runs use the selected timezone, currency scope and primary currency. The baseline uses 100,000 in that primary currency. Compare the individual IDs, then export the full differences if needed. Changed settings require confirmation before running the analysis. A simulation measures changes in alerts. It cannot measure accuracy without known outcomes.

### Try the role comparison

1. Upload [Kova_Role_Test.zip](Kova_Role_Test.zip). Confirm that the Employees table includes **Employee role** and continue to rules.
2. Enter a reviewer ID, enable **Testing mode** and expand **Operational controls**.
3. Paste these two example limits, one per line. They are for this exercise only.

```text
Associate, KES, 50000
Manager, KES, 150000
```

4. Select **Validate data**, then **Simulate rules**. Defaults flag A2 at KES 120,000. The proposal flags A1 at KES 60,000 instead. Both runs flag one row. Check that the comparison shows one addition and one removal.

Kova looks up the employee who made the adjustment. A matching role and currency replace the currency limit for that row. Missing or unmatched roles fall back to the currency limit. If no limit exists, the approval check skips that currency. Supply a roster that reflects roles at posting time. A single snapshot cannot reconstruct changes in employment history.

## Check changes before analysis

- Confirm duplicate or similar headers by their numbered positions. For example, if two columns say Amount, compare the values and select the intended column before confirming.
- The reviewer can remove recognised currency markers and grouped thousands separators such as the comma in a quoted CSV value of "KES 100,000.00". It expects a decimal point. Conflicting currencies and unsupported number formats are excluded. A bare dollar sign requires confirmation against the mapped or default currency.
- For ambiguous calendar dates, choose day first or month first for that table. If different formats are mixed, correct the source first. A missing time requires an explicit midnight assumption or exclusion. Midnight may affect shift and frequency flags.
- Apply decisions and validate again. The preview shows the first 20 changed values. Download the CSV for all changes and check the originals before accepting. The log lists the source, table, data record, column position, field, original and reviewed values, action and validation result. Record numbers count nonblank data records after the header. Spreadsheet-sensitive text may carry a leading apostrophe in CSV exports. Treat these files as sensitive.
- Go back to change a decision. The app does not rewrite the source files. Reports also provides the correction log after an unfiltered review.

### Understand the three scores

**Validity** is the percentage of records that passed checks on mapped fields. **Completeness** is the percentage of populated template field positions for supplied tables, excluding recoverable amounts. **Detection coverage** counts the eight available built-in checks, including withdrawal context. Custom rules appear separately.

An adjustment ID alone can pass validation while providing only one of seven fields and zero checks. If no direct rule can evaluate a valid row, you can download a quality-only report or return to the setup. No fraud result is generated. Correcting missing provider records may change later findings.

## Review a sample file

1. Choose **Upload data**, then **Try sample files**.
2. Check the suggested column mappings and keep the default settings.
3. Select **Validate data**, review and accept any changes, then choose **Run fraud analysis**. Three flagged adjustments appear in one case because the customer, currency and day match.
4. Open the case and use **Next row** to inspect the other credits. The smaller credit with reported funds available comes first. Verify its current status before recommending a hold.
5. Record findings for each row. For a closed case, open **Report** to review and sign the PDF. Export the checklist log before changing inputs or rerunning.

## Prepare your own files

One data row plus column headers is enough to begin. Checks run only where the necessary fields and evidence exist. Repeated activity needs more history.

Auto mode replaces files or sheets with matching names and adds new tables. A full seven-table upload or a new upload after using the sample replaces the previous selection. Use **Next upload** to replace everything explicitly or add separate tables. Export your notes before changing data.

Download the blank Excel workbook or CSV templates from the upload screen. Use one table per type. Start with the records you have and read **Check coverage** for skipped tests.

| Question | Useful tables |
| --- | --- |
| Who made repeated credits to the same customer? | Adjustments |
| Did a second person approve the amount before posting? | Adjustments and Approvals |
| Did the provider receive the money? | PSP and Ledger, Adjustments or Transactions |
| Was a deposit posted more than once? | Ledger with transaction references |
| Did staff have permission and work within their listed hours? | Adjustments and Employees |
| Did the customer withdraw funds? | Withdrawals and a table with customer IDs |

Use one header row, plain values and stable IDs stored as text. Use local timestamps such as `2026-08-12 09:00:00`. Keep positive amounts free of thousands separators. Supply final payment statuses. Use the optional `recoverable_amount` only for the portion of the specific credit reported available. A customer's withdrawal history or total balance cannot establish that amount.

| Import mode | Formats | Limits across tables |
| --- | --- | --- |
| Automatic workbook import | XLSX or ZIP containing Excel | 120,000 data rows. Each file up to 10 MB. Expanded workbook XML up to 60 MB. |
| Automatic streaming | CSV or ZIP containing CSV | 1,000,000 data rows and 250 MB combined. Browser memory can limit large jobs. |

ZIPs must be unencrypted and contain supported files. Nested archives are unsupported. The database ZIP from notebook 02 belongs in Colab.

## Work an uploaded investigation

![Kova showing A03 ahead of A02 at the default KES 100,000 approval limit](images/investigations.png)

### Read the financial summary

**Flagged value** includes every matching flagged row, even after a case closes. **Potential direct exposure** estimates unsupported posted value at detection. It is a screening estimate. Verify the posting, reference, final settlement, reversals and balance before recording a loss.

For the KijaniPay test, the PSP received KES 100,001 for A02. Its self-approval requires a procedural review. A03 has a failed provider response for KES 12,500. Together they account for KES 112,501 flagged, of which KES 12,500 is potentially exposed. Neither record proves a loss.

| Evidence on a flagged credit | How the estimate works |
| --- | --- |
| Failed, rejected, reversed or explicitly unreceived payment | Include the credit amount. |
| Possible duplicate posting | Include the additional posting once per flagged row. |
| Successful payment in the same currency | Include only the positive difference between the credit and the provider receipt. |
| Pending, missing, mismatched currency, missing data or no provider check | Leave the amount unassessed unless there is a separate duplicate flag. |
| Transaction request without posting evidence | Leave the amount unassessed. |

For example, six KES 100 credits may include one failed payment, one explicit non-receipt and a KES 60 receipt for a KES 100 credit. The estimate is KES 100 + 100 + 40 = 240. A pending response, a missing record and a currency mismatch leave three credits needing verification. The full flagged value is KES 600.

**Procedural flags** cover approval, permission and shift exceptions. A single row can have both a procedural flag and direct exposure. Never add these categories together. Totals are separated by source and currency because one payment can appear in multiple files. Confirmed loss and recovered funds use investigator entries with evidence references. Partial totals show how many rows have entries.

### Work the queue

The upper dashboard filters determine summary totals. Select a card to narrow the queue underneath. **Clear queue filters** keeps the upper dashboard selection. Sort by priority, severity, resolution time, amount within currency or age. Cases open together at import, so age ties use the oldest or newest transaction activity. Closed cases sort last.

The labels describe what to investigate. Approval and permission issues are procedural. Duplicate postings and internal or provider mismatches point to possible technical discrepancies. Explicit non-receipt, repeat unsupported adjustments or a failed, rejected or reversed posting combined with a rapid withdrawal or denied credit permission prompt suspected fraud review. A failed payment alone stays a payment review. Verify the evidence before choosing an outcome.

In **Workflow**, select **Assign to me** or enter a colleague’s name and select **Save assignment**. Clear the field to unassign. **My cases** uses the reviewer ID entered in Set rules, falling back to the practice display name. Changes are recorded in the local timeline. Assignment does not authenticate a user or grant access.

Amber indicates the final quarter of the SLA window. Overdue cases enter **Team lead review** in red. The app checks while open, when returning to the tab and when resuming a saved review. Routing preserves the existing investigator and workflow state. A lead can open **Team workload** and choose **Review escalations**. No external messages are sent and there is no background service after closing the app. Save the review to retain changes.

Open a case for quick review. **Full page** expands it without losing your queue. A case ID belongs to one grouped investigation. Reopening the saved review retains it. A fresh analysis creates new cases. Even if a filter matches one row, the case includes all linked rows.

| Area | What to do |
| --- | --- |
| Review | Check references, posting times, flags and suggested actions. Use the row controls for related postings. Record financial outcomes separately. |
| Workflow | Fraud owns the case. Add a request for Payments, Finance or Technical Support and record the response. Tasks stay local. |
| Evidence | Attach an authorised file and description. Use PDF, PNG, JPEG, TXT or CSV up to 10 MB per file. |
| Timeline | Read actions in order and export events as JSON. The timeline uses UTC. Deadlines appear in the review timezone. |
| Customer and employee history | Check linked usable adjustments, ledger postings, transactions and withdrawals in the entire upload. Employee matches include mapped approvers. Missing identifiers limit what appears. |

### Test investigation controls

Download [Kova_A03_Practice.zip](Kova_A03_Practice.zip) and extract the outer archive. Use **Upload data** with **Initial.zip** only. Select day first for Adjustments and run the default checks. Expect nine input records and two cases. The separate Explore demo uses its own workflow.

1. Open A03 and compare T03 against the provider record. The amount and currency match. The provider reports failure. The adjustment alone cannot establish a wallet posting or confirmed loss. Kova automatically verifies the amount against the mapped approval threshold. Choose **Challenge result** to reopen this check with a reason. Employee authority requires a separate decision.
2. Open **Additional evidence** under Review. Select the corresponding type and add one CSV at a time from the evidence folder. Check the matched rows before accepting. Only matching IDs add context to the selected record. Kova attaches the complete file, reopens manual checks and keeps earlier actions in Timeline. It leaves the original score and source data unchanged. Use anonymised data only. A saved review contains account, device and network identifiers when supplied.
3. Select **Employee activity**. Earlier employee activity counts include adjustment and approval records in rolling 7, 30 and 90 day windows before the selected payment. The sample staff file gives 1, 2 and 3 earlier records. Customer history includes earlier successful transaction records and withdrawal counts. Shared identifiers are leads for investigation. A missing record does not prove inactivity.
4. Select **Request PSP confirmation** to log a local task for Payments. The default follow-up is 15 minutes. Record a response under Workflow. The case deadline still applies. Escalated cases retain their priority. No message leaves Kova.

For the partial hold exercise, assume Payments verifies that KES 2,500 of this credit remains available. Enter 2500 under the hold assessment with an evidence reference. Kova proposes KES 2,500 and shows KES 10,000 outside the request. A withdrawal alone cannot prove which credit funded it. No loss or recovery is recorded. A03 requires a different practice lead to record a decision. Only Low credits scoring up to 3 below KES 100,000 with positive availability and quantified exposure can simulate a 15-minute automatic hold. Account requests always escalate. No funds move.

Expand one checklist item at a time. Link an existing record or attach evidence and add a finding. Verified and Exception identified both document a completed assessment. Pending, In progress, Awaiting external confirmation and Unable to verify keep the check open. Only optional checks accept a skip reason and explanation. The reviewer must judge whether the linked evidence supports the finding. Use Evidence for image and text previews or download a PDF. Record findings before switching sections. Save a fresh review snapshot to keep your work.

1. In **Conclusion**, record root cause, financial impact and prevention for High, Severe or confirmed fraud. A Low false positive can omit this. In **Workflow** select Closed, an outcome and a reason. A proposed permanent ban, regulatory filing, gross loss of at least KES 100,000 or positive foreign currency loss requires a second reviewer. Severe, unquantified or non-KES confirmed fraud also requires one. The practice team lead must differ from the proposer and assigned investigator. Kova never submits a filing or bans an account.
2. Open **Report**. Check the generated findings, evidence, decisions and timeline. Regeneration replaces edits, so copy any wording you need first. Edit, sign and export after closure. The signature is a local acknowledgement. Exported attachments are excluded.
3. To test new evidence, use **Workflow** as a practice team lead within 30 days of closure. Enter the reason and new evidence reference. Reopening retains prior closures and signed reports, resets the checklist and starts a new review deadline. Save a fresh review snapshot before leaving.

These are trial settings for the offline exercise. Role checks rely on the selected name and local clock. The timeline cannot provide tamper-proof auditing.


### Trial resolution deadlines

The clock starts when the file review creates the case. Severe cases receive 1 hour, High 4 hours and Low 24 hours. A recovery lead, rapid withdrawal or hold assessment caps the target at 30 minutes. Reporting an existing customer restriction reduces the remaining time to at most 15 minutes. Waiting for a PSP does not pause the clock. Expiry flags a delay without deciding the case or moving funds. These test values need calibration against actual recovery windows.

### Keep the record

Close the drawer and select **Save review**. Reopen the saved copy from Home in the same browser profile. Save again after changes. Each save creates a snapshot. Unsaved work disappears on refresh. Anyone with access to that browser profile may read the records. Storage quotas can prevent a save.

There are no timeline edit or delete controls. The offline app cannot guarantee immutable records, authenticate reviewers or enforce access controls. Browser storage, device time and local identities can be changed. The log export includes file descriptions and names. It omits attachment contents. Use synthetic evidence for practice.

## Interpret the results

- Review excluded rows first. A missing export can make a valid payment appear unsupported.
- Set separate approval limits for each currency. The default KES 100,000 threshold applies only to KES.
- Check reported recovery opportunities first. Severe scores, possible duplicates and denied permissions also enter immediate review. Recommended teams and checklists guide a human decision.
- The app groups flags by customer, currency and day. When details are missing it uses the reference and currency or keeps the row separate. One payment can appear in multiple sources. Avoid adding their totals.

## Save your work

Use **Executive PDF** for an overview, **Immediate cases PDF** for triage and **Report** inside a closed case for a reviewed, signed investigation PDF. PDFs summarise findings and omit attached files. The guided queue includes all flags. Use JSON or JSONL for the full findings. Monetary fields in those exports use hundredths of a currency unit.

Demo work and unsaved changes live in the current tab. Export before resetting, refreshing or closing it. Exports can include identifiers. Keep them out of public repositories.

The app processes files locally. It includes Papa Parse and fflate with their licence notices. It does not connect to a payment provider or move funds.

## Investigate an unsupported credit

These rules apply to uploaded records. The built-in demo uses a fixed set of historical cases. Match posted credits to the final provider extract by transaction ID. Check the currency and amount separately. If Ledger and Adjustments are both present, Kova checks both against the PSP when the necessary columns exist. The same payment can appear in both sources.

| Provider evidence | Points | First action |
| --- | ---: | --- |
| Missing or unusable match | 4 | Check the export period, exclusions, reference and reason for credit. |
| Pending | 4 | Look for a later callback or settlement. |
| Failed or rejected | 5 | Check retries and confirm the wallet posting. |
| Reversed | 6 | Match the reversal to the original payment and wallet debit. |
| Explicit non-receipt, supplied as `not_received` | 8 | Verify the provider response and escalate immediately. |

A missing PSP file leaves the check unavailable. Never use `not_received` for a missing row. Kova relies on the supplied status and cannot contact the provider.

A later unsupported adjustment from the same employee within 24 hours adds four points, even across customers. The five rows above define unsupported for this rule. A successful withdrawal within 30 minutes after a flagged adjustment or ledger credit adds four points regardless of amount. Both timestamps, the customer and currency must match the rule. This is a timing signal. The customer may have used an earlier balance. Scores stop at 10. The default High threshold is 4 and Severe starts at 8. These time windows are prototype settings for testing.

For failed, rejected, reversed or explicitly unreceived posted credits, Kova recommends that authorised Payments staff assess a temporary hold. A rapid withdrawal with a missing or pending match also prompts an assessment. Check for reversals, current available funds and existing holds. Kova cannot freeze funds.

### Record a financial outcome

In Investigations, open a flagged row and select **Record verified amounts**. Enter gross confirmed loss, any confirmed recovery and a supporting reference. Leave unknown recovery blank. The available balance is separate from actual recovery. Kova checks the amounts and requires a reference. The investigator verifies the evidence. Save the review to retain entries or export the checklist log. Use the executive report for totals by source and currency. Avoid recording the same loss against overlapping rows.

### Repeat the small-value test

Upload [Kova_Test_4.11.zip](Kova_Test_4.11.zip) with the default rules. Expect nine flagged adjustments, including three Severe cases. A0 has a KES 1 withdrawal exactly 30 minutes later. A5 repeats unsupported activity and A4 has explicit non-receipt. A8 is one second outside the window. A9 contains a different currency, an earlier withdrawal and a failed withdrawal. None should increase its score. A7 has a matching receipt and should stay clear.
