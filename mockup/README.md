# Payslip review — two-step local mockup

APR-103 / html-spike-004。用浏览器打开 `index.html`，Upload payslips 后选择项目 `test-data/payslips/` 中三份PDF。

1. **Extract & Review**：同一张表按source section展示earnings、TAX、BENEFITS和Leave balances。可修正label、quantity/unit、rate和amount；修改后显示original值。
2. **Classify**：点击Run classification生成整批demo labels。修改source或增删文件后提示Needs refresh；Reprocess保留CM选择，Use AI suggestion可取消人工override。

真实功能为本地文件读取/PDF preview及交互。Extraction使用内容指纹匹配fixtures；classification使用预设suggestion，加上当前matched documents中同section/label的出现次数，并非LLM inference。改动source label时demo返回Unresolved。Unknown PDFs只preview，不参与classification。没有calculation、label authoring、backend或持久保存；刷新清除本次会话。

验证：`node mockup/checks/check.cjs`通过主要流程（3 PDFs / 18 items、source correction原值、显式classification、stale状态、人工override保留/reset）；JS syntax通过。检查使用DOM stub；受环境限制，尚未完成browser视觉、真实file-picker或PDF rendering验证。当前POC不继续扩展平台级异常处理。

## Batch classification — html-spike-005

新增Batch classification tab；Run classification后按employment、section、source label分组，选择label后点击Apply to N items。展开可改单条或返回individual。差异显示Mixed。整组操作会覆盖当前组已有人工labels，但不改变source字段；新增payslip不自动继承。三份样本使用同一显式demo employment。Syntax和DOM-stub检查通过，视觉QA仍未验证。

## WA Calculation worksheet — html-spike-006

上传样本后打开第三个tab。输入paid weeks（样本假设可用6），通过拖动卡片或下拉菜单调整PIWRI treatment，查看即时金额breakdown。此页使用独立demo allocation，不依赖Run classification，也不把type label自动转换成business treatment。Needs review存在时结果provisional；无效金额/分母不输出rate。仅单employment PIWRI browser demo，无minimum/maximum/step-down等。金额以整数cents汇总后除以weeks；最终显示两位小数，不代表正式rounding policy。主要计算检查通过，实际拖动/视觉QA未验证。
