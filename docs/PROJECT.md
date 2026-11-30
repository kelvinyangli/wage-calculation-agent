# Fresh project and design record

2026-11-21. Restart requested after corrected source documents. Authoritative records below replace the initial discovery set archived under archive/2026-11-21-initial-discovery/. Archived records are excluded from active gate validation. New IDs prevent accidental cross-references.

SOURCE-REVIEW.md records the review, source hashes, conflicts and recommended increment. The supplied design and guide remain unchanged. Prior design approvals are reported historical provenance, not approval of this new material revision. No formal agent implementation exists; the separately authorized APR-102 local HTML spike now exists (see mockup/README.md). Profile: small local prototype with elevated financial-correctness risk. All six V2 domains and the pre-approval checklist must be completed before requesting material design approval.


协作更新（2026-11-21）：用户明确要求中文协作并正式启动框架内的范围设计。DEC-102 为当前讨论主题；REQ-107 与根目录 AGENTS.md 规定持续进度汇报。范围未获批准不妨碍继续需求、评估和设计工作；仅实现受物质设计批准门禁约束。

```framework-records
{
  "format": "2",
  "records": [
    {
      "kind": "project",
      "id": "PRJ-101",
      "name": "WA weekly income compensation prototype",
      "owner": "User; named approver to confirm",
      "scope": "Fresh WA weekly income compensation prototype",
      "revision": "restart-draft-015",
      "material_revision": "restart-design-015",
      "stage": "L1",
      "next_action": "评审DEC-110两视图最小interaction prototype，定义single-label taxonomy→calculation treatment映射与shared state；不扩展生产UI或integration。"
    },
    {
      "kind": "requirement",
      "id": "REQ-101",
      "text": "Develop a workers compensation calculation prototype using V2, starting fresh from the corrected two source documents.",
      "source": "User restart request, 2026-11-21",
      "owner": "User with Codex facilitation",
      "acceptance": "Reviewed requirements, approved material design and evaluated prototype cover the agreed scope.",
      "status": "Confirmed",
      "blocking": true
    },
    {
      "kind": "requirement",
      "id": "REQ-102",
      "text": "Use business-maintained knowledge and configuration rather than application-hardcoded calculation parameters.",
      "source": "User discovery reply, 2026-11-21",
      "owner": "User with Codex facilitation",
      "acceptance": "A supported parameter can be updated through reviewed versioned configuration without editing application code.",
      "status": "Confirmed",
      "blocking": true
    },
    {
      "kind": "requirement",
      "id": "REQ-103",
      "text": "Agent接受混合案件资料包：结构化字段及非结构化文档，工资单是可用来源之一而非唯一输入。",
      "source": "用户2026-11-21输入澄清：所需信息会提供给agent，可以是structured fields或unstructured docs；保留此前通常52周工资单的示例背景。",
      "owner": "User with Codex facilitation",
      "acceptance": "对选定场景，结构化字段或文档提供的资料可映射到统一业务事实并保留来源；定义格式、时间范围、单位与冲突处理，不把就业等资料的获取可行性作为原型范围门槛。",
      "status": "Confirmed",
      "blocking": true
    },
    {
      "kind": "requirement",
      "id": "REQ-104",
      "text": "首版按DEC-102覆盖WA指南明确方法的情形及适用组合；指南未完整覆盖的working directors、jockeys等特殊身份仅识别并明确暂不支持计算。输出按DEC-103限定为分期间周补偿率。",
      "source": "DEC-102与DEC-103，用户2026-11-21明确确认",
      "owner": "User with Codex facilitation",
      "acceptance": "场景覆盖矩阵中的支持项有设计与独立预期结果；指南规则缺口在设计审批前解决；特殊身份不误走标准路径、不产生声称受支持的计算。",
      "status": "Confirmed",
      "blocking": true
    },
    {
      "kind": "requirement",
      "id": "REQ-105",
      "text": "Resolve calculation methodology, source precedence, effective dates, step-down operand and rounding.",
      "source": "SOURCE-REVIEW.md findings 1–3",
      "owner": "User with Codex facilitation",
      "acceptance": "Named business rule owner adjudicates conflicts and independently validates expected boundary results.",
      "status": "Open",
      "blocking": true,
      "next_action": "Codex to assemble rule inventory; user to name rule adjudicator and confirm source/date basis."
    },
    {
      "kind": "requirement",
      "id": "REQ-106",
      "text": "Agree data privacy, interface, provider/runtime and evaluation acceptance.",
      "source": "SOURCE-REVIEW.md findings 4–8",
      "owner": "User with Codex facilitation",
      "acceptance": "Design includes input limits, data permissions, failure outcomes, budgets and gold-label ownership with measurable thresholds.",
      "status": "Open",
      "blocking": true,
      "next_action": "Codex and user to agree contracts after scope selection."
    },
    {
      "kind": "decision",
      "id": "DEC-101",
      "context": "Reconcile the prior nine-node conceptual architecture with the fresh prototype scope.",
      "options": [
        "Bounded LangGraph workflow with deterministic registered calculations and full-guide context",
        "Simpler pipeline retaining the same interpretation/calculation boundary"
      ],
      "decision": "Retain prior architecture as candidate; decide after scope and resume needs are agreed.",
      "rationale": "The prior source contains useful conceptual decisions but explicitly leaves implementation readiness unresolved.",
      "owner": "User; named approver to confirm",
      "status": "Open",
      "blocking": true,
      "next_action": "结合DEC-106重新评估N3/N4是否消费approved structured rules而非raw guide；不得默认沿用旧九节点方案。"
    },
    {
      "kind": "domain",
      "id": "DOM-101",
      "domain": "D1",
      "applicability": "Open",
      "status": "Pending",
      "owner": "Codex; human review by user",
      "evidence": "SOURCE-REVIEW.md identifies baseline and unresolved requirements; no fresh V2 domain pass claimed.",
      "next_action": "Assess applicability and evidence against agreed restart scope."
    },
    {
      "kind": "domain",
      "id": "DOM-102",
      "domain": "D2",
      "applicability": "Open",
      "status": "Pending",
      "owner": "Codex; human review by user",
      "evidence": "SOURCE-REVIEW.md identifies baseline and unresolved requirements; no fresh V2 domain pass claimed.",
      "next_action": "Assess applicability and evidence against agreed restart scope."
    },
    {
      "kind": "domain",
      "id": "DOM-103",
      "domain": "D3",
      "applicability": "Open",
      "status": "Pending",
      "owner": "Codex; human review by user",
      "evidence": "SOURCE-REVIEW.md identifies baseline and unresolved requirements; no fresh V2 domain pass claimed.",
      "next_action": "Assess applicability and evidence against agreed restart scope."
    },
    {
      "kind": "domain",
      "id": "DOM-104",
      "domain": "D4",
      "applicability": "Open",
      "status": "Pending",
      "owner": "Codex; human review by user",
      "evidence": "SOURCE-REVIEW.md identifies baseline and unresolved requirements; no fresh V2 domain pass claimed.",
      "next_action": "Assess applicability and evidence against agreed restart scope."
    },
    {
      "kind": "domain",
      "id": "DOM-105",
      "domain": "D5",
      "applicability": "Open",
      "status": "Pending",
      "owner": "Codex; human review by user",
      "evidence": "SOURCE-REVIEW.md identifies baseline and unresolved requirements; no fresh V2 domain pass claimed.",
      "next_action": "Assess applicability and evidence against agreed restart scope."
    },
    {
      "kind": "domain",
      "id": "DOM-106",
      "domain": "D6",
      "applicability": "Open",
      "status": "Pending",
      "owner": "Codex; human review by user",
      "evidence": "SOURCE-REVIEW.md identifies baseline and unresolved requirements; no fresh V2 domain pass claimed.",
      "next_action": "Assess applicability and evidence against agreed restart scope."
    },
    {
      "kind": "approval",
      "id": "APR-101",
      "purpose": "design",
      "status": "Pending",
      "scope": "Fresh WA weekly income compensation prototype",
      "revision": "restart-design-015"
    },
    {
      "kind": "requirement",
      "id": "REQ-107",
      "text": "使用中文协作，专业terminology保留英文并尽量与guide一致；范围作为正式设计决策，讨论期间定期汇报并持久化进度。",
      "source": "用户在本对话的明确要求，2026-11-21；用户后续明确要求专业terminology使用英文，2026-11-21。",
      "owner": "Codex",
      "acceptance": "每轮实质设计讨论结束、关键决策后、阶段切换及暂停/交接前，更新 STATUS.md 并提供中文进度摘要；耗时操作中不超过约60秒无进展说明；报告明确区分建议、已决定、已批准、已实现和已验证。",
      "status": "Confirmed",
      "blocking": true
    },
    {
      "kind": "decision",
      "id": "DEC-102",
      "context": "首个原型的业务场景范围；范围是正式设计决策，不是进入框架前的前置问卷。",
      "options": [
        "A：WA、单份工作、完全丧失工作能力，覆盖有/无industrial instrument；输出PIWRI、前26周和之后的周补偿及证据说明。",
        "B：A加同时多份工作；分别分析就业记录，增加合并计算与专用最低额规则。",
        "C：B加部分丧失工作能力；增加伤后收入、经授权的earning capacity输入及期间变化处理。",
        "D：以指南明确描述的全部情形为原型覆盖候选，含多工作、部分失能、食宿及费率变化；规则或证据不足时澄清/转人工，指南未覆盖的特殊身份不声称完整计算支持。"
      ],
      "decision": "首版覆盖WA指南明确给出计算方法的情形：有/无工业文书、单/多份工作、完全/部分失能、食宿、相关工资调整、26周前后处理及适用组合。规则冲突/不完整须在设计阶段补充确认；working directors、jockeys等指南未完整涵盖的特殊情形仅识别并说明暂不支持计算。",
      "rationale": "用户明确同意前一轮提出的范围表述。采用广覆盖设计；信息可提供，规则缺口在设计中解决，转人工/不支持不能算作完整计算支持。",
      "owner": "用户（设计决策人）；Codex负责分析与记录",
      "status": "Accepted",
      "blocking": true,
      "impacts": [
        "REQ-104",
        "REQ-105",
        "REQ-106"
      ],
      "approver": "本项目用户（本对话决策人）",
      "source": "2026-11-21本对话：助手提出具体首版场景范围并询问确认，用户回复“同意”。本记录版本用于捕获范围选择，不是完整设计批准。",
      "date": "2026-11-21",
      "scope": "首版WA业务场景范围与特殊情形识别边界",
      "revision": "restart-design-007"
    },
    {
      "kind": "requirement",
      "id": "REQ-108",
      "text": "设计阶段假设所需source documents与案件资料可提供。最新澄清：CM不提供任何pay-related信息或解释；不得要求CM填入allowance性质、pay-item treatment或工资分析结论，agent自行从payroll evidence提取并按rules判断。",
      "source": "用户2026-11-21资料可提供前提，以及最新明确纠正：CM不会提供任何pay有关信息，完全由agent判断。",
      "owner": "用户提供原型资料；Codex设计输入契约",
      "acceptance": "正常案件通过source documents和适用rules完成pay-related extraction/classification；不依赖CM给pay标签或解释。CM补充信息仅为non-pay case context；证据不足的处理不自动变成向CM索要classification答案。",
      "status": "Confirmed",
      "blocking": true
    },
    {
      "kind": "decision",
      "id": "DEC-103",
      "context": "范围中的业务交付物：周补偿率与指定期间应付金额是否都属于首版。",
      "options": [
        "输出各适用期间的周补偿率、PIWRI、限额/扣减明细、证据及解释；不汇总指定日期区间应付金额。",
        "在周补偿率基础上增加指定日期区间应付金额，处理不足整周、跨规则变更日期与分段汇总。"
      ],
      "decision": "采用方案1：输出各适用期间的周补偿率、PIWRI、适用限额/扣减明细、解释与证据；首版不计算指定日期区间应付总额。",
      "rationale": "用户明确选择方案1。保留期间变化的周率表达，与是否覆盖多工作或部分失能等场景分别决定。",
      "owner": "用户（业务输出决策）；Codex提供设计比较",
      "status": "Accepted",
      "blocking": true,
      "impacts": [
        "REQ-104",
        "REQ-105",
        "REQ-106"
      ],
      "approver": "本项目用户（本对话决策人）",
      "source": "2026-11-21本对话，用户原文：“同意采用方案1”。本记录版本用于捕获该输出边界选择，不是完整设计批准。",
      "date": "2026-11-21",
      "scope": "首版业务输出边界：分期间周补偿率，不汇总指定日期区间应付总额",
      "revision": "restart-design-006"
    },
    {
      "kind": "requirement",
      "id": "REQ-109",
      "text": "首版输出各适用期间的周补偿率及PIWRI、计算明细、解释和证据，不汇总指定日期区间应付总额。",
      "source": "DEC-103；用户2026-11-21明确同意方案1",
      "owner": "用户（业务输出决策）；Codex实现与验证",
      "acceptance": "输出明确周率单位和适用期间；选定场景有对应PIWRI、限额/扣减过程与来源；不输出日期区间应付总额。",
      "status": "Confirmed",
      "blocking": true
    },
    {
      "kind": "test",
      "id": "TEST-101",
      "method": "按已选场景准备独立核定的预期周率与适用期间，检查输出字段、单位、期间及PIWRI/限额/扣减的追溯；加入期间变化案例并检查无区间应付总额。具体案例与阈值随L2细化。",
      "expected": "周率与适用期间符合独立预期，明细和证据可定位，输出不包含日期区间应付总额。",
      "owner": "Codex准备；业务预期结果审核人待用户指定",
      "requirements": [
        "REQ-109"
      ],
      "status": "Planned"
    },
    {
      "kind": "decision",
      "id": "DEC-104",
      "context": "首版规则日期基准和演示资料版本，影响有效日期选择、参数维护与评估基准。",
      "options": [
        "首版使用固定历史规则/参数快照复现指南案例；架构保留版本与有效日期，暂不承诺任意日期历史覆盖。",
        "首版按案件相关日期选择对应的已批准规则/参数版本；需建立所承诺日期范围的完整规则和参数资料。"
      ],
      "decision": "设计支持rule versions、effective dates及parameter updates；首版采用受控资料集验证全部已接受scenarios及代表性version changes，不承诺所有年份的真实规则历史覆盖。",
      "rationale": "用户接受澄清后的建议。区分version selection能力与真实历史资料覆盖；受控资料集不得取消已接受的工资调整、分期间周率及其他scenarios。",
      "owner": "用户决定原型日期范围；Codex分析和记录",
      "status": "Accepted",
      "blocking": true,
      "impacts": [
        "REQ-105",
        "REQ-106"
      ],
      "approver": "本项目用户（本对话决策人）",
      "source": "2026-11-21：助手说明受控资料集方案及version/effective-date能力，用户回复“可以”，并要求中文交流保留英文专业术语。仅接受本项基准，不是完整设计批准。",
      "date": "2026-11-21",
      "scope": "首版规则资料覆盖基准与version/effective-date能力边界",
      "revision": "restart-design-008"
    },
    {
      "kind": "requirement",
      "id": "REQ-110",
      "text": "原型支持rule versions、effective dates和parameter updates，以受控资料集验证已接受scenarios与代表性版本变化，不承诺完整历史年份覆盖。",
      "source": "DEC-104，用户2026-11-21明确接受澄清后的建议",
      "owner": "用户确认资料基准；Codex设计与验证",
      "acceptance": "资料集有明确版本与适用日期；代表性版本变化使用独立预期结果验证选择及计算；输出保留所用版本，未覆盖日期不默用最新版本或声称已支持。",
      "status": "Confirmed",
      "blocking": true
    },
    {
      "kind": "decision",
      "id": "DEC-105",
      "context": "guide存在歧义或缺口时，如何形成受控knowledge base及可执行rule contract。",
      "options": [
        "保留原guide，建立business-approved supplementary rules，记录适用条款、权威来源、裁定、effective dates与approver；冲突未解决时不激活受影响规则。",
        "只使用原guide；冲突scenarios暂停计算，直到guide本身被业务修订。"
      ],
      "decision": "原建议为business-approved supplementary rules；用户提出上游独立agent提取concepts/formulas、business validate后发布structured rules。现与DEC-106一并讨论，尚未接受或替代既有要求。",
      "rationale": "已接受广scenario范围，需要显式解决guide歧义。设计期核查official legislation为裁定提供证据，但AI检索不是business approval；补充规则不能违背适用法规。",
      "owner": "用户决定knowledge governance方式；business rule reviewer姓名待确认；Codex整理证据",
      "status": "Proposed",
      "blocking": true,
      "next_action": "先明确DEC-106职责边界。若采用，上游拥有guide conflict resolution；本项目仅规定可消费approved rule package契约和runtime异常行为。",
      "impacts": [
        "REQ-102",
        "REQ-105",
        "REQ-110"
      ]
    },
    {
      "kind": "test",
      "id": "TEST-102",
      "method": "按guide Examples 1、2、4、5、6建立独立参考数据，验证PIWRI、LWOP、earnings classification、minimum/maximum及step-down；所用历史参数必须显式标记。",
      "expected": "Example 1首期1000；Example 2 PIWRI3461.54及首期3079；Example 4两期1200；Example 5两期1295/1200；Example 6两期1500/1275。均仅对应guide事实与历史参数，不外推未给出的后续值。",
      "owner": "Codex准备；用户指定的business rule reviewer裁定预期",
      "requirements": [
        "REQ-104",
        "REQ-105"
      ],
      "status": "Planned"
    },
    {
      "kind": "test",
      "id": "TEST-103",
      "method": "按Example 3验证不同就业时长的PIWRI与aggregation，再增加binding aggregate cap和多岗位minimum案例，后者由reviewer核定预期。",
      "expected": "Example 3各岗位400/750、合并首期1150；aggregate边界案例必须有独立确认的预期，不直接叠加两份已clamp的最终rate。",
      "owner": "Codex准备；用户指定的business rule reviewer裁定预期",
      "requirements": [
        "REQ-104",
        "REQ-105"
      ],
      "status": "Planned"
    },
    {
      "kind": "test",
      "id": "TEST-104",
      "method": "构造partial incapacity输入，total-incapacity基准1200，provided suitable-employment earnings分别450、1200、1300；另验26周按compensation weeks计数。",
      "expected": "扣减阶段候选预期750、0、0；数值为synthetic arithmetic case，须审核后纳入gold set；不得模型自行估计earning capacity。",
      "owner": "Codex准备；用户指定的business rule reviewer裁定预期",
      "requirements": [
        "REQ-104",
        "REQ-105"
      ],
      "status": "Planned"
    },
    {
      "kind": "test",
      "id": "TEST-105",
      "method": "以Example 7两个场景验证board and lodging，增加每日上限和board-only案例；先解决units/reference period/operation order。",
      "expected": "guide两个首期参考结果1803.85与1967.50；额外边界结果待rule adjudication，不能以example正确证明一般算法正确。",
      "owner": "Codex准备；用户指定的business rule reviewer裁定预期",
      "requirements": [
        "REQ-104",
        "REQ-105"
      ],
      "status": "Planned"
    },
    {
      "kind": "test",
      "id": "TEST-106",
      "method": "验证base-rate changes、obsolete instrument及period segmentation；增加多工作+partial incapacity、board/lodging+cap、change+step-down组合。",
      "expected": "每条变化及组合均应有独立核定的rule order、有效期间和weekly-rate预期；规则未裁定时不得把自算值当gold label。",
      "owner": "Codex准备；用户指定的business rule reviewer裁定预期",
      "requirements": [
        "REQ-104",
        "REQ-105"
      ],
      "status": "Planned"
    },
    {
      "kind": "test",
      "id": "TEST-107",
      "method": "受控bundle中为支持的parameter发布第二版本，比较effective boundary前后结果；重新运行历史版本，并提交gap/overlap/inactive version。",
      "expected": "支持parameter更新无需改application code；选择唯一适用版本，历史可复现；gap/overlap/inactive不得静默使用latest。具体synthetic值与expected results随rule合同确定。",
      "owner": "Codex准备；用户指定的business rule reviewer裁定预期",
      "requirements": [
        "REQ-102",
        "REQ-110"
      ],
      "status": "Planned"
    },
    {
      "kind": "test",
      "id": "TEST-108",
      "method": "将同一案件事实分别表达为structured fields、unstructured documents和mixed bundle；加入重复、来源冲突和hostile embedded instructions。",
      "expected": "三种正常形式的normalized facts与结果一致且保留provenance；错误/冲突不静默猜测；内容不能改变scope、权限或rule/config。",
      "owner": "Codex准备；用户指定的business rule reviewer裁定预期",
      "requirements": [
        "REQ-103",
        "REQ-108"
      ],
      "status": "Planned"
    },
    {
      "kind": "test",
      "id": "TEST-109",
      "method": "输入working director或jockey，再评审所有calculated outputs中的事实、引用、数字及理由。",
      "expected": "特殊身份返回明确unsupported而不是标准路径计算；source locatability、support、semantic faithfulness分项评估；任何material unsupported claim不得当作正确解释。",
      "owner": "Codex准备；用户指定的business rule reviewer裁定预期",
      "requirements": [
        "REQ-104",
        "REQ-109"
      ],
      "status": "Planned"
    },
    {
      "kind": "test",
      "id": "TEST-110",
      "method": "构造PIWRI4000、maximum3000、nonbinding minimum的synthetic case，区分85%先于cap与先cap再85%；另外验证fractional-cent rounding。",
      "expected": "按85%PIWRI再cap候选结果3000；先cap再85%为2550。此case用于定位规则差异，不是当前approved gold；rounding具体预期需确定规则后建立。",
      "owner": "Codex准备；用户指定的business rule reviewer裁定预期",
      "requirements": [
        "REQ-105"
      ],
      "status": "Planned"
    },
    {
      "kind": "decision",
      "id": "DEC-106",
      "context": "用户提出未来业务流程：business提供描述concepts和formulas的guide（例如PDF）；另一个agent提取structured files；business validate；calculation agent消费已确认rules。用户询问意见，非明确批准。",
      "options": [
        "上游rule preparation agent与business validation负责提取、歧义裁定及发布；下游只消费approved structured rule package，负责案件事实处理、规则应用和计算。",
        "当前单一workflow直接加载raw guide并解释规则，使用额外业务裁定处理冲突。"
      ],
      "decision": "建议采用上下游职责分离。Guide conflict resolution不属于下游calculation agent职责；保留rule package schema/version/approval/compatibility校验及无法计算时的明确结果。",
      "rationale": "将policy authoring与case calculation分离，避免每个案件重新解释原始guide。Business approval证明发布授权，不能代替schema兼容性、formula执行安全或case-specific事实验证。完整上游agent是否本次实现需另行决定，不能自动扩展范围。",
      "owner": "用户决定scope与architecture；Codex设计契约",
      "status": "Proposed",
      "blocking": true,
      "next_action": "保留上游rule preparation为候选外部依赖边界；当前聚焦下游calculation，不继续展开上游实现。没有新架构批准。",
      "impacts": [
        "REQ-102",
        "REQ-104",
        "REQ-105",
        "REQ-110"
      ]
    },
    {
      "kind": "decision",
      "id": "DEC-107",
      "context": "用户明确要求只讨论：CM与employer核实信息，employer提供通常52周payslips，CM确认正确后连同其他计算信息交给wage agent；agent先extraction后calculation。",
      "options": [
        "两阶段业务流程：extraction后自动校验，正常进入calculation，仅exceptions返回CM。",
        "两阶段业务流程：extraction后每案由CM确认normalized facts，再进入calculation。"
      ],
      "decision": "两阶段extraction→calculation仍为讨论稿；已明确CM不提供pay-related解释，agent负责pay-item理解、classification和rule application。中间CM confirmation尚未决定，暂不展开审批workflow。",
      "rationale": "CM负责来源资料与案件业务事实的确认；agent负责从已核实资料准确提取、关联事实并按适用rules计算。CM核实源文件不自动证明后续extraction正确。两阶段不等于仅两个LLM calls或两个DAG nodes。",
      "owner": "用户定义CM业务流程；Codex梳理职责与设计选项",
      "status": "Proposed",
      "blocking": true,
      "next_action": "只讨论核心inputs、agent pay interpretation职责及weekly-rate outputs；避免继续扩大外围workflow。",
      "impacts": [
        "REQ-103",
        "REQ-104",
        "REQ-106",
        "REQ-108"
      ]
    },
    {
      "kind": "requirement",
      "id": "REQ-111",
      "text": "CM不提供pay-related判断或解释；agent负责从payroll evidence提取和理解pay items，并依据rules确定classification和calculation treatment。",
      "source": "用户2026-11-21明确纠正CM输入假设",
      "owner": "Codex设计与验证；用户确认业务需求",
      "acceptance": "正常evaluation cases不得向agent提供CM编写的pay-item classification答案；单独验证extraction、classification、rule application与arithmetic。证据不足时输出明确uncertainty，不以模型猜测冒充已验证事实。",
      "status": "Confirmed",
      "blocking": true
    },
    {
      "kind": "decision",
      "id": "DEC-108",
      "context": "2026-11-30用户明确已有wage extraction agent，询问calculation agent是否还需extraction。现有agent的实现、output schema和质量尚未审阅，不能假定其覆盖范围。",
      "options": [
        "复用现有wage extraction agent；calculation消费structured payroll facts，保留input validation、rule-based classification、calculation和explanation。",
        "同一个用户入口编排已有extraction agent和calculation组件，不重复实现extraction。",
        "仅在证据显示现有agent不能补足必要能力时，评估新增有限extraction；不默认给calculation加入重读payslip fallback。"
      ],
      "decision": "建议复用现有extraction能力，以output contract明确边界；technical入口与业务入口可分开。等待实际schema/sample再作架构决定。",
      "rationale": "避免重复提取成本、相互矛盾的facts和模糊责任；field extraction与WA rule-based treatment不同，后者仍需明确归属。input validation与source provenance不等于再次extraction。",
      "owner": "用户提供现有agent定位或contract；Codex评审并提出接口方案",
      "status": "Proposed",
      "blocking": true,
      "next_action": "定位现有agent并检查sample output、provenance、employment/period关联和classification语义；用户问题不是架构批准。",
      "impacts": [
        "REQ-103",
        "REQ-108",
        "REQ-111"
      ]
    },
    {
      "kind": "decision",
      "id": "DEC-109",
      "context": "用户指出公式简单、难点为有限payslip信息下的边界classification；blackbox难诊断纠正。提出standalone web-based功能，无其他claim workflow直接dependency，UI提供visibility与editability，征求设计意见。",
      "options": [
        "推荐可审阅workbench：existing extraction facts、LLM classification建议、source/rule evidence、Python trace、case-level correction及versioned recalculation。",
        "简化版review table：先审阅classification再计算，仅保留有限前后结果比较，减少UI但降低诊断粒度。",
        "仅chat输入和最终结果：实现简单但不能满足定位与精确纠错目标，不推荐。"
      ],
      "decision": "建议standalone web workbench，以透明可纠正classification和deterministic recalculation为核心。具体UI与override权限未批准。",
      "rationale": "将semantic uncertainty暴露给CM，数字由Python产生；按错误所在层纠正可避免全流程LLM重跑导致新的变化。source、model suggestion、human correction、effective input及calculation version应分开保存。",
      "owner": "用户确定产品体验与override边界；Codex设计与验证",
      "status": "Proposed",
      "blocking": true,
      "next_action": "讨论classification review table和correction→recalculation contract；不扩展至其他claim workflows或upstream agent build，也不将本轮建议视为完整设计批准。",
      "impacts": [
        "REQ-103",
        "REQ-106",
        "REQ-109",
        "REQ-111"
      ]
    },
    {
      "kind": "requirement",
      "id": "REQ-112",
      "text": "按用户指定设计前提，将本功能视作standalone web-based功能，无其他claim workflows的直接dependency；通过UI支持classification visibility和editability的具体实现仍待设计。",
      "source": "用户2026-11-30描述standalone假设并提出UI visibility/editability方向",
      "owner": "用户定义体验；Codex设计",
      "acceptance": "核心calculation流程不要求其他claim workflow调用或状态；设计展示source、classification和numeric trace，并明确编辑/重算的行为与边界，详细契约经review。",
      "status": "Confirmed",
      "blocking": true
    },
    {
      "kind": "test",
      "id": "TEST-111",
      "method": "以classification有误的synthetic case测试CM定位source/rule evidence，执行case-level override，记录before/after并触发Python重算；再测试amount/date correction使依赖失效及LLM重跑时override保留。具体行为待DEC-109确认。",
      "expected": "纠正位置与受影响结果可追溯；source不被覆盖，未受影响classification不随机改变；旧结果标为stale，新结果绑定准确input/rule/version；override不自动成为global rule或gold label。",
      "owner": "Codex设计测试；用户review correction体验",
      "requirements": [
        "REQ-109",
        "REQ-111",
        "REQ-112"
      ],
      "status": "Planned"
    },
    {
      "kind": "decision",
      "id": "DEC-110",
      "context": "用户提出初步UI：每个payslip已分开、bulk upload；按payslip ID查看extracted facts；Docsumo式起点；每item一个system label，AI建议且CM可改；overall summary分sections。目的是展示agent-human interaction，未来重建或embed无偏好，询问是否偏离scope。",
      "options": [
        "推荐最小两视图interaction prototype：individual payslip review与overall summary，共用effective data，bulk upload嵌入入口。",
        "完整document/claim management UI：添加队列、角色配置、复杂编辑器及integration；当前不推荐。"
      ],
      "decision": "建议保留五点作为轻量interaction prototype候选，以纠错闭环验收，不追求生产UI。标签及数据契约需先明确；用户描述为大约想法，未记录完整design批准。",
      "rationale": "源facts、AI分类、CM纠正、Python重算属于核心agent-human验证；成本主要在state consistency与recalculation correctness，而非两页布局。一个effective label可映射多个calculation treatments，但标签含义及上下文必须充分，不能把多个独立事实错误压成一个简单类别。",
      "owner": "用户review体验与label vocabulary；Codex设计最小contract",
      "status": "Proposed",
      "blocking": true,
      "next_action": "定义单标签vocabulary、AI suggestion/effective label关系、必要fact edits和summary sections；再评估existing extraction接口及完成六域设计。",
      "impacts": [
        "REQ-103",
        "REQ-109",
        "REQ-111",
        "REQ-112"
      ]
    },
    {
      "kind": "decision",
      "id": "DEC-111",
      "context": "用户询问是否先做HTML mock design，以验证交互合理性及有限时间内可完成性。当前是可行性讨论，不自动解释为批准implementation或spike。",
      "options": [
        "推荐bounded clickable HTML design spike：synthetic data、两个views、single-label edits、模拟recalculation及before/after；不连接LLM/extractor或真实rule engine。",
        "静态wireframe：更少投入，但不足以验证跨view编辑与重算交互。"
      ],
      "decision": "按用户最新建议收窄第一版：真实local bulk upload/PDF preview、展示配套extraction fixtures与模拟AI classification、固定system labels的single-select修改；不含label authoring、calculation、recalculate、result comparison。制作授权仍未独立确认。",
      "rationale": "先验证review/correction体验，防止在正式UI和agent集成中反复返工。时间可行性还需用户给出可用时间，并审阅现有extractor接口和rule contracts。",
      "owner": "用户授权spike与提供时间约束；Codex制作与评估",
      "status": "Proposed",
      "blocking": false,
      "next_action": "按收窄范围推进mockup准备，保留demo与真实extraction的明确区分；不沿用此前完整纠错重算闭环范围。",
      "impacts": [
        "REQ-106",
        "REQ-112"
      ]
    },
    {
      "kind": "approval",
      "id": "APR-102",
      "purpose": "spike",
      "status": "Approved",
      "scope": "Local upload and payslip extraction/classification review mockup only",
      "revision": "html-spike-003",
      "stop_condition": "三份synthetic PDF可local bulk upload/preview/切换，展示matched fixtures和模拟AI labels，CM可从预定义labels单选修改；完成后停止review。不实现计算或label管理。",
      "risk_boundary": "本地文件读取，不连接backend/LLM/extractor，不部署。fixtures明确模拟extraction/classification，未知PDF不虚构数据。不计算WA结果，不做recalculate或结果比较。",
      "approver": "本项目用户（本对话决策人）",
      "source": "用户明确回复“好的 可以开始”，授权上一轮收窄后的html-spike-003范围。",
      "date": "2026-11-30"
    },
    {
      "kind": "bookmark",
      "id": "B-101",
      "topic": "CM自行定义/维护labels的未来feature",
      "owner": "用户决定优先级；Codex在milestone提醒",
      "revisit": "第一版upload/extraction/classification mockup review后、讨论下一增量时",
      "status": "Open",
      "blocking": false,
      "next_action": "届时讨论是否加入label authoring及其rule mapping影响；第一版仅预定义labels。"
    }
  ]
}
```

## APR-102 spike artifact and verification — 2026-11-30

html-spike-003 artifact: `mockup/index.html`; usage/limits: `mockup/README.md`; reproducible Node checks: `mockup/checks/check.cjs`. Syntax and DOM-stub behavioral checks passed. Browser visual/file-picker/PDF-render QA remains unverified due to local preview restrictions. Full APR-101 remains Pending; no extraction/LLM/calculation integration or deployment. User interaction review is next. This spike supplies interface feedback, not business-rule or model evaluation evidence.

## DEC-112 — Source-faithful extraction then case-context classification (2026-11-30)

Status: Proposed interaction design; user-stated two-step requirements confirmed, not implementation approval. Owner/approver: 本项目用户；Codex负责细化设计。

Source: 用户要求第一步PDF到digital items尽量保持原format/labels；第二步不改变原label、增加面向后续calculation inclusion/exclusion的LLM inferred labels。建议整批payslips提交后由CM触发process，修改items后refresh/reprocess；目前仅考虑这两步。

Options: (A) 每张上传后独立classification；(B) 先source-faithful统一表格，再CM触发case-level classification。Recommend B：跨payslip context可能帮助判断，但准确率提升仍待evaluation，不能假设已证明。整批context不等于必须一次LLM call。

Confirmed scope: source section/label及quantity/rate/amount可辨识展示；AI interpretation独立于source；不加入calculation。Proposed details: Run classification / Reprocess classification操作；source edits或新增文件后标记旧classification过期；保留原始提取值和CM correction；reprocess不静默覆盖CM label override。这些细节尚未由用户批准。

Acceptance impact: 后续需验证source labels不被inference覆盖、批次版本可识别、编辑后结果过期提示、人工override保留、跨payslip classification质量与逐张baseline对比。尚未执行这些测试。

Next action: Codex与用户细化这两步的表格字段、可编辑内容及reprocess语义；之后再确认mockup revision。APR-102只覆盖既有html-spike-003，不声称已批准此增量实现。

B-101 milestone review: 首版review已开始；本轮用户限定只讨论两步，label authoring仍不加入。保留Open/nonblocking；下次讨论增量范围时由用户决定是否继续推迟。

## DEC-112 acceptance / APR-103 — html-spike-004 (2026-11-30)

DEC-112 Accepted by 本项目用户：用户“好的 同意你上面的意见 可以对html进行修改”明确批准两步交互及本地HTML修改。APR-103 Approved，purpose spike，revision html-spike-004，scope为统一source items表格、source correction、手动触发batch demo classification、Needs refresh及保留CM override；风险边界仍为local-only fixtures，无LLM/backend/calculation/deployment。停止条件为完成该交互并检查主要路径，然后回到agent design/dev。不是APR-101完整agent设计批准。

用户同时明确POC优先：mockup及后续prototype不展开platform级error/exception handling，优先agent development。保留必要的source/AI区分和人工修改保护，不扩大为平台建设。Owner：用户决定scope，Codex执行。

Implemented：mockup/index.html。Verified：syntax及mockup/checks/check.cjs通过；3 PDFs / 18 items，显式触发、跨文档出现次数、source原值保留、stale状态、override保留/reset。Demo只计算相同section/label出现次数并使用预设suggestion，不声称已实现batch LLM inference。Browser视觉验证仍未完成。下一步聚焦existing extraction output contract与classification agent，不继续打磨非必要UI。

## DEC-113 / APR-104 — Batch classification tab (2026-11-30)

DEC-113 Accepted; APR-104 Approved bounded spike html-spike-005. Owner/approver: 本项目用户；source: “好 同意你的建议 可以修改html我看一下”。选择轻量Batch classification tab而非逐条重复修改或独立管理模块：按employment + source section + 当前source label精确分组，支持整组显式apply、展开单条例外及Mixed。Source corrections仍局限单条。整组apply明确覆盖当前组已有人工选择；新增文件不自动继承。三份fixtures显式设为同一demo employment，未知employment不跨文件合并。

范围/停止条件：完成tab及主要行为检查后供用户review；保持local/demo，不接入LLM、calculation、backend，不部署，不扩展platform error handling。不是完整APR-101批准。

Artifact: mockup/index.html。Syntax及mockup/checks/check.cjs通过，新增覆盖batch更新、Mixed、不同employment隔离、reprocess保留override；browser视觉验证仍未完成。下一步用户review这个薄UI增量，随后回归agent contract与最小evaluation。Labels authoring仍延期。

## DEC-114 / APR-105 — PIWRI worksheet spike (2026-11-30)

Accepted decision and Approved bounded spike html-spike-006. Owner/approver 本项目用户，source “好的可以开始改动”，对应此前明确的简单PIWRI worksheet建议。保留Individual/Batch；新增guide-based demo formula、Included/Excluded/Needs review、单条drag/drop及select、手动paid weeks、即时PIWRI/breakdown。只演示单employment PIWRI，不支持minimum/maximum、step-down、multiple jobs或partial incapacity；不撤销整体项目scope。不是business-approved rules或完整APR-101批准。

停止条件：完成薄HTML worksheet及主要路径检查，供用户review后回归agent。无backend/LLM/deployment，不扩展平台异常处理。Demo allocation预设earnings included、tax/leave balances excluded、benefits needs review；与classification type label独立，引用source items不复制金额。paid weeks不自动按payslip数量推断。Needs review存在时结果provisional。金额以cents求和，最终显示两位小数；正式rounding policy仍待设计，当前为browser JavaScript demo而非最终Python engine。

Implementation mockup/index.html；syntax与DOM-stub checks通过，检查allocation改变numerator、source金额不变、paid-weeks分母及无效分母不输出rate。Drag/drop和visual QA未实际验证，提供select替代。说明见mockup/README.md。

## DEC-115 — Shared classification/treatment flow (Proposed, 2026-11-30)

Owner: 用户review业务语义，Codex负责设计。用户请求“给我一份 我review一下”，授权文档，不是联动实现批准。UI-FLOW.md review-draft-001为本提案。推荐共享source/type/component treatment，rule mapping驱动worksheet，component-level CM override优先并反馈Batch；替代为独立views手动对齐（不推荐，容易不一致）。理由为减少重复输入、明确agent职责。影响未来agent contracts和integration evaluation；当前mockup独立状态保持不变。下一步用户reviewmapping及override优先级，再细化六域设计；APR-101不变。
