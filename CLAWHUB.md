# Skill Factory on ClawHub

| Identifier | Value |
|---|---|
| Local folder and skill name | `skill-factory` |
| Existing registry slug | `skillfactory` |
| Public listing | [@zhelunsun/skillfactory](https://clawhub.ai/zhelunsun/skills/skillfactory) |

The working version lives in [SKILL.md](SKILL.md) under `metadata.version`.
For released versions check [GitHub tags](https://github.com/zhelunSun/skill-factory/tags)
and the [registry record](https://clawhub.ai/api/v1/skills/skillfactory) separately.

## GitHub package

The GitHub release contains a standalone `pair-test.html` and a ZIP with a
single `skill-factory/` directory. Include only these files:

- `SKILL.md`, `pair-test.html`
- `references/catalog.md`, `references/catalog_zh.md`, `docs/factory-a7.png`
- `references/creators.md`, `references/example.json`
- `README.md`, `README_zh.md`, `docs/pair-test.png`
- `CLAWHUB.md`, `CHANGELOG.md`, `LICENSE`

Run the Node tests from the source repository before packaging. Check the
archive contents against the list, then verify the assets after upload.

## ClawHub is a separate release

This GitHub project uses [MIT](LICENSE). [ClawHub requires MIT-0](https://docs.openclaw.ai/clawhub/skill-format#license).
The GitHub ZIP is for GitHub distribution only. A ClawHub update needs
separate authorization from the rights holder and consistent licensing
throughout the package.

For an authorized registry release, preserve the existing owner and slug,
verify the supported file types and links, and run a [CLI dry run](https://docs.openclaw.ai/clawhub/cli)
with the intended version. Keep drafts and host state out of the package.
Verify the live version and download contents before announcing the update.
