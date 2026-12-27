# Skill Factory

Choose a skill creator. Then test a decision your agent keeps getting wrong.

[**Download Pair test**](https://github.com/zhelunSun/skill-factory/releases/download/v2.6.0/pair-test.html) · [Creator guide](references/creators.md) · [中文说明](README_zh.md) · [Agent instructions](SKILL.md)

## Change one fact. Does the right field change?

| Meeting note | Did Chen commit? | Chen's deadline |
|---|---|---|
| Lin will send the map Friday. The team discussed asking Chen to review it. | No | Unknown |
| Lin will send the map Friday. Chen agreed to review it. | Yes | Unknown |

Only the commitment should change. If your assistant copies Lin's Friday
deadline to Chen, it fails the second case even if it got the owner right.

1. Open the downloaded HTML file in your browser. Click **Load example** for a simulated failure. No account, install or model key needed.
2. Click **Reset**. Send **Copy A** and **Copy B** to two fresh chats with the same agent settings. Paste each JSON reply and click **Check pair**.
3. To test a change to a skill, repeat with the previous version or without the skill. Record which cases improved or regressed. The page checks the two replies you provide. It does not run a model or track previous runs.

[![Pair test catches a false commitment and an invented deadline](docs/pair-test.png)](https://github.com/zhelunSun/skill-factory/releases/download/v2.6.0/pair-test.html)

**Bring your own task.** Edit either prompt and the answer keys in the page, or give an agent [SKILL.md](SKILL.md) and [the example file](references/example.json), then ask:

> Make an importable pair test for my changelog assistant. A merged fix may still be unreleased. Keep the ticket number fixed. Save the case as changelog.json.

Review the expected answers, then **Import JSON**. **Export case** saves a reusable fixture without your replies. The page works offline. Use non-sensitive data when sending prompts to an external agent.

The check compares JSON objects by key and value, including types and array order. Use unique keys and strings for IDs. A two-case pass says nothing about action history, automatic skill activation or general quality. See [the guide](references/creators.md) for broader evaluations.

## Pick a creator

| I want to… | Start with |
|---|---|
| Scaffold an empty folder | [Vercel skills](https://github.com/vercel-labs/skills) |
| Package a recurring Codex workflow | [OpenAI Skill Creator](https://github.com/openai/skills/blob/main/skills/.system/skill-creator/SKILL.md) |
| Compare two versions or fix a trigger | [Anthropic Skill Creator](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md) |
| Turn a recurring failure into a test | [Superpowers writing-skills](https://github.com/obra/superpowers/blob/main/skills/writing-skills/SKILL.md) |
| Get a brief I can use with any of them | [Try the worked example](references/creators.md#copy-this-into-your-preferred-creator) |

If you only need the task once, try a direct prompt first. For repeat work,
ask Skill Factory to draft or upgrade a local skill and include a test pair.

## Optional installation

Get the [clean skill package](https://github.com/zhelunSun/skill-factory/releases/download/v2.6.0/skill-factory.zip) and extract it. For OpenClaw, run these commands from the directory containing the extracted `skill-factory` folder, outside your target workspace:

```sh
openclaw skills install ./skill-factory --as skill-factory
openclaw skills list
```

Check that the host lists the skill. See the [CLI reference](https://docs.openclaw.ai/cli/skills).
For WorkBuddy, place the reviewed package in its configured skills directory
under `skill-factory/`. [Package contents and registry mapping](CLAWHUB.md).

[Releases](https://github.com/zhelunSun/skill-factory/releases) and [ClawHub](https://clawhub.ai/zhelunsun/skills/skillfactory) can differ. Use the GitHub assets for this version. Creators are linked, not bundled.

[Changes](CHANGELOG.md) · [MIT](LICENSE) · Maintainers can run `node --test tests/pair.test.cjs` in the source checkout (Node 18+).
