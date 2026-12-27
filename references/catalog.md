# Find a skill by task

[Home](../README.md) · [中文](catalog_zh.md) · [Build your own](creators.md)

Sixteen skills from five projects. Each name links directly to the author's instructions. The trial prompts are original examples you can adapt.

**First time?** Pick one task. Read the instructions, look for required tools and check any bundled scripts. Follow the upstream installation steps for your agent. Use a non-sensitive sample and tell it what to preserve.

## Writing & documents

### [Doc Co-Authoring](https://github.com/anthropics/skills/blob/main/skills/doc-coauthoring/SKILL.md)

**I have notes, but no draft.** Expect several rounds of questions.

> Build a proposal with me. Ask what my reader needs to decide first.

### [Plain Writing](https://github.com/docwriter-org/plain-writing-skill/blob/main/skills/plain-writing/SKILL.md)

**I have a draft that sounds stiff.** Verify facts separately.

> Rewrite this release note for a first-time user. Preserve every limitation.

### [DOCX](https://github.com/anthropics/skills/blob/main/skills/docx/SKILL.md)

**I have an existing Word report.** Use a copy and check the rendered layout.

> Replace the executive summary and preserve its heading style.

### [PPTX](https://github.com/anthropics/skills/blob/main/skills/pptx/SKILL.md)

**I need an editable slide deck.** Supply the template and review the rendered slides.

> Turn this project update into three slides using my template.

## Data & research

### [PDF](https://github.com/anthropics/skills/blob/main/skills/pdf/SKILL.md)

**Tables are trapped in a report.** Scanned pages may need OCR.

> Extract table 2, preserve units and include page numbers.

### [XLSX](https://github.com/anthropics/skills/blob/main/skills/xlsx/SKILL.md)

**A spreadsheet needs cleanup.** Specify how to resolve conflicting rows. Recalculation may require LibreOffice.

> Deduplicate this export by order ID. Keep the original tab and show the row counts.

### [Hugging Face Papers](https://github.com/huggingface/skills/blob/main/skills/huggingface-papers/SKILL.md)

**I need the model behind a paper.** Coverage depends on Hub records.

> Find the model and dataset linked to this Hugging Face paper. List missing links.

### [Hugging Face Datasets](https://github.com/huggingface/skills/blob/main/skills/huggingface-datasets/SKILL.md)

**I want to inspect a dataset before downloading it.** Requires a dataset accessible to the Dataset Viewer API.

> Show the validation split and sample five rows. Which fields can be missing?

## Design & web

### [Frontend Design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md)

**I need a new interface.** Give the agent an audience and constraints.

> Design a compact search panel for field staff using phones in sunlight.

### [Web Design Guidelines](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md)

**I need a second opinion on an existing UI.** Include the upstream companion files. Confirm issues in a browser.

> Review this form for keyboard navigation and actionable error messages.

### [React Best Practices](https://github.com/vercel-labs/agent-skills/blob/main/skills/react-best-practices/SKILL.md)

**My React page feels slow.** Measure the performance impact with the app running.

> Find sequential requests in this Next.js route and propose a measurement.

### [Webapp Testing](https://github.com/anthropics/skills/blob/main/skills/webapp-testing/SKILL.md)

**A click produces the wrong result.** Requires Python Playwright and a runnable app.

> Open my local demo, reproduce the broken filter and capture the console output.

## Software engineering

### [Brainstorming](https://github.com/obra/superpowers/blob/main/skills/brainstorming/SKILL.md)

**I need to settle a design choice.** Plan for a design conversation before coding.

> Help me choose between a local file and a database for this small tool.

### [Systematic Debugging](https://github.com/obra/superpowers/blob/main/skills/systematic-debugging/SKILL.md)

**A test fails intermittently.** Provide a log or reproducible steps.

> Use this failure log to narrow down the cause before proposing a patch.

### [Test-Driven Development](https://github.com/obra/superpowers/blob/main/skills/test-driven-development/SKILL.md)

**I know the bug and want a lasting fix.** Needs a working test command.

> Add a test showing that duplicate order IDs inflate revenue. Run it before the fix.

### [Receiving Code Review](https://github.com/obra/superpowers/blob/main/skills/receiving-code-review/SKILL.md)

**I received conflicting review comments.** Provide the review and relevant code.

> Check each suggestion against this repository and show which ones conflict.

## Upstream projects

[Anthropic](https://github.com/anthropics/skills) · [DocWriter](https://github.com/docwriter-org/plain-writing-skill) · [Hugging Face](https://github.com/huggingface/skills) · [Vercel](https://github.com/vercel-labs/agent-skills) · [Superpowers](https://github.com/obra/superpowers)

Source files checked on 2026-12-27. Inclusion reflects the documented workflow. We did not install or benchmark the whole list. Licenses, tools and supported environments vary. Check the terms for document skills in particular.
