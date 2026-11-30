# Source review and fresh-start baseline

Reviewed 2026-11-21 using LLM-agent-engineering V2. Both user-supplied documents are unchanged. Read all 12 PDF pages and the full design; visually checked PDF pages 7–8 to confirm table wording and Example 5.

## Scope established by the sources

The replacement design is about weekly income compensation, not total claim estimation. It proposes calculating pre-injury weekly rate of income (PIWRI), applicable limits, first-period and post-26-week rates, explanations and clarification requests. Its showcase is total incapacity for an industrial-instrument worker. The user's earlier requirements for Australian scope, business-maintained knowledge and typical 52-week payslip collections remain relevant. WA-only first delivery and exact scenario breadth require confirmation.

The November 2024 guide is practical guidance, explicitly not exhaustive. Page 3 uses the pre-injury 12-month earnings period and paid weeks; page 5 allows shorter employment. Therefore 52 payslips/weeks is not a universal denominator. Injury date, employment period, authorised unpaid leave, industrial instrument and applicable base rate may need evidence beyond payslips.

Pages 4 and 9–10 distinguish earnings used for PIWRI from regular additional earnings used for the industrial-instrument minimum. Regularity is contextual, not merely a repeated-payment count. Unknown payroll codes require clarification. Page 10 also covers base-rate changes and compensation-week counting; an injury date alone does not establish the step-down date.

Example 5 on page 8 agrees with the design: 40 weeks, $51,800 gross earnings, PIWRI $1,295, minimum $1,200, and post-step-down result $1,200. This is a useful candidate reference fixture, not executed software evidence. Other guide examples provide distinct cases, but do not demonstrate extraction quality on actual payslips.

## Architecture worth carrying into fresh review

The prior design describes one bounded nine-node LangGraph workflow, not multiple autonomous agents: load claim/payroll; extract payroll facts in parallel with loading full policy guides; interpret into a structured plan; validate; calculate or clarify; explain; compose response. Numerical parameters come from separate versioned YAML. Python owns the function registry, calculation order and arithmetic; the LLM cannot invent formulas or call calculation tools.

Full-guide loading is a plausible baseline for this small source set; vector retrieval is not yet justified. Business can update supported parameters without code changes. New formulas/pathways still need engineering and validation. The distinction between policy bundles and parameter versions should be explicit to business users, including their joint compatibility and publication checks.

The source reports conceptual approvals from 18 November. Preserve those statements as historical design provenance, not blanket implementation authority. The document itself says evaluation and implementation details remain blocked. At the user's fresh-start request, selections will be reconciled with the new scope rather than silently inherited or treated as rejected.

## Findings requiring resolution

1. **Step-down operand conflict (blocking):** PDF page 7 prose uses the Part Three compensation rate, while Table 2 uses PIWRI. Design section 11 explanation repeats first-period-rate wording and C8 does not resolve the capped-case difference explicitly. A diagnostic example using hypothetical PIWRI 4,000, cap 3,000 and nonbinding minimum yields 2,550 if the cap precedes the 85% step-down versus 3,000 if 85% applies to PIWRI before the cap. These are analytical examples, not benefit advice. Obtain the business rule owner's disposition against applicable legislation and record a regression case before design approval.
2. **Authority and effective dates (blocking):** 2024 indexed amounts are historical. Guide publication date is not proof of legal effective range. Resolve injury date, payment-period date, rate-change dates, historical/current demo basis and legislation precedence. Pin mutually compatible policy, parameter and registry versions.
3. **Semantic verification (blocking):** valid schema, existing citations and reconciled totals do not prove earnings classification is correct. Define claim-level evidence checks and independently adjudicated labels for inclusions, regularity and pathways. Confidence scores alone cannot permit calculation.
4. **Routing contradictions:** diagram omits N5 system-error route documented in the node table; section 6.1 routes all failed readiness checks to clarification, despite system/config failures needing a separate outcome. Distinguish business missing information from provider/configuration errors consistently.
5. **Resume/invalidation contract:** N2 reads N1 source documents, but the resume example restarts at N2 after new evidence. Specify how source state is versioned first, invalidated downstream results removed, branches rejoined and rule versions pinned or intentionally refreshed.
6. **Output guarantees:** N9 cannot establish narrative faithfulness merely by locking result fields. Define what happens if an explanation alters numbers, misstates a rule, invents evidence or fails. Consider deterministic numeric rendering and a safe fallback explanation.
7. **Prototype contracts still open:** OCR/document formats and limits, duplicate/corrected slips, partial periods, rounding, model/runtime, retention, permissions, retry/timeout budgets, named owners, UI and evaluation thresholds. The old five-dimension concept passes do not satisfy V2's six-domain implementation gate.
8. **Scope exclusions:** concurrent jobs, partial incapacity, board/lodging, working directors, jockeys and later base-rate changes must either have designed handling or explicit detection and unsupported/referral outcomes. Exclusions cannot mean silently applying the standard pathway.

## External corroboration and limits

Checked official sources on 2026-11-21 because the operand conflict affects legal/financial correctness:

- WorkCover WA publishes the same titled November 2024 guide: https://www.workcover.wa.gov.au/wp-content/uploads/2023/04/Explanatory-Guide-Calculatin-Compensation-November-2024.pdf
- WorkCover WA's receiving-compensation page describes the step-down in terms of pre-injury earnings: https://www.workcover.wa.gov.au/workers/understanding-your-rights-obligations-entitlements/receiving-compensation/
- The official Act index identifies a current consolidation starting 25 September 2025: https://www.legislation.wa.gov.au/legislation/statutes.nsf/law_a147404.html . Fetch of its HTML timed out; current text was not fully verified.
- Official historical consolidation as at 26 September 2024, section 55(3), specifies 85% of PIWRI subject to sections 56/57: https://www.legislation.wa.gov.au/legislation/prod/filestore.nsf/FileURL/mrdoc_47771.pdf/%24FILE/Workers%20Compensation%20and%20Injury%20Management%20Act%202023%20-%20%5B00-e0-01%5D.pdf?OpenElement=

This corroborates the need to resolve the conflict; it is not a completed current-law applicability review. No current rate has been selected or activated.

## Recommended first increment, for discussion

WA total incapacity, one employment, industrial-instrument worker; PIWRI and both weekly rates with itemised evidence. Demonstrate Example 5, shorter history/unpaid leave, cap/floor boundaries and missing/ambiguous inputs. Use synthetic or de-identified payslips. Start with a frozen, explicitly historical source/rate bundle to reproduce guide examples unless the user needs current-date calculations. Prototype publication of supported parameter changes separately. Keep the nine-node workflow as a candidate while checking whether persistent resume is actually required.

Next decision: confirm this bounded scope or identify additional required cases. Then agree rule adjudication and evaluation before completing architecture. No source code or implementation approval has been created.

## Source identity

- `wage-calculation-agent-langgraph-design.md` SHA-256: `f9c66fc1b2573d7d1f03ffe36d0c5057f5f96ff1022493bca0daa671a96cc2ed`

- `Explanatory-Guide-Calculatin-Compensation-November-2024.pdf` SHA-256: `500b09ed1a770468c5a15003b8c73b5aecef5a2156eab979ab5389ba9e5e0d6f`

## Follow-up clarification — 2026-11-21

User asked for explanations of non-award workers and partial incapacity, and proposed treating multiple jobs separately unless the guide requires otherwise. This is a conditional assumption, not approval of multi-job scope. Guide pages 3 and 6 require per-employment calculation followed by aggregation for relevant concurrent employment, with a special statutory-minimum rule where incapacitated in multiple positions. Independent per-job final payments are therefore not a sufficient design.

Guide pages 4 and 8 distinguish the non-industrial-instrument minimum from base award rate plus regular additional earnings. Page 10 describes partial incapacity as the total-incapacity amount less actual or assessed able-to-earn income in suitable employment. The proposed prototype must not infer capacity from historical payslips. Scope remains open pending discussion.

Additional official corroboration: section 48(2)–(3), official Act compilation as at 25 September 2025, describes the deduction and no entitlement where relevant earning capacity reaches the total-incapacity amount. Search-index text retrieved on 2026-11-21; this is not a full Act review. https://www.legislation.wa.gov.au/legislation/prod/filestore.nsf/FileURL/mrdoc_48940.pdf/%24FILE/Workers%20Compensation%20and%20Injury%20Management%20Act%202023%20-%20%5B00-h0-00%5D.pdf?OpenElement=
