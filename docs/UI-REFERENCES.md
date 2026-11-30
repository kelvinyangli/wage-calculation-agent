# UI references — CM review and correction

2026-11-30；用户要求网上查找简单易用的相似UI供讨论。只做reference research，没有build或UI design approval。来源为公开官方产品文档、截图和更新说明；没有登录产品或实际操作验证。

## 1. Docsumo Data Table + Review Panel

官方说明：https://support.docsumo.com/docs/review
官方截图：https://files.readme.io/503844be99e01db1e05e985b98dc9ad5096945b57f60ad7da16ede20776a59e2-image.png

点击cell打开right-side review panel，查看原文preview并修改/confirm；标记需要review的值，未标记值也能编辑。页面标题明确为“Review and Edit (Upcomimg)”，不能宣称该具体交互已正式上线。参考其交互结构即可。

现有Review Screen Overview：https://support.docsumo.com/docs/review-screen-overview
截图：https://files.readme.io/d0af1c4-Screenshot_2023-09-13_at_1.04.54_PM.png

适配建议（本项目设计推论）：以跨payslips的pay-item table为主，选择item时展开source/rationale侧栏；不要求CM逐张检查52周文档。默认展示classification、period、amount、review status；PIWRI/regular-additional-earnings treatment在行详情中可检查与编辑。

## 2. Rossum source-linked field validation

官方更新与截图：https://updates.rossum.ai/en/a-new-validation-screen-for-a-more-intuitive-experience （2024-01-17历史UI参考，不声称当前完整UI相同）
官方interaction说明：https://knowledge-base.rossum.ai/docs/interactive-bounding-boxes-in-rossum （检索可读；直接打开redirect受限）
官方现行文档索引：https://docs.coupa.com/en/product-documentation/rossum/welcome-to-rossum-knowledge-base/user-guides/document-validation-screen-in-rossum （检索可读；直接打开可能要求支持的browser）

可借鉴：字段/文档位置联动、validation error贴近字段、human-reviewed状态显式区分。更适合深入核对具体document，若用作主界面，跨很多payslips的classification review会显得繁重。

## 3. Xero cash coding

官方说明：https://central.xero.com/0/article/Reconcile-using-cash-coding
官方产品说明：https://www.xero.com/id/accounting-software/reconcile-bank-transactions/

Spreadsheet-style多行coding：选择有相同details的rows进行批量处理。作为classification editing参照，不引入bank reconciliation业务。

适配建议：允许CM直接用dropdown改classification，修改amount/date并undo；多选修改需预览selected rows与employment/period范围，不能因为label相同就自动修改全部记录。

## Recommended candidate（待讨论）

Docsumo table + side panel作为主layout；Rossum source navigation作为核对交互；Xero row selection/edit模式作为批量操作参考。本项目额外增加明确Save & Recalculate和before/after weekly-rate comparison。这些是我们的设计建议，不声称上述产品有WA wage recalculation功能。

Simpler initial UI：Needs review / All items / Edited筛选；一张editable table；按需source drawer；undo和Save & Recalculate。不要默认展示model prompts、JSON、DAG、长篇rationale或大量confidence百分比。CM能查看未标记items，不将AI“高confidence”当正确保证。

尚未决定：按pay item逐行/按同类items分组、bulk edit是否首版包含、mandatory review边界、具体classification taxonomy。
