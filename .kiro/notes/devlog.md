# Kiro Development Process Notes

This note provides in-project process context for reviewers. It is factual and does not claim Git-history chronology beyond the repository baseline.

## Baseline

- Current workspace baseline commit: `88e88e0 Initial Dead Internet Museum project`.
- The baseline includes code, exhibits, docs, and `.kiro/` artifacts in one snapshot.

## Spec-Driven Artifacts Present

- **Requirements**: `.kiro/specs/dead-internet-museum/requirements.md` - numbered requirements and acceptance criteria.
- **Design**: `.kiro/specs/dead-internet-museum/design.md` - architecture, data model, validation, and Kiro automation mapping.
- **Tasks**: `.kiro/specs/dead-internet-museum/tasks.md` - requirement-traced task plan with status, files, and verification.
- **Implementation plan**: `.kiro/specs/dead-internet-museum/implementation.md` - phased implementation/verification checklist.
- **Steering**: `.kiro/steering/development-guidelines.md`, `.kiro/steering/kiro-development-process.md`.
- **Hooks**: `.kiro/hooks/typecheck-on-save.json`, `.kiro/hooks/manifest-check-on-save.json`, `.kiro/hooks/exhibit-review-on-save.json`.
- **Custom agent configuration**: `.kiro/agents/exhibit-curator.md` - defines the exhibit-curation workflow (research, build, wire, verify).
- **Prompt templates**: `.kiro/prompts/prompt-templates.md`.

## How to Audit the Trail

1. Start at `docs/traceability.md` for requirement -> task -> file -> verification mapping.
2. Use `.kiro/specs/dead-internet-museum/tasks.md` for detailed task status and requirement traces.
3. Use `docs/verification.md` for dated command results and pending manual smoke-test evidence.
4. Use `.kiro/hooks/*` and `.kiro/agents/exhibit-curator.md` as configured process automation/agent artifacts.

## Batch / Script Evidence

- The repository includes batch/helper scripts in `scripts/` (e.g., `create-remaining-exhibits.ps1`, `generate-exhibits-batch.ps1`, `download_images.py`, `copy_images.ps1`, `validate-exhibits.mjs`). These indicate some exhibits/assets were generated or managed through scripted/repeated workflows.
- Prompt templates in `.kiro/prompts/` and the custom agent in `.kiro/agents/exhibit-curator.md` are workflow artifacts for exhibit creation and review.
- Manual browser smoke tests are tracked in `docs/verification.md`.

