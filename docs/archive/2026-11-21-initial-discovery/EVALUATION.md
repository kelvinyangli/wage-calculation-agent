# Evaluation plan — initial discovery

As of 2026-11-21. Proposed, not agreed or executed. Source: PROJECT.md draft-002.

Start with an independently checked worked example for the chosen wage rules. The user must nominate the person qualified to confirm rule interpretation and expected pay. Separate development examples from held-out cases before tuning prompts.

Proposed release-blocking failures: wrong pay arithmetic or rounding, incorrect effective-date/rule selection, silently invented missing inputs, unsupported entitlement claims, or acting beyond approved permissions. Exact acceptance thresholds depend on agreed scope and adjudicated examples.

Compare the simplest deterministic calculator against any proposed LLM layer. Cover normal shifts, relevant boundary dates and pay conditions, missing/conflicting inputs, hostile document instructions, malformed outputs and provider failure. Only include overtime, breaks, allowances, tax or other wage features if agreed in scope.

Measure arithmetic and rule-selection correctness separately from extraction correctness. For generated factual explanations, separately assess fact precision, fact recall, unsupported-claim rate, source locatability, source support/suitability and semantic faithfulness. Track latency, cost and appropriate abstention. Human review and deterministic checks are the initial proposed methods; no LLM judge is selected.

Next: map each confirmed requirement to stable TEST records, expected results, ground-truth ownership and proposed thresholds before architecture hardens. No test results or quality claims exist.

## Workers compensation discovery update

Typical inputs are 52 weeks of payslips. Do not assume this establishes the calculation denominator. Plan coverage for duplicate/overlapping payslips, missing periods, corrections, pay-component classification and source reconciliation once the guide defines expected treatment. Test a business parameter update without application-code changes, effective-date selection, reproducibility against a frozen knowledge version, and rejection of unreviewed/unsupported rule changes. Expected wage results require the actual wage calculation guide; the supplied case-estimation concept is insufficient ground truth.
