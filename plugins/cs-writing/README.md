# `cs-writing` Plugin (CS Writing & De-AI Guard)

Standalone plugin for Google Antigravity and Claude Code bundling always-on writing rules, a `< 15 ms` Node.js `PreToolUse` prose and paper-framing guard, and 4 CS academic writing, slide, and figure skills from [`RichardJie/cs-research-skill`](https://github.com/RichardJie/cs-research-skill).

中文简介：面向 Google Antigravity 与 Claude Code 的独立科研写作与去 AI 味插件，内置常驻写作规范、`PreToolUse` 实时硬拦截钩子（毫秒级纯 Node 标准库实现），以及 `plain`、`humanize`（含 `chinese`、`english`、`paper-boundaries`）、`cs-report-ppt`、`figure` 四项技能。

## Directory Layout / 目录结构

```text
cs-writing/
├── plugin.json                   # Antigravity native plugin manifest
├── hooks.json                    # Antigravity PreToolUse hook config
├── .claude-plugin/plugin.json    # Claude Code plugin manifest
├── hooks/hooks.json              # Claude Code PreToolUse hook config
├── assets/logo.svg               # 128x128 editorial nib & manuscript icon
├── rules/AGENTS.md               # Always-on De-AI, paper-boundaries & figure rules
├── scripts/enforce-writing.cjs   # Dual-harness Node.js PreToolUse gate (< 15 ms)
└── skills/
    ├── plain/                    # Domain-native numerical concept walkthroughs
    ├── humanize/                 # :chinese, :english & :paper-boundaries tracks
    ├── cs-report-ppt/            # 14-slide figure-dominant academic PPT workflow
    └── figure/                   # Scientific figure & diagram routing directory
```

## Installation / 安装方式

### 1. Google Antigravity

Copy `cs-writing` into `~/.gemini/config/plugins/cs-writing`, or register the repository `plugins/` folder in `~/.gemini/config/plugins.json` for zero-copy loading:

```bash
git clone -c core.longpaths=true https://github.com/RichardJie/cs-research-skill.git
mkdir -p ~/.gemini/config/plugins
cp -R cs-research-skill/plugins/cs-writing ~/.gemini/config/plugins/cs-writing
```

Zero-copy configuration in `~/.gemini/config/plugins.json`:

```json
{
  "entries": [
    { "path": "/absolute/path/to/cs-research-skill/plugins" }
  ]
}
```

Once discovered, toggle `cs-writing` live on the Antigravity `Customizations` page without restarting.

### 2. Claude Code

Add the repository marketplace and install `cs-writing`:

```text
/plugin marketplace add RichardJie/cs-research-skill
/plugin install cs-writing
```

## `PreToolUse` Guard Scope / 实时拦截范围

[scripts/enforce-writing.cjs](scripts/enforce-writing.cjs) inspects outgoing prose mutations in both Antigravity (`write_file`, `edit_file`, `run_command`, `call_mcp_tool`) and Claude Code (`Write`, `Edit`, `MultiEdit`, `Bash`):

| Target Surface | Scanned Content | Skipped / Whitelisted Content |
|:---|:---|:---|
| Prose files (`.md`, `.mdx`, `.txt`, `.tex`, `.rst`) | Full content on `write_file`; newly added or edited lines not present in `Target` on `edit_file` | Source code (`.py`, `.ts`, `.js`, `.json`, `.yaml`, `.css`), fenced code blocks, inline `` `code` ``, YAML frontmatter, URLs, paths, and LaTeX math (`$...$`, `$$...$$`, `\begin{align}`) |
| Feishu / Lark Python scripts (`*feishu*.py`, `*lark*.py`, `*wiki*.py`, `*docx*.py`) | Embedded Markdown/XML string literals and `<callout emoji=...>` wrappers | Non-Feishu `.py` scripts and unchanged lines on partial edits |
| Shell commands (`run_command` / `Bash`) | Inline `--title`, `--markdown`, `--content` flags on `lark-cli docs/wiki` writes, plus `git commit -m` messages | Build, test, training, inspection, and read-only Git commands |
| MCP document tools (`call_mcp_tool`) | String fields when tool name matches `create/update/write/append/edit` + `doc/page/note` | Read/query MCP calls and non-document tools |

Hard-deny rules enforced by [scripts/enforce-writing.cjs](scripts/enforce-writing.cjs) and [rules/AGENTS.md](rules/AGENTS.md):

1. Tier-1 Chinese and English AI buzzwords (`赋能`、`抓手`、`闭环`、`底层逻辑`、`全方位`、`至关重要`、`显著提升`、`综上所述`、`值得一提的是`、`未来可期`、`delve`、`tapestry`、`testament`、`underscores`、`pivotal`、`seamless`), with context whitelists for domain engineering compounds (`闭环控制`、`协方差矩阵`、`注意力矩阵`、`第三范式`、`串口透传`、`异常兜底`).
2. Negation-pivot false contrasts (`不是…而是…`、`并非…而是…`、`不仅…更…`、`与其说…不如说…`、`不在于…而在于…`、`not just X, but Y`、`not about X, it's about Y`).
3. Prose double em-dashes (`——`), clustered English em-dashes (`>= 2` `—`), decorative emojis (`🚀`, `✨`, `✅`), and Feishu `<callout emoji=...>` summary cards.
4. `paper-boundaries` self-undermining concessions on `.tex` files and paper-draft `.md` files (`遗憾的是`、`存在严重不足`、`仍明显落后`、`效果十分有限`、`Unfortunately, our`、`suffers from severe limitations`、`fails to outperform`).
5. User-intent override and meta-file exemptions: passes automatically when `lastUserInput` explicitly requests emojis or AI-pattern testing, and exempts skill specifications (`SKILL.md`, `AGENTS.md`, `chinese.md`, `english.md`, `paper-boundaries.md`, `SOURCES_CATALOG.md`, `upstream-skills/`, `curated-guides/`, and test scripts).

## Bundled Skills / 内置技能入口

| Skill | Entrypoint | Scope |
|:---|:---|:---|
| `plain` | [skills/plain/SKILL.md](skills/plain/SKILL.md) | Diagnose the exact stuck concept and walk one small domain-native numerical example step by step |
| `humanize` | [skills/humanize/SKILL.md](skills/humanize/SKILL.md) | Chinese ([chinese.md](skills/humanize/chinese.md)), English ([english.md](skills/humanize/english.md)), and press-conference framing ([paper-boundaries.md](skills/humanize/paper-boundaries.md)) |
| `cs-report-ppt` | [skills/cs-report-ppt/SKILL.md](skills/cs-report-ppt/SKILL.md) | 14-slide 16:9 conference presentation builder with OMML math, cropping helpers, and visual QA |
| `figure` | [skills/figure/SKILL.md](skills/figure/SKILL.md) | Routing index to `nature-figure-skill`, 124 open-source plotting/diagram skills, and journal figure guides |
