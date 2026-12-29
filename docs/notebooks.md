# Kova notebook guide

[Project overview](../README.md) · [Hosted demo](https://kova-evaluation.artfulcup32768.chatgpt.site/)

**For a quick review**, open 01 and choose **Runtime → Run all**. It uses only Python and small fictional records. Change the reference in the final exercise to see how missing evidence changes the decision.

**For the full SQL investigation**, run 02 first. Set `download_copy = True` in the final code cell and keep `Kova_90_days.zip`. Open 03, 04 or 07 in a fresh Colab session and upload that ZIP when prompted. Keep the answer key separate from the evidence used to flag cases. This archive belongs in the notebooks. The web app expects tabular exports.

| Notebook | Investigation | Input | Run |
| --- | --- | --- | --- |
| [01 · First reconciliation](../notebooks/01_proof_of_concept.ipynb) | Identify three extra credits totalling KES 25,000. | None | [Open in Colab](https://colab.research.google.com/github/mutumaian29/Kova/blob/main/notebooks/01_proof_of_concept.ipynb) |
| [02 · Synthetic data](../notebooks/02_synthetic_data.ipynb) | Create the DuckDB schema, generate 90 days of activity and check the totals. | None | [Open in Colab](https://colab.research.google.com/github/mutumaian29/Kova/blob/main/notebooks/02_synthetic_data.ipynb) |
| [03 · Payment reconciliation](../notebooks/03_reconciliation.ipynb) | Trace T09912 through retries, receipts and wallet entries. | 90-day ZIP | [Open in Colab](https://colab.research.google.com/github/mutumaian29/Kova/blob/main/notebooks/03_reconciliation.ipynb) |
| [04 · Employee controls](../notebooks/04_employee_controls.ipynb) | Check posting authority, compare review policies and time concurrent requests. | 90-day ZIP | [Open in Colab](https://colab.research.google.com/github/mutumaian29/Kova/blob/main/notebooks/04_employee_controls.ipynb) |
| [05 · Customer impact](../notebooks/05_customer_impact.ipynb) | Measure how screening changes waiting times for legitimate customers. | None | [Open in Colab](https://colab.research.google.com/github/mutumaian29/Kova/blob/main/notebooks/05_customer_impact.ipynb) |
| [06 · Incident response](../notebooks/06_incident_response.ipynb) | Replay an overnight incident, hand over cases and record decisions. | None | [Open in Colab](https://colab.research.google.com/github/mutumaian29/Kova/blob/main/notebooks/06_incident_response.ipynb) |
| [07 · Investigation dashboard](../notebooks/07_investigation_dashboard.ipynb) | Compare staff patterns, test approvals and reconcile the interactive queue. | 90-day ZIP | [Open in Colab](https://colab.research.google.com/github/mutumaian29/Kova/blob/main/notebooks/07_investigation_dashboard.ipynb) |

## Reproducing the analysis

The notebooks use Python 3. The database exercises were checked with DuckDB 2.0.1. The interactive exercises also use pandas, IPython and ipywidgets. In local Jupyter, set `input_path` to the ZIP location where prompted and leave Colab downloads off. Run each notebook in a fresh kernel. Timing results depend on the machine.

## Earlier experiments

The [original 17 notebooks](https://github.com/mutumaian29/Kova/tree/fb32526c74c711fc5d0ad3542023897169d0b471/notebooks) remain available for comparison. The current sequence combines the schema and data generator, earlier monitoring experiments, shift dashboards and repeated approval queries. The archived single-deposit database tutorial and earlier rule variants are useful for studying design changes.
