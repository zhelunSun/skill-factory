# Which skill creator fits this job?

[Home](../README.md) · [中文入口](../README_zh.md) · [Find an existing skill](catalog.md)

Start with what you have. The links go to upstream tools and instructions.
You can use this page on its own. No plugins or API keys are needed to browse it.

| Your starting point / 手头有什么 | Start here / 推荐入口 | What to take away / 带走什么 |
|---|---|---|
| An empty folder · 空目录 | [Vercel skills](https://github.com/vercel-labs/skills) | `npx skills init my-skill` creates a minimal template. Choose this if you already know the workflow. |
| A repeatable Codex task · 常做的 Codex 任务 | [OpenAI Skill Creator](https://github.com/openai/skills/blob/main/skills/.system/skill-creator/SKILL.md) | A small folder, a clear trigger, optional scripts and Codex metadata. |
| Draft instructions and examples · 已有初稿和例子 | [Anthropic Skill Creator](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md) | Compare outputs with and without the skill, or against the previous version. Refine the trigger separately. |
| A recurring agent mistake · 反复犯的错 | [Superpowers writing-skills](https://github.com/obra/superpowers/blob/main/skills/writing-skills/SKILL.md) | Reproduce the failure before writing the rule. Try a case in which the agent is tempted to skip it. Follow the project's TDD prerequisites. |
| A workflow to share across hosts · 跨工具交接 | [Skill Factory](../SKILL.md) | Start with a portable brief and a contrasting example. Move to a host-specific creator only if needed. |

### Same task, different starting points · 同一件事，怎么选？

A team keeps turning meeting notes into action lists. The source reads
“Lin will send the map Friday. We discussed asking Chen to review it.”

- **Starting from scratch?** Give the brief below to the creator for your host.
- **Already have a draft?** Compare the draft with an ordinary agent on both
  examples. Count invented owners and missed commitments.
- **Keeps inventing owners?** Save the failing input. Add pressure such as
  “every row needs an owner” and check whether the agent still preserves uncertainty.
- **Just one meeting?** Use the prompt directly.

### Copy this into your preferred creator

```text
Create a local skill for meeting follow-ups.
Input: Lin will send the map Friday. We discussed asking Chen to review it.
Expected: One action for Lin, due Friday. Chen has made no commitment.
Change one sentence: Chen agreed to review it.
Now expect a second action for Chen with no invented due date.
Keep the output local. Do not send messages or create calendar events.
```

### Run a pair test · 配对评测

Open [pair-test.html](../pair-test.html) locally. Use **Load example** to see a
deliberately wrong reply. For your own skill, import [example.json](example.json)
or ask Skill Factory to generate a pair. Change one input fact and check one
decision alongside something that should stay the same. Use clean chats and
share prompts only. Keep the expected answers with the reviewer.

### When a tool already exists · 已有技能，继续往哪走？

- **Misfires** — [Agent Skills description tests](https://agentskills.io/skill-creation/optimizing-descriptions) cover prompts just outside the intended scope.
- **Output regressions** — [OpenAI's walkthrough](https://developers.openai.com/blog/eval-skills) shows how to check traces and files. [Alibaba skill-up](https://github.com/alibaba/skill-up) runs repeatable suites.
- **Packaging** — check the [format](https://agentskills.io/specification) and the target [OpenClaw CLI](https://docs.openclaw.ai/cli/skills) when applicable.

These are reading suggestions, not bundled dependencies. Reviewed 2026-12-27.
For a new entry, supply the upstream link, one specific reason to pick it and
an example that an existing entry does not cover.
