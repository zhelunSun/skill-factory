<p align="center"><img src="docs/factory-a7.png" width="100%" alt="Skill Factory · 认识 Agent Skills，找一个现成的，或者自己动手做"></p>

<p align="center">
  <a href="README.md">English</a> · <a href="references/catalog_zh.md"><b>技能库</b></a> · <a href="references/creators.md">创作工具</a> · <a href="https://github.com/zhelunSun/skill-factory/releases/download/v2.7.0/skill-factory.zip">v2.7.0 下载</a>
</p>

Skill Factory 最初是我做着玩的。自己写了几个 Skill 之后，觉得把“怎么做 Skill”也写成一个 Skill 应该挺有意思。几个月后再翻出来看，我倒是对另一个问题更好奇了。

**换成今天的模型，哪些话我还会再写一遍？**

有些话是当时的模型总做错，我才加上去的。另一些是项目里定下的规矩，模型再聪明也猜不到。写进 `SKILL.md` 的时候，这两类话看起来几乎一模一样。

这里放了我整理的[技能目录](references/catalog_zh.md)、[用来做技能的 Skill](SKILL.md)，还有一个检查它究竟改变了什么的小实验。

## 同一件事，我会选哪个 Skill？

| 任务 | 推荐技能与选用理由 |
| --- | --- |
| 笔记很散，想写成提案 | **[Doc Co-Authoring](https://github.com/anthropics/skills/blob/main/skills/doc-coauthoring/SKILL.md)** 陪你理清读者、论点和文章结构。 |
| 有初稿，读起来很绕 | **[Plain Writing](https://github.com/docwriter-org/plain-writing-skill/blob/main/skills/plain-writing/SKILL.md)** 从已有文字入手，精简表达。 |
| 从报告中取出表格 | **[PDF](https://github.com/anthropics/skills/blob/main/skills/pdf/SKILL.md)** 先提取表格。需要清洗和公式时再用 [XLSX](https://github.com/anthropics/skills/blob/main/skills/xlsx/SKILL.md)。 |
| 找一篇论文背后的数据 | **[Hugging Face Papers](https://github.com/huggingface/skills/blob/main/skills/huggingface-papers/SKILL.md)** 先查关联资源，找到数据集后可用 [Hugging Face Datasets](https://github.com/huggingface/skills/blob/main/skills/huggingface-datasets/SKILL.md) 抽样。 |
| 做一个新界面 | **[Frontend Design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md)** 帮你设计页面。检查已有界面则看 [Web Design Guidelines](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md)。 |
| 测试有时过，有时不过 | **[Systematic Debugging](https://github.com/obra/superpowers/blob/main/skills/systematic-debugging/SKILL.md)** 先复现问题，找到原因后再改代码。 |

[完整目录里有 16 个技能](references/catalog_zh.md)，每项都附了原作者的说明、试用例子和使用时要留意的条件。

比如上面头两个都能帮人写文章。连读者看完要做什么决定都还没想清楚，我会选 Doc Co-Authoring。如果论点已经定了，只想把英文稿压短 300 词，我会选 Plain Writing。只说一句“帮我写文章”，恰好漏掉了最影响选择的那条信息。

## 一个 Skill 里到底写什么？

一个 [Skill](https://agentskills.io/what-are-skills) 是一个带有 [`SKILL.md`](https://agentskills.io/specification) 的文件夹。开头的描述让 Agent 判断什么时候该读它。正文可以短到只有一条规则和几个例子。需要时还可以配上脚本和模板。

拿周会纪要来说，从记录里找出人名和日期通常不难。可话说到什么份上，才算把活儿交给了一个人？假设组里的约定是本人答应了才算。

| 会上说了什么 | 行动项里怎么记 |
| --- | --- |
| “小林周五交地图。” | 小林 · 交地图 · 周五 |
| “要不要请小陈审图？” | 暂时不记。 |
| “小陈答应审图了。” | 小陈 · 审图 · 时间未定 |

换个组，大家可能希望把待定的提议也单列出来。模型升级后，提取人名可能更准了。至于这两个组各自习惯怎么记，它依然无从得知。

<details>
<summary><b>展开看这个周会 Skill 的完整写法</b></summary>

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

### 哪些规则值得留下？

我在 [Skill Factory v2.5](https://github.com/zhelunSun/skill-factory/blob/v2.5.0/SKILL.md#L65-L72) 里写过一条很死的规定，创建技能前一定要问满三个问题。给谁用？参考什么材料？准备发布到哪里？

“按这份指南给组里做个本地用的 Skill。”这句话其实已经把三个问题都答完了。

[现在的写法](SKILL.md)只在缺少的信息会影响下一步时才追问。要分清改本地文件和公开发布，未必需要凑够三个问题。

回头整理旧 Skill，可以试着删掉一条规则，把当初促使你写下它的任务再跑一次。如果还做得对，再找一个很相似、但答案应该变的情况。第一题答对了，可能只是因为模型的默认做法恰好和你一样。

<details>
<summary>同一个周会任务，哪些事交给提示词、脚本或工具？</summary>

- 临时总结一次会议，一句**提示词**就够了。
- 每次都沿用组内对承诺的定义，可以写进 **Skill**。
- 检查导出的表格有没有缺列，适合交给**脚本**。
- 把任务写入项目看板，需要接入有相应权限的**工具**。把步骤写进 Skill 并不会自动获得权限。

</details>

## 如果自己做一个，从哪儿开始？

周会这个例子，我会先找两份只差几个字的记录，再来写规则。要是给命令行工具做 Skill，我会先准备一条确实跑通的命令和一个样例文件。

| 你现在有什么 | 推荐的创作工具 |
| --- | --- |
| 已经想好流程，只缺一个空模板 | [Vercel Skills](https://github.com/vercel-labs/skills) |
| 每天都在 Codex 里重复的任务 | [OpenAI Skill Creator](https://github.com/openai/skills/blob/main/skills/.system/skill-creator/SKILL.md) |
| 有初稿，想比较新旧效果、减少误触发 | [Anthropic Skill Creator](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md) |
| 同一种错误反复出现，想先复现再改规则 | [Superpowers Writing Skills](https://github.com/obra/superpowers/blob/main/skills/writing-skills/SKILL.md) |

[看不同工具如何处理同一个任务](references/creators.md) · [查看 Skill Factory 的工作说明](SKILL.md)

## Skill Factory 本身做什么？

最早的用途是把一套工作流程写成本地技能。现在也可以先从已有技能里挑一个，遇到反复出错的地方再改。比如，下面两句话就可以用在同一个项目里。

> 我每周都要把实验记录写成组会简报。目录里哪个技能最接近？

> 我们组的简报要把“提议做的实验”和“已决定做的实验”分开。把这条约定加进本地技能，举个会改变简报内容的例子。

<details>
<summary><b>安装 Skill Factory</b> · 本地目录、Codex 和 OpenClaw</summary>

下载 [skill-factory.zip](https://github.com/zhelunSun/skill-factory/releases/download/v2.7.0/skill-factory.zip) 并解压。文件夹内应能找到 `skill-factory/SKILL.md`。目录收录的第三方技能需要单独安装，使用前请检查说明和附带脚本。

- Codex 用户可以把整个文件夹放入项目的 `.agents/skills/`，详见 [Codex 技能指南](https://developers.openai.com/codex/skills/)。
- 其他支持技能文件夹的 Agent 请使用宿主配置的技能目录。
- OpenClaw 用户请在目标工作区外，进入解压所得文件夹的上级目录执行以下命令。详见 [官方说明](https://docs.openclaw.ai/cli/skills)。

```sh
openclaw skills install ./skill-factory --as skill-factory
openclaw skills list
```

[GitHub 发行版](https://github.com/zhelunSun/skill-factory/releases)与 [ClawHub](CLAWHUB.md) 可能不同步，本版请从 GitHub 获取。

</details>

## 怎么知道 Skill 到底帮了多少忙？

[Pair Test 里的中文周会题](https://github.com/zhelunSun/skill-factory/blob/v2.7.0/pair-test.html#L255)有个容易忽略的细节。题目里已经写了“不要推断日期”。如果助手没把小林的截止日期填给小陈，**光看提示词就能解释它为什么答对**。

这道题能检查助手有没有乱填日期。想知道 Skill 贡献了多少，我会保留输出格式，把两道题里的这句提醒都删掉，再分别用加载和不加载 Skill 的新会话跑一遍。还得留下“小陈答应审图”那一题。一个从来不把小陈写进纪要的助手，也能答对第一题。

[Pair Test](https://github.com/zhelunSun/skill-factory/releases/download/v2.7.0/pair-test.html) 是个核对这两份回复的小网页，可以离线打开。上面是一个实验思路，实际效果还要按具体任务去测。

<details>
<summary><b>可选的离线检查怎么用</b> · 展开看示例</summary>

[![会议助手虚构了承诺和截止日期](docs/pair-test.png)](https://github.com/zhelunSun/skill-factory/releases/download/v2.7.0/pair-test.html)

1. 用浏览器打开 HTML 文件。点 **Load example** 先看一次模拟错误。
2. 重置页面，用相同设置开启两个新会话，分别发送 A 和 B。贴回 JSON 回复后点 **Check pair**。
3. 要比较两个版本，就换一个版本重跑，看看哪些题做对了，哪些反而出错。

也可以请 Skill Factory 生成[自定义案例](references/example.json)，核对预期答案后再导入。页面离线运行，逐项比较 JSON 的值、类型和数组顺序。两题通过只说明这次输出符合预期，无法判断技能是否被调用。

</details>

---

[讨论与建议](https://github.com/zhelunSun/skill-factory/issues) · 除了好用的 Skill，我也很想听听哪些你后来不用了，为什么。

[变更记录](CHANGELOG.md) · [MIT 许可](LICENSE) · [贡献者测试](https://github.com/zhelunSun/skill-factory/blob/v2.7.0/tests/pair.test.cjs) · 第三方项目各自保留原许可。
