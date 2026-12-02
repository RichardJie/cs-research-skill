# cs-experiment (`CS Experiment Guard`)

Standalone plugin for Google Antigravity and Claude Code that pairs always-on CS/ML experiment rules ([rules/AGENTS.md](rules/AGENTS.md)), a zero-dependency `< 15ms` `PreToolUse` gate ([scripts/enforce-experiment.cjs](scripts/enforce-experiment.cjs)), and the [`experiment`](skills/experiment/SKILL.md) skill ([experiment-boundaries.md](skills/experiment/experiment-boundaries.md)).

计算机科学与机器学习反防御性实验插件，同时兼容 Google Antigravity 与 Claude Code：内置常驻规则（[rules/AGENTS.md](rules/AGENTS.md)）、毫秒级 `PreToolUse` 硬拦截钩子（[scripts/enforce-experiment.cjs](scripts/enforce-experiment.cjs)）及独立无断链 [`experiment`](skills/experiment/SKILL.md) 技能包。

## Directory Layout / 目录结构

```text
cs-experiment/
├── plugin.json                        # Antigravity plugin manifest
├── hooks.json                         # Antigravity PreToolUse hook (run_command|write_file|edit_file)
├── .claude-plugin/plugin.json         # Claude Code plugin manifest
├── hooks/hooks.json                   # Claude Code PreToolUse hook (Bash|Write|Edit|MultiEdit)
├── assets/logo.svg                    # 128x128 high-contrast geometric terminal-flask icon
├── rules/AGENTS.md                    # Always-on experiment boundary & anti-overdefense rules
├── scripts/enforce-experiment.cjs     # Dual-harness Node stdlib PreToolUse enforcement script
└── skills/experiment/                 # Standalone experiment skill (0 broken links)
    ├── SKILL.md
    ├── experiment-boundaries.md
    └── agents/openai.yaml
```

## PreToolUse Enforcement Matrix / 钩子拦截规则

| Gate Category | Blocked Unprompted Actions | Allowed Actions & User Overrides |
|:---|:---|:---|
| `k`-Fold Cross-Validation | Writing/editing `KFold(...)`, `StratifiedKFold(...)`, `GroupKFold(...)`, `cross_val_score(...)` in `.py`/`.sh`/`.bash`/`.ps1` or passing `--k-fold 5` / `--n-splits 5` on CLI | Single `train/val/test` holdout; unlocked automatically when user prompt contains `k-fold`, `5-fold`, `交叉验证`, `k折`, `GroupKFold`, `StratifiedKFold`, or `LOOCV` |
| Premature Multi-Seed Sweeps | `seeds = [42, 43, 44]`, `for seed in [1, 2, 3]`, `for seed in range(3)`, shell `for $seed in ...`, `--seeds 3`, Hydra `seed=0,1,2`, or 2+ distinct `--seed <N>` in one command | Single seed (`--seed 42`, `seeds = [42]`, `--seeds 1`); unlocked when user prompt requests `multi-seed`, `多种子`, `3个seed`, `seeds=3`, `mean ± std`, `误差棒`, `置信区间`, or `p-value` |
| Workspace Virtualenvs | `python -m venv`, `uv venv`, `virtualenv .env`, `conda create -p ./env` inside project directories | Activating or running existing centralized Conda environments (`conda activate <env>`, named `conda create -n <name>`) |
| Safe Exemptions | None on newly introduced violations | `.md`/`.json`/`.cjs` docs, `#` comments and Python docstrings, `tests/` and `upstream-skills/`, and pre-existing lines already present in `edit_file` `Target` / `Edit` `old_string` |

## Installation / 安装方式

### 1. Google Antigravity

Copy the plugin directory into `~/.gemini/config/plugins/cs-experiment`, or mount the repository `plugins/` folder directly via `~/.gemini/config/plugins.json`:

```bash
git clone -c core.longpaths=true https://github.com/RichardJie/cs-research-skill.git

# Option A: Copy standalone plugin
mkdir -p ~/.gemini/config/plugins
cp -R cs-research-skill/plugins/cs-experiment ~/.gemini/config/plugins/cs-experiment
```

Zero-copy `plugins.json` registration (`~/.gemini/config/plugins.json`):

```json
{
  "entries": [
    { "path": "/absolute/path/to/cs-research-skill/plugins" }
  ]
}
```

Once discovered, toggle `CS Experiment Guard` on or off at any time in Antigravity `Customizations`.

### 2. Claude Code

Add the repository marketplace and install `cs-experiment`:

```text
/plugin marketplace add RichardJie/cs-research-skill
/plugin install cs-experiment
```
