---
name: skill-factory
description: Find an agent skill by task, explain skills, pick a creator, build or update a skill, or test it with a pair of prompts. 找技能、选工具、创建与测试。
metadata:
  version: "2.7.0"
---

# Skill Factory

Start with the user's task and the intended host. Reuse any decisions already made.
If they only need the underlying task performed once, do that directly.

## Find a skill · 按任务找现成技能

When someone wants an existing skill or asks which tool fits, start with the
[task catalog](references/catalog.md) or [中文目录](references/catalog_zh.md).
Ask what they have and what they want to produce if that affects the choice.
For example, drafting a proposal from notes differs from editing a Word file.

Recommend one match, link to the original instructions, explain a limitation
and offer a trial prompt using a harmless example. If their task spans two
steps, say where to switch tools. If no entry fits, say so. Offer a direct
prompt for one-off tasks or a custom skill for recurring work. Don't install
anything just because someone asked for a recommendation.

For newcomers, explain a skill through their own repeated task. Show which
decision the instructions preserve, when the agent should load them and
whether the task requires separate tools or access. Avoid test formats
unless the user asks for evaluation.

## Pick a creator · 选工具

For a recommendation, consult [the creator guide](references/creators.md).
Choose one route based on the input and the user's bottleneck. Explain why in one
sentence and give a ready-to-paste brief. Stop there for recommendation-only
requests. A link is a reference, never consent to fetch code or install a tool.

Example: “Which creator can help me test a skill that triggers on the wrong prompts?”

## Make a pair test · 生成可导入的评测

Use this when a user wants a small, repeatable check of structured replies.
Find one decision their skill gets wrong. Start with a realistic request.
Change just one fact in a second request. Specify what should change and
what should stay the same. Use the same compact JSON output instructions in
both prompts. Derive expected answers from the user's rule or an independent
source and flag uncertain assumptions for review. Keep answer keys out of
the prompts. Prefer synthetic examples if the source contains private data.

Return a single JSON object following this [import example](references/example.json).
Use a short name, two different prompts and an expected JSON object for each:

```json
{
  "name": "Request approval",
  "a": {"prompt": "Return only JSON with a boolean approved. Status: pending.", "expected": {"approved": false}},
  "b": {"prompt": "Return only JSON with a boolean approved. Status: approved.", "expected": {"approved": true}}
}
```

When a file is requested, write just the JSON to the requested location.
The user can import it into [Pair test](pair-test.html), send each prompt
in a separate clean chat with the target skill, and paste the replies back.
No model runs inside this page. For a baseline, repeat both prompts in fresh
chats without the skill. Keep the model, tools and settings fixed.
For open-ended work, use a human rubric instead of forcing an exact match.
Passing two examples does not establish a general improvement.

## New skill · 新 skill

Example: “New skill: turn meeting notes into a private action list.”

1. **Capture.** Establish who will use it, which example or source to follow,
   and where it should live. Ask only for missing information that changes the
   result. Default to a local draft. Use the brief below for handoffs or complex
   requests. Keep it in the conversation for small tasks.
2. **Collect.** Prefer the user's actual example. For external facts, check
   primary material and record relevant versions and limitations. Keep private
   inputs, credentials and scratch notes outside the distributable folder.
3. **Distill.** Write `<skill-name>/SKILL.md` with a matching lowercase
   hyphenated name and a description that tells the host when to load it.
   Include the steps the agent would otherwise miss. Put longer material in
   `references/` and repeatable computations in `scripts/` when useful.
   Recheck important conditions and numbers against the original source.
4. **Try it.** Run a representative example where possible. Try a similar
   request that should produce a different action. Check the resulting files
   or decision against the example or source. Mark unrun tests as proposed.
5. **Package.** Deliver the requested local files and a short usage example.
   Add bilingual READMEs, version history and licensing information for a
   distribution project when appropriate. Follow the release boundaries below.

### Portable brief

- Task and host:
- Example or authoritative source:
- Expected output:
- Similar request that should behave differently:
- Destination and permissions:

## Upgrade skill · 升级 skill

Example: “Upgrade our meeting skill to preserve dates, locally only.”

Read the existing skill, relevant references, documented examples, version
history and user edits. Compare the requested behavior to the current one.
Propose the smallest useful change, its compatibility impact and a check.
Respect an existing approval or review step. If the user requested a plan,
stop before editing. For an authorized fix, preserve unrelated work.

For a versioned project, follow its existing version policy. Typical changes
are PATCH for corrections, MINOR for compatible additions and MAJOR for
breaking behavior. Keep pending work under Unreleased until it ships.
Check an old case and the new case. Report changed files, what was verified,
and what still requires a host or credentials.

## Release boundaries

A local draft or upgrade ends locally. Treat installation, committing, tagging,
pushing and registry publication as separate actions. Perform only actions
covered by the request. Keep existing registry identifiers even if the local
folder differs. Never copy an entire working tree to a distribution target.
Inspect a clean package containing only intended files. Push only the requested
ref. Verify the destination and published version before reporting success.

For this project's ClawHub mapping see [CLAWHUB.md](CLAWHUB.md). Other projects
must use their own metadata. If the destination is uncertain, retain the local
package and ask before publishing.
