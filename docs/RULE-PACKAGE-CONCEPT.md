# Rule preparation / calculation boundary — proposal

2026-11-21，DEC-106 Proposed。用户描述未来业务流程并征求意见，尚未将本提案记为Accepted；未创建上游agent或实现代码。

## Proposed business flow

Business guide（PDF/其他文档）→ upstream rule preparation agent提取 → draft structured rule package → business validation与冲突裁定 → approved package → wage calculation agent + case data → weekly rates、trace、explanation。

这是概念边界，不是已批准DAG。上游可以独立运行，业务角色负责语义确认；下游不根据raw guide临时改写approved rules。

## Responsibility boundary

- 上游：concept/formula提取、source conflict识别和业务裁定、rule coverage、版本发布、gold scenarios和审批依据。
- 下游：读取有效且获批准的package；理解案件资料、依据concepts分类facts和选择适用路径；确定性执行受支持formulas；输出来源及版本；对无效/不兼容package明确停止相关计算，不自行修复policy。
- Business validation仍需人负责；所谓另一个agent不是自动批准者。
- Runtime发现package内部冲突/缺失，反馈上游，不在下游进行法律或政策裁定。

## Candidate package contents（待设计）

- concept definitions、classification criteria、eligibility/applicability conditions与exceptions；
- formula expressions或operation references、dependencies与execution order；
- parameter values/references、units、currency、rounding；
- effective dates、package/schema version与supported runtime contract；
- source document/version/page anchors；
- validation status、business reviewer与批准的exact package identity；
- independently reviewed worked cases供发布验证。

这不仅是把PDF转换成JSON/YAML；字段格式正确不证明规则语义正确，approved也不自动代表runtime兼容。

## Formula execution options

1. Approved operation registry：package引用已有受支持操作及参数/组合。简单可控，新的operation semantics需engine变更。
2. Restricted declarative formula language / expression tree：package表达受支持的算术、条件、聚合和依赖；engine检查语法/类型/单位后执行。更适合业务更新formula但需要定义语言能力与测试边界。新operator仍需engine支持。

两者均不直接eval upstream LLM生成的任意Python，也不让下游LLM承担权威算术。具体选择未决定；此前code-owned registry是候选，不强制覆盖用户新提案。

## Scope impact

Guide contradiction resolution可归上游，作为本项目外部依赖；本项目仍需可用的approved representative packages和expected outputs完成验证。可先用业务确认的手工prepared package代表上游输出，无须自动把完整rule preparation agent纳入本次实现。

旧N3 full-guide loading / N4 raw-guide interpretation需要重评；case evidence interpretation仍可能需要LLM。Scenario scope与weekly-rate output保持既有接受决策。本提案成立后再正式更新REQ-105的责任边界，未将其静默标为已解决。
