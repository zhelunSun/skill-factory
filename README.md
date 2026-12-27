<p align="center"><img src="docs/factory-a7.png" width="100%" alt="Skill Factory · A field guide to agent skills"></p>

<p align="center">
  <a href="README_zh.md">中文</a> · <a href="references/catalog.md"><b>16 skills</b></a> · <a href="references/creators.md">Creators</a> · <a href="https://github.com/zhelunSun/skill-factory/releases/download/v2.7.0/skill-factory.zip">v2.7.0 ZIP</a>
</p>

I started Skill Factory as a side project. I’d written a few skills and thought it would be fun to make a skill that made more of them. A few months later, I’m more interested in a different question.

**Which instructions would I still write for the models I use today?**

Some were workarounds for things a model used to miss. Others were project conventions the model couldn’t have guessed. On the page, they looked much the same.

This repo collects [notes on choosing skills](references/catalog.md), [Skill Factory itself](SKILL.md) and a small [experiment](#did-the-skill-actually-help) in working out what a skill adds.

## Which skill would I reach for?

| Your task | Which skill to try and why |
| --- | --- |
| Write a proposal from scattered notes | **[Doc Co-Authoring](https://github.com/anthropics/skills/blob/main/skills/doc-coauthoring/SKILL.md)** helps you identify the reader and shape the argument before drafting. |
| Make my existing draft easier to read | **[Plain Writing](https://github.com/docwriter-org/plain-writing-skill/blob/main/skills/plain-writing/SKILL.md)** starts with your text and trims the clutter. |
| Get a table out of a report | **[PDF](https://github.com/anthropics/skills/blob/main/skills/pdf/SKILL.md)** extracts the table. Switch to [XLSX](https://github.com/anthropics/skills/blob/main/skills/xlsx/SKILL.md) for formulas and cleanup. |
| Find the data behind a paper | **[Hugging Face Papers](https://github.com/huggingface/skills/blob/main/skills/huggingface-papers/SKILL.md)** links to models and datasets. To inspect rows, use [Hugging Face Datasets](https://github.com/huggingface/skills/blob/main/skills/huggingface-datasets/SKILL.md). |
| Build a new interface | **[Frontend Design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md)** shapes the visual design. For a review, use [Web Design Guidelines](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md). |
| Figure out why a test keeps failing | **[Systematic Debugging](https://github.com/obra/superpowers/blob/main/skills/systematic-debugging/SKILL.md)** helps reproduce the failure and isolate its cause before editing code. |

[All 16 skills](references/catalog.md) · Each entry links to the original instructions and includes a sample task and a practical constraint.

Two writing skills make a good example. If I’m still working out what a reader needs to decide, I’d start with Doc Co-Authoring. If the argument is settled and I’m trying to cut 300 words, I’d start with Plain Writing. “Help me write” leaves out the one detail that changes my choice.

## What goes into a skill?

A [skill](https://agentskills.io/what-are-skills) is a folder with a [`SKILL.md` file](https://agentskills.io/specification). The description helps an agent decide when to load it. The rest can be as short as one rule and a few examples. Some skills also include scripts or templates.

Take meeting notes. Finding names and dates is usually straightforward. Deciding when a suggestion becomes someone’s job depends on the team. Suppose we only assign work once the person agrees.

| Notes | What goes on the action list |
| --- | --- |
| “Lin will send the map on Friday.” | Lin · Send the map · Friday |
| “Maybe Chen could review it.” | Nothing yet. |
| “Chen agreed to review it.” | Chen · Review the map · No deadline given |

Another team might track proposals in a separate column. A better model could extract names more reliably and still have no way to choose between those two conventions.

<details>
<summary><b>The complete meeting skill</b> · A minimal example</summary>

Save the following as `meeting-actions/SKILL.md` in a skills directory your agent reads.

```markdown
---
name: meeting-actions
description: Extract confirmed commitments and deadlines from meeting notes.
---

List one row per agreed action. Include the owner, task and due date.
Leave proposals out. Write "No deadline given" when the date is missing.
Keep each date attached to the person who agreed to it.
If nobody committed to anything, say so.
```

Try it on the three notes above. You should get two rows. Friday belongs to Lin alone.

</details>

### Which instructions are worth keeping?

In [v2.5 of this repo](https://github.com/zhelunSun/skill-factory/blob/v2.5.0/SKILL.md#L65-L72), I told the agent to ask exactly three questions before creating a skill. Who’s it for? What source should it use? Where should it be published?

“Make a local skill for my team using this guide” already answers all three.

The [current version](SKILL.md) asks for missing information only when it would change the result. The distinction between a local edit and a public release still matters. The number three was easy to let go.

One way to review an old skill is to remove a rule and rerun the task that prompted it. If the agent still gets it right, try a nearby case where the answer should change. The first answer might just have matched the model’s default.

<details>
<summary>Where I’d use a prompt, a script or a connected tool</summary>

- A **prompt** is enough to summarize one meeting.
- A **skill** carries the team's definition of a commitment across meetings.
- A **script** can check that every exported row has the required columns.
- A **connected tool** can put approved tasks in a tracker. Writing down the steps doesn’t grant access.

</details>

## How would I build one?

For the meeting example, I’d want a pair of notes that differ by a few words before spending much time on the instructions. For a skill that wraps a command-line tool, I’d start with a working command and a sample file.

| Starting point | Recommended tool |
| --- | --- |
| A clear plan and an empty folder | [Vercel Skills](https://github.com/vercel-labs/skills) for a starter template |
| A task you repeat in Codex | [OpenAI Skill Creator](https://github.com/openai/skills/blob/main/skills/.system/skill-creator/SKILL.md) for a reusable package |
| A draft and examples you can compare | [Anthropic Skill Creator](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md) for evaluation and trigger tuning |
| A failure you can reproduce | [Superpowers Writing Skills](https://github.com/obra/superpowers/blob/main/skills/writing-skills/SKILL.md) for a test-first workflow |

[See how each creator approaches the same task](references/creators.md) · [Read the Skill Factory instructions](SKILL.md)

## What does Skill Factory itself do?

The original use case was turning a workflow into a local skill. It can also suggest an existing one or revise a skill that keeps making the same mistake. Here are two requests for the same project.

> I’m turning lab notes into a weekly update. Is there a skill in the catalog that covers most of that?

> Our team keeps proposed experiments separate from approved ones. Add that rule to the local skill and show me a case where it changes the update.

<details>
<summary><b>Install Skill Factory</b> · Local folder, Codex or OpenClaw</summary>

Download [skill-factory.zip](https://github.com/zhelunSun/skill-factory/releases/download/v2.7.0/skill-factory.zip) and extract it. The folder should contain `skill-factory/SKILL.md`. Third-party skills are linked separately. Read their instructions and scripts before installing them.

- For Codex, place the folder in your project's `.agents/skills/` directory. Check the [Codex skills guide](https://developers.openai.com/codex/skills/).
- For other agents that read skill folders, use their configured skills directory.
- For OpenClaw, run these commands from the extracted folder's parent, outside your target workspace. See the [CLI reference](https://docs.openclaw.ai/cli/skills).

```sh
openclaw skills install ./skill-factory --as skill-factory
openclaw skills list
```

[GitHub releases](https://github.com/zhelunSun/skill-factory/releases) and [ClawHub](CLAWHUB.md) can differ. Use the GitHub package for this edition.

</details>

## Did the skill actually help?

There’s a catch in the [meeting example in Pair test](https://github.com/zhelunSun/skill-factory/blob/v2.7.0/pair-test.html#L234). The prompt itself says “Do not infer deadlines.” If the agent leaves Chen’s deadline blank, **the prompt alone might explain the result**.

To find out what the skill adds, I’d keep the output format, remove that hint from both prompts and run each one with and without the skill in fresh chats. I’d also keep the version where Chen agrees. An assistant that always leaves Chen out would pass the first example.

[Pair test](https://github.com/zhelunSun/skill-factory/releases/download/v2.7.0/pair-test.html) is a small offline page for comparing the replies. The comparison above is a suggested experiment.

<details>
<summary><b>How the optional offline check works</b> · See a worked example</summary>

[![Pair test catches a false commitment and an invented deadline](docs/pair-test.png)](https://github.com/zhelunSun/skill-factory/releases/download/v2.7.0/pair-test.html)

1. Open the HTML file. **Load example** shows a simulated mistake.
2. Reset. Send A and B to separate fresh chats with the same agent settings. Paste the JSON replies and click **Check pair**.
3. To compare versions, repeat with the other version. Review both improvements and regressions.

Ask Skill Factory to create your own [importable case](references/example.json). Review its answer keys before use. The page runs offline and compares exact JSON values, types and array order. A pass covers these two replies only. It cannot tell whether the skill was invoked.

</details>

---

I’m curious about the skills people retire, too. [What did you stop using, and why?](https://github.com/zhelunSun/skill-factory/issues)

[Changelog](CHANGELOG.md) · [MIT](LICENSE) · [Contributor tests](https://github.com/zhelunSun/skill-factory/blob/v2.7.0/tests/pair.test.cjs) · Upstream projects retain their own licenses.
