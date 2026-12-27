<p align="center"><img src="docs/factory.svg" width="100%" alt="Skill Factory · 认识 Agent Skills，找一个现成的，或者自己动手做"></p>

<p align="center">
  <a href="README.md">English</a> · <a href="references/catalog_zh.md"><b>技能库</b></a> · <a href="references/creators.md">创作工具</a> · <a href="https://github.com/zhelunSun/skill-factory/releases/download/v2.7.0/skill-factory.zip">下载 Skill Factory</a>
</p>

**每周开完会，都要跟 AI 重复一遍“只记明确答应的事，别把建议写成任务”？** 把这条规则写进 Skill，下次就能复用。Skill Factory 是一本可以直接翻的指南，也是一个会帮你选技能、做技能的助手。

## 你想让 AI 帮你做什么？

| 任务 | 推荐技能与选用理由 |
| --- | --- |
| 笔记很散，想写成提案 | **[Doc Co-Authoring](https://github.com/anthropics/skills/blob/main/skills/doc-coauthoring/SKILL.md)** 陪你理清读者、论点和文章结构。 |
| 有初稿，读起来很绕 | **[Plain Writing](https://github.com/docwriter-org/plain-writing-skill/blob/main/skills/plain-writing/SKILL.md)** 从已有文字入手，精简表达。 |
| 从报告中取出表格 | **[PDF](https://github.com/anthropics/skills/blob/main/skills/pdf/SKILL.md)** 先提取表格。需要清洗和公式时再用 [XLSX](https://github.com/anthropics/skills/blob/main/skills/xlsx/SKILL.md)。 |
| 找一篇论文背后的数据 | **[Hugging Face Papers](https://github.com/huggingface/skills/blob/main/skills/huggingface-papers/SKILL.md)** 先查关联资源，找到数据集后可用 [Hugging Face Datasets](https://github.com/huggingface/skills/blob/main/skills/huggingface-datasets/SKILL.md) 抽样。 |
| 做一个新界面 | **[Frontend Design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md)** 帮你设计页面。检查已有界面则看 [Web Design Guidelines](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md)。 |
| 测试有时过，有时不过 | **[Systematic Debugging](https://github.com/obra/superpowers/blob/main/skills/systematic-debugging/SKILL.md)** 先复现问题，找到原因后再改代码。 |

**[浏览全部 16 个技能 →](references/catalog_zh.md)**　每项都有一句能直接试的提示、适用条件和原作者的说明。

下载包里只有 Skill Factory 和配套资料。选中的第三方技能需要按原作者的说明另行安装。

> **不安装也能试。** 把[中文目录](references/catalog_zh.md)交给你的 Agent，问它：“我的技术文章已经写完了，想精简英文又不丢技术细节。推荐一个技能，解释为什么合适，再给我一句能直接试的提示。”

## Skill 到底是什么？

拿周会纪要来说，真正值得保存的规则是**只记录有人明确答应的事**。

| 会上说了什么 | 助手该怎么记 |
| --- | --- |
| “小林周五交地图。” | 小林 · 交地图 · 周五 |
| “要不要请小陈审图？” | 先别给小陈分配任务。 |
| “小陈答应审图了。” | 小陈 · 审图 · 时间未定 |

一个 [Skill](https://agentskills.io/what-are-skills) 就是一个含有 `SKILL.md` 的文件夹。开头的描述告诉 Agent 什么时候该用它，正文写具体做法。需要时还可以放进示例、模板和脚本。

<details>
<summary><b>自己写第一个技能</b> · 展开复制完整的周会助手</summary>

在 Agent 读取技能的目录下，把以下内容保存为 `meeting-actions/SKILL.md`。

```markdown
---
name: meeting-actions
description: 从会议记录里提取已明确承诺的行动项、负责人和截止日期。
---

每件已确认的行动写一行，列出负责人、任务和截止日期。
排除仍在讨论的建议。没约定日期就写“时间未定”。
每个日期只属于接下该任务的人。
如果没有人作出承诺，直接说明本次没有已确认的行动项。
```

用上面三句话试一下。预期得到两行行动项，只有小林的日期是周五。

</details>

### 什么时候值得做成 Skill？

- **一句提示就够**　偶尔帮我总结一次会议。
- **值得做成技能**　每周整理一次，都按团队约定区分建议与承诺。
- **适合写成脚本**　按固定公式汇总报销金额。
- **需要接入工具**　把确认过的任务写入项目看板。写下操作步骤并不会自动获得访问权限。

安装前先读说明和附带的脚本，拿不敏感的样例试一遍。[了解技能格式](https://agentskills.io/specification)

## 没找到合适的？自己做一个

| 你现在有什么 | 推荐的创作工具 |
| --- | --- |
| 已经想好流程，只缺一个空模板 | [Vercel Skills](https://github.com/vercel-labs/skills) |
| 每天都在 Codex 里重复的任务 | [OpenAI Skill Creator](https://github.com/openai/skills/blob/main/skills/.system/skill-creator/SKILL.md) |
| 有初稿，想比较新旧效果、减少误触发 | [Anthropic Skill Creator](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md) |
| 同一种错误反复出现，想先复现再改规则 | [Superpowers Writing Skills](https://github.com/obra/superpowers/blob/main/skills/writing-skills/SKILL.md) |

[看不同工具如何处理同一个任务](references/creators.md) · [查看 Skill Factory 的工作说明](SKILL.md)

## 让 Skill Factory 直接帮你

读指南不需要安装。Skill Factory 本身也是一个技能。装好后可以这样问：

> 我每周要整理研究简报。推荐一个现成的技能，告诉我还需要补充哪些自己的规则。

> 把我们的周会规则做成本地技能，再举一个容易把提议写成承诺的例子。

> 升级我的更新日志助手，区分“代码已合并”和“功能已发布”。只改本地文件。

<details>
<summary><b>安装 Skill Factory</b> · 本地目录、Codex 和 OpenClaw</summary>

下载 [skill-factory.zip](https://github.com/zhelunSun/skill-factory/releases/download/v2.7.0/skill-factory.zip) 并解压。文件夹内应能找到 `skill-factory/SKILL.md`。目录收录的第三方技能只提供链接，不会随包安装。

- Codex 用户可以把整个文件夹放入项目的 `.agents/skills/`，详见 [Codex 技能指南](https://developers.openai.com/codex/skills/)。
- 其他支持技能文件夹的 Agent 请使用宿主配置的技能目录。
- OpenClaw 用户请在目标工作区外，进入解压所得文件夹的上级目录执行以下命令。详见 [官方说明](https://docs.openclaw.ai/cli/skills)。

```sh
openclaw skills install ./skill-factory --as skill-factory
openclaw skills list
```

[GitHub 发行版](https://github.com/zhelunSun/skill-factory/releases)与 [ClawHub](CLAWHUB.md) 可能不同步，本版请从 GitHub 获取。

</details>

## 做个小实验

把“有人提议请小陈审图”改成“小陈答应审图”，助手能改对负责人，又不把小林的截止日期送给小陈吗？[下载离线配对测试页](https://github.com/zhelunSun/skill-factory/releases/download/v2.7.0/pair-test.html)，直接试试这个例子和另外四组任务。

<details>
<summary><b>可选的离线检查怎么用</b> · 展开看示例</summary>

[![会议助手虚构了承诺和截止日期](docs/pair-test.png)](https://github.com/zhelunSun/skill-factory/releases/download/v2.7.0/pair-test.html)

1. 用浏览器打开 HTML 文件。点 **Load example** 先看一次模拟错误。
2. 重置页面，用相同设置开启两个新会话，分别发送 A 和 B。贴回 JSON 回复后点 **Check pair**。
3. 要比较两个版本，就换一个版本重跑，看看哪些题做对了，哪些反而出错。

也可以请 Skill Factory 生成[自定义案例](references/example.json)，核对预期答案后再导入。页面离线运行，逐项比较 JSON 的值、类型和数组顺序。两题通过只说明这次输出符合预期，无法判断技能是否被调用。

</details>

---

**有好用的技能？** [推荐给我们](https://github.com/zhelunSun/skill-factory/issues)，请带上上游链接、真实用途和一个你会改选其他工具的场景。

[变更记录](CHANGELOG.md) · [MIT 许可](LICENSE) · [贡献者测试](https://github.com/zhelunSun/skill-factory/blob/v2.7.0/tests/pair.test.cjs) · 第三方项目各自保留原许可。
