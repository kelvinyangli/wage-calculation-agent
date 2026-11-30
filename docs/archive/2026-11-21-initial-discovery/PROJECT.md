# Wage calculation prototype — project and design record

As of 2026-11-21. Initial discovery; this is not an approval-ready design.

## Evidence and working profile

The user requested collaborative design and prototype development in Codex using V2. Workspace inspection found no files or Git repository. No application, dependencies, model calls or tests exist yet.

Working profile: small local prototype, with elevated correctness requirements because wage outputs can affect pay decisions. This profile and synthetic/de-identified data are proposals for confirmation. No jurisdiction, award, rates, tax treatment or payroll authority is inferred.

## Design development

DEC-001 records the initial alternative comparison. Detailed workflow, prompt contracts, rule provenance, rounding, effective dating, failure handling, state, interface and runtime choices remain to be designed from requirements. No LLM stage or orchestration library is selected.

The user's five-dimension gate requirement is retained; installed V2 expands review to six domains, including memory/state. All six and the full pre-approval technique checklist will be reviewed with evidence before requesting approval. Blocking unknowns require resolution or explicit named-owner acceptance as limitations. Design approval will bind a specific material revision and scope; the approver's name/role must be confirmed. No implementation is authorized by this discovery record.

## Record index

This file owns requirements, decisions, domain status and approval records. EVALUATION.md owns the evolving evaluation narrative. STATUS.md and EXECUTIVE-REPORT.md are derived snapshots. Split authoritative records only as complexity warrants.

## Authoritative V2 records

## Discovery update — 2026-11-21

User clarified Australian workers compensation, a WA guide as the intended starting source, business-maintained knowledge rather than hard-coded parameters, and payslip collections usually covering 52 weeks. This is not ordinary gross payroll calculation. The 52 weeks describes typical input coverage, not an approved statutory denominator or mandatory lookback rule.

The only supplied source found is `../workers-compensation-estimate-agent-extensible-concept-design.md` (document date 2026-11-19). It labels itself a proposed concept, not approved business methodology. Sections 8.1 and 11 delegate weekly benefit to an existing Income Agent; section 14 distinguishes business-managed parameters from engineering-managed formulas. It does not provide the missing payslip-to-weekly-benefit method. Claims about an existing prototype, agreed defaults, gate passes and approvals are contextual statements within that document, not facts or approvals for this empty project. The source has been preserved unchanged. Its legal references have not been independently verified; no legal calculation rule has been adopted.

Source mismatch blocks rule design, not continued requirements discussion. Confirm the intended file before importing any case-estimation scope. Proposed case-estimation exclusions (medical, travel, total claim reserves) remain to be confirmed. Rule publication controls, business editing format and whether prose-to-rule extraction is required remain open design topics.

```framework-records
{
  "format": "2",
  "records": [
    {
      "kind": "project",
      "id": "PRJ-001",
      "name": "Wage calculation agent prototype",
      "owner": "User (human approver name to confirm)",
      "scope": "Local wage calculation prototype",
      "revision": "draft-002",
      "material_revision": "design-001",
      "stage": "L1",
      "next_action": "Resolve supplied-document mismatch, then define WA workers compensation earnings/benefit calculation and business-managed rule lifecycle."
    },
    {
      "kind": "requirement",
      "id": "REQ-001",
      "text": "Develop an Australian workers compensation wage calculation prototype collaboratively in Codex using LLM-agent-engineering V2.",
      "source": "User request in Codex chat, 2026-11-21",
      "owner": "User with Codex facilitation",
      "acceptance": "A reviewed design and prototype evaluation evidence cover the agreed use case.",
      "status": "Confirmed",
      "blocking": true
    },
    {
      "kind": "requirement",
      "id": "REQ-002",
      "text": "Start discovery with WA workers compensation; identify the actual wage calculation guide, applicable rules, effective dates and rule owner.",
      "source": "Discovery question, 2026-11-21",
      "owner": "User with Codex facilitation",
      "acceptance": "Each implemented wage rule has an agreed authoritative source and applicable effective period.",
      "status": "Open",
      "blocking": true,
      "next_action": "User to identify the intended wage calculation guide: the supplied estimate concept delegates weekly benefit calculation to an existing Income Agent and does not define it."
    },
    {
      "kind": "requirement",
      "id": "REQ-003",
      "text": "Use a collection of payslips, usually covering 52 weeks, as calculation inputs; exact earnings/benefit output and additional claim inputs remain open.",
      "source": "Discovery questions, 2026-11-21",
      "owner": "User with Codex facilitation",
      "acceptance": "One representative scenario has agreed input fields and an independently checked expected result.",
      "status": "Open",
      "blocking": true,
      "next_action": "Review the correct calculation guide, then agree calculation output, required claim dates and handling of incomplete payslip history."
    },
    {
      "kind": "requirement",
      "id": "REQ-004",
      "text": "Establish prototype data, runtime, privacy and performance boundaries.",
      "source": "Framework R5/R6 discovery",
      "owner": "User with Codex facilitation",
      "acceptance": "Agree data sensitivity, permitted model access, interface, latency and cost limits before design approval.",
      "status": "Open",
      "blocking": true,
      "next_action": "Codex to propose bounded local environment after first use case is known; user to confirm constraints."
    },
    {
      "kind": "decision",
      "id": "DEC-001",
      "context": "Separate language interpretation from wage arithmetic and policy enforcement.",
      "options": [
        "Business-maintained structured rule configuration with deterministic calculation",
        "Business-maintained narrative guide with assisted extraction into reviewed versioned rules and deterministic calculation",
        "Direct LLM interpretation and calculation from retrieved prose"
      ],
      "decision": "Propose business-owned source guidance plus reviewed versioned executable rule configuration, applied by a deterministic engine.",
      "rationale": "Supports changing parameters without code edits while retaining reproducible arithmetic and traceable source interpretation. Direct LLM arithmetic is not recommended. New rule semantics may require engine changes; the permitted configuration language remains a design decision.",
      "owner": "User (human approver name to confirm)",
      "status": "Proposed",
      "blocking": true,
      "next_action": "Compare alternatives against the agreed first scenario before selecting architecture."
    },
    {
      "kind": "domain",
      "id": "DOM-001",
      "domain": "D1",
      "applicability": "Open",
      "status": "Pending",
      "owner": "Codex; human review by user",
      "evidence": "Architecture and orchestration: discovery only; no completed domain assessment.",
      "next_action": "Assess applicability and contracts after initial requirements are confirmed."
    },
    {
      "kind": "domain",
      "id": "DOM-002",
      "domain": "D2",
      "applicability": "Open",
      "status": "Pending",
      "owner": "Codex; human review by user",
      "evidence": "Prompt and context: discovery only; no completed domain assessment.",
      "next_action": "Assess applicability and contracts after initial requirements are confirmed."
    },
    {
      "kind": "domain",
      "id": "DOM-003",
      "domain": "D3",
      "applicability": "Open",
      "status": "Pending",
      "owner": "Codex; human review by user",
      "evidence": "Guardrails and governance: discovery only; no completed domain assessment.",
      "next_action": "Assess applicability and contracts after initial requirements are confirmed."
    },
    {
      "kind": "domain",
      "id": "DOM-004",
      "domain": "D4",
      "applicability": "Open",
      "status": "Pending",
      "owner": "Codex; human review by user",
      "evidence": "Memory and state: discovery only; no completed domain assessment.",
      "next_action": "Assess applicability and contracts after initial requirements are confirmed."
    },
    {
      "kind": "domain",
      "id": "DOM-005",
      "domain": "D5",
      "applicability": "Open",
      "status": "Pending",
      "owner": "Codex; human review by user",
      "evidence": "Evaluation and observability: discovery only; no completed domain assessment.",
      "next_action": "Assess applicability and contracts after initial requirements are confirmed."
    },
    {
      "kind": "domain",
      "id": "DOM-006",
      "domain": "D6",
      "applicability": "Open",
      "status": "Pending",
      "owner": "Codex; human review by user",
      "evidence": "Integration and operations: discovery only; no completed domain assessment.",
      "next_action": "Assess applicability and contracts after initial requirements are confirmed."
    },
    {
      "kind": "approval",
      "id": "APR-001",
      "purpose": "design",
      "status": "Pending",
      "scope": "Local wage calculation prototype",
      "revision": "design-001"
    },
    {
      "kind": "requirement",
      "id": "REQ-005",
      "text": "Business maintains the guide and supplementary knowledge; calculation parameters must come from that knowledge base rather than hard-coded application values.",
      "source": "User discovery reply in Codex chat, 2026-11-21",
      "owner": "User / business rule owner to be named",
      "acceptance": "An agreed parameter change can be reviewed, versioned and applied without editing application code; output identifies the exact rule/source version used.",
      "status": "Confirmed",
      "blocking": true
    }
  ]
}
```
