# 管理层设计与进度报告

## 最新进度 — UI flow review draft（2026-11-30）

用户认可现有HTML满足简单POC，要求一份UI flow供review。已完成UI-FLOW.md review-draft-001，明确三views职责、intended自动classification→allocation、人工override优先级和demo walkthrough；逐项披露当前Batch/Worksheet没有联动。详细联动仍Proposed，由用户review；本轮无HTML修改。当前L3 interaction/data契约设计，下一步依据review细化agent contracts及最小evaluation；APR-101仍Pending，未新增实现批准/测试或部署。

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

2026-11-21；派生自 PROJECT.md restart-draft-015、SOURCE-REVIEW.md 和 STATUS.md。

项目已正式进入V2需求/范围设计与同步评估规划。目标是从工资单证据生成可解释的WA周收入补偿建议，业务维护知识与计算参数；目前没有已测量收益。

当前正式设计决策为DEC-102首版业务范围：A单工作完全失能并覆盖有/无industrial instrument；B加入多工作聚合；C进一步加入部分失能。最新讨论新增D：指南全部情形覆盖，详见SCOPE-COVERAGE.md。用户明确只是讨论，未作决定；Codex将评估D而不提前固化最小范围。旧LangGraph方案保留为候选。

已完成两份源文档审阅，并记录step-down冲突、日期与舍入问题、证据验证及运行契约缺口。规则裁定人与验收阈值仍需确认。

用户要求中文持续协作和定期进度汇报，已写入REQ-107与项目AGENTS.md。每轮实质讨论、关键决策、阶段切换及交接均更新进度。六个设计域未完成门禁；没有实现批准、代码实现、执行测试或部署。

最新已确认输入前提：所需信息会提供给Agent，可为结构化字段或非结构化文档，不限工资单。原型设计不再评估employment等信息是否可获取；继续设计输入映射、来源和一致性检查。此澄清不等于指南全场景范围已被批准。

DEC-103已接受：用户选择方案1，首版输出分期间周补偿率、计算明细、解释及证据，不汇总指定日期区间应付总额。REQ-109与计划TEST-101已记录。DEC-102场景范围尚未决定，完整设计与实现仍未批准。

最新里程碑：用户已接受DEC-102广场景范围及特殊身份识别边界。此前未决定状态为历史讨论。当前待定DEC-104规则日期基准；规则冲突、舍入、验收阈值及具名规则审核人仍未解决。无完整设计批准或实现。

最新milestone：DEC-104已接受。设计支持rule versions、effective dates、parameter updates；首版用受控资料集验证已接受scenarios及代表性version changes，不承诺完整真实历史覆盖。REQ-110已记录。交互方式更新为中文解释、英文专业terminology。下一步是rule inventory与evaluation criteria；完整设计未批准。

最新进展：RULE-INVENTORY.md形成12个rule families，TEST-101至TEST-110均为Planned。E1–E6评估方向已补充，gold-label reviewer和阈值仍未确定。DEC-105提出business-approved supplementary rules来解决guide冲突，不允许Agent自行激活解释。无新用户决策或完整设计批准。

最新architecture proposal DEC-106：业务guide由独立upstream agent提取concepts/formulas，business validate后发布structured package；本calculation agent消费approved package。建议将guide冲突裁定移至上游，下游保留接口校验及明确失败。尚未接受；上游实现不自动加入当前scope；旧raw-guide解释架构需重评。

最新业务讨论DEC-107：CM核实源资料并提供补充details，wage agent分extraction和calculation两阶段。尚未决定中间人工确认方式或详细DAG；不能将源资料已核实等同于agent extraction无误。下一步细化handoff。

最新澄清：CM不提供pay-related解释，agent负责pay-item理解与classification。用户担心scope drift；讨论收敛到核心extraction/calculation，不继续展开上游实现或CM审批workflow；这不撤销已接受的scenario/output范围，也不构成新架构批准。

2026-11-30最新讨论：已有wage extraction agent，建议复用并明确output contract；calculation不默认重复提取。实际能力尚未审阅，DEC-108仍Proposed，不代表新架构已批准。下一步检查schema/sample与classification边界。

2026-11-30最新方向：standalone web-based calculation workbench，无其他claim workflow dependency。用户指出核心价值是limited payroll evidence下的classification、visibility与editability；DEC-109提出source-linked review、case-level correction和versioned deterministic recalculation。REQ-112记录standalone前提；TEST-111仍Planned。UI及完整架构未批准，未build。

2026-11-30 UI research：已整理Docsumo、Rossum、Xero官方交互参考及截图链接，见UI-REFERENCES.md；明确Upcoming和历史截图限制。建议表格编辑加source side panel，重算/差异是本项目新增设计建议。无产品登录验证或UI实现。

最新UI scope讨论DEC-110：建议两视图最小interaction prototype，验证agent分类和CM纠错，而非生产claim系统。bulk upload不含payslip splitting；single effective label与summary shared-state为重点。主要工程风险在label mapping和可靠重算，不是视觉包装。具体方案未批准，无build。
