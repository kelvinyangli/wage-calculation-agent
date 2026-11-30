# Rule inventory — 第一版

2026-11-21；依据DEC-102/103/104及REQ-104/105/109/110。这是source-derived design input，不是已批准的executable rule bundle。所有计算预期均须保留guide示例、synthetic case、已裁定gold label之间的区别。

本表行号仅用于阅读，权威需求/决策/测试ID见PROJECT.md。Guide指本目录November 2024 PDF，页码为印刷页码。

| Rule family | Inputs | Guide reference | Candidate calculation / output | 未决细节 | Planned tests |
|---|---|---|---|---|---|
| PIWRI与reference period | earnings、position dates、injury date、LWOP | pp.3、5–6 | 每employment纳入earnings除以适用paid weeks | partial weeks、跨界pay periods、corrected/retroactive pay处理 | TEST-102/108 |
| Earnings classification | line items、pay codes、说明、work pattern | pp.3–4、8–10 | 区分PIWRI earnings与regular additional earnings；保留每项treatment证据 | regularity不能只用频次阈值；material ambiguity的裁定方式 | TEST-102/108/109 |
| Minimum weekly rate | industrial instrument、base award rate、regular additions、个体minimum条件 | pp.4、8 | 按适用路径确定minimum及exceptions | non-award适用条件与法规版本核查；不能只配置一个全员minimum | TEST-102/103/105 |
| Maximum weekly rate | rate version、relevant period、pre-cap rate | pp.4–6 | 应用适用maximum并记录version | relevant date与aggregate顺序 | TEST-102/103/107/110 |
| First 26 weeks / step-down | PIWRI、compensation weeks、limits | pp.5、7–8、10 | 按期间给weekly rate | p.7 prose与table的operand冲突；rounding位置 | TEST-102/110 |
| Concurrent employment | 每岗位facts、incapacity applicability、独立periods | pp.3、6 | 各employment分析后aggregate；专用minimum | 混合incapacity、aggregate限额与分项顺序 | TEST-103/106 |
| Partial incapacity | total-incapacity benchmark、provided actual/able-to-earn suitable-employment income及期间 | p.10 | benchmark减适用earnings；达到benchmark时零compensation | actual/assessed值权威及期间匹配；不自行医学推断 | TEST-104/106 |
| Compensation-week counting | first entitlement日、payment entitlement history | p.10 | 7日week及有payable day的week计数 | 非连续weeks与change boundary，不能用injury后日数直接替代 | TEST-104/106 |
| Board and lodging | agreement/market/FBT value、provided days、daily cap及版本 | pp.11–12 | 求weekly monetary value并进入适用计算；board-only无minimum | guide周/日比较及reference-period方向需核实；防double count与cap order | TEST-105/106 |
| Base-rate changes / obsolete instrument | 原/新base rate、effective date、instrument及适用依据 | p.10 | 形成相关期间的调整weekly rates | 调整作用于哪些operands、百分比/金额方式及national minimum wage关联 | TEST-106 |
| Unsupported special identities | worker category | pp.2、4 | working directors/jockeys明确unsupported | 缺乏完整方法，不以无minimum例外冒充完整pathway | TEST-109 |
| Version selection / provenance | bundle manifest、parameter版本、rule-specific relevant dates | DEC-104设计要求 | 唯一有效版本、可复现、来源可定位 | guide发布日期不等于所有规则effective date；规则和参数兼容性 | TEST-107/109 |

## Step-down核查记录：仍待business disposition

Guide p.7 prose使用Part Three rate，而Table 2使用PIWRI。2026-11-21检索到official WA legislation comparison document，对比01 Dec 2024 [00-g0-02] / 25 Sep 2025 [00-h0-02]，s55(3)表述为85% PIWRI，subject to ss56/57。这支持PIWRI作为operand的建议，但comparison/index excerpt不是完整applicability review，不能据此声称全部规则或current rates已验证。

来源：https://www.legislation.wa.gov.au/legislation/prod/filestore.nsf/FileURL/mrcmp_48940.pdf/%24FILE/Workers%20Compensation%20and%20Injury%20Management%20Act%202023%20Compare%20%5B00-g0-02%5D%20-%20%5B00-h0-02%5D.pdf?OpenElement=

获取限制：旧00-h0-00 PDF链接返回404；00-h0-02普通PDF获取timeout。保留此前历史consolidation证据；后续受控bundle必须固定实际审核过的原文版本。不得只凭搜索摘要激活rule。

TEST-110用synthetic数值区分两种顺序。DEC-105建议business-approved supplementary rule记录冲突、authority、裁定与version。原guide不改写；未解决rule不得标成可执行approved。

## 其他核查线索

检索还返回Regulations 2024 as-made version中minimum exceptions，可能影响non-award解释；因不是已选有效版本，不采用其摘要作为rule，待与适用Act/Regulations完整条文交叉核查。此项属于minimum规则的待核查细节，不能由模型推断全部non-award没有minimum。

## 下一步

先决定DEC-105知识治理方式；再由具名reviewer逐项确认rule dispositions及独立expected outputs。确定rounding与date semantics之后，才将inventory转成DES contracts和DAG节点职责。

## 2026-11-30 calculation逻辑解释补充

本轮总结用于解释guide，不改变规则批准状态：先按employment确定reference period及earnings/paid weeks，再区别PIWRI与minimum的收入口径，考虑board/lodging及适用aggregation，确定相应period的total-incapacity weekly rate，partial incapacity最后扣减相关suitable-employment earnings。Minimum用于total-incapacity benchmark，不应在partial deduction后再次补回该minimum。Examples 5和3作为说明，不外推为所有组合的完整execution order。

Step-down继续明确p.7 prose/table冲突；所展示85% PIWRI表达依据Table 2及官方2024历史Act s55(3)，不是新批准。Board/lodging继续保留daily/weekly units及reference-period文字待核实项。所有guide中的indexed amounts作为历史数值，不声称current rates。

## 2026-11-30 LLM / Python responsibility discussion

用户逐项提出：leave/pay-item interpretation用LLM，PIWRI/limits/step-down/partial deduction用Python，multiple jobs可用LangGraph平行，board/lodging需理解。记录为设计讨论，不视为完整架构批准。

建议按语义理解与确定性执行划分，而非整步必须LLM：已知leave codes和明确classification可直接映射，不要求模型重复解释；不删除source记录，仅标记reference-period/earnings treatment。Python负责date clipping、dedup、paid-week arithmetic。Board/lodging的evidence含义、valuation basis需理解，weekly conversion、daily cap、aggregation仍由Python执行。

Industrial instrument是guide定义的法定文书类别，award是其中一种；base award rate不能用实发gross pay代替。适用instrument/classification与rate若已结构化可直接查表；模糊证据可用LLM解释但需source support。一般award概念核对FWO About awards：https://www.fairwork.gov.au/employment-conditions/awards/about-awards （2026-11-30）。

Multiple jobs建议候选flow：per-employment facts/PIWRI可parallel，join后做case-level aggregation、适用minimum/maximum及period calculation。Guide p.6的multi-position minimum采用适用Minimum Conditions of Employment Act金额，不能将各岗位award-based minima相加当作case minimum。此为架构候选，完整mixed-incapacity操作顺序仍需rule contract；parallel nodes不等于autonomous subagents。

Evaluation应分别检查semantic decisions和numeric operations，覆盖正确facts却选错rule、错误classification但最终rate因cap碰巧一致等案例。
