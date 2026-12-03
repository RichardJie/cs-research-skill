# cs-research-skill

Cross-harness Agent Skill and Plugin suite for Computer Science research, organized into three top-level skill modules and two standalone enforcement plugins:
1. [`experiment/`](experiment/SKILL.md): anti-defensive ML/CS experimentation (`experiment-boundaries`: single holdout split by default, no unsolicited `k`-fold cross-validation, pilot-first single-seed runs before multi-seed confirmation, and zero reviewer-anxiety scope creep) paired with verbatim open-source research experiment skills and primary-source guides.
2. [`plain/`](plain/SKILL.md): domain-native concept walkthroughs that locate the exact broken link in understanding, translate unavoidable terms into plain language, and step through one small numerical example without cross-domain analogies or skipped arithmetic.
3. [`writing-skill/`](writing-skill/SKILL.md): prose de-AI rewriting and press-conference paper framing (`humanize` with `:chinese`, `:english`, and `:paper-boundaries`), conference slide generation (`cs-report-ppt`), and scientific figure production (`figure`).
4. [`plugins/`](.claude-plugin/marketplace.json): two independently toggleable plugins ([`plugins/cs-experiment/`](plugins/cs-experiment/README.md) and [`plugins/cs-writing/`](plugins/cs-writing/README.md)) bundling always-on `rules/AGENTS.md` policies, `< 15 ms` Node.js `PreToolUse` enforcement hooks, and self-contained skill copies for Google Antigravity and Claude Code.

```text
cs-research-skill/
├── README.md
├── .claude-plugin/
│   └── marketplace.json                                    # Claude Code marketplace catalog (./plugins/cs-experiment, ./plugins/cs-writing)
├── plugins/                                                # Standalone plugins with always-on rules & PreToolUse hooks (no root SKILL.md)
│   ├── cs-experiment/                                      # Plugin 1: CS Experiment Guard (Antigravity + Claude Code)
│   │   ├── plugin.json                                     # Antigravity plugin manifest
│   │   ├── hooks.json                                      # Antigravity PreToolUse hook (run_command|write_file|edit_file)
│   │   ├── .claude-plugin/plugin.json                      # Claude Code plugin manifest
│   │   ├── hooks/hooks.json                                # Claude Code PreToolUse hook (Bash|Write|Edit|MultiEdit)
│   │   ├── assets/logo.svg
│   │   ├── rules/AGENTS.md                                 # Always-on anti-pedantic experiment rules
│   │   ├── scripts/enforce-experiment.cjs                  # < 15 ms Node.js PreToolUse gate
│   │   ├── skills/experiment/                              # Self-contained experiment skill bundle
│   │   └── README.md
│   └── cs-writing/                                         # Plugin 2: CS Writing & De-AI Guard (Antigravity + Claude Code)
│       ├── plugin.json                                     # Antigravity plugin manifest
│       ├── hooks.json                                      # Antigravity PreToolUse hook (write_file|edit_file|run_command|call_mcp_tool)
│       ├── .claude-plugin/plugin.json                      # Claude Code plugin manifest
│       ├── hooks/hooks.json                                # Claude Code PreToolUse hook (Write|Edit|MultiEdit|Bash)
│       ├── assets/logo.svg
│       ├── rules/AGENTS.md                                 # Always-on de-AI, paper-boundaries & figure rules
│       ├── scripts/enforce-writing.cjs                     # < 15 ms Node.js PreToolUse prose & framing gate
│       ├── skills/{plain,humanize,cs-report-ppt,figure}/   # Self-contained compact writing, slide & figure skills
│       └── README.md
├── experiment/                                             # Module 1: Anti-defensive CS/ML experimentation + upstream library
│   ├── SKILL.md                                            # Top-level router (:boundaries / :anti-overdefense / :pilot / :evidence-ladder)
│   ├── experiment-boundaries.md                            # 实验边界原则 (anti-pedantic split, seed, ablation & scope rules)
│   ├── upstream-skills/                                    # 19 verbatim permissive open-source ML research & anti-overdefense skills
│   │   ├── 01-anti-overdefense-and-overkill/               # 5 repos: HERO-Anti-OverDefense, avoid-overkill, stop-that-shit, lean-mode-skill, ponytail
│   │   ├── 02-staged-evidence-and-pilot-first/             # 7 repos: build-research-evidence, ARIS, DeepScientist, AutoSci, tashan, claude-system, EvoMap
│   │   ├── 03-zero-ceremony-loops-and-splits/              # 4 repos: uditgoenka/autoresearch, codex-autoresearch, AI-Research-SKILLs, skore-skills
│   │   └── 04-claim-driven-experiment-framing/             # 3 repos: anti-defensive-writing-Skill, ieee-experiment, Kiterlin-anti-defensive-writing
│   ├── curated-guides/                                     # Source-attributed provenance catalog & scholar/practitioner anthologies
│   │   ├── SOURCES_CATALOG.md                              # Master provenance catalog (GitHub URLs, 40-char Commit SHAs, Licenses, DOIs)
│   │   ├── anti-overdefense-and-rigor-boundaries.md        # Verbatim community/repo rules on over-defense, seeds & split protocols
│   │   └── karpathy-and-scholar-experiment-guides.md       # Karpathy recipe, Lipton & Steinhardt, Bouthillier et al., Pineau et al.
│   └── agents/openai.yaml
├── plain/                                                  # Module 2: Domain-native numerical concept explanation
│   ├── SKILL.md                                            # Worked numerical walkthrough rules, split list & 9 anti-patterns
│   └── agents/openai.yaml
└── writing-skill/                                          # Module 3: CS academic writing, slides & scientific figures
    ├── SKILL.md                                            # Top-level router (:humanize / :chinese / :english / :paper-boundaries / :ppt / :figure)
    ├── agents/openai.yaml
    ├── humanize/                                           # Prose de-AI rewriting + paper-boundaries + open-source de-AI library
    │   ├── SKILL.md                                        # Hub router (:chinese / :english / :paper-boundaries) + taxonomic index
    │   ├── chinese.md                                      # :chinese track — 7-step surgery + Chinese AI patterns
    │   ├── english.md                                      # :english track — pattern catalog + direct-statement & em-dash rules
    │   ├── paper-boundaries.md                             # :paper-boundaries — 发布会原则 (Press-Conference Principle)
    │   ├── upstream-skills/                                # 74 deduplicated verbatim open-source de-AI & writing GitHub skills/datasets
    │   ├── curated-guides/                                 # SOURCES_CATALOG.md + 6 primary-source stylometry & community guides
    │   └── agents/openai.yaml
    ├── cs-report-ppt/                                      # Conference presentation PPT generator + open-source slide library
    │   ├── SKILL.md                                        # 14-slide figure-dominant spine, vision-in-the-loop QA & taxonomic index
    │   ├── references/                                     # Spine template, typography rules, OMML syntax, diagrams & annotations
    │   ├── scripts/                                        # build_deck.js, crop_figures.py, latex_to_omml.py, verify_deck.py
    │   ├── resources/                                      # Academic theme configuration & sample figure-backed templates
    │   ├── upstream-skills/                                # 63 verbatim open-source academic presentation & slide skills
    │   ├── curated-guides/                                 # SOURCES_CATALOG.md + 4 scenario/discipline/language/palette guides
    │   └── agents/openai.yaml
    └── figure/                                             # Scientific figure & diagram curation directory + nature-figure-skill
        ├── SKILL.md                                        # Classification & routing index across all figure skills & guides
        ├── nature-figure-skill/                            # jing1312/nature-figure-skill — Python/R journal workflow + FigureForge studio
        ├── upstream-skills/                                # 124 deduplicated verbatim open-source plotting, diagram & dataviz repos
        ├── curated-guides/                                 # SOURCES_CATALOG.md + journal/scholar + community figure guides
        └── agents/openai.yaml
```

---

## Top-Level Modules, Plugins & Sub-Skills Overview

| Module / Sub-Skill | Entrypoint | Role | Typical Use |
|:---|:---|:---|:---|
| **`experiment`** | [experiment/SKILL.md](experiment/SKILL.md) | Restrain pedantic AI experimentation and route verified ML experiment workflows | Enforce [experiment-boundaries.md](experiment/experiment-boundaries.md) (single holdout split, single-seed pilot first, alive-uncertainty gate, stop on target artifact) and route `:anti-overdefense`, `:pilot`, `:evidence-ladder` |
| **`plain`** | [plain/SKILL.md](plain/SKILL.md) | Explain difficult concepts clearly | Diagnose where understanding breaks, then walk one small domain-native numerical example step by step |
| **`writing-skill`** | [writing-skill/SKILL.md](writing-skill/SKILL.md) | Unified router across all three academic writing, slide, and figure sub-skills | Route `:humanize`, `:chinese`, `:english`, `:paper-boundaries`, `:cs-report-ppt` (`:ppt`), and `:figure` |
| **`writing-skill/humanize`** | [writing-skill/humanize/SKILL.md](writing-skill/humanize/SKILL.md) | Remove AI tone from prose, apply `paper-boundaries` framing, and index 74 open-source de-AI skills | `:chinese` ([chinese.md](writing-skill/humanize/chinese.md)) for Chinese de-AI; `:english` ([english.md](writing-skill/humanize/english.md)) for English de-slopping; `:paper-boundaries` ([paper-boundaries.md](writing-skill/humanize/paper-boundaries.md)) for press-conference framing |
| **`writing-skill/cs-report-ppt`** | [writing-skill/cs-report-ppt/SKILL.md](writing-skill/cs-report-ppt/SKILL.md) | Conference paper presentation deck generator and 63-repo slide library | Transform paper PDFs into 14-slide figure-dominant 16:9 widescreen PPT decks with native OMML math and vision-in-the-loop QA |
| **`writing-skill/figure`** | [writing-skill/figure/SKILL.md](writing-skill/figure/SKILL.md) | Scientific figure, architecture diagram, and dataviz directory | Index [`jing1312/nature-figure-skill`](writing-skill/figure/nature-figure-skill/README.md) ([`nature-figure`](writing-skill/figure/nature-figure-skill/skills/nature-figure/SKILL.md) `Python`/`R` workflow + FigureForge 83-panel SVG studio) and 124 upstream plotting/diagram skills |

### Standalone Plugins (`plugins/`)

| Plugin | Docs & Manifests | Always-On Rules & `PreToolUse` Hook | Bundled Skills |
|:---|:---|:---|:---|
| **`cs-experiment`** (`CS Experiment Guard`) | [README.md](plugins/cs-experiment/README.md) · [plugin.json](plugins/cs-experiment/plugin.json) · [hooks.json](plugins/cs-experiment/hooks.json) | [rules/AGENTS.md](plugins/cs-experiment/rules/AGENTS.md) + [enforce-experiment.cjs](plugins/cs-experiment/scripts/enforce-experiment.cjs): blocks unprompted `k`-fold CV, multi-seed sweeps, and workspace virtualenvs with user-prompt overrides | [experiment](plugins/cs-experiment/skills/experiment/SKILL.md) |
| **`cs-writing`** (`CS Writing & De-AI Guard`) | [README.md](plugins/cs-writing/README.md) · [plugin.json](plugins/cs-writing/plugin.json) · [hooks.json](plugins/cs-writing/hooks.json) | [rules/AGENTS.md](plugins/cs-writing/rules/AGENTS.md) + [enforce-writing.cjs](plugins/cs-writing/scripts/enforce-writing.cjs): blocks Tier-1 Chinese/English AI buzzwords, negation-pivot false contrasts, prose double em-dashes, decorative emojis, Feishu `<callout emoji=...>`, and `.tex`/draft self-undermining phrases | [plain](plugins/cs-writing/skills/plain/SKILL.md) · [humanize](plugins/cs-writing/skills/humanize/SKILL.md) · [cs-report-ppt](plugins/cs-writing/skills/cs-report-ppt/SKILL.md) · [figure](plugins/cs-writing/skills/figure/SKILL.md) |

---

## Module 1: `experiment/` Tracks & Open-Source Curation Taxonomy

### Core Tracks

| Invocation | Loaded File(s) | Best For |
|:---|:---|:---|
| `/experiment` or `:boundaries` | [experiment/experiment-boundaries.md](experiment/experiment-boundaries.md) | Preventing unsolicited `k`-fold cross-validation, premature multi-seed sweeps, launcher over-engineering, and reviewer-anxiety checklists |
| `:anti-overdefense` | [experiment/experiment-boundaries.md](experiment/experiment-boundaries.md) · [anti-overdefense-and-rigor-boundaries.md](experiment/curated-guides/anti-overdefense-and-rigor-boundaries.md) | Alive-uncertainty gate (`HERO-Anti-OverDefense`), GPU numeric tolerance (`avoid-overkill`), and task-scope stop checks (`stop-that-shit`) |
| `:pilot` | [experiment/experiment-boundaries.md](experiment/experiment-boundaries.md) · [karpathy-and-scholar-experiment-guides.md](experiment/curated-guides/karpathy-and-scholar-experiment-guides.md) | Fast single-seed, subset/short-budget pilot verification (`ARIS`, `AutoSci`, `karpathy/autoresearch`) |
| `:evidence-ladder` | [experiment/experiment-boundaries.md](experiment/experiment-boundaries.md) · [anti-overdefense-and-rigor-boundaries.md](experiment/curated-guides/anti-overdefense-and-rigor-boundaries.md) | Staged `Cheap Pilot -> P0 Core Claim -> Supporting Ablation` gating (`build-research-evidence`, `DeepScientist`) |

### Provenance & Upstream Experiment Skills (`experiment/upstream-skills/` & `experiment/curated-guides/`)

Commit-pinned provenance (GitHub URLs, 40-char Commit SHAs, permissive open-source licenses, external links, and explicit first-party boundary disclosures) is cataloged in [experiment/curated-guides/SOURCES_CATALOG.md](experiment/curated-guides/SOURCES_CATALOG.md) and indexed in [experiment/SKILL.md](experiment/SKILL.md):

| Classification Axis | Upstream Skill Directory (`experiment/upstream-skills/`) | Source-Attributed Curated Guide(s) (`experiment/curated-guides/`) |
|:---|:---|:---|
| **1. Anti-OverDefense & Anti-Overkill** | `01-anti-overdefense-and-overkill/` (5 repos) | [anti-overdefense-and-rigor-boundaries.md](experiment/curated-guides/anti-overdefense-and-rigor-boundaries.md) · [SOURCES_CATALOG.md](experiment/curated-guides/SOURCES_CATALOG.md) |
| **2. Staged Evidence & Pilot-First Execution** | `02-staged-evidence-and-pilot-first/` (7 repos) | [anti-overdefense-and-rigor-boundaries.md](experiment/curated-guides/anti-overdefense-and-rigor-boundaries.md) · [karpathy-and-scholar-experiment-guides.md](experiment/curated-guides/karpathy-and-scholar-experiment-guides.md) |
| **3. Zero-Ceremony Loops & Split Protocols** | `03-zero-ceremony-loops-and-splits/` (4 repos) | [anti-overdefense-and-rigor-boundaries.md](experiment/curated-guides/anti-overdefense-and-rigor-boundaries.md) · [karpathy-and-scholar-experiment-guides.md](experiment/curated-guides/karpathy-and-scholar-experiment-guides.md) |
| **4. Claim-Driven Experiment Framing** | `04-claim-driven-experiment-framing/` (3 repos) | [SOURCES_CATALOG.md](experiment/curated-guides/SOURCES_CATALOG.md) · [experiment-boundaries.md](experiment/experiment-boundaries.md) |

---

## Module 2: `plain/` Domain-Native Concept Explanation

[plain/SKILL.md](plain/SKILL.md) specifies a 7-step first-party explanation workflow for technical concepts, equations, and ML mechanisms:
1. Diagnose the exact broken link in the user's current mental model while preserving every part that already holds.
2. Translate unavoidable terms into plain language without defining jargon with new jargon.
3. Step through one small domain-native numerical example from input to output with zero cross-domain analogies (no mountains, couriers, or thermometers) and zero skipped intermediate arithmetic, paired with an ML misconception split list and 9 anti-patterns.

---

## Module 3: `writing-skill/` Sub-Modules & Open-Source Curation Taxonomy

### 3.1 `writing-skill/humanize/` Tracks & Curated Literature

Full provenance is cataloged in [writing-skill/humanize/curated-guides/SOURCES_CATALOG.md](writing-skill/humanize/curated-guides/SOURCES_CATALOG.md) and indexed in [writing-skill/humanize/SKILL.md](writing-skill/humanize/SKILL.md):

| Classification Axis | Upstream Skill Directory (`writing-skill/humanize/upstream-skills/`) | Source-Attributed Curated Guide(s) (`writing-skill/humanize/curated-guides/`) |
|:---|:---|:---|
| **1. English, Chinese & Bilingual** | `01-english-and-universal/` (16 repos) · `02-chinese-and-bilingual/` (20 repos) | [wikipedia-signs-of-ai-writing.md](writing-skill/humanize/curated-guides/wikipedia-signs-of-ai-writing.md) · [published-stylometry-and-classics.md](writing-skill/humanize/curated-guides/published-stylometry-and-classics.md) · [by-language-chinese-community.md](writing-skill/humanize/curated-guides/by-language-chinese-community.md) |
| **2. AI Models & Stylometry Data** (`GPT` / `Claude` / `Gemini` / `DeepSeek` / `Qwen` / `Kimi` / `Doubao`) | `03-models-and-stylometry-data/` (8 repos) | [by-model-tells-and-prompts.md](writing-skill/humanize/curated-guides/by-model-tells-and-prompts.md) · [published-stylometry-and-classics.md](writing-skill/humanize/curated-guides/published-stylometry-and-classics.md) |
| **3. Genres** (Academic + `paper-boundaries` / Rebuttal / Tech Docs & `README` / Social / Email & Official Docs) | `04-genres-academic-tech-social/` (18 repos) | [by-genre-academic-tech-social.md](writing-skill/humanize/curated-guides/by-genre-academic-tech-social.md) · [paper-boundaries.md](writing-skill/humanize/paper-boundaries.md) |
| **4. Visuals, Scientific Figures & UI** (`Midjourney` / `FLUX` / `SD` / Figure QA / Frontend Anti-Slop) | `05-visual-image-figure-and-ui/` (12 repos) | [by-visual-image-figure-ui.md](writing-skill/humanize/curated-guides/by-visual-image-figure-ui.md) |

### 3.2 `writing-skill/cs-report-ppt/` Core Workflow & Slide Library

[writing-skill/cs-report-ppt/SKILL.md](writing-skill/cs-report-ppt/SKILL.md) pairs its 14-slide figure-dominant conference presentation workflow with 63 open-source presentation skills and scholar/university guides:
- Core references and scripts: [spine_template.md](writing-skill/cs-report-ppt/references/spine_template.md), [typography_rules.md](writing-skill/cs-report-ppt/references/typography_rules.md), [omml_syntax_guide.md](writing-skill/cs-report-ppt/references/omml_syntax_guide.md), [architecture_diagrams.md](writing-skill/cs-report-ppt/references/architecture_diagrams.md), [marginal_annotations.md](writing-skill/cs-report-ppt/references/marginal_annotations.md), plus `writing-skill/cs-report-ppt/scripts/` (`build_deck.js`, `crop_figures.py`, `latex_to_omml.py`, `verify_deck.py`).
- Categorized upstream skills (`writing-skill/cs-report-ppt/upstream-skills/`): `01-general-engines/`, `02-paper-to-slides-and-posters/`, `03-group-meeting-and-seminar/`, `04-defense-grant-and-speaking/`, and `05-disciplines-and-palettes/`.
- Source-attributed guides (`writing-skill/cs-report-ppt/curated-guides/`): [SOURCES_CATALOG.md](writing-skill/cs-report-ppt/curated-guides/SOURCES_CATALOG.md) and 4 scenario/discipline/language/palette guides.

### 3.3 `writing-skill/figure/` Integrated Suite & Plotting Library

[writing-skill/figure/SKILL.md](writing-skill/figure/SKILL.md) indexes [`jing1312/nature-figure-skill`](https://github.com/jing1312/nature-figure-skill) ([README.md](writing-skill/figure/nature-figure-skill/README.md), [LICENSE](writing-skill/figure/nature-figure-skill/LICENSE)), 124 deduplicated open-source plotting, diagramming, and visualization repositories under `writing-skill/figure/upstream-skills/`, and source-attributed guides in [writing-skill/figure/curated-guides/SOURCES_CATALOG.md](writing-skill/figure/curated-guides/SOURCES_CATALOG.md):

| Classification Axis | Local Upstream Directory / Entrypoint | Source-Attributed Curated Guide(s) (`writing-skill/figure/curated-guides/`) |
|:---|:---|:---|
| **0. Flagship Nature Figure & FigureForge Suite** | [nature-figure-skill/README.md](writing-skill/figure/nature-figure-skill/README.md) · [skills/nature-figure/SKILL.md](writing-skill/figure/nature-figure-skill/skills/nature-figure/SKILL.md) · [figureforge/README.md](writing-skill/figure/nature-figure-skill/figureforge/README.md) · [figure-contract.md](writing-skill/figure/nature-figure-skill/skills/nature-figure/references/figure-contract.md) · [atlas-gallery.md](writing-skill/figure/nature-figure-skill/skills/nature-figure/references/atlas-gallery.md) · [qa-contract.md](writing-skill/figure/nature-figure-skill/skills/nature-figure/references/qa-contract.md) | [SOURCES_CATALOG.md](writing-skill/figure/curated-guides/SOURCES_CATALOG.md) · [by-journal-and-scholar-guides.md](writing-skill/figure/curated-guides/by-journal-and-scholar-guides.md) |
| **1. Scientific Figure Agent Skills** | `writing-skill/figure/upstream-skills/01-scientific-figure-agent-skills/` (30 repos) | [by-journal-and-scholar-guides.md](writing-skill/figure/curated-guides/by-journal-and-scholar-guides.md) · [by-community-practical-guides.md](writing-skill/figure/curated-guides/by-community-practical-guides.md) |
| **2. Architecture Diagrams & AutoFigure** (`PaperBanana` / `AutoFigure` / `FigGenie` / `FigCraft` / `PlotNeuralNet`) | `writing-skill/figure/upstream-skills/02-architecture-diagrams-and-autofigure/` (20 repos) | [by-community-practical-guides.md](writing-skill/figure/curated-guides/by-community-practical-guides.md) |
| **3. TikZ, Draw.io, Mermaid & Vector DSLs** (`TikZ` / `PGFPlots` / `CeTZ` / `Draw.io` / `Mermaid` / `Excalidraw` / `D2`) | `writing-skill/figure/upstream-skills/03-tikz-drawio-mermaid-and-vector-dsl/` (20 repos) | [by-community-practical-guides.md](writing-skill/figure/curated-guides/by-community-practical-guides.md) |
| **4. Matplotlib, Seaborn & ggplot2 Styles** (`SciencePlots` / `tueplots` / `cmcrameri` / `ggsci` / `cowplot` / `patchwork`) | `writing-skill/figure/upstream-skills/04-matplotlib-seaborn-and-ggplot2-styles/` (30 repos) | [by-journal-and-scholar-guides.md](writing-skill/figure/curated-guides/by-journal-and-scholar-guides.md) |
| **5. Chinese Community & Dataviz Toolkits** (`MLNLP-World` / `guanyingc` / `lcpmgh/colors` / `From Data to Viz` / `AntV`) | `writing-skill/figure/upstream-skills/05-chinese-community-and-dataviz-toolkits/` (24 repos) | [by-community-practical-guides.md](writing-skill/figure/curated-guides/by-community-practical-guides.md) · [by-journal-and-scholar-guides.md](writing-skill/figure/curated-guides/by-journal-and-scholar-guides.md) |

---

## Installation & Usage Across Agent Clients

> **Windows Git Note:** Because vendored upstream repositories include deep template hierarchies, enable Git long paths when cloning on Windows:
> ```bash
> git clone -c core.longpaths=true https://github.com/RichardJie/cs-research-skill.git
> ```

### Plugin Installation (With Always-On Rules & `PreToolUse` Hooks)

Install [`cs-experiment`](plugins/cs-experiment/README.md) and [`cs-writing`](plugins/cs-writing/README.md) as plugins when you want always-on `rules/AGENTS.md` policies and `< 15 ms` `PreToolUse` tool-call guards alongside the bundled skills.

#### 1. Google Antigravity

Option A: Copy either or both standalone plugin folders into `~/.gemini/config/plugins/`:

```bash
git clone -c core.longpaths=true https://github.com/RichardJie/cs-research-skill.git /tmp/cs-research-skill

mkdir -p ~/.gemini/config/plugins
cp -R /tmp/cs-research-skill/plugins/cs-experiment ~/.gemini/config/plugins/cs-experiment
cp -R /tmp/cs-research-skill/plugins/cs-writing ~/.gemini/config/plugins/cs-writing
```

Option B: Zero-copy registration in `~/.gemini/config/plugins.json` pointing at the cloned repository `plugins/` directory:

```json
{
  "entries": [
    { "path": "/path/to/cs-research-skill/plugins" }
  ]
}
```

Both `cs-experiment` (`CS Experiment Guard`) and `cs-writing` (`CS Writing & De-AI Guard`) appear as separate entries in `Customizations` and can be toggled on or off independently without restarting.

#### 2. Claude Code

Register the repository catalog ([`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json)) and install either or both plugins:

```text
/plugin marketplace add RichardJie/cs-research-skill
/plugin install cs-experiment
/plugin install cs-writing
```

### MIRASIM

1. Open **Plugins → Skill Pack → Install from GitHub**
2. Enter the repo URL: `https://github.com/RichardJie/cs-research-skill`
3. MIRASIM discovers every top-level subdirectory containing a `SKILL.md` (`experiment`, `plain`, and `writing-skill`; `plugins/` intentionally contains no root `SKILL.md`) and installs each in `~/.mirasim/skills/<skill-name>/`.

| Command | Action |
|:---|:---|
| `/experiment` | Run or plan CS/ML experiments under `experiment-boundaries` (single holdout, single-seed pilot first, zero defensive scope creep) |
| `/experiment :pilot` | Fast subset/short-budget pilot check before full benchmark commitment |
| `/experiment :evidence-ladder` | Staged `Cheap Pilot -> P0 Core Claim -> Supporting Ablation` execution |
| `/plain` | Explain a concept with a small, domain-native numerical walkthrough |
| `/writing-skill :chinese` | Chinese de-AI rewriting (7-step surgery and Chinese AI pattern scan) |
| `/writing-skill :english` | English de-slopping (pattern catalog, direct-statement rules, em-dash ban) |
| `/writing-skill :paper-boundaries` | Revise or restructure paper narrative under the press-conference principle (`发布会原则`) |
| `/writing-skill :cs-report-ppt` | Create a 14-slide figure-dominant academic presentation deck from a paper PDF |
| `/writing-skill :figure` | Route to `nature-figure-skill`, 124 upstream plotting/diagram skills, and journal figure guides |

### Standalone Skill Installation (Claude Code / OpenAI Codex / Google Antigravity)

If you only want on-demand `SKILL.md` modules without always-on rules or `PreToolUse` hooks, copy the three top-level skill modules (`experiment`, `plain`, and `writing-skill`), or copy individual sub-skills under `writing-skill/` for direct top-level slash commands (`/humanize`, `/cs-report-ppt`, `/figure`):

```bash
git clone -c core.longpaths=true https://github.com/RichardJie/cs-research-skill.git /tmp/cs-research-skill

# Claude Code (~/.claude/skills/) — for Codex use ~/.codex/skills/, for Antigravity use ~/.gemini/config/skills/
mkdir -p ~/.claude/skills
cp -R /tmp/cs-research-skill/experiment ~/.claude/skills/
cp -R /tmp/cs-research-skill/plain ~/.claude/skills/
cp -R /tmp/cs-research-skill/writing-skill ~/.claude/skills/

# Optional: direct standalone aliases for individual writing sub-skills
cp -R /tmp/cs-research-skill/writing-skill/humanize ~/.claude/skills/
cp -R /tmp/cs-research-skill/writing-skill/cs-report-ppt ~/.claude/skills/
cp -R /tmp/cs-research-skill/writing-skill/figure ~/.claude/skills/
```

---

## Repository Conventions

1. Top-level modules (`experiment/`, `plain/`, `writing-skill/`) and standalone sub-skills each expose a `SKILL.md` entrypoint plus optional `agents/openai.yaml` UI metadata.
2. Standalone plugins live under `plugins/` (`plugins/cs-experiment/`, `plugins/cs-writing/`) with [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json) at the repository root, and `plugins/` has no root `SKILL.md` so MIRASIM top-level skill discovery sees only `experiment/`, `plain/`, and `writing-skill/`.
3. MIRASIM parses `description` from each `SKILL.md` frontmatter using a single-line parser. Always write `description: "..."` on a single double-quoted line; never use YAML folded or block scalars (`>-` or `|`).
4. Every vendored repository under `*/upstream-skills/` is a `.git`-stripped verbatim checkout of a permissively licensed open-source project pinned to its 40-character Commit SHA in the corresponding `curated-guides/SOURCES_CATALOG.md`, with any first-party operational rules explicitly labeled.
