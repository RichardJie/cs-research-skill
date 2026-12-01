---
name: writing-skill
description: "CS academic writing, concept explanation, presentation slide generation, and scientific figure suite. Routes :plain, :humanize (:chinese, :english, :paper-boundaries), :cs-report-ppt (:ppt), and :figure."
---

# CS Writing Skill Suite (`writing-skill`)

Unified router for Computer Science concept explanation, prose de-AI rewriting, press-conference paper framing, conference presentation slide generation, and scientific figure production. Read the target sub-skill `SKILL.md` (or direct track file) in full before executing the task.

## Tag & Sub-Skill Router

| Invocation Tag / Intent | Target File | Scope & Deliverable |
|:---|:---|:---|
| `:plain` or concept walkthrough | [plain/SKILL.md](plain/SKILL.md) | Diagnose the exact stuck concept, translate necessary terms, and walk one small domain-native numerical example step by step without cross-domain analogies or skipped steps. |
| `:humanize` | [humanize/SKILL.md](humanize/SKILL.md) | Hub router for removing AI voice in Chinese/English, enforcing `paper-boundaries`, and indexing 74 open-source de-AI skills plus 6 primary-source guides. |
| `:chinese` | [humanize/chinese.md](humanize/chinese.md) | Chinese prose de-AI track: 7-step rewrite procedure and Chinese AI pattern scan (read [humanize/SKILL.md](humanize/SKILL.md) guardrails alongside). |
| `:english` | [humanize/english.md](humanize/english.md) | English prose de-AI track: pattern catalog, direct-statement rules, and em-dash removal (read [humanize/SKILL.md](humanize/SKILL.md) guardrails alongside). |
| `:paper-boundaries` | [humanize/paper-boundaries.md](humanize/paper-boundaries.md) | Press-conference principle (`发布会原则`) for CS papers: organize narrative and experiments strictly around supported strengths without self-undermining phrasing or lab-diary narration. |
| `:cs-report-ppt` or `:ppt` | [cs-report-ppt/SKILL.md](cs-report-ppt/SKILL.md) | Convert a paper PDF into a 14-slide 16:9 academic presentation deck with authentic paper figures, native OMML math, vision-in-the-loop QA, and 63 indexed upstream presentation skills. |
| `:figure` | [figure/SKILL.md](figure/SKILL.md) | Scientific figure and architecture diagram directory indexing `jing1312/nature-figure-skill` (`Python`/`R` workflow and FigureForge SVG studio), 124 upstream plotting/diagram skills, and journal/scholar guides. |

## Routing Rules

1. Explicit tag wins: when the user passes `:plain`, `:humanize`, `:chinese`, `:english`, `:paper-boundaries`, `:cs-report-ppt`, `:ppt`, or `:figure`, load the mapped file in the table above immediately.
2. Intent inference when no tag is supplied:
   - Explaining a mechanism, equation, or paper detail -> load [plain/SKILL.md](plain/SKILL.md).
   - Framing an abstract, introduction, conclusion, rebuttal, or paper storyline around core contributions -> load [humanize/paper-boundaries.md](humanize/paper-boundaries.md) and [humanize/SKILL.md](humanize/SKILL.md).
   - Stripping AI phrasing from Chinese or English text -> load [humanize/SKILL.md](humanize/SKILL.md) and the matching language track ([humanize/chinese.md](humanize/chinese.md) or [humanize/english.md](humanize/english.md)).
   - Building slides, seminar decks, or posters from a paper -> load [cs-report-ppt/SKILL.md](cs-report-ppt/SKILL.md).
   - Plotting data charts, multi-panel journal figures, or architecture diagrams -> load [figure/SKILL.md](figure/SKILL.md).
3. Combined paper revision workflow: when revising academic prose for both argument structure and wording, apply `:paper-boundaries` first to fix narrative structure and scope boundaries, then run `:english` or `:chinese` to clean sentence-level AI phrasing.

## Included Sub-Modules & Open-Source Libraries

| Sub-Module | Entrypoint | Curated Provenance Catalog | Included Assets & Upstream Count |
|:---|:---|:---|:---|
| `plain` | [plain/SKILL.md](plain/SKILL.md) | First-party specification | Worked numerical walkthrough rules, common ML misconception split list, and 9 anti-patterns |
| `humanize` | [humanize/SKILL.md](humanize/SKILL.md) | [humanize/curated-guides/SOURCES_CATALOG.md](humanize/curated-guides/SOURCES_CATALOG.md) | `chinese.md`, `english.md`, `paper-boundaries.md`, 74 verbatim open-source de-AI repos, and 6 primary-source guides |
| `cs-report-ppt` | [cs-report-ppt/SKILL.md](cs-report-ppt/SKILL.md) | [cs-report-ppt/curated-guides/SOURCES_CATALOG.md](cs-report-ppt/curated-guides/SOURCES_CATALOG.md) | 14-slide spine, OMML/cropping/verification scripts, 63 verbatim open-source slide repos, and 4 presentation guides |
| `figure` | [figure/SKILL.md](figure/SKILL.md) | [figure/curated-guides/SOURCES_CATALOG.md](figure/curated-guides/SOURCES_CATALOG.md) | `nature-figure-skill` (`Python`/`R` + FigureForge 83-panel studio), 124 verbatim plotting/diagram repos, and 2 scholar/community guides |

## Companion Module

For planning or running CS/ML experiments without pedantic `k`-fold cross-validation, premature multi-seed sweeps, or reviewer-anxiety scope creep, use the sibling [`experiment`](../experiment/SKILL.md) module at the repository root.
