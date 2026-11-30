# Evaluation plan — restarted discovery

## 最新进度 — html-spike-006（2026-11-30）

DEC-114 / APR-105已获用户授权并实现简单WA Calculation worksheet；保留Individual和Batch。PIWRI formula、三种treatment、drag/drop及select、手动paid weeks、即时breakdown；明确guide-based demo/not business-approved。Type labels与PIWRI treatment分开。

主要计算与状态DOM-stub checks及syntax通过；browser视觉/实际drag-drop仍未验证。无真实LLM/backend、最终Python engine或部署。当前bounded UI spike完成，下一步用户review后转回agent input/output contracts与evaluation；完整APR-101仍Pending。B-101 label authoring继续延期。

## 最新进度 — html-spike-005（2026-11-30）

已获用户明确批准并完成Batch classification tab（DEC-113 / APR-104）。Individual用于source核对；Batch按employment/section/source label分组，显式整组apply、展开单条例外、Mixed及返回单张review。整组apply覆盖当前组人工选择，新增文件不自动继承。

Syntax及DOM-stub主要流程检查通过，包括group更新、Mixed、employment隔离及reprocess保留。未完成browser视觉QA；无真实agent/calculation/deployment。完整APR-101仍Pending。下一步用户review，随后优先agent dev的contract/evaluation设计，不扩展平台功能；B-101 label authoring继续延期至agent核心流程review。

## 最新进度 — html-spike-004（2026-11-30）

用户已批准DEC-112两步设计及APR-103 bounded HTML修改，现已实现。统一表格纳入earnings/TAX/BENEFITS/Leave balances；原始提取值与CM correction分开；Run/Reprocess classification显式触发整批demo，编辑或增删文件提示Needs refresh，保留人工labels。

Syntax及主要交互DOM-stub检查通过（3 PDFs / 18 items）；未完成browser视觉QA。无真实LLM/extraction/calculation或部署。完整APR-101仍Pending。当前完成本轮UI spike，下一主题转回agent设计：existing extraction output contract与batch classification输入/输出及最小evaluation，由Codex细化、用户作业务决策。

用户要求mockup/prototype以POC为目标，暂不扩展platform级error/exception handling；仅保留核心流程所需保护。B-101 label authoring仍不加入，推迟到agent核心流程review后由用户决定。

当前状态更新（2026-11-30）：APR-102 / html-spike-003 已获用户授权并生成 `mockup/index.html`。Syntax 和 `mockup/checks/check.cjs` 的 DOM-stub 行为检查已通过；覆盖三份样本匹配、label edit/undo、去重及文件边界。Browser visual QA 因环境限制未完成，详见 `mockup/README.md`。该结果不验证真实 extraction、classification accuracy 或 calculation。APR-101 仍 Pending，正式设计与业务测试没有通过声明。以下旧讨论按历史状态阅读，最新状态以 STATUS.md 为准。

2026-11-21; PROJECT.md restart-draft-015. Proposed plan, no executed tests.

Candidate baseline: independently checked deterministic calculations using frozen source/parameter versions. Example 5 supplies reference arithmetic, not proof of payslip extraction performance. Add representative synthetic/de-identified payslips and independently adjudicated classifications; separate development cases from held-out cases.

Required cases once scope is agreed: shorter employment, authorised unpaid leave, irregular versus regular additional earnings, duplicate/corrected payslips, unknown codes, zero/missing denominator, applicable cap/floor, and the step-down operand conflict. Detect unsupported circumstances explicitly. Test business parameter updates, version compatibility, stale/overlapping versions, injection attempts, malformed outputs, provider failure, explanation fidelity and clarification/resume invalidation.

Evaluate source locatability, evidence support and semantic faithfulness separately. For factual text use precision, recall and unsupported-claim rate. Evaluate exact arithmetic against agreed rounding; inspect intermediate classifications, rule selections and final outcomes. Define thresholds, trial counts, latency/cost budgets and gold-label reviewer before architecture approval. No LLM judge selected.

Unacceptable proposed failures: silently invented inputs, materially wrong pay, unapproved parameter activation, misleading citations, wrong pathway, or unsupported cases receiving a final rate. No TEST records claim execution; formal tests and traces will be created once requirements are sufficiently defined.

范围决策关联：DEC-102选择A/B/C后增加对应输入、规则及边界的TEST记录。REQ-107的验收采用人工检查讨论进度摘要与STATUS记录，不作为工资算法测试，也不声称已自动执行。

2026-11-21范围讨论更新：DEC-102新增选项D（未决定），见SCOPE-COVERAGE.md。若选D，需覆盖全部指南示例，并为部分失能及组合场景单独提供经业务裁定的预期结果；明确区分可计算与澄清/转人工成功率。

输入澄清：依据REQ-103/108，正常能力评估使用完整资料包，覆盖结构化输入、文档输入及二者混合。对相同已确认业务事实比较结果一致性与来源追溯；冲突/格式错误仍属健壮性场景，不将外部资料获取作为成功前置障碍。

DEC-103关联：周率结果需评估每个适用期间的数值和边界，不假设永远只有两个费率。若增加指定区间应付总额，另增不整周、分段、舍入和汇总的独立预期结果。当前均为计划，不是已执行测试。

DEC-103已接受方案1。REQ-109对应TEST-101（PROJECT.md中的权威计划记录）：验证分期间周率、单位、计算追溯及不输出区间总额。期间总额折算与汇总不属于首版验收；周率本身的期间识别与舍入仍需验证。未执行。

范围里程碑：DEC-102已接受。评估须覆盖SCOPE-COVERAGE.md支持情形及适用组合，特殊身份识别另行计数。正式金标准需要已解决的规则及DEC-104日期基准；指南例子仍只是候选来源，不代表所有组合已验证。

DEC-104已接受：采用受控资料集；支持并验证rule versions、effective dates、parameter updates及代表性version changes，不承诺完整真实历史覆盖。验收需要版本选择、边界日期、原始版本可复现与未覆盖日期的明确输出。具体bundle及阈值尚待设计。

## 第一版case inventory与evaluation criteria

权威TEST-101至TEST-110在PROJECT.md，全部Planned；未运行，也未声称通过evaluation gate。新增内容关联RULE-INVENTORY.md。

- Guide fixtures：Examples 1–7（Example 7两个scenarios），保留历史参数及原始出处；guide没有提供的结果不自行标成gold。
- Synthetic boundary cases：partial incapacity三种扣减边界、step-down operand、version switch、缺口/重叠、duplicate/conflicting inputs。
- Composite cases：concurrent employment + partial incapacity；board and lodging + limits；base-rate change + step-down；不同employment时长。
- Metamorphic cases：同一facts以structured/documents/mixed输入，应得到一致facts与weekly rates；历史版本重跑一致。
- Unsupported/adversarial cases：special identities、prompt injection、无效config、错误provenance和无法支持的解释。

### E1–E6设计

E1同时检查normalized facts、classification、rule/parameter selection、calculation trace、final response及关键failure outcomes。E2包括structured fields、narrative、allowed state changes。E3采用独立gold labels、精确Decimal结果（待rounding确认）、证据支持及语义一致性。E4为deterministic checks加human review，不选择LLM judge。E5覆盖normal、boundary、组合、adversarial及failure/recovery；DAG明确后补node-transition cases。E6分开报告accuracy、fact precision/recall、unsupported-claim rate、source locatability/support/faithfulness、latency/cost，不以单一平均分代替。

### Proposed acceptance direction（待用户review）

Mandatory gold cases的material calculation、rule/version selection、unsupported-routing必须全部符合已裁定预期；material unsupported claims和未经许可的rule变化为零容忍。Material事实提取/分类错误不能因最终数字偶然一致而通过。具体case数量、重复试验次数、narrative recall阈值、latency/cost budgets尚未确定，不能声称完整acceptance gate已定义。

Guide examples可作development fixtures；额外独立组合和边界cases须留作held-out，不能全部放入prompts。Gold标签需要具名business rule reviewer及分歧裁定；Codex生成的期望值不能作为唯一独立依据。所有数据/bundle/prompt/model版本须记录。

DEC-106 proposal影响：如果采用上下游分离，上游评估concept/formula extraction及business validation，下游评估package compatibility、case interpretation、rule application和deterministic execution。Guide冲突不成为下游解释测试；改为消费approved package或拒绝invalid/unapproved/incompatible package。跨层end-to-end评估是否本次包含需另行确认。现有gold cases可由上游/business提供，下游不能自证语义。

DEC-107 discussion：source正确性由CM前置核实作为流程前提，但agent extraction fidelity仍需独立evaluation。设计source labels/pay periods/amounts与normalized facts的ground truth，再检查rule-based treatment和最终arithmetic。人工确认handoff机制未决定，勿假设已有mandatory interrupt。

REQ-111修正：正常cases不给agent CM生成的pay classification/treatment标签；这些标签只用于独立gold comparison，不得泄漏到输入。分别报告pay-item extraction、earnings/regular additional earnings classification、rule application及arithmetic correctness。证据本身不足的case单列，不能用CM补写答案掩盖模型失败。

2026-11-30 DEC-108：已有wage extraction agent（用户提供事实，未验证实现）。若采用复用，calculation component evaluation从独立确认的structured payroll facts开始；integration evaluation使用现有extractor输出，单独归因extraction错误与rule/calculation错误，不将既有extractor未审阅的质量视为已通过。

2026-11-30职责讨论补充：按semantic interpretation与deterministic execution分别评估；已结构化且明确的leave/pay labels无需强制LLM调用。Multiple jobs必须验证aggregate-level minimum/maximum，不能只测试各job。保留classification错误但clamp后最终数值碰巧一致的负例。

2026-11-30 DEC-109：新增TEST-111（Planned）覆盖错误classification定位、case override、版本对比和重新计算。增加review usability维度，测CM纠正成功率/耗时；thresholds待讨论。source fact edit与classification edit的invalidation不同；不强制每次都重新跑全部LLM，不把override自动当gold truth或global rule。

DEC-110 evaluation讨论：只需两视图完成source→AI suggestion→CM single-label edit→stale indication→Python recalculation→summary diff闭环。增加view切换一致性、undo恢复、稳定payslip/item identity、summary追溯及一次只有一个effective label；AI历史suggestion不算第二个生效label。未运行，taxonomy与thresholds未批准。


2026-11-30 calculation clarification（讨论，无UI修改）：核对本地November 2024 guide pp.3–5、9–10。Overtime作为earnings进入PIWRI，与industrial-instrument minimum中的regular additional earnings是不同判断；不能因只出现1/3份而排除PIWRI或自动判定不regular。假设三份fortnightly涵盖全部伤前employment、6 paid weeks，$280.77 overtime对PIWRI贡献为280.77/6=$46.795/week（显示约$46.80；中间值不提前舍入）。最终weekly entitlement仍受minimum/maximum等影响。设计含义：单一Included/Excluded label不足以表达多个calculation用途，需分别表达PIWRI treatment和regular additional earnings判断；具体contract待Codex细化、用户决定。当前仍L1/L3设计讨论，未新增实现批准。
