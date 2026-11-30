# Executive design and progress report

Derived snapshot, 2026-11-21. Sources: PROJECT.md draft-002 and EVALUATION.md.

Target value: calculate Australian workers compensation wages from payslip evidence using business-maintained guidance and parameters. No benefit or accuracy has been measured.

Confirmed inputs are payslip collections, usually covering 52 weeks. The proposed solution separates document interpretation and business-maintained rules from deterministic arithmetic; rule updates should not require application-code edits within the supported rule contract.

Discovery found a source mismatch: the supplied document is a proposed total claim estimation concept and assumes a separate Income Agent already calculates weekly benefits. It does not establish the wage methodology needed here. Next milestone is identifying the intended guide, then agreeing output, rule interpretation and worked examples.

All six design domains remain pending assessment. No design approval, implementation, executed evaluation or deployment exists.
