# Kova

### [Try the 21-day simulation desk](practice/)

[Download the offline practice app](https://github.com/mutumaian29/Kova/raw/refs/heads/main/practice/index.html) and open it locally. Review five synthetic incident types alongside three ordinary controls each day. Record decisions, compare the practice key and export your own log. Run `node practice/run.cjs` to check all 21 days. This public MVP exercise uses simplified examples and excludes private investigation rules. No real data or live account actions.

### Reconciliation workspace

**A payment provider confirms one deposit. The customer’s wallet gets credited twice. How would you catch it?**

I’m [Ian Mutuma](https://github.com/mutumaian29), a payments operations specialist in Nairobi. I built Kova to explore a question that comes up in payments reconciliation. A deposit report can balance while individual wallet credits still need explaining.

Kova compares provider records, wallet entries and staff approvals. It shows investigators which credits to review, why they were flagged and where to look for evidence.

**[Download Kova V4.16](https://github.com/mutumaian29/Kova/raw/refs/heads/main/web/Kova.zip)** · [Read the user guide](docs/user-guide.md) · [Try the first example in Colab](https://colab.research.google.com/github/mutumaian29/Kova/blob/main/notebooks/01_proof_of_concept.ipynb)

![Kova investigation queue with priority, amount, employee, owner and review deadline for each flagged credit](docs/images/case-queue.png)

[View the queue in light mode](docs/images/case-queue-light.png)
 
[Download the A03 practice files](docs/Kova_A03_Practice.zip) · [Test investigation controls](docs/user-guide.md#test-investigation-controls)

## Try your first investigation

1. Extract the downloaded ZIP and open **Kova.html** in Chrome or Edge. The demo runs offline without an account.
2. Choose **Open demo**. Case `T12719` opens in the investigation workspace. Use the search box to find it again.
3. The associate credited **KES 10,000** within their approval limit. The provider records show no successful payment. What would you check before closing the case?

<details>
<summary>How I would investigate it</summary>

I’d first confirm that the provider report covers the right date and payment channel. Then I’d trace the reference against the provider statement, wallet entry and support ticket. If the credit still has no supporting evidence, I’d document the discrepancy and escalate it.

The associate’s limit tells me who can approve the amount. It doesn’t tell me whether the money arrived.

[See the case panel](docs/images/first-case.png)

</details>

## Review the shift

Open the sidebar menu to show the navigation labels. Use **Team workload** to hand over a case or **Executive overview** to compare the value under review with documented losses. **Live monitoring** replays synthetic credits. Live database monitoring is planned. The app never connects to a database or changes balances.

## What the demo found

I simulated **50,000 payment requests over 90 days** for a fictional platform called PesaFlow. Of 2,009 manual credits, 111 needed review under two checks.

| What needed checking | Credits | Value under review |
| --- | ---: | ---: |
| Standalone credits without matching provider evidence | 104 | KES 1,129,300 |
| Manual pushes above KES 100,000 without a matching approval record | 7 | KES 840,000 |
| **Total** | **111** | **KES 1,969,300** |

These figures measure the value of flagged credits. Confirming a loss or employee misconduct requires further investigation. [Reproduce the results in notebook 17](notebooks/17_dashboard.ipynb).

## Explore the project

| I want to… | Where to start |
| --- | --- |
| Test a file without sharing payment records | [Try the built-in sample and export an investigation report](docs/user-guide.md#review-a-sample-file) |
| Read the early design notes in plain language | [Kova study guide, phases 1 to 4.4](docs/Kova_Study_Guide.pdf) |
| Understand the controls | [Trace a KES 25,000 reconciliation gap](notebooks/01_proof_of_concept.ipynb) |
| Follow the Python and SQL | [Browse the 17 notebooks by task](docs/notebooks.md) |
| See how the rules were designed | [Read the research notes and 42 candidate checks](docs/project_documentation.md) |
| Inspect the browser app | [View the HTML and JavaScript](web/index.html) |

## How it works

I use Python, SQL and DuckDB in Google Colab to generate the data and test the rules. The browser app includes a snapshot of those results. Its separate upload workspace runs configurable checks locally on CSV, Excel and ZIP files.

This is a portfolio prototype with simulated roles. Use synthetic or authorised anonymised data only. Export your work before refreshing the browser.

[MIT licence](LICENSE) · [Report an issue or suggest a test case](https://github.com/mutumaian29/Kova/issues)
