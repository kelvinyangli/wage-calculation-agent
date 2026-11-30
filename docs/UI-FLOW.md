# WA Wage Agent POC — UI flow & interaction specification

版本：review-draft-001 · 2026-11-30 · Owner：Codex编写；本项目用户review/批准。
状态：供review，描述intended prototype flow，不代表已实现或获得完整agent design批准。用户已反馈当前HTML足够支撑简单POC；无需继续美化UI。

## 1. 目的与当前增量

让CM核对payslip extraction、review整批classification，并直观看到items如何进入PIWRI。Agent承担初始理解与分配；CM进行检查和纠错，不需要从头手动分配所有items。

本增量仅单employment、PIWRI、手动确认paid weeks。保留未来整体WA场景范围，但本次不实现minimum/maximum、regular additional earnings minimum、step-down、multiple jobs或partial incapacity。无label authoring、正式规则管理平台、生产级error/exception handling。

Formula为：PIWRI = Included pre-injury earnings ÷ Paid weeks。HTML目前标注Guide-based demo formula；真正prototype使用的规则包及版本需由业务确认，不能把本次UI认可当成business approval。

## 2. End-to-end flow

```mermaid
flowchart LR
 A[Bulk upload PDFs] --> B[Extract source items]
 B --> C[Individual: review / correct]
 C -->|Run classification| D[Classify with batch context]
 D --> E[Batch: review labels and treatment]
 E --> F[Worksheet: auto allocation and PIWRI]
 F -->|Treatment override| E
 C -->|Source changed| G[Needs refresh]
 G -->|Reprocess classification| D
```

三个tabs是同一case数据的不同视图，不是三个需要重复输入的独立步骤。可以自由切换；首次classification前不显示已完成的AI treatment或最终PIWRI。

| 步骤 / 触发 | 系统响应 | CM动作 / 结果 |
|---|---|---|
| Upload：选择多个已分开的PDF | 每个文件对应一个Payslip ID；真实extractor生成结构化items和source references | 等待提取后核对；不要求上传满52周 |
| Individual review | 保留source section、label、quantity/unit、rate、amount及PDF对照 | 修正错误；只改变当前item，保留原始提取值 |
| Run classification | 使用当前整批资料、有效source corrections及规则版本；输出类型、component treatment、依据及不确定项 | 无需逐张触发；不要求CM预先解释pay性质 |
| Batch review | 同employment、section、当前source label分组；显示AI建议、人工选择和PIWRI treatment | 修改单条或明确Apply to N items；组内差异显示Mixed |
| Worksheet | 自动按effective PIWRI treatment分配items；用Included金额与有效paid weeks计算 | 核对breakdown；拖动或下拉修改treatment；即时确定性recalculation |
| Source资料改变 | 标记classification与相关结果Needs refresh；旧结果不能伪装成最新结果 | 点击Reprocess classification；刷新判断后复核 |

“Batch context”不等于必须用一次LLM call处理所有PDF；调用拆分属于后续agent design。

## 3. Views与编辑边界

| View | 主要任务 | 可改内容 | 影响范围 |
|---|---|---|---|
| Individual payslip | PDF到digital items的忠实性 | 当前item的提取字段、单条effective type label | Extraction correction只改单条；类型修改按下述联动规则更新treatment |
| Batch classification | 批量review semantic interpretation | 固定vocabulary中的effective type label；查看对应treatment与理由 | 明确Apply后作用于当前组；新上传items不自动继承 |
| WA Calculation worksheet | 检查formula如何使用items | 每条item在PIWRI的Included/Excluded/Needs review；paid weeks | 不改source label或金额；更新共享treatment和PIWRI，Batch可见 |

同名不代表同一性质；不同employment不自动合并。未知employment不跨文件合并。组内原有单条人工type override会被明确的Apply to N items覆盖，UI需保留现有提示。

## 4. 共享数据与联动（本稿重点提案）

每个item保留：source值、CM source correction、AI type建议、effective type、按component的AI treatment建议、CM treatment override、effective treatment、判断依据。技术schema后续细化，无需为POC建设完整audit平台。

Type说明“是什么”，treatment说明“是否参与某个计算”。例如Overtime与PIWRI Included分别是类型和用途；未来regular additional earnings是另一个判断，不能共享一个全局Included/Excluded。

建议优先级：

1. Source correction覆盖该字段的提取值，但保留原值和PDF。
2. 人工type选择优先于AI type建议。
3. 有明确rule mapping时，根据effective type及必要context生成component treatment；信息不足为Needs review，不能随意默认排除。
4. 对同一component，CM直接设置的treatment override优先于自动建议。Batch修改type后更新自动建议，但不静默覆盖既有treatment override；两处显示人工标记及新建议，CM可选择Use suggested treatment。
5. Worksheet改变treatment只同步用途状态，不把Overtime等source/type label改成Excluded。

| 用户操作 | 自动联动（intended） |
|---|---|
| Batch改type，无treatment override | 按明确mapping更新Worksheet分配并recalculate；若还需semantic判断，显示Needs review/refresh |
| Batch改type，有treatment override | 更新建议，保留人工treatment；显示差异供review |
| Worksheet拖动单条 | 更新共享PIWRI treatment；Batch显示CM override；仅重新算术，不重新调用LLM |
| 修改金额、source label或新增/移除PDF | 标记semantic结果Needs refresh；保留人工选择供reprocess后复核，不把旧判断当成最新 |
| Reprocess classification | 使用当前batch重新判断；保留人工type/treatment overrides并显示新建议，不静默覆盖 |
| 修改paid weeks | 更新分母并recalculate，不重复extraction/classification |

## 5. Formula、状态与必要保护

Formula/规则版本由业务维护，CM在case review里调整输入和item treatment，不编辑formula本身。真实prototype由确定性计算模块完成算术（计划Python）；LLM负责理解与classification，不作为黑箱计算器。

| 状态 | 对CM的含义 |
|---|---|
| Not classified | 已有source items，尚未运行classification |
| Classified | 使用当前batch版本得到建议；不等同全部正确或业务批准 |
| Needs review | 某item的component treatment仍未确定；与整个batch过期不同 |
| Needs refresh | Source或batch变化，旧classification需重新处理 |
| CM override | 人工选择为当前effective值，原AI建议仍可见 |
| Provisional PIWRI | 仍有Needs review或结果过期；仅供理解，不标为完成结果 |

缺少/无效paid weeks或Included金额时，不展示有效PIWRI。Needs review不作为零收入的业务结论；可以显示仅基于Included的provisional subtotal/rate。每条source item在同一component只计一次，gross/net等汇总字段不与明细重复相加。Leave balances的hours不可直接当金额或leave taken。

本POC不追加平台级审批、持久化audit、复杂重试等功能；上述仅保护主流程含义。

## 6. 当前mockup与目标差距

| 能力 | 当前HTML（已存在） | Intended prototype（未实现） |
|---|---|---|
| PDF extraction | 三份已知PDF内容指纹匹配人工整理fixtures；未知PDF只preview | 真实extractor读取新PDF并返回结构化items |
| Classification | 预设type建议与简单出现次数；非LLM | 基于整批context和规则的semantic classification |
| Batch编辑 | 已有组更新、单条例外、Mixed | 增加共享component treatment与理由展示 |
| Batch → Worksheet | **没有联动**；worksheet按source section预设demo allocation | classification/rule mapping驱动自动allocation，CM仅纠错 |
| Worksheet → Batch | **没有同步treatment** | 共享人工override状态和建议 |
| Formula | Browser端PIWRI演示，手动paid weeks；非业务批准规则包 | 使用确认的rule version与确定性计算模块 |
| Source变更 | classification横幅Needs refresh；worksheet可能仍按旧allocation更新金额 | 相关结果明确过期；reprocess协调共享状态 |
| 数据/验证 | 当前页面会话；刷新清除。syntax及DOM-stub逻辑检查通过 | 集成与模型evaluation待设计执行；无已验证准确率声明 |

原生PDF rendering、drag/drop视觉与完整browser E2E未由助手验证。用户已看过HTML并认为可满足简单POC，区别于技术E2E验证。

## 7. Stakeholder demo walkthrough

1. 上传三份样本，说明其为三个fortnightly periods，不是52周。
2. Individual展示NORMAL、TAX、BENEFITS、leave balances均保留源结构；演示一次extraction correction。
3. 点击Run classification，在Batch展示跨payslip的NORMAL分组和仅出现一次的OVERTIME；指出出现次数不直接决定inclusion。
4. 打开Worksheet；假设全部伤前employment为6 paid weeks且无需要扣除的unpaid leave，输入6。解释PIWRI numerator来源。
5. 展示Batch改type应如何影响Worksheet（**当前HTML此步只能说明目标行为，不能冒称已联动**）。
6. Worksheet演示人工treatment调整及breakdown变化。用overtime临时移出再放回展示交互，明确不是建议排除overtime：$280.77 / 6对PIWRI贡献为$46.795/week，显示约$46.80；其余items不变。
7. 说明Needs review仍存在时结果为provisional，结束于PIWRI，不将其称为最终weekly income compensation。

## 8. Review焦点与下一步

请优先review：三个views职责是否清楚；Batch与Worksheet共享treatment的联动是否符合业务；人工treatment override优先且不被reprocess静默覆盖是否合适。

本稿提出的详细联动与优先级仍为Proposed。用户确认后作为agent input/output contract与最小evaluation依据；不再为演示扩展UI。需要业务提供/确认label→component mapping与规则版本（负责人：用户指定business reviewer）；Codex负责细化agent contracts与测试案例。完整六域design review及APR-101仍未完成，此文不是完整TDD或实施批准。
