# Agent Instructions

This repository packages a reusable Agent Skill and plugin manifests.

- Keep `skills/avoid-overkill/SKILL.md` compatible with the Agent Skills standard.
- Keep Codex distribution metadata in `.codex-plugin/plugin.json` and `.agents/plugins/marketplace.json`.
- Keep Claude Code distribution metadata in `.claude-plugin/plugin.json` and `.claude-plugin/marketplace.json`.
- Keep every failure-mode example in `skills/avoid-overkill/cases/` short and routing-only; never bulk-read them.
- Preserve the bilingual README in `skills/avoid-overkill/README.md`.
