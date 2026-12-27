---
name: skill-factory
description: Pick a skill creator, build or upgrade an agent skill, or make a pair of JSON test cases for one. 选工具、新建或升级技能、制作配对测试。
metadata:
  version: "2.6.0"
---

# Skill Factory

Start with the user's task and the intended host. Reuse any decisions already made.
If they only need the underlying task performed once, do that directly.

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
