<p align="center"><img src="docs/factory.svg" width="100%" alt="Skill Factory · A field guide to agent skills"></p>

<p align="center">
  <a href="README_zh.md">中文</a> · <a href="references/catalog.md"><b>16 skills</b></a> · <a href="references/creators.md">Creators</a> · <a href="https://github.com/zhelunSun/skill-factory/releases/download/v2.7.0/skill-factory.zip">Get Skill Factory</a>
</p>

**Ever find yourself giving an AI assistant the same instructions every week?** A skill lets you save that routine once and reuse it. Skill Factory is a guide you can read and a skill you can ask for a recommendation.

## What would you like to do?

| Your task | Which skill to try and why |
| --- | --- |
| Write a proposal from scattered notes | **[Doc Co-Authoring](https://github.com/anthropics/skills/blob/main/skills/doc-coauthoring/SKILL.md)** helps you identify the reader and shape the argument before drafting. |
| Make my existing draft easier to read | **[Plain Writing](https://github.com/docwriter-org/plain-writing-skill/blob/main/skills/plain-writing/SKILL.md)** starts with your text and trims the clutter. |
| Get a table out of a report | **[PDF](https://github.com/anthropics/skills/blob/main/skills/pdf/SKILL.md)** extracts the table. Switch to [XLSX](https://github.com/anthropics/skills/blob/main/skills/xlsx/SKILL.md) for formulas and cleanup. |
| Find the data behind a paper | **[Hugging Face Papers](https://github.com/huggingface/skills/blob/main/skills/huggingface-papers/SKILL.md)** links to models and datasets. To inspect rows, use [Hugging Face Datasets](https://github.com/huggingface/skills/blob/main/skills/huggingface-datasets/SKILL.md). |
| Build a new interface | **[Frontend Design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md)** shapes the visual design. For a review, use [Web Design Guidelines](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md). |
| Figure out why a test keeps failing | **[Systematic Debugging](https://github.com/obra/superpowers/blob/main/skills/systematic-debugging/SKILL.md)** helps reproduce the failure and isolate its cause before editing code. |

**[Explore all 16 skills →](references/catalog.md)**　Each entry includes a prompt to try, a practical constraint and a link to the upstream instructions.

The download contains Skill Factory and its guides. Install any third-party skills separately from their authors.

> **Try it without installing anything.** Give your agent [the catalog](references/catalog.md) and ask “I have a finished draft and want to shorten it without losing technical details. Pick one skill, explain why it fits and give me a first prompt.”

## What goes into a skill?

Imagine you run a weekly team meeting. You keep reminding the assistant to list **only the work people accepted**. That decision is the useful part to save.

| Notes | What the assistant should write |
| --- | --- |
| “Lin will send the map on Friday.” | Lin · Send the map · Friday |
| “Maybe Chen could review it.” | Leave Chen off the action list. |
| “Chen agreed to review it.” | Chen · Review the map · No deadline given |

A [skill](https://agentskills.io/what-are-skills) is a folder with a `SKILL.md` file. Its description helps the agent decide when to use it. The rest explains the routine. You can include examples, templates or scripts when they help.

<details>
<summary><b>Try your first skill</b> · Copy this meeting assistant in full</summary>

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

### Do I need a skill at all?

- **A prompt** is enough for “Summarize this meeting once.”
- **A skill** makes sense for “Use our decision rules after every meeting.”
- **A script** can handle a fixed calculation like totaling invoice amounts.
- **A connected tool** can put an approved task in your tracker. Instructions alone cannot grant that access.

Before installing anything, read its instructions, check the included scripts and try a non-sensitive example. See the [format](https://agentskills.io/specification) and [host setup](#use-skill-factory).

## When the right skill doesn’t exist

Choose a creator based on what you have in hand.

| Starting point | Recommended tool |
| --- | --- |
| A clear plan and an empty folder | [Vercel Skills](https://github.com/vercel-labs/skills) for a starter template |
| A task you repeat in Codex | [OpenAI Skill Creator](https://github.com/openai/skills/blob/main/skills/.system/skill-creator/SKILL.md) for a reusable package |
| A draft and examples you can compare | [Anthropic Skill Creator](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md) for evaluation and trigger tuning |
| A failure you can reproduce | [Superpowers Writing Skills](https://github.com/obra/superpowers/blob/main/skills/writing-skills/SKILL.md) for a test-first workflow |

[See how each creator approaches the same task](references/creators.md) · [Read the Skill Factory instructions](SKILL.md)

## Use Skill Factory

**Just browsing?** You can read the whole guide without installing anything. Skill Factory itself is also a skill. Once installed, try one of these requests:

> I need a weekly research brief. Recommend an existing skill and tell me what I’d have to customize.

> Turn our meeting rules into a local skill. Show me an example where a suggestion could be mistaken for a commitment.

> Update my changelog skill so it distinguishes merged fixes from released fixes. Keep the changes local.

<details>
<summary><b>Install Skill Factory</b> · Local folder, Codex or OpenClaw</summary>

Download [skill-factory.zip](https://github.com/zhelunSun/skill-factory/releases/download/v2.7.0/skill-factory.zip) and extract it. The folder should contain `skill-factory/SKILL.md`. The catalog links to other authors' skills. They are not installed with this package.

- For Codex, place the folder in your project's `.agents/skills/` directory. Check the [Codex skills guide](https://developers.openai.com/codex/skills/).
- For other agents that read skill folders, use their configured skills directory.
- For OpenClaw, run these commands from the extracted folder's parent, outside your target workspace. See the [CLI reference](https://docs.openclaw.ai/cli/skills).

```sh
openclaw skills install ./skill-factory --as skill-factory
openclaw skills list
```

[GitHub releases](https://github.com/zhelunSun/skill-factory/releases) and [ClawHub](CLAWHUB.md) can differ. Use the GitHub package for this edition.

</details>

## A small experiment you can run

Does the meeting assistant change its mind about Chen without giving Chen the wrong deadline? **[Download Pair test](https://github.com/zhelunSun/skill-factory/releases/download/v2.7.0/pair-test.html)** to try that question and four others in a browser.

<details>
<summary><b>How the optional offline check works</b> · See a worked example</summary>

[![Pair test catches a false commitment and an invented deadline](docs/pair-test.png)](https://github.com/zhelunSun/skill-factory/releases/download/v2.7.0/pair-test.html)

1. Open the HTML file. **Load example** shows a simulated mistake.
2. Reset. Send A and B to separate fresh chats with the same agent settings. Paste the JSON replies and click **Check pair**.
3. To compare versions, repeat with the other version. Review both improvements and regressions.

Ask Skill Factory to create your own [importable case](references/example.json). Review its answer keys before use. The page runs offline and compares exact JSON values, types and array order. A pass covers these two replies only. It cannot tell whether the skill was invoked.

</details>

---

**Know a useful skill?** [Suggest it](https://github.com/zhelunSun/skill-factory/issues) with its upstream link, a task it solves and one situation where you’d choose something else.

[Changelog](CHANGELOG.md) · [MIT](LICENSE) · [Contributor tests](https://github.com/zhelunSun/skill-factory/blob/v2.7.0/tests/pair.test.cjs) · Upstream projects retain their own licenses.
