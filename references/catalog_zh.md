# 按任务挑 Skill

[返回首页](../README_zh.md) · [English](catalog.md) · [想自己做一个？](creators.md)

这 16 个技能来自 5 个上游项目。链接直接打开作者的技能说明。每条试用语句由 Skill Factory 编写，便于你判断是否适合自己的任务。

**第一次用？** 先选一项，读它的说明和配套文件。确认你的 Agent 能使用相应工具，再按上游说明安装完整技能目录。第一次试用请给一份不敏感的样例，并说清希望保留的内容。

## 写作与文档

### [Doc Co-Authoring](https://github.com/anthropics/skills/blob/main/skills/doc-coauthoring/SKILL.md)

**材料很多，还没有初稿** 需要你参与几轮讨论。

> 和我一起写提案。先问清读者要做什么决定。

### [Plain Writing](https://github.com/docwriter-org/plain-writing-skill/blob/main/skills/plain-writing/SKILL.md)

**有初稿，但文字生硬** 改写后还要单独核实事实。

> 改写成新用户看得懂的发版说明，保留每项限制。

### [DOCX](https://github.com/anthropics/skills/blob/main/skills/docx/SKILL.md)

**需要改现成的 Word 文件** 先用副本，修改后查看实际排版。

> 替换执行摘要，保留标题样式。

### [PPTX](https://github.com/anthropics/skills/blob/main/skills/pptx/SKILL.md)

**需要可编辑的演示稿** 提供模板并检查实际放映效果。

> 按给定模板，把项目进展做成三页。

## 数据与研究

### [PDF](https://github.com/anthropics/skills/blob/main/skills/pdf/SKILL.md)

**报告里有表格要提取** 扫描件可能需要 OCR。

> 提取表 2，保留单位和页码。

### [XLSX](https://github.com/anthropics/skills/blob/main/skills/xlsx/SKILL.md)

**整理电子表格** 先定冲突规则，公式重算可能依赖 LibreOffice。

> 按订单号去重，保留原表并报告前后行数。

### [Hugging Face Papers](https://github.com/huggingface/skills/blob/main/skills/huggingface-papers/SKILL.md)

**想找到论文对应的模型** 取决于平台收录和关联情况。

> 列出这篇 Hugging Face 论文关联的模型和数据集，缺失项注明。

### [Hugging Face Datasets](https://github.com/huggingface/skills/blob/main/skills/huggingface-datasets/SKILL.md)

**下载前想先看数据集** 依赖 Dataset Viewer API 能访问的数据。

> 展示验证集划分，抽五行看看哪些字段有缺失。

## 设计与网页

### [Frontend Design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md)

**从头设计页面** 先交代读者和使用环境。

> 为在阳光下用手机的外业人员设计一个紧凑的搜索面板。

### [Web Design Guidelines](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md)

**已有界面，想查易用性** 需要配套文件，问题要回到浏览器确认。

> 检查这个表单能否用键盘操作，报错有没有告诉用户怎么改。

### [React Best Practices](https://github.com/vercel-labs/agent-skills/blob/main/skills/react-best-practices/SKILL.md)

**React 页面慢** 是否提速还要实际测。

> 查找这条 Next.js 路由里的串行请求，给出验证方案。

### [Webapp Testing](https://github.com/anthropics/skills/blob/main/skills/webapp-testing/SKILL.md)

**需要复现页面交互问题** 需要可运行的应用和 Python Playwright。

> 打开本地演示，复现筛选失效并收集控制台输出。

## 软件开发

### [Brainstorming](https://github.com/obra/superpowers/blob/main/skills/brainstorming/SKILL.md)

**实现路径还没选好** 需要先讨论设计。

> 小工具用本地文件还是数据库？结合需求帮我分析。

### [Systematic Debugging](https://github.com/obra/superpowers/blob/main/skills/systematic-debugging/SKILL.md)

**测试偶尔失败** 最好提供日志或复现步骤。

> 根据日志定位原因，找到证据后再提改法。

### [Test-Driven Development](https://github.com/obra/superpowers/blob/main/skills/test-driven-development/SKILL.md)

**原因已知，想防止复发** 需要能运行的测试环境。

> 先写测试证明重复订单会导致收入虚高，修复前跑一次。

### [Receiving Code Review](https://github.com/obra/superpowers/blob/main/skills/receiving-code-review/SKILL.md)

**审阅意见互相矛盾** 需要审阅意见和代码。

> 逐条对照仓库核实建议，指出哪些冲突。

## 安装前查这里

[Anthropic](https://github.com/anthropics/skills) · [DocWriter](https://github.com/docwriter-org/plain-writing-skill) · [Hugging Face](https://github.com/huggingface/skills) · [Vercel](https://github.com/vercel-labs/agent-skills) · [Superpowers](https://github.com/obra/superpowers)

2026-12-27 核对上游说明。未逐项安装或排名。原作的许可、工具依赖和适用环境各不相同，尤其留意文档类技能的使用条款。
