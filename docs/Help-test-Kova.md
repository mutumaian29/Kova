# Help test Kova

I’m building Kova to help payments and fraud teams answer a practical question. **Was each manual wallet credit justified?**

Imagine a customer requests KES 10,000, the payment provider receives KES 8,000 and the wallet gets KES 10,000. Kova highlights the KES 2,000 difference. If action logs are available, it can show whether the system suggested the amount, someone edited it or the wallet posted a different amount from the one submitted.

## What the prototype does

- Compares provider receipts, wallet credits, manual adjustments and approval records. It flags issues such as early credits, duplicate postings, missing confirmation and approval gaps.
- Reconstructs activity from timestamps and action logs. It distinguishes estimated exposure, unverified amounts, confirmed losses and recoveries.
- Clears qualifying routine credits in the simulation, shows the evidence behind exceptions and suggests follow-up checks.
- Links recurring overcredits for an investigator to compare. Teams can group cases, assign an owner, record findings and review decisions while keeping the original case histories.

Kova is a private prototype for synthetic testing. A flag is a lead. People decide what happened. Kova does not move funds, freeze accounts or suspend employees.

## How you can help

**A short fictional example is enough.** I’d like to test situations you recognise from payments, reconciliation, support or fraud work. A legitimate exception that could trigger a false alarm is just as valuable as a suspicious one.

You can send me a description or a few invented rows in a spreadsheet. Keep the same fictional IDs for related records. Include what you would expect a good investigator to conclude, ideally separately so I can compare after testing.

| Example ID | Customer | Staff | Provider ref | Requested | Received | Credited | What happened |
|---|---|---|---|---:|---:|---:|---|
| TX01 | C01 | S01 | R01 | 10,000 | 8,000 | 10,000 | Default amount submitted after a timeout |
| TX02 | C02 | S01 | R02 | 10,000 | 8,000 | 8,000 | Amount corrected to match the receipt |

Example amounts are in KES. Optional details include relative timing, payment status, warning messages in your own words, approval roles, payouts, reversals and corrections. Mark missing evidence as unknown.

## Please protect people and company information

Use invented values, dates, names and references. Removing names alone can leave a transaction recognisable. Please leave out actual receipts, screenshots, internal logs, customer or employee identifiers, contact details, bank or wallet numbers, IP addresses, device IDs and confidential procedures.

If your organisation has a fully anonymised dataset approved for external sharing, please first send only a generic description of the columns and permitted uses. We can agree on a suitable review and transfer process before any file is shared. The current hosted trial uses synthetic records only.

**Reply privately to the person who sent you this link.** Please keep examples and files out of public GitHub issues and comments.

Thank you for helping me test whether Kova catches important exceptions and saves investigators time.

Ian Mutuma
