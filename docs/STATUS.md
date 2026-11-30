# Project status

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

## 最新讨论 — two-step review design（2026-11-30）

L1/L3 scope与interaction refinement，见PROJECT.md DEC-112。用户明确当前只考虑source-faithful extraction展示和独立LLM inferred labels两步；建议整批payslips后由CM触发classification/reprocess。按钮、可编辑字段、stale结果和override保留语义仍为Proposed（Codex细化，用户决定）。本轮仅更新设计记录，mockup未修改；无新实现批准或验证。下一步讨论两步表格与reprocess行为；不扩展到calculation。B-101仍Open/nonblocking，label authoring不加入本轮。

## 当前状态 — 2026-11-30 session recovery

当前为 L1/L2/L3 设计工作中的 **已授权 bounded HTML interaction spike**（APR-102 / html-spike-003）；不是完整 agent 的 L5 实现批准。

- 已确认：用户“好的 可以开始”授权收窄后的 mockup。上次 HTML 已落盘但验证/交付中断；无法从项目记录确认是否由 usage limit 导致。
- 已实现：`mockup/index.html` 本地 bulk upload、PDF preview、Payslip ID 切换、matched demo extracted data、预定义 single effective label 修改/Undo。无 calculation、label authoring、backend 或 LLM。
- 已验证：JavaScript syntax 与 Node DOM-stub 行为检查通过，见 `mockup/checks/check.cjs` 和 `mockup/README.md`。三份样本匹配六个 items；覆盖 duplicate、未知文件、无效/超限文件和 label 修改/恢复。
- 验证限制：本地 server 监听被环境拒绝，内置 browser 禁止 file URL；视觉、真实上传控件和 PDF rendering 尚未验证。不能称为完整 browser QA 通过。
- 下一步：用户打开 mockup，以三份样本 review 布局及 interaction；Codex 根据反馈修订同一 bounded scope。B-101 在首次 review 后回看，由用户决定 label authoring 优先级。
- 正式设计：APR-101 仍 Pending；六域评审、rule/data contracts、评估 thresholds 和 reviewer 等仍未完成。无正式 agent build、calculation 验证或部署。

以下为之前的讨论记录，出现 Pending/未build 时仅描述当时状态；当前 spike 状态以上述记录和 PROJECT.md APR-102 为准。


2026-11-30；派生自PROJECT.md restart-draft-015 / restart-design-015。

## Current stage / focus

L1 Requirements Engineering与L2 Evaluation Planning继续，已开始L3 Architecture/Prompt/Human review边界讨论。当前重点DEC-110：individual payslip与overall summary两视图的最小interaction prototype。并非已完成L1/L2 gate或六域design review。

## Accepted / confirmed

- DEC-102：WA guide明确方法的scenarios及适用组合；未完整支持的特殊身份仅识别。
- DEC-103：分期间weekly rates、PIWRI、breakdown、explanation和evidence；不汇总期间应付总额。
- DEC-104：受控资料集支持rule versions/effective dates/parameter updates及代表性变化。
- REQ-103/108/111：mixed资料可提供；CM不预先提供pay interpretation，agent承担初始classification。后续纠错不是强制CM预分类。
- 用户告知已有wage extraction agent；具体实现和output contract未审阅。
- REQ-112：standalone web-based前提，无其他claim workflow直接dependency。
- 中文解释，guide英文terminology；每轮实质讨论保存并汇报进度。

## Proposed / open

- DEC-108：建议复用已有extraction，不重复实现；待output contract。
- DEC-109：review workbench，见REVIEW-WORKBENCH.md；UI、override范围及review gate未批准。
- DEC-101/106/107：详细DAG、upstream rule package边界、case workflow尚待协调；不继续扩展外围claim流程。
- Rule contract、rounding/date semantics、评估thresholds、named reviewer及运行环境仍待明确。Guide conflict裁定建议归上游，不作为下游临时LLM判断。

## Next action

细化classification review table与correction→recalculation contract；保持source/model/human/effective/result版本可追溯。随后结合existing extraction output细化calculation plan与DAG，逐项完成六域评审。

## Gates / evidence

APR-101 Pending；没有完整设计批准或implementation授权。TEST-101至TEST-111均Planned，没有运行结果。无UI build、deployment或自动化审批监控。DEC-109是提案，不是批准。

2026-11-30 UI research完成：见UI-REFERENCES.md。公开官方样板为Docsumo table+side panel（该页标注Upcoming）、Rossum source-linked validation、Xero cash coding。建议table为主、source drawer按需展开、直接编辑/undo及Save & Recalculate；属于参考提案，无新增设计批准、无UI build。下一步与用户比较布局偏好，避免引入完整document annotation或accounting workflow。

最新讨论：用户提出五点UI初稿与agent-human interaction目的。记录DEC-110 Proposed，不作为完整批准；建议保留bulk upload（文件已分好）、按ID单张review、single-select effective label和分section summary，共用state。未来UI重建/embed不需现在决定。下一步先定义label taxonomy→treatment映射及两视图data contract；不开始build。

最新讨论DEC-111：建议先做bounded clickable HTML mockup，以两个views和synthetic correction/recalculation演示验证体验。APR-102 spike Pending，用户尚未明确授权制作；没有HTML build。拟定停止条件与risk boundary已入PROJECT.md。下一步确认该spike范围及用户实际时间预算；不能用mockup通过推断agent准确性或正式集成工作量。

HTML spike scope讨论更新：用户希望真实upload以测试生成的payslips。建议browser-local bulk file selection/PDF preview，synthetic PDF+paired fixtures支持模拟extraction；未知PDF只preview不伪造extracted data。APR-102仍Pending（html-spike-002），未build。尚未连接backend/LLM/extractor或部署。

2026-11-30 sample inspection：三份用户生成PDF均单页、可提取文本，连续三个fortnightly periods，共6周样本；包含NORMAL、SHIFT LOADING、MEAL ALLOWANCE、OVERTIME及tax/benefits/leave balances。文本已检查；本轮PDF render遇到环境fontconfig问题，未完成visual QA，不声称已核验布局。适合准备mockup fixtures，不据此断言regularity或完整WA entitlement。下一步建议bounded HTML interaction spike；用户本轮询问建议，APR-102仍Pending。

最新mockup scope纠正：用户要求第一版只做upload、extraction展示与classification。固定system labels，CM可从已有labels选择，不做label authoring；不做calculation/recalculation/result-diff闭环。沿用local真实upload+demo extraction/classification fixtures前提，真实agent尚未连接。APR-102仍Pending，scope html-spike-003；B-101记录未来label authoring，在首版review后回看，不阻塞首版。完整项目已接受calculation范围并未撤销，仅缩小当前mockup increment。


2026-11-30 calculation clarification（讨论，无UI修改）：核对本地November 2024 guide pp.3–5、9–10。Overtime作为earnings进入PIWRI，与industrial-instrument minimum中的regular additional earnings是不同判断；不能因只出现1/3份而排除PIWRI或自动判定不regular。假设三份fortnightly涵盖全部伤前employment、6 paid weeks，$280.77 overtime对PIWRI贡献为280.77/6=$46.795/week（显示约$46.80；中间值不提前舍入）。最终weekly entitlement仍受minimum/maximum等影响。设计含义：单一Included/Excluded label不足以表达多个calculation用途，需分别表达PIWRI treatment和regular additional earnings判断；具体contract待Codex细化、用户决定。当前仍L1/L3设计讨论，未新增实现批准。
