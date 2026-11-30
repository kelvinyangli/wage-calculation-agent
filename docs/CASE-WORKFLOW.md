# CM → extraction → calculation — discussion draft

2026-11-21；DEC-107 Proposed。用户明确“先不做决定，讨论一下”。本记录描述业务理解，不是批准的DAG、schema或人机权限设计。

## User-described flow

CM与employer核实案件相关信息 → employer提供通常52周payslips → CM核实资料正确性 → CM提交payslips与其他计算细节 → wage agent extraction → calculation。

保持REQ-103/108已确认边界：还可输入structured fields或unstructured documents；52周是常见资料情况，不自动成为每案denominator。未假设CM只提供payslips，也不重新讨论外部资料能否获取。

## Candidate responsibilities

| Role / stage | Responsibility | Proposed output |
|---|---|---|
| Employer | 提供源资料和回应CM核实 | payslips及其他资料 |
| CM | 确认源资料正确性及案件计算所需业务事实；提供补充details | case submission与确认的facts |
| Extraction | 从文档读取pay items、amounts、periods等；将structured fields与文档facts统一关联；保留provenance | normalized case/payroll facts及extraction issues |
| Calculation | 按适用规则确定item treatment/pathway，使用确定性计算得出weekly rates；给出trace与解释 | 已约定的分期间weekly rates、breakdown、evidence |

上述classification分工是讨论建议：源文件pay label提取属于extraction；是否计入PIWRI/regular additional earnings等rule-based treatment属于规则应用。用户后续已明确：CM不会提供任何pay-related解释或classification；agent必须自己从payroll evidence理解并依据rules判断。之前关于CM提供classification的建议不再适用。

## Important distinctions

- CM确认source documents ≠ agent extraction正确；需要检查OCR/字段映射/重复/期间与totals等处理错误。
- Agent不重复裁定employer提供的资料真实性；遇到extraction或事实冲突时带来源返回CM。
- Extraction → calculation是两阶段business flow，不强制两个LLM calls或两个LangGraph nodes；normalization、validation、rule application、numeric execution、explanation可在阶段内部实现。
- 当前case-processing flow与upstream guide extraction是两条不同流程；本轮未决定guide preparation agent是否进入scope。

## Next discussion

两阶段间的handoff：A正常case自动进入calculation，仅exceptions要求CM处理；B每案先展示extraction结果供CM确认。说明人力/延迟/可发现错误的取舍，并避免把CM的前置确认当成对agent输出的追认。

Evaluation将区分source correctness前提、extraction fidelity、rule interpretation、arithmetic与final explanation，避免只检验最终数字。CM补充信息字段与对应source precedence仍为待设计内容。

## 最新修正与讨论收敛

CM核实source documents不代表CM向agent提供pay分析答案；agent不得依赖CM补充allowance性质、regularity或income treatment。CM其他输入仅为non-pay case context。当前不继续讨论上游agent实现和详细CM审批workflow，把主线拉回extraction→rule application→deterministic calculation→weekly-rate explanation。是否采用具体DAG/中间确认仍未批准。自主判断不等于证据不足时编造结论；异常行为可在核心contract内设计，不扩展为新业务流程。
