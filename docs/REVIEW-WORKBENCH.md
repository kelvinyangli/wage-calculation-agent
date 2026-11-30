# Classification review workbench — proposal

2026-11-30；DEC-109 Proposed，REQ-112 standalone前提已记录。没有UI implementation或完整设计批准。

## Product focus

Standalone web workbench，复用已有wage extraction output（实际contract待审），LLM建议rule-based classification，Python执行公式和limits。难点是语义判断与可纠错，而非让LLM输出不可见的完整计算。不要把UI演变成claim management system或upstream policy authoring system。

## Candidate UI

- Source view：payslip page/line、原始pay item、amount、period、employment及必要的相邻context。
- Classification review：original label、normalized category、include-in-PIWRI、regular-additional-earnings treatment、leave/reference-period treatment、concise rationale、source/rule references、uncertainty reason、model/human origin。
- Calculation breakdown：earnings subtotal、paid weeks、PIWRI、minimum components、maximum、step-down、deductions、各period rate；点选结果追溯operands和相关行。
- Change comparison：编辑前后effective facts/classifications、影响项、weekly-rate差异、版本与reason。

LLM只提供可检查的decision rationale，不请求hidden chain-of-thought；confidence数字不能代替evidence。缺少足够证据时明确uncertain，不能用流畅解释冒充已确认结论。

## Candidate correction contract

| Correction | Proposed handling |
|---|---|
| Classification/treatment override | 保留model suggestion及source，新增human override和reason；校验后重算dependent numeric outputs，不强制LLM重新解释所有行 |
| Amount/period/employment mapping correction | 保留原extracted fact；更新effective fact，标记依赖classification/period calculations失效；必要时只重审受影响部分 |
| Rule parameter/formula edit | 独立的rule publication/versioning契约，不作为普通case edit静默修改；具体权限另定 |
| LLM再分析 | 不覆盖human override；若新evidence与override冲突，显示冲突供处理，不能假定原override继续有效 |
| Same-label batch correction | UI预览作用范围，按employment/period/context限定；不能无条件应用到同名所有items |

当前agent自动做初始pay classification；CM纠错是运行后review能力，不恢复“CM必须预先提供pay-related分析答案”的旧假设。

## Conceptual flow（非最终LangGraph DAG）

```mermaid
flowchart TD
    A[Existing extraction output + case context] --> B[LLM classification proposals]
    B --> C[Review facts, classifications and evidence]
    C -->|Inputs resolved| D[Python validation and calculation]
    C -->|Unresolved material ambiguity| E[Pending clarification / no final rate]
    D --> F[Rate breakdown and trace]
    F -->|CM corrects classification| C
    F -->|CM corrects source-derived fact| G[Invalidate dependent interpretation]
    G --> B
```

| Stage | Type | State/output | Transition |
|---|---|---|---|
| Input | Deterministic adapter | versioned extracted facts、context、source refs | schema/source issues可见；不重复实现extractor |
| Interpretation | LLM + checks | proposed classifications/rationale/evidence/unknowns | 进入review；错误处理细节L3设计 |
| Review/correction | Human + deterministic checks | effective inputs、overrides、pending issues | resolved进入计算；否则不发布final rate |
| Calculation | Python | rate及可复现trace | 成功展示；失败保留明确error |
| Recalculation | Deterministic routing | 新input/result version，旧result stale | classification修改不重跑全部LLM；facts修改使相关解释失效 |

每次用户修改触发新的受控revision，不是autonomous agent loop。重试、节点级invalidations、权限与mandatory-vs-optional review仍待设计；上图不批准最终DAG。

## Evaluation implications

单独评估classification正确性、uncertainty处理、numeric correctness和review usability；用有意植入的错误观察CM能否定位、纠正并得到正确重算。Measure correction success/time、manual override rate（不等同模型错误率）、stale result率、provenance完整性。每个CM override不是天然gold label，也不能自动发布成global rule。

## 两视图minimal interaction prototype（DEC-110讨论稿）

用户五点初步构思：每个payslip已经分开，可以bulk upload；按1/2/3等ID查看individual payslip extraction；以Docsumo layout为起点；AI建议label，CM可从系统labels选择替代，每item仅一个label；overall summary按sections展示计算信息。目标是agent-human interaction，未来重建UI或embed暂不决定。

### Proposed bounded scope

- 一个file对应一个已分好的payslip，可有多页；无需document splitting/boundary detection。系统分配稳定内部ID和简单display ID。employment/pay period关联与必要duplicate检查仍属data integrity，不是重新分割文件。
- Individual view：payslip selector、source preview、editable extracted fields和items table、一个single-select effective label、AI suggestion与简短reason/evidence、modified标记与undo。
- Summary view：case/employment与reference periods；按effective label的earnings汇总和计算treatment；paid weeks/LWOP与特殊facts；PIWRI/limits/step-down/partial deduction及分期间weekly rates；review issues与changes。
- 同一canonical state驱动两视图；summary汇总值尽量由原facts/labels派生，不另建可互相覆盖的版本。点击summary contribution返回对应payslip/item。
- CM修改label或事实后，标记dependent result stale；Recalculate以新的effective snapshot计算，保留before/after。不要每次label edit重跑全部LLM，也不覆盖human edit。
- 不扩展OCR annotation editor、guide authoring UI、claim workflow、production permissions/admin、mobile polish或embedding integration。

### Single-label semantics

每item仅一个effective label，AI suggestion作为历史proposal而非另一个同时生效的label。Label经rules/context映射到PIWRI inclusion、regular-additional-earnings treatment等多个派生属性。示例“Regular overtime”可同时影响PIWRI与minimum；“Irregular bonus”可影响PIWRI而不进入minimum。以上仅为guide example启发，不是通用获批taxonomy。

若单标签无法表达独立属性，优先细化label定义或保留必要fact/context字段；不能让UI限制破坏正确计算。需要Unresolved等状态或规则明确的未知处理，不能因必须一个label而强迫猜测。System label vocabulary和unknown处理待review。

### Minimum acceptance demonstration

准备可控误分类case → individual view定位source/AI suggestion → CM修改effective label → summary标记待重算 → Python重算 → 展示变化及source links → undo/recalculate可恢复。另验证amount/date correction、连续编辑与view切换不丢失状态。无需先做漂亮的完整系统才能验证这些行为。

### Effort assessment

两视图与标准控件的layout相对可控；不能在未审existing extractor/schema和label contract前承诺时间。真正需要调试的是rule mapping、edit persistence、dependency invalidation和版本一致性，这些无论未来UI重建或embed都必须解决。将input/result/rule contracts与UI分离有利复用，但不提前实现通用平台。

## 最新第一版mockup范围（覆盖前述spike建议）

仅local bulk upload、individual PDF preview、extracted fixture展示与模拟AI分类、预定义single-select label修改。不实现CM自定义labels（B-101以后回看），不做calculation、recalculate或before/after rate UI。Summary至多展示文件/item/classification counts，不展示计算结果；是否需要独立summary页面待mockup设计。正式calculation产品目标未取消。
