# Using SentinelPay

[Back to the project](../README.md) · [Download the offline app](https://github.com/mutumaian29/SentinelPay/raw/refs/heads/main/web/SentinelPay.zip) · [Notebook guide](notebooks.md)

## Open the app

Extract the ZIP and open **SentinelPay.html** in a desktop browser. If the download link is unavailable, open [web/index.html](../web/index.html) on GitHub, choose **Download raw file** and open the saved file. Both routes give you the same app.

The demo uses synthetic records. **Upload data** opens a separate workspace. Once you select Upload data, the sidebar uses your file review until you select **Demo** or **Open demo**. Run the checks to populate the screens. Choose your files once and select **Run available checks**. Investigations opens automatically. Every review screen uses the same results in this tab. Use **Manage files** to change inputs or rules. From Home, choose **Resume review** to return after exploring the demo. Refreshing or closing the tab clears your data.

Investigations, notifications and reports use grouped cases from the current review. Team workload suggests a lead team for each case. It cannot infer investigator assignments or deadlines. Employee activity counts flagged rows with staff IDs. **Payment monitoring** opens at the end of the historical review. Choose Adjustments, Ledger or Transactions to view one source at a time. The same payment can appear in several tables. Processed and flagged counts follow the selected source and replay position. The daily summary covers all flagged rows in the full review.

Choose **Restart** and **Play feed**, or drag the slider. Rows without timestamps appear first in file order. Findings use the complete extract, including later evidence. Replay cannot establish what was known at the time of a payment. **Open investigation** selects the corresponding flagged record in its case. Select **Investigation brief and downloads** for the full review summary. Employee adjustment rates use usable adjustment rows for that employee. The activity table lists employees with flags.

For testing, begin with synthetic records or authorised, anonymised extracts. Compare a known case against the source records. Check excluded rows and skipped rules before interpreting a low flag count. Export notes before changing files or refreshing.

## Follow a case through the demo

| Profile | Try this |
| --- | --- |
| Fraud analyst | Choose **Explore demo** and open `T12719`. Enter a reason under **Case notes**, then select **Request evidence**. |
| Team leader | Open **Team workload**, find the case and tick its box. Choose a new owner, enter the reason and select **Reassign selected**. |
| Executive | Use the period filter and export a PDF. Open **Employee activity** to compare monthly flag rates. |

![Case T12719 showing the missing payment evidence and the approval within the associate limit](images/first-case.png)

**Live monitoring** opens at a sample alert. Choose **Restart** then **Play feed** to replay from the beginning. It leaves the queue unchanged. **+15 min** advances the simulated review clock. The role selector is for practice and provides no access protection.

Open the sidebar menu for navigation labels. Switch between dark and light using the sun or moon in the header. Choose **Settings** to change the practice name for the current session. **Reports** follows the selected workspace.

**Connect a database** is an offline preview with fictional configuration values. **Simulate connection check** only walks through the proposed setup. No server is contacted and no credentials are collected.

## Review a sample file

1. Choose **Upload data**, then **Try sample files**.
2. Check the suggested column mappings and keep the default settings.
3. Select **Run available checks**. Three flagged adjustments appear in one case because the customer, currency and day match.
4. Open the case and use **Next row** to inspect the other credits. The smaller credit with reported funds available comes first. Verify its current status before recommending a hold.
5. Tick the checks you complete, write a note and choose **Case PDF**. Export the checklist log before changing inputs or rerunning.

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
| Standard | CSV, XLSX or ZIP containing either | 120,000 data rows. Each file up to 10 MB. Expanded workbook XML up to 60 MB. |
| Large import | CSV or ZIP containing CSV | 1,000,000 data rows and 250 MB combined. Browser memory can limit large jobs. |

ZIPs must be unencrypted and contain supported files. Nested archives are unsupported. The database ZIP from notebook 03 belongs in Colab.

## Interpret the results

- Review excluded rows first. A missing export can make a valid payment appear unsupported.
- Set separate approval limits for each currency. The default KES 100,000 threshold applies only to KES.
- Check reported recovery opportunities first. Severe scores, possible duplicates and denied permissions also enter immediate review. Recommended teams and checklists guide a human decision.
- The app groups flags by customer, currency and day. When details are missing it uses the reference and currency or keeps the row separate. One payment can appear in multiple sources. Avoid adding their totals.

## Save your work

Use **Executive PDF** for an overview, **Immediate cases PDF** for triage and **Case PDF** for evidence and notes. The detailed bulk PDF previews up to 150 flagged rows and 25 exclusions. The guided queue includes all flags. Use JSON or JSONL for the full findings. Monetary fields in those exports use hundredths of a currency unit.

Notes and case changes live in the current tab. Export before resetting, refreshing or closing it. Exports can include identifiers. Keep them out of public repositories.

The app processes files locally. It includes Papa Parse and fflate with their licence notices. It does not connect to a payment provider or move funds.
