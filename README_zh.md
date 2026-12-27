# Skill Factory

选一个 Skill 创建工具，再测一次你的 Agent 经常弄错的判断。

[**下载离线配对测试页**](https://github.com/zhelunSun/skill-factory/releases/download/v2.6.0/pair-test.html) · [工具索引](references/creators.md) · [English](README.md) · [给 Agent 的说明](SKILL.md)

## 只改一个事实，看看哪些字段应该变

| 会议记录 | 小陈是否承诺审图 | 小陈的截止日期 |
|---|---|---|
| 小林周五交地图。会上有人提议请小陈审图。 | 否 | 未定 |
| 小林周五交地图。小陈答应审图。 | 是 | 未定 |

第二题里，即使助手识别出小陈答应了审图，把小林的交付日期安到小陈头上也算错。

1. 下载 HTML 文件，用浏览器打开。选择 **周会行动项**，点 **Load example** 看一遍模拟错误。无需安装、注册或模型密钥。
2. 点 **Reset**。分别用 **Copy A** 和 **Copy B** 复制提示，发给相同设置下的两个全新会话。把两份 JSON 回复贴回页面，点 **Check pair**。
3. 想知道 Skill 是否有用，就在不加载它或使用旧版时重跑一遍，记下哪些题变好、哪些变差。页面只检查本轮粘贴的两份回复，不调用模型、不保留上轮结果。

[![会议助手虚构了承诺和截止日期](docs/pair-test.png)](https://github.com/zhelunSun/skill-factory/releases/download/v2.6.0/pair-test.html)

**换成自己的任务。** 可以直接展开编辑区修改提示和答案，也可以给 Agent 看 [SKILL.md](SKILL.md) 和 [文件示例](references/example.json)，再告诉它：

> 帮我测更新日志助手。合并了修复不一定已经发版。保留工单编号，给我一组能导入的配对测试，保存为 changelog.json。

先核对预期答案，再点 **Import JSON** 导入。**Export case** 导出可复用的案例，不包含粘贴的回复。页面可以断网使用，给外部 Agent 的输入请先脱敏。

评测逐字段核对 JSON 对象，检查类型和数组顺序。请使用唯一的键，编号用字符串。两题通过只能说明本次输出符合预期，不能证明工具行为正确、技能会被自动触发或总体效果更好。

## 挑选创建工具

| 你的需求 | 建议从这里开始 |
|---|---|
| 知道要写什么，只缺一个空模板 | [Vercel skills](https://github.com/vercel-labs/skills) |
| 把日常 Codex 工作流做成技能 | [OpenAI Skill Creator](https://github.com/openai/skills/blob/main/skills/.system/skill-creator/SKILL.md) |
| 比较新旧版本，改善误触发 | [Anthropic Skill Creator](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md) |
| 同一种错误反复发生，想先复现再改规则 | [Superpowers writing-skills](https://github.com/obra/superpowers/blob/main/skills/writing-skills/SKILL.md) |
| 需要一份能交给不同工具的简报 | [复制完整示例](references/creators.md#copy-this-into-your-preferred-creator) |

一次性需求可以先试普通提示。日常重复的工作可以让 Skill Factory 新建或升级本地技能，再附一组配对测试。

## 可选安装

下载[干净的技能包](https://github.com/zhelunSun/skill-factory/releases/download/v2.6.0/skill-factory.zip)并解压。OpenClaw 用户请在目标工作区外，进入包含解压所得 `skill-factory` 文件夹的上级目录，运行：

```sh
openclaw skills install ./skill-factory --as skill-factory
openclaw skills list
```

确认列表里能看到该技能。详见 [OpenClaw 官方说明](https://docs.openclaw.ai/cli/skills)。
WorkBuddy 用户请将核对过的文件放在宿主配置的技能目录下的 `skill-factory/` 中。[文件清单与渠道标识](CLAWHUB.md)。

[GitHub 发行版](https://github.com/zhelunSun/skill-factory/releases)和 [ClawHub](https://clawhub.ai/zhelunsun/skills/skillfactory) 可能不同步，本版请从 GitHub 获取。索引只链接上游工具。[变更记录](CHANGELOG.md) · [MIT 许可](LICENSE)
