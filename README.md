# SentinelPay

**Can a deposit report balance while customer wallets contain unexplained credits?**

In this example, every deposit matches the payment provider's records. Yet three extra wallet credits worth **KES 25,000** still need investigation. SentinelPay shows how an analyst can find those entries and trace each exception back to the evidence.

[![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/mutumaian29/SentinelPay/blob/main/notebooks/01_proof_of_concept.ipynb)

**v0.1 · Under development** | Python · Synthetic data · KES

## Reproduce the investigation

Open the [notebook](notebooks/01_proof_of_concept.ipynb) in Colab and select **Runtime → Run all**. The notebook contains all inputs. The first notebook needs no packages, keys or external data.

1. Compare five successful payment references and amounts against the internal deposit report.
2. Trace each wallet credit to a deposit or approved bonus. Check the wallet, amount and previous use of that evidence.
3. Inspect the review queue. Compare a manual credit with a second scenario where a delayed notification results in another posting.

## What the analyst sees

| Evidence | KES |
|---|---:|
| Provider receipts matched to deposits | 100,000 |
| Approved bonuses | 3,000 |
| Total explained credits | 103,000 |
| Wallet credits posted | 128,000 |
| **Amount to investigate** | **25,000** |

ADJ002 and ADJ004 lack references. ADJ003 cites a payment absent from the provider file. The analyst should request the missing evidence and check the completeness of the provider report before drawing conclusions.

In a separate test, a manual push alone generates no alert. A second posting against that payment links back to the first entry for review.

## Set up the database

[Open notebook 02 in Colab](https://colab.research.google.com/github/mutumaian29/SentinelPay/blob/main/notebooks/02_database_setup.ipynb) or [read it on GitHub](notebooks/02_database_setup.ipynb). Run it independently of the first notebook. It installs DuckDB if needed.

Follow a KES 5,000 request that became a verified KES 7,000 deposit. Compare a late message with a second credit, check the KES 100,000 approval threshold and export the example database. The answer key stays in a separate file.

## Scope and next steps

PesaFlow is fictional. The examples use one provider, one currency and one full credit per successful payment. They demonstrate a reconciliation gap under these assumptions. They cannot establish fraud, employee intent or real-world detection accuracy.

Next, test incomplete provider records, cross-day callbacks and reversals. Later work will compare employee permissions and approval history with actual adjustments. The [research notes and 42 candidate checks](docs/project_documentation.md) distinguish proposed controls from implemented checks.

**Author** · [Ian Mutuma](https://github.com/mutumaian29) · [MIT licence](LICENSE)
